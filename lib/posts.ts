import fs from 'fs';
import path from 'path';

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
}

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

/** Parse the YAML-like frontmatter from a markdown file (no extra deps needed). */
function parseFrontmatter(raw: string): { meta: Record<string, string | string[]>; body: string } {
  if (!raw.startsWith('---')) return { meta: {}, body: raw };
  const end = raw.indexOf('---', 3);
  if (end === -1) return { meta: {}, body: raw };

  const frontmatter = raw.slice(3, end).trim();
  const body = raw.slice(end + 3).trim();
  const meta: Record<string, string | string[]> = {};

  for (const line of frontmatter.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line.slice(colon + 1).trim().replace(/^["']|["']$/g, '');

    // Detect simple YAML arrays: ["a", "b", "c"]
    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''));
    } else {
      meta[key] = val;
    }
  }

  return { meta, body };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8');
      const { meta } = parseFrontmatter(raw);
      return {
        slug: file.replace(/\.md$/, ''),
        title: String(meta.title ?? file),
        date: String(meta.date ?? ''),
        readTime: String(meta.readTime ?? ''),
        tags: Array.isArray(meta.tags) ? meta.tags : [],
        excerpt: String(meta.excerpt ?? ''),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): { meta: PostMeta; body: string } | null {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { meta, body } = parseFrontmatter(raw);
  return {
    meta: {
      slug,
      title: String(meta.title ?? slug),
      date: String(meta.date ?? ''),
      readTime: String(meta.readTime ?? ''),
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      excerpt: String(meta.excerpt ?? ''),
    },
    body,
  };
}
