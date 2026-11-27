import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug } from '../../../lib/posts';

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.meta.title, description: post.meta.excerpt };
}

/** Minimal markdown → HTML renderer (no extra deps) */
function renderMarkdown(md: string): string {
  return md
    // fenced code blocks
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="code-block"><code>$2</code></pre>')
    // headings
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    // bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // inline code
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    // unordered list items
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    // wrap adjacent <li>s
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
    // paragraphs (double newline)
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/^/, '<p>')
    .concat('</p>')
    // clean up empty tags
    .replace(/<p><\/p>/g, '')
    .replace(/<p>(<[hup])/g, '$1')
    .replace(/(<\/[hup][^>]*>)<\/p>/g, '$1');
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = renderMarkdown(post.body);

  return (
    <main className="mx-auto max-w-2xl px-6 py-20 pb-24 sm:pb-20">
      <Link href="/blog" className="mb-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        All posts
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <time className="text-xs text-zinc-400">{post.meta.date}</time>
        <span className="text-zinc-200 dark:text-zinc-700">·</span>
        <span className="text-xs text-zinc-400">{post.meta.readTime}</span>
      </div>

      <h1 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl">{post.meta.title}</h1>

      <div className="mb-8 flex flex-wrap gap-1.5">
        {post.meta.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {tag}
          </span>
        ))}
      </div>

      <article
        className="prose-custom"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  );
}
