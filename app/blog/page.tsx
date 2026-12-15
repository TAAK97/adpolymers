import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { ArrowRight } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, PageHeader } from '../components/PageParts';

export const metadata = pageMeta({
  title: 'Injection Moulding Engineering Blog – Technical Journal',
  description: 'Technical articles on engineering plastics, resin processing, tooling and OEM quality standards from the AD Polymers moulding team.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]} />
      <PageHeader
        eyebrow="Technical Journal"
        title="Moulding Engineering Insights"
        lead="Practical articles from our shop floor on engineering plastics, resin processing, tooling and OEM quality standards."
      />

      <div className="max-w-7xl mx-auto px-6 pb-20">
        {posts.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
            <p className="text-slate-700">New technical articles are on the way.</p>
            <p className="text-sm text-slate-500 mt-2">Meanwhile, compare resins in our <Link className="text-blue-700" href="/materials">materials guide</Link>.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="card-link p-6 group flex flex-col">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-blue-700">{post.category}</span>
                  <time className="text-slate-500" dateTime={post.date}>{post.date}</time>
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition">{post.title}</h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                  Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
                  <span className="ml-auto font-normal text-slate-500">{post.readingTime}</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
