import { placements } from '../content/site';

export default function PlacementLogos() {
  const doubled = [...placements, ...placements];

  return (
    <div className="relative overflow-hidden border-y border-[#1E3A8A]/50 bg-[#0B1535] py-5">
      {/* Subtle atmospheric cobalt & amber glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_120%_at_18%_50%,rgba(29,78,216,0.28),transparent_70%),radial-gradient(ellipse_45%_100%_at_85%_50%,rgba(245,158,11,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex shrink-0 items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B] shadow-[0_0_10px_rgba(245,158,11,0.75)]" />
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FBBF24] uppercase">
              Verified Student Placements
            </span>
          </div>

          <div className="ep-marquee-wrap w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="ep-marquee-track items-center gap-3">
              {doubled.map((p, idx) => (
                <div
                  key={`${p.short}-${idx}`}
                  title={p.name}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/15 bg-[#12204D]/85 px-4 py-1.5 text-xs shadow-sm transition-colors hover:border-[#F59E0B]/60 hover:bg-[#172861]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.7)]" />
                  <span className="font-semibold tracking-tight text-white">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
