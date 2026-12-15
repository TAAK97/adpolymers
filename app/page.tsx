import Link from 'next/link';
import {
  ArrowRight, Box, Calculator, Car, Check, Combine, Cpu, DoorOpen, Droplets, Factory, Layers,
  MessageCircle, Package, Pill, Settings2, ShieldCheck, ShoppingBag, Boxes, Wrench, Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { INDUSTRIES, MATERIALS, SERVICES } from '@/lib/catalog';
import { getAllPosts } from '@/lib/blog';
import { getAllProjects } from '@/lib/projects';
import { pageMeta, type Faq } from '@/lib/seo';
import { SITE, waLink } from '@/lib/site';
import { CtaBand, FaqSection, SectionHeading } from './components/PageParts';
import HeroPart from './components/HeroPart';
import ProcessTimeline from './components/ProcessTimeline';
import FactoryGallery from './components/FactoryGallery';
import ProjectCard from './components/ProjectCard';
import ProductPhotos from './components/ProductPhotos';
import { PRODUCT_PHOTOS } from '@/lib/products';

export const metadata = pageMeta({
  title: 'AD Polymers | Plastic Injection Moulding Manufacturer, Parwanoo, HP',
  description:
    'Precision small-part plastic injection moulding in Parwanoo, HP since 2010: glass-filled nylon, POM, PC & SAN parts, insert moulding and in-house tooling for Maruti Suzuki, Aquaguard & Ozone supply chains.',
  path: '/',
  absoluteTitle: true,
});

const faqs: Faq[] = [
  { q: 'What does AD Polymers manufacture?', a: `AD Polymers manufactures precision small plastic components (${SITE.shotRange} shot weight) by injection moulding — clips, fasteners, bushings, filter housings, fittings and insert-moulded parts in engineering plastics such as PA66-GF, POM, PC, ABS, PP and SAN.` },
  { q: 'Where is AD Polymers located?', a: `Our moulding plant and toolroom are in ${SITE.city}, ${SITE.state}, India, alongside our own corrugated box unit for custom packaging. We supply OEMs and tier suppliers across India.` },
  { q: 'Which industries do you supply?', a: 'Automotive (Maruti Suzuki supply chains), water filtration (Aquaguard), architectural hardware (Ozone), electrical components and consumer products.' },
  { q: 'How do I get a quote for injection moulded parts?', a: 'Upload your STEP/CAD file on our Request a Quote page, or try the free Instant Quote tool with an STL file for an immediate estimate of part weight, machine tonnage and indicative price.' },
];

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'plastic-injection-moulding': Factory,
  'insert-moulding': Layers,
  overmoulding: Combine,
  'tooling-and-mould-design': Wrench,
  'rapid-prototyping': Zap,
  'secondary-operations': Settings2,
  'custom-corrugated-boxes': Package,
};

const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  'automotive-plastic-components': Car,
  'water-filtration-components': Droplets,
  'architectural-hardware-components': DoorOpen,
  'electronics-enclosures': Cpu,
  'pharmaceutical-measuring-caps': Pill,
  'consumer-goods': ShoppingBag,
};

const BOX_SLUG = 'custom-corrugated-boxes';

const firstSentence = (t: string) => t.split(/(?<=\.)\s/)[0];

const CLIENTS = [
  { name: 'Maruti Suzuki', area: 'Automotive components', text: 'Under-hood wire harness enclosures, structural clips, and high-tolerance interior trim fasteners.', href: '/industries/automotive-plastic-components' },
  { name: 'Aquaguard', area: 'Water filtration systems', text: 'Pressure-tested food-grade filter cartridges, fluid connectors, and clear SAN resin housings.', href: '/industries/water-filtration-components' },
  { name: 'Ozone', area: 'Architectural hardware', text: 'High-durability POM acetal wear bushings, glass fittings, and heavy-duty polymer accessories.', href: '/industries/architectural-hardware-components' },
];

const STATS = [
  { v: SITE.founded, k: 'Moulding since' },
  { v: String(SITE.machines), k: 'Injection moulding machines' },
  { v: SITE.shotRange, k: 'Part weight range' },
  { v: 'In-house', k: 'Toolroom & box unit' },
];

