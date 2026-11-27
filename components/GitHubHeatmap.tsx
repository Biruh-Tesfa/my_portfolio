'use client';

import { useEffect, useState } from 'react';

interface DayData  { date: string; count: number; }
interface WeekData { days: DayData[]; }
type YearData = WeekData[];
type ContributionSource = 'github' | 'public-proxy';
interface ContributionResult { days: DayData[]; source: ContributionSource; }

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FIXED_YEAR = 2026;

function countColor(count: number): string {
  if (count === 0) return 'bg-hope-200/40 dark:bg-hope-900/30';
  if (count <= 2)  return 'bg-hope-300/70 dark:bg-hope-800/70';
  if (count <= 5)  return 'bg-hope-400 dark:bg-hope-700';
  if (count <= 9)  return 'bg-hope-500 dark:bg-hope-500';
  return               'bg-hope-700 dark:bg-hope-400';
}

function buildGrid(days: DayData[]): YearData {
  if (!days.length) return [];
  const map = new Map(days.map((d) => [d.date, d.count]));
  const firstDay = new Date(`${FIXED_YEAR}-01-01`);
  firstDay.setDate(firstDay.getDate() - firstDay.getDay());
  const weeks: YearData = [];
  const cursor = new Date(firstDay);
  for (let w = 0; w < 53; w++) {
    const week: DayData[] = [];
    for (let d = 0; d < 7; d++) {
      const iso = cursor.toISOString().slice(0, 10);
      week.push({ date: iso, count: map.get(iso) ?? 0 });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push({ days: week });
  }
  return weeks;
}

function monthLabels(grid: YearData) {
  const labels: { label: string; col: number }[] = [];
  grid.forEach((week, col) => {
    const firstOfMonth = week.days.find((day) => day.date.slice(8, 10) === '01');
    if (firstOfMonth && firstOfMonth.date.startsWith(`${FIXED_YEAR}-`)) {
      const month = Number(firstOfMonth.date.slice(5, 7)) - 1;
      labels.push({ label: MONTHS[month], col });
    }
  });
  return labels;
}

async function fetchContributions(username: string): Promise<ContributionResult> {
  const res = await fetch(
    `/api/github-contributions?username=${encodeURIComponent(username)}&year=${FIXED_YEAR}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('fetch failed');
  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error('Invalid contributions response');
  const source = res.headers.get('X-Contributions-Source');
  if (source !== 'github' && source !== 'public-proxy') {
    throw new Error('Invalid contributions source');
  }
  return { days: data as DayData[], source };
}

export default function GitHubHeatmap({ username }: { username: string }) {
  const [days, setDays]       = useState<DayData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [source, setSource] = useState<ContributionSource | null>(null);
  const [tooltip, setTooltip] = useState<{
    text: string;
    x: number;
    y: number;
    placement: 'above' | 'below';
  } | null>(null);

  useEffect(() => {
    let active = true;
    const load = async (initial: boolean) => {
      try {
        const result = await fetchContributions(username);
        if (!active) return;
        setDays(result.days);
        setSource(result.source);
        setError(false);
      } catch {
        if (!active || !initial) return;
        setError(true);
      } finally {
        if (active && initial) setLoading(false);
      }
    };
    const refresh = () => {
      if (!document.hidden) void load(false);
    };

    void load(true);
    const interval = window.setInterval(refresh, 5 * 60 * 1000);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);

    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [username, retryCount]);

  const grid   = buildGrid(days);
  const total  = days.reduce((s, d) => s + d.count, 0);
  const labels = monthLabels(grid);

  const showTooltip = (day: DayData, element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    const date = new Intl.DateTimeFormat(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${day.date}T00:00:00Z`));
    const x = Math.max(120, Math.min(rect.left + rect.width / 2, window.innerWidth - 120));
    const placement = rect.top < 44 ? 'below' : 'above';

    setTooltip({
      text: `${day.count} contribution${day.count !== 1 ? 's' : ''} on ${date}`,
      x,
      y: placement === 'above' ? rect.top - 6 : rect.bottom + 6,
      placement,
    });
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-bold">Development Activity</h3>
          {!loading && !error && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              <b>{total.toLocaleString()}</b> contributions in {FIXED_YEAR}
            </p>
          )}
          {!loading && source === 'public-proxy' && (
            <p className="mt-1 text-[10px] text-amber-700 dark:text-amber-400">
              Showing public contributions only
            </p>
          )}
        </div>
        <span className="rounded-lg bg-hope-600 px-3 py-1 text-xs font-semibold text-white">
          {FIXED_YEAR}
        </span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex h-28 items-center justify-center text-xs text-zinc-400">Loading activity…</div>
      ) : error ? (
        <div className="flex h-28 flex-col items-center justify-center gap-2 text-xs text-zinc-400">
          <span>Could not load contributions.</span>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError(false);
              setRetryCount((count) => count + 1);
            }}
            className="font-medium text-hope-600 hover:underline dark:text-hope-400"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="relative overflow-x-auto">
          <div className="min-w-max">
            {/* Month labels */}
            <div className="relative mb-1 ml-6 h-3">
              {labels.map(({ label, col }) => (
                <span
                  key={`${label}-${col}`}
                  className="absolute whitespace-nowrap text-[10px] leading-3 text-zinc-400"
                  style={{ left: `${col * 13}px` }}
                >
                  {label}
                </span>
              ))}
            </div>

            <div className="flex items-start">
              {/* Day-of-week labels */}
              <div className="mr-1 flex w-5 shrink-0 flex-col gap-[2px]">
                {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((day, i) => (
                  <span key={i} className="h-[11px] text-[9px] leading-[11px] text-zinc-400">{day}</span>
                ))}
              </div>

              {/* Cells */}
              <div className="flex w-max shrink-0 gap-[2px]">
                {grid.map((week, wi) => (
                  <div key={wi} className="flex shrink-0 flex-col gap-[2px]">
                    {week.days.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.count} contribution${day.count !== 1 ? 's' : ''} on ${day.date}`}
                        aria-label={`${day.count} contribution${day.count !== 1 ? 's' : ''} on ${day.date}`}
                        className={`h-[11px] w-[11px] cursor-pointer rounded-[2px] transition-opacity hover:opacity-80 ${countColor(day.count)}`}
                        onMouseEnter={(e) => {
                          showTooltip(day, e.currentTarget);
                        }}
                        onMouseLeave={() => setTooltip(null)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-3 flex items-center justify-end gap-1.5">
            <span className="text-[10px] text-zinc-400">Less</span>
            {[0, 1, 4, 8, 11].map((n) => (
              <div key={n} className={`h-[11px] w-[11px] rounded-[2px] ${countColor(n)}`} />
            ))}
            <span className="text-[10px] text-zinc-400">More</span>
          </div>
        </div>
      )}

      {tooltip && (
        <div className="pointer-events-none fixed z-50 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs text-white shadow-lg dark:bg-zinc-700"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: tooltip.placement === 'above' ? 'translate(-50%, -100%)' : 'translateX(-50%)',
          }}>
          {tooltip.text}
        </div>
      )}
    </div>
  );
}
