import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { findIndustry } from '@/lib/catalog';
import type { ProductPhoto } from '@/lib/products';

/** Grid of real product photos; each card links to the industry page for that part. */
export default function ProductPhotos({ photos, linkIndustry = true }: { photos: ProductPhoto[]; linkIndustry?: boolean }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {photos.map((p) => {
        const ind = findIndustry(p.industry);
        const body = (
          <>
            <div className="aspect-square overflow-hidden bg-slate-100 border-b border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" width={600} height={600} className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]" />
            </div>
            <div className="p-4">
              <p className="font-bold text-slate-900 leading-snug">{p.name}</p>
              {linkIndustry && ind && (
                <p className="mt-1 text-sm text-blue-700 font-semibold inline-flex items-center gap-1">
                  {ind.name} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </p>
              )}
            </div>
          </>
        );
        return linkIndustry && ind ? (
          <Link key={p.src} href={`/industries/${ind.slug}`} className="card-link overflow-hidden group">{body}</Link>
        ) : (
          <figure key={p.src} className="card overflow-hidden group">{body}</figure>
        );
      })}
    </div>
  );
}
