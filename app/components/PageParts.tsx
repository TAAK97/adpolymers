import Link from 'next/link';
import { ArrowRight, Check, ChevronRight, MessageCircle, Phone, Plus } from 'lucide-react';
import { breadcrumbSchema, faqSchema, type Crumb, type Faq } from '@/lib/seo';
import { SITE, waLink } from '@/lib/site';

/** Renders one JSON-LD block. Pass schema.org nodes (without @context). */
export function StructuredData({ nodes }: { nodes: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <div className="bg-slate-50">
      <StructuredData nodes={[breadcrumbSchema(crumbs)]} />
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 pt-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5 min-w-0">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />}
              {i === crumbs.length - 1 ? (
                <span className="text-slate-800 font-medium truncate max-w-[16rem] sm:max-w-none">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-blue-700 transition">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead, cta }: { eyebrow: string; title: string; lead: string; cta?: { href: string; label: string } }) {
  return (
    <header className="bg-slate-50 border-b border-slate-200 mb-12">
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-12 lg:pb-14 lg:grid lg:grid-cols-[1fr_300px] lg:gap-16 lg:items-end">
        <div className="max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 mt-3 mb-4 leading-[1.15]">{title}</h1>
          <p className="text-slate-600 text-lg leading-relaxed">{lead}</p>
          {cta && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href={cta.href} className="btn-primary">
                {cta.label} <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={waLink()} rel="nofollow" className="btn-secondary">
                <MessageCircle className="w-4 h-4 text-[#1ea952]" /> WhatsApp us
              </a>
            </div>
          )}
        </div>
        <aside className="hidden lg:block card p-5">
          <p className="text-sm font-bold text-slate-900">Need a quote for your part?</p>
          <p className="mt-1 text-sm text-slate-600">Talk to our team in {SITE.city}.</p>
          <div className="mt-4 space-y-2 text-sm">
            <a href={SITE.phoneHref} className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2.5 font-semibold text-slate-800 hover:border-slate-300 hover:bg-slate-50 transition">
              <Phone className="w-4 h-4 text-blue-700" /> {SITE.phone}
            </a>
            <a href={waLink()} rel="nofollow" className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2.5 font-semibold text-slate-800 hover:border-slate-300 hover:bg-slate-50 transition">
              <MessageCircle className="w-4 h-4 text-[#1ea952]" /> WhatsApp us
            </a>
            <Link href="/contact" className="flex items-center justify-between gap-2.5 rounded-lg bg-slate-900 px-3 py-2.5 font-semibold text-white hover:bg-slate-800 transition">
              Upload a drawing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}

export function SectionHeading({ eyebrow, title, lead, center = false, flush = false }: { eyebrow?: string; title: string; lead?: string; center?: boolean; flush?: boolean }) {
  return (
    <div className={`max-w-2xl ${flush ? '' : 'mb-10 lg:mb-12'} ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-extrabold tracking-tight text-slate-900 mt-2 leading-tight">{title}</h2>
      {lead && <p className="mt-3 text-slate-600 text-lg leading-relaxed">{lead}</p>}
    </div>
  );
}

export function FaqSection({ faqs, title = 'Frequently asked questions' }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <StructuredData nodes={[faqSchema(faqs)]} />
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-8">{title}</h2>
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="cursor-pointer font-semibold text-slate-900 list-none flex justify-between items-start gap-4 [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="w-5 h-5 mt-0.5 shrink-0 text-blue-700 group-open:rotate-45 transition" />
            </summary>
            <p className="mt-3 text-slate-600 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Have a part to mould?', text = 'Send your 3D CAD (STEP) file, drawing or a sample. We reply with a moldability review and tooling quote.' }: { title?: string; text?: string }) {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-20 pt-4">
      <div className="relative overflow-hidden rounded-2xl bg-blue-800 px-6 py-10 sm:px-12 sm:py-12 lg:flex lg:items-center lg:justify-between gap-10">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />
        <div className="relative max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">{title}</h2>
          <p className="mt-3 text-blue-100 leading-relaxed">{text}</p>
        </div>
        <div className="relative mt-8 lg:mt-0 flex flex-col sm:flex-row gap-3 shrink-0">
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-800 hover:bg-blue-50 transition">
            Request a Quote <ArrowRight className="w-4 h-4" />
          </Link>
          <a href={waLink()} rel="nofollow" className="btn-whatsapp">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
          <a href={SITE.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/60 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition">
            <Phone className="w-4 h-4" /> Call
          </a>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-slate-700">
          <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 text-blue-700" strokeWidth={3} />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
