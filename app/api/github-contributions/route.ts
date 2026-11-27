import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/github-contributions?username=Biruh-Tesfa&year=2025
 *
 * Fetches contribution data from the public GitHub GraphQL API.
 * Uses GITHUB_TOKEN for the authenticated GraphQL API when configured.
 * Private contribution counts require the token's read:user scope.
 *
 * Falls back to the ghcr.io/grubersjoe/github-contributions-api proxy
 * if no token is set, so the graph still works without a token.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = (searchParams.get('username') ?? '').replace(/[^a-zA-Z0-9-]/g, '');
  const year = parseInt(searchParams.get('year') ?? String(new Date().getFullYear()), 10);

  if (!username) {
    return NextResponse.json({ error: 'username required' }, { status: 400 });
  }

  const token = process.env.GITHUB_TOKEN;

  // ── Path A: GitHub GraphQL API (token available) ─────────────────────────
  if (token) {
    const from = `${year}-01-01T00:00:00Z`;
    const to   = `${year}-12-31T23:59:59Z`;

    const query = `{
      user(login: "${username}") {
        contributionsCollection(from: "${from}", to: "${to}") {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }`;

    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: `bearer ${token}`,
          'Content-Type': 'application/json',
          'User-Agent': 'portfolio-heatmap/1.0',
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const json = await res.json() as {
        errors?: { message?: string }[];
        data?: {
          user?: {
            contributionsCollection?: {
              contributionCalendar?: {
                weeks?: { contributionDays?: { date: string; contributionCount: number }[] }[];
              };
            };
          };
        };
      };

      if (json.errors?.length) {
        throw new Error(json.errors.map((error) => error.message ?? 'Unknown GraphQL error').join('; '));
      }

      const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
      if (!Array.isArray(weeks) || weeks.length === 0) {
        throw new Error(`No contribution calendar returned for ${username}.`);
      }

      const days: { date: string; count: number }[] = [];
      for (const week of weeks) {
        for (const day of week.contributionDays ?? []) {
          days.push({ date: day.date, count: day.contributionCount });
        }
      }

      return NextResponse.json(days, {
        headers: {
          'Cache-Control': 'no-store',
          'X-Contributions-Source': 'github',
        },
      });
    } catch (e) {
      console.error('GitHub GraphQL error:', e);
      // fall through to proxy
    }
  }

  // ── Path B: Public proxy — no token needed ────────────────────────────────
  // Uses https://github.com/grubersjoe/github-contributions-api (open source, free)
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`,
      { headers: { 'User-Agent': 'portfolio-heatmap/1.0' } }
    );
    if (!res.ok) throw new Error(`proxy ${res.status}`);
    const json = await res.json() as { contributions?: unknown };
    if (!Array.isArray(json.contributions)) {
      throw new Error('Contribution proxy returned an invalid response.');
    }

    // Response shape: { total: {...}, contributions: [{ date, count, level }] }
    const contributions: { date: string; count: number }[] = (json.contributions ?? []).map(
      (c: { date: string; count: number }) => ({ date: c.date, count: c.count })
    );

    return NextResponse.json(contributions, {
      headers: {
        'Cache-Control': 'no-store',
        'X-Contributions-Source': 'public-proxy',
      },
    });
  } catch (e) {
    console.error('Proxy error:', e);
    return NextResponse.json({ error: 'Failed to load contributions' }, { status: 502 });
  }
}
