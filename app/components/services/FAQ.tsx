'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQProps {
  questions: {
    question: string;
    answer: string;
  }[];
}

export default function FAQ({ questions }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {questions.map((q, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
              isOpen
                ? 'border-[#1D4ED8]/35 shadow-[0_12px_30px_-16px_rgba(29,78,216,0.25)]'
                : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums transition-colors ${
                    isOpen
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={`text-base font-semibold transition-colors ${
                    isOpen ? 'text-[#0B1535]' : 'text-[#1E293B]'
                  }`}
                >
                  {q.question}
                </span>
              </div>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? 'border-[#1D4ED8]/25 bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1535]'
                }`}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-[#F1F5F9] bg-[#F8FAFC]/60 px-6 py-4 pl-16 text-sm leading-relaxed text-[#475569]">
                {q.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
