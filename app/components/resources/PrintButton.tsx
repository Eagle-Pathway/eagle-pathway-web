'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/20 print:hidden"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Print / Save PDF</span>
    </button>
  );
}
