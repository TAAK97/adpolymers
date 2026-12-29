import Link from 'next/link';
import { ShieldCheck, MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import { INDUSTRIES, SERVICES } from '@/lib/catalog';
import { SITE, waLink } from '@/lib/site';
import { LogoMark } from './Logo';

const linkCls = 'text-slate-400 hover:text-white transition';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-3 space-y-5">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark className="w-10 h-10 ring-1 ring-slate-800" />
            <span className="text-lg font-extrabold tracking-tight text-white">
              AD <span className="text-cyan-300">Polymers</span>
            </span>
          </Link>
          <p className="leading-relaxed max-w-sm text-slate-400">
            Precision small-part plastic injection moulding, insert moulding and in-house tooling in {SITE.city}, {SITE.state}, for automotive, water-filtration and hardware OEMs across India.
          </p>
          <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 bg-slate-900 px-3 py-1.5 rounded-md border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-cyan-300" /> ISO certified · Est. {SITE.founded}
          </p>
        </div>

        <div className="lg:col-span-2">
          <p className="text-white font-semibold mb-4">Company</p>
          <ul className="space-y-2.5">
            <li><Link href="/about" className={linkCls}>About us</Link></li>
            <li><Link href="/projects" className={linkCls}>Projects</Link></li>
            <li><Link href="/materials" className={linkCls}>Materials</Link></li>
            <li><Link href="/blog" className={linkCls}>Technical blog</Link></li>
            <li><Link href="/tools/instant-quote" className={linkCls}>Instant quote (STL)</Link></li>
            <li><Link href="/tools/clamping-force-calculator" className={linkCls}>Tonnage calculator</Link></li>
            <li><Link href="/contact" className={linkCls}>Request a quote</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="text-white font-semibold mb-4">Services</p>
          <ul className="space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className={linkCls}>{s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-white font-semibold mb-4">Industries</p>
          <ul className="space-y-2.5">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}><Link href={`/industries/${i.slug}`} className={linkCls}>{i.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-white font-semibold mb-4">Contact</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <a href={SITE.phoneHref} className={linkCls}>{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <a href={waLink()} rel="nofollow" className={linkCls}>WhatsApp us</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <a href={SITE.mapsUrl} rel="noopener" className={linkCls}>
                {SITE.city}, {SITE.state}, India<br />
                <span className="text-cyan-300">Open in Google Maps</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row gap-2 justify-between text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} AD Polymers. All rights reserved.</p>
          <p>Plastic injection moulding manufacturer · {SITE.city}, {SITE.state}</p>
        </div>
      </div>
    </footer>
  );
}
