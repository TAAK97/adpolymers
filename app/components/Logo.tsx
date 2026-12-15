import Link from 'next/link';

/** Brand mark: the stacked-layers icon (same as the favicon) + wordmark. */
export function LogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <span className={`${className} shrink-0 rounded-lg bg-[#0b1220] flex items-center justify-center`}>
      <svg className="w-[60%] h-[60%]" viewBox="0 0 24 24" fill="none" stroke="url(#adp-g)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <defs>
          <linearGradient id="adp-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    </span>
  );
}

export default function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="AD Polymers home">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-slate-900">
          AD <span className="text-blue-700">Polymers</span>
        </span>
        {sub && <span className="mt-1 text-[11px] font-medium text-slate-500">Injection Moulding · Parwanoo, HP</span>}
      </span>
    </Link>
  );
}
