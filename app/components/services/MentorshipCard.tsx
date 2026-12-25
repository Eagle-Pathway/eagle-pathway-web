import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';

interface MentorshipCardProps {
  type: 'Private' | 'Group';
  description: string;
  includes: string[];
  ctaText: string;
  ctaLink?: string;
  isPopular?: boolean;
}

export default function MentorshipCard({
  type,
  description,
  includes,
  ctaText,
  ctaLink = 'https://forms.gle/eUrPE13Gt2GL4D3y9',
  isPopular = false,
}: MentorshipCardProps) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-8 transition-all duration-300 ${
        isPopular
          ? 'border-[#F59E0B] bg-white text-[#0B1535] shadow-[0_24px_56px_-18px_rgba(245,158,11,0.32)]'
          : 'border-white/15 bg-white/[0.06] text-white backdrop-blur-md hover:border-[#1D4ED8]/60 hover:bg-white/[0.09]'
      }`}
    >
      {isPopular && (
        <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#F59E0B]/15 blur-3xl" />
      )}

      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                isPopular
                  ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'bg-[#1D4ED8]/30 text-[#93C5FD]'
              }`}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <h3 className={`text-xl font-bold ${isPopular ? 'text-[#0B1535]' : 'text-white'}`}>
              {type} Mentorship
            </h3>
          </div>
          {isPopular ? (
            <span className="rounded-full bg-[#F59E0B] px-3 py-1 font-mono text-[10px] font-bold text-[#0B1535] uppercase shadow-xs">
              Most Popular
            </span>
          ) : (
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold text-[#93C5FD] uppercase">
              1-on-1 Track
            </span>
          )}
        </div>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isPopular ? 'text-[#475569]' : 'text-slate-300'
          }`}
        >
          {description}
        </p>

        <ul
          className={`mt-6 space-y-3 border-t pt-5 ${
            isPopular ? 'border-[#E2E8F0]' : 'border-white/12'
          }`}
        >
          {includes.map((item, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${
                  isPopular ? 'text-[#059669]' : 'text-[#F59E0B]'
                }`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={ctaLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all ${
          isPopular
            ? 'bg-[#0B1535] text-white shadow-md shadow-[#0B1535]/15 hover:bg-[#1D4ED8]'
            : 'border border-white/25 bg-white/12 text-white hover:border-[#F59E0B] hover:bg-[#1D4ED8]'
        }`}
      >
        <span>{ctaText}</span>
        <ArrowUpRight className={`h-4 w-4 ${isPopular ? 'text-[#F59E0B]' : 'text-[#F59E0B]'}`} />
      </a>
    </div>
  );
}
