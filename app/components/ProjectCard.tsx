import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { findIndustry } from '@/lib/catalog';
import type { Project } from '@/lib/projects';

export default function ProjectCard({ p }: { p: Project }) {
  const img = p.images[0];
  return (
    <Link href={`/projects/${p.slug}`} className="card-link overflow-hidden group flex flex-col">
      <div className="aspect-[4/3] bg-slate-100 bg-tech-grid flex items-center justify-center border-b border-slate-200">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <span className="text-xs text-slate-400">Photo coming soon</span>
        )}
      </div>
      <div className="p-5 flex flex-col grow">
        <span className="text-xs font-semibold text-blue-700">{findIndustry(p.industry)?.name ?? p.industry}</span>
        <h3 className="text-lg font-bold text-slate-900 mt-1 leading-snug group-hover:text-blue-700 transition">{p.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{p.material}</p>
        <span className="mt-auto pt-4 text-sm font-semibold text-blue-700 inline-flex items-center gap-1">
          View case study <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
        </span>
      </div>
    </Link>
  );
}