export default function Home() {
  const projects = getAllProjects().slice(0, 3);
  const posts = getAllPosts().slice(0, 3);
  const boxes = SERVICES.find((s) => s.slug === BOX_SLUG);

  return (
    <main>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 bg-tech-grid bg-radial-mask opacity-70 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-[13px] font-medium text-slate-700 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              ISO certified · {SITE.city}, HP · Since {SITE.founded}
            </p>

            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.08] text-slate-900">
              Precision <span className="whitespace-nowrap">Small-Part</span> <span className="text-blue-700">Injection Moulding.</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-xl leading-relaxed">
              Engineering-grade plastic components, insert moulding and in-house tooling, {`made in ${SITE.city} for India’s leading automotive, water-filtration and hardware OEMs.`}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn-primary text-base !px-7 !py-3.5">
                Upload CAD &amp; Request Quote <ArrowRight className="w-5 h-5" />
              </Link>
              <a href={waLink()} rel="nofollow" className="btn-whatsapp text-base !px-7 !py-3.5">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Or call <a href={SITE.phoneHref} className="font-semibold text-slate-800 hover:text-blue-700">{SITE.phone}</a>
              {' · '}
              <Link href="/tools/instant-quote" className="font-semibold text-blue-700 hover:underline">Instant estimate from STL</Link>
            </p>

            <ul className="mt-10 grid sm:grid-cols-3 gap-3 text-sm">
              {['In-house toolroom', 'Insert & overmoulding', 'Own box unit for packing'].map((t) => (
                <li key={t} className="flex items-center gap-2 text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-md mx-auto lg:max-w-none">
            <HeroPart />
          </div>
        </div>
      </section>

      {/* ───────── Proof: stats ───────── */}
      <section className="border-y border-slate-200 bg-white">
        <dl className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6">
          {STATS.map((s, i) => (
            <div key={s.k} className={`px-2 lg:px-8 ${i > 0 ? 'lg:border-l lg:border-slate-200' : ''} ${i % 2 ? 'border-l border-slate-200 lg:border-l' : ''}`}>
              <dd className="text-2xl sm:text-3xl font-extrabold text-slate-900">{s.v}</dd>
              <dt className="mt-1 text-sm text-slate-500">{s.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── Real parts ───────── */}
      {PRODUCT_PHOTOS.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pt-20 lg:pt-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 lg:mb-12">
            <SectionHeading eyebrow="Made in our plant" title="Parts we mould" lead="A few of the components that come off our machines in Parwanoo." flush />
            <Link href="/contact" className="shrink-0 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">
              Get a quote for a similar part <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductPhotos photos={PRODUCT_PHOTOS} />
        </section>
      )}

      {/* ───────── Clients ───────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <SectionHeading eyebrow="Trusted supply partner" title="Contracted & Tier-1 manufacturing partner for leading brands" lead="Parts from our Parwanoo plant go into the supply chains of these OEMs every month." />
        <div className="grid md:grid-cols-3 gap-5">
          {CLIENTS.map((c) => (
            <Link key={c.name} href={c.href} className="card-link p-6 group">
              <p className="text-xl font-extrabold tracking-tight text-slate-900">{c.name}</p>
              <p className="mt-1 text-sm font-semibold text-blue-700">{c.area}</p>
              <p className="mt-3 text-slate-600 leading-relaxed">{c.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                See the parts <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Capabilities (services) ───────── */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 lg:mb-12">
            <SectionHeading eyebrow="Capabilities" title="Everything your part needs, in one plant" flush />
            <Link href="/services" className="shrink-0 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">
              All services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.filter((s) => s.slug !== BOX_SLUG).map((s) => {
              const Icon = SERVICE_ICONS[s.slug] ?? Boxes;
              return (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card-link p-6 group flex flex-col">
                  <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">{s.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{firstSentence(s.intro)}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                    Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
                  </span>
                </Link>
              );
            })}
          </div>
          {boxes && (
            <Link href={`/services/${boxes.slug}`} className="mt-5 card-link p-6 group flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-11 h-11 shrink-0 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                <Package className="w-5 h-5" />
              </div>
              <div className="grow">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">{boxes.name}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{boxes.intro}</p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* ───────── Industries ───────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <SectionHeading eyebrow="Industries" title="Parts we mould for your industry" lead="Each industry has its own materials, tolerances and checks. Pick yours to see typical parts and grades." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind) => {
            const Icon = INDUSTRY_ICONS[ind.slug] ?? Boxes;
            return (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card-link p-6 group">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-lg bg-slate-900 flex items-center justify-center text-cyan-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  {ind.client && (
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1">
                      Supplying {ind.client}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">{ind.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{ind.parts.slice(0, 3).join(' · ')}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <ProcessTimeline />

      {/* ───────── Projects ───────── */}
      {projects.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <div className="flex items-end justify-between gap-4 mb-10 lg:mb-12">
            <SectionHeading eyebrow="Projects" title="Recent moulding projects" flush />
            <Link href="/projects" className="shrink-0 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">
              All projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </section>
      )}

      <FactoryGallery />

      {/* ───────── Materials ───────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeading eyebrow="Materials" title="Engineering plastics we mould every day" lead="Not sure which grade fits? Tell us how the part is used and we will recommend one." flush />
            <Link href="/materials" className="mt-6 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">
              Compare materials <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {MATERIALS.map((m) => (
              <Link key={m.slug} href={`/materials/${m.slug}`} className="card-link px-5 py-4 flex items-center justify-between gap-3 group">
                <span>
                  <span className="block font-bold text-slate-900 group-hover:text-blue-700">{m.short}</span>
                  <span className="block text-sm text-slate-500">{m.category}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Tools ───────── */}
      <section className="max-w-7xl mx-auto px-6 pb-20 lg:pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-8 sm:p-12 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(34,211,238,0.18),transparent_50%)] pointer-events-none" />
          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">Free engineering tools</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Upload your 3D part. Get an instant estimate.</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">Drop an STL file to see part weight, the machine tonnage it needs, cycle time and an indicative unit price in seconds. Your CAD never leaves your device.</p>
          </div>
          <div className="relative flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link href="/tools/instant-quote" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-100 transition">
              <Box className="w-5 h-5 text-blue-700" /> Try Instant Quote
            </Link>
            <Link href="/tools/clamping-force-calculator" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white hover:bg-slate-800 transition">
              <Calculator className="w-5 h-5" /> Tonnage Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Blog ───────── */}
      {posts.length > 0 && (
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
            <div className="flex items-end justify-between gap-4 mb-10 lg:mb-12">
              <SectionHeading eyebrow="From the blog" title="Moulding know-how from our shop floor" flush />
              <Link href="/blog" className="shrink-0 hidden sm:inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">
                All articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card-link p-6 group flex flex-col">
                  <span className="text-xs font-semibold text-blue-700">{p.category}</span>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">{p.excerpt}</p>
                  <span className="mt-auto pt-4 text-xs text-slate-500">{p.readingTime}</span>
                </Link>
              ))}
            </div>
            <Link href="/blog" className="sm:hidden mt-6 inline-flex items-center gap-1 font-semibold text-blue-700">
              All articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      <FaqSection faqs={faqs} />

      <CtaBand />

    </main>
  );
}
