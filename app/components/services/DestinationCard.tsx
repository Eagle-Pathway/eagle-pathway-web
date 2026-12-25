import {
  ArrowUpRight,
  Building2,
  Compass,
  Globe2,
  Landmark,
  Laptop,
  Plane,
  type LucideIcon,
} from 'lucide-react';

export type DestinationRegion = 'eu' | 'na' | 'asia' | 'me' | 'oc' | 'online';

const REGION_CONFIG: Record<DestinationRegion, { icon: LucideIcon; label: string }> = {
  eu: { icon: Landmark, label: 'EU' },
  na: { icon: Compass, label: 'US/CA' },
  asia: { icon: Globe2, label: 'ASIA' },
  me: { icon: Building2, label: 'MENA' },
  oc: { icon: Plane, label: 'AU/NZ' },
  online: { icon: Laptop, label: 'GLOBAL' },
};

interface DestinationCardProps {
  country: string;
  region: DestinationRegion;
  description: string;
  link?: string;
}

export default function DestinationCard({
  country,
  region,
  description,
  link = 'https://forms.gle/NL2oB6mHHUscnZo9A',
}: DestinationCardProps) {
  const { icon: RegionIcon, label } = REGION_CONFIG[region];

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/40 hover:shadow-[0_18px_36px_-18px_rgba(29,78,216,0.22)]"
    >
      <div className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#1D4ED8]/6 blur-2xl transition-opacity group-hover:bg-[#F59E0B]/15" />

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] text-[#1D4ED8] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#1D4ED8]/30 group-hover:bg-[#1D4ED8] group-hover:text-white"
              aria-hidden
            >
              <RegionIcon className="h-5 w-5" />
            </span>
            <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#0F1D45] uppercase">
              {label}
            </span>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8] transition-all group-hover:bg-[#1D4ED8] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
        <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0B1535] transition-colors group-hover:text-[#1D4ED8]">
          {country}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
          Explore Pathways
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#D97706]">2027 Intake</span>
      </div>
    </a>
  );
}
