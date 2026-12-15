import { FileUp, SearchCheck, Wrench, PackageCheck, Factory, Truck } from 'lucide-react';
import { SectionHeading } from './PageParts';

const STEPS = [
  { icon: FileUp, title: 'Share your part', text: 'STEP file, drawing or sample, with material, colour and annual quantity.' },
  { icon: SearchCheck, title: 'DFM review & quote', text: 'We check wall thickness, draft and gating, and send a detailed quotation.' },
  { icon: Wrench, title: 'Mould build', text: 'Our in-house toolroom builds the mould, or trials your existing tool.' },
  { icon: PackageCheck, title: 'Sample approval', text: 'First samples with a dimensional report, corrected until approved.' },
  { icon: Factory, title: 'Production', text: 'Series moulding with in-process checks on every batch.' },
  { icon: Truck, title: 'Packed & dispatched', text: 'Packed in boxes from our own unit and shipped across India.' },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <SectionHeading eyebrow="How we work" title="From drawing to dispatch, under one roof" lead="One team handles your part end to end, so there are no hand-offs between a toolmaker, a moulder and a packer." center />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal card p-6 flex gap-4">
              <div className="relative shrink-0">
                <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700">
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-blue-700">Step {i + 1}</p>
                <h3 className="mt-0.5 font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
