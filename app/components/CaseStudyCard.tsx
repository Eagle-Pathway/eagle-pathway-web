import { CheckCircle2, Quote } from 'lucide-react';

type TestimonialItem = {
  quote: string;
  name: string;
  location: string;
  outcome: string;
  track: string;
  metric: string;
};

function getTrackTheme(track: string) {
  const normalized = track.toLowerCase();
  if (normalized.includes('tutor')) {
    return {
      topBar: 'bg-gradient-to-r from-[#059669] to-[#10B981]',
      avatar: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
      badge: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
      quoteIcon: 'text-[#10B981]/30',
      outcomeIcon: 'text-[#059669]',
    };
  }
  if (normalized.includes('growth') || normalized.includes('plan')) {
    return {
      topBar: 'bg-gradient-to-r from-[#E8920A] to-[#FBBF24]',
      avatar: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
      badge: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
      quoteIcon: 'text-[#F59E0B]/35',
      outcomeIcon: 'text-[#E8920A]',
    };
  }
  return {
    topBar: 'bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]',
    avatar: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
    badge: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]',
    quoteIcon: 'text-[#1D4ED8]/25',
    outcomeIcon: 'text-[#1D4ED8]',
  };
}

export default function CaseStudyCard({ item }: { item: TestimonialItem }) {
  const initials = item.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const theme = getTrackTheme(item.track);

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F5] bg-white shadow-[0_10px_28px_-18px_rgba(11,21,53,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#C7D4EE] hover:shadow-[0_18px_38px_-18px_rgba(29,78,216,0.2)]">
      <div>
        <div className={`h-1.5 w-full ${theme.topBar}`} />
        <div className="p-6 pb-5">
          <div className="flex items-start justify-between gap-2 border-b border-[#EEF2FA] pb-4">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${theme.avatar}`}
                aria-hidden
              >
                {initials}
              </span>
              <div>
                <div className="text-sm font-bold text-[#0B1535]">{item.name}</div>
                <div className="text-xs font-medium text-[#64748B]">{item.location}</div>
              </div>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${theme.badge}`}
            >
              {item.track}
            </span>
          </div>

          <div className="relative mt-4">
            <Quote className={`mb-2 h-5 w-5 ${theme.quoteIcon}`} aria-hidden />
            <blockquote className="text-sm leading-relaxed text-[#334155]">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#EEF2FA] bg-[#F8FAFF] px-6 py-3.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1535]">
          <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${theme.outcomeIcon}`} />
          <span>{item.outcome}</span>
        </span>
        <span className="shrink-0 font-mono text-[11px] font-medium text-[#64748B] tabular-nums">
          {item.metric}
        </span>
      </div>
    </article>
  );
}
