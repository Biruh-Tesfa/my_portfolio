import Link from 'next/link';
import { getAllPosts } from '../../lib/posts';

export const metadata = {
  title: 'Blog — Engineering Notes',
  description: 'Short posts on architecture decisions, bugs solved, and lessons learned.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-2xl px-6 py-20 pb-24 sm:pb-20">
      <Link href="/#skills" className="mb-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to portfolio
      </Link>

      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Engineering Notes
      </p>
      <h1 className="mb-10 text-4xl font-black tracking-tight">Blog</h1>

      {posts.length === 0 ? (
        <p className="text-zinc-500">No posts yet. Check back soon.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <time className="text-xs text-zinc-400">{post.date}</time>
                <span className="text-zinc-200 dark:text-zinc-700">·</span>
                <span className="text-xs text-zinc-400">{post.readTime}</span>
              </div>
              <h2 className="mb-1.5 text-lg font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {post.title}
              </h2>
              <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">{post.excerpt}</p>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
