'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Mail, Menu, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { SITE, waLink } from '@/lib/site';
import Logo from './Logo';

const NAV = [
  { name: 'Services', href: '/services' },
  { name: 'Industries', href: '/industries' },
  { name: 'Materials', href: '/materials' },
  { name: 'Projects', href: '/projects' },
  { name: 'Instant Quote', href: '/tools/instant-quote' },
  { name: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 border-b border-slate-200">
      {/* Utility bar (desktop) */}
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-[13px]">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <p className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-300" />
            ISO certified · Moulding since {SITE.founded} · {SITE.city}, {SITE.state}
          </p>
          <div className="flex items-center gap-6">
            <a href={SITE.phoneHref} className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5" /> {SITE.phone}
            </a>
            <a href={waLink()} rel="nofollow" className="flex items-center gap-1.5 hover:text-white transition">
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 hover:text-white transition">
              <Mail className="w-3.5 h-3.5" /> {SITE.email}
            </a>
            <Link href="/about" className="hover:text-white transition">About</Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 text-[15px] font-medium">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`px-3 py-2 rounded-md transition ${
                isActive(l.href) ? 'text-blue-700 bg-blue-50' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {l.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Link href="/contact" className="btn-primary !px-5 !py-2.5 text-[15px]">
            Request a Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden -mr-2 p-2 text-slate-700 hover:text-slate-900"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile" className="px-4 py-3">
            {[...NAV, { name: 'About', href: '/about' }, { name: 'Contact', href: '/contact' }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className={`flex items-center justify-between py-3.5 border-b border-slate-100 text-base font-medium ${
                  isActive(l.href) ? 'text-blue-700' : 'text-slate-800'
                }`}
              >
                {l.name} <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </nav>
          <div className="px-4 pb-5 pt-2 grid grid-cols-2 gap-3">
            <a href={SITE.phoneHref} className="btn-secondary !px-3">
              <Phone className="w-4 h-4" /> Call
            </a>
            <a href={waLink()} rel="nofollow" className="btn-whatsapp !px-3">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <Link href="/contact" onClick={close} className="btn-primary col-span-2">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
