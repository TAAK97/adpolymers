import { Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import RFQForm from '../components/RFQForm';
import { pageMeta } from '@/lib/seo';
import { SITE, waLink } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Request a Quote – Upload CAD for Injection Moulding',
  description: 'Request a quote for precision plastic injection moulded parts. Upload your STEP/CAD file or contact AD Polymers by phone, WhatsApp or email.',
  path: '/contact',
});

const CONTACTS = [
  { icon: Phone, label: 'Call', value: SITE.phone, href: SITE.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Send drawings or photos', href: waLink(), rel: 'nofollow' },
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: 'Factory', value: `${SITE.city}, ${SITE.state} · Directions`, href: SITE.mapsUrl, rel: 'noopener' },
];

const SEND = [
  '3D CAD (STEP / IGES) or a 2D drawing — a photo of a sample also works',
  'Material grade and colour, if you know them',
  'Annual quantity or batch size',
  'Any critical dimensions, inserts or finish requirements',
];

const NEXT = [
  'We review the part for mouldability (wall thickness, draft, gating).',
  'You get a quotation for tooling and unit price.',
  'On approval we build the mould and send first samples for sign-off.',
];

export default function ContactPage() {
  return (
    <main>
      <header className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-14">
          <span className="eyebrow">Request a quote</span>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Request a Quote from AD Polymers
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600 leading-relaxed">
            Upload your CAD file or drawing and tell us about the part. Prefer to talk? Call or WhatsApp us directly.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-10 items-start">
        <div className="min-w-0"><RFQForm /></div>

        <aside className="space-y-6 lg:sticky lg:top-32">
          <div className="card p-6">
            <h2 className="font-bold text-slate-900">Talk to us directly</h2>
            <ul className="mt-4 space-y-2">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} rel={c.rel} className="flex items-center gap-3 rounded-lg p-2.5 -mx-2.5 hover:bg-slate-50 transition">
                    <span className="w-10 h-10 shrink-0 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700">
                      <c.icon className="w-5 h-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-slate-500">{c.label}</span>
                      <span className="block font-medium text-slate-900">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="font-bold text-slate-900">What to send</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {SEND.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-blue-700" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="font-bold text-slate-900">What happens next</h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-700">
              {NEXT.map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="w-6 h-6 shrink-0 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </main>
  );
}
