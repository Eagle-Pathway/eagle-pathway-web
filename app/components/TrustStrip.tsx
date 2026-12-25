import { CalendarCheck, Globe, ShieldCheck } from 'lucide-react';
import { trustPoints } from '@/app/content/site';

const pointThemes = [
  {
    icon: ShieldCheck,
    card: 'border-[#DBEAFE] bg-[#F8FAFF]',
    iconWrap: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
    dot: 'text-[#93C5FD]',
  },
  {
    icon: Globe,
    card: 'border-[#D1FAE5] bg-[#F6FEF9]',
    iconWrap: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]',
    dot: 'text-[#6EE7B7]',
  },
  {
    icon: CalendarCheck,
    card: 'border-[#FDE68A] bg-[#FFFDF7]',
    iconWrap: 'border-[#FDE68A] bg-[#FEF3C7] text-[#D97706]',
    dot: 'text-[#FCD34D]',
  },
];

export default function TrustStrip() {
  return (
    <div className="mt-6 grid gap-3">
      {trustPoints.map((point, idx) => {
        const theme = pointThemes[idx % pointThemes.length];
        const Icon = theme.icon;

        return (
          <div
            key={point.label}
            className={`flex items-center gap-3.5 rounded-xl border px-4 py-3 text-sm shadow-2xs transition-colors ${theme.card}`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${theme.iconWrap}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div>
              <span className="font-semibold text-[#0B1535]">{point.label}</span>
              <span className={`mx-2 font-bold ${theme.dot}`}>·</span>
              <span className="text-[#475569]">{point.detail}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
