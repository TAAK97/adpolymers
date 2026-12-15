import Link from 'next/link';
import { Phone, MessageCircle, FileUp } from 'lucide-react';
import { SITE, waLink } from '@/lib/site';

/** Bottom bar on phones and tablets: call, WhatsApp or request a quote in one tap. */
export default function MobileActionBar() {
  const item = 'flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold';
  return (
    <nav
      aria-label="Quick contact"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 flex border-t border-slate-200 bg-white shadow-[0_-4px_16px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <a href={SITE.phoneHref} className={`${item} text-slate-800`}>
        <Phone className="w-5 h-5 text-blue-700" /> Call
      </a>
      <a href={waLink()} rel="nofollow" className={`${item} text-slate-800 border-l border-slate-200`}>
        <MessageCircle className="w-5 h-5 text-[#1ea952]" /> WhatsApp
      </a>
      <Link href="/contact" className={`${item} bg-blue-700 text-white`}>
        <FileUp className="w-5 h-5" /> Get a Quote
      </Link>
    </nav>
  );
}
