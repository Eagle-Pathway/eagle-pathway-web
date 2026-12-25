interface Step {
  num: string;
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: Step[];
}

const phaseColors = [
  { badge: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]/20', bar: 'bg-[#1D4ED8]', num: 'text-[#1D4ED8]' },
  { badge: 'bg-[#FFFBEB] text-[#D97706] border-[#F59E0B]/25', bar: 'bg-[#F59E0B]', num: 'text-[#D97706]' },
  { badge: 'bg-[#ECFDF5] text-[#059669] border-[#059669]/20', bar: 'bg-[#059669]', num: 'text-[#059669]' },
  { badge: 'bg-[#F1F5F9] text-[#0B1535] border-[#0B1535]/20', bar: 'bg-[#0B1535]', num: 'text-[#0B1535]' },
];

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => {
        const theme = phaseColors[i % phaseColors.length];
        return (
          <div
            key={step.num}
            className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-md"
          >
            <div className={`absolute inset-x-0 top-0 h-1 ${theme.bar}`} />
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pt-1 pb-3">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${theme.badge}`}
              >
                Phase
              </span>
              <span className={`font-mono text-sm font-bold tabular-nums ${theme.num}`}>
                {step.num}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0B1535] transition-colors group-hover:text-[#1D4ED8]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.description}</p>
          </div>
        );
      })}
    </div>
  );
}
