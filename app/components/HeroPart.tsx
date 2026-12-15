'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { analyse } from '@/lib/estimator';
import { flangedBushing } from '@/lib/meshes';
import { useMeshViewer } from '@/lib/useMeshViewer';

/** Slowly spinning 3D part for the homepage hero. Drag to rotate. */
export default function HeroPart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tris = useMemo(() => flangedBushing(), []);
  const geo = useMemo(() => analyse(tris), [tris]);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  useMeshViewer(canvasRef, tris, geo, { spin: reduce ? 0 : 0.006, fill: 0.5 });

  return (
    <figure className="relative">
      <div className="relative aspect-square rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 overflow-hidden shadow-xl shadow-slate-900/5">
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(37,99,235,0.10),transparent_62%)] pointer-events-none" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full touch-none cursor-grab" aria-label="3D model of a flanged plastic bushing" />
        <span className="absolute top-4 left-4 text-xs font-medium text-slate-600 bg-white/90 border border-slate-200 rounded-md px-2.5 py-1 shadow-sm">
          Live 3D · drag to rotate
        </span>
        <div className="absolute bottom-4 inset-x-4 flex flex-wrap gap-2 text-xs">
          <span className="bg-white/95 border border-slate-200 rounded-md px-2.5 py-1.5 shadow-sm"><b className="text-slate-900">POM</b> <span className="text-slate-500">acetal</span></span>
          <span className="bg-white/95 border border-slate-200 rounded-md px-2.5 py-1.5 shadow-sm"><b className="text-slate-900">0.5–250 g</b> <span className="text-slate-500">part range</span></span>
          <span className="bg-white/95 border border-slate-200 rounded-md px-2.5 py-1.5 shadow-sm"><b className="text-slate-900">Multi-cavity</b> <span className="text-slate-500">tool</span></span>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <span>Example: flanged POM bushing</span>
        <Link href="/tools/instant-quote" className="text-blue-700 font-semibold hover:underline">
          Get an estimate for your part &rarr;
        </Link>
      </figcaption>
    </figure>
  );
}
