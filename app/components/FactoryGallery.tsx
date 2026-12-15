import { GALLERY } from '@/lib/gallery';
import { SectionHeading } from './PageParts';

/** "From our shop floor" photo grid — renders nothing until lib/gallery.ts lists photos. */
export default function FactoryGallery() {
  if (!GALLERY.length) return null;
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading eyebrow="From our shop floor" title="Inside AD Polymers, Parwanoo" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {GALLERY.map((g, i) => (
          <figure key={g.src} className={`relative overflow-hidden rounded-xl border border-slate-200 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover aspect-[4/3]" />
            <figcaption className="absolute bottom-0 inset-x-0 p-3 text-xs font-medium text-white bg-gradient-to-t from-slate-950/80 to-transparent">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
