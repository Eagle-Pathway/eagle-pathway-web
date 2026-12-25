'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, Send, X } from 'lucide-react';
import { nav, site } from '@/app/content/site';

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex shrink-0 items-center">
            <Image
              src="/brand/logo-light-no-global.svg"
              alt="Eagle Pathway"
              width={116}
              height={46}
              className="h-8 w-auto object-contain transition-opacity group-hover:opacity-80"
              priority
              unoptimized
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = !item.external && isActive(item.href);

              const content = (
                <span
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13.5px] tracking-[-0.01em] transition-all ${
                    active
                      ? 'bg-[#EEF4FF] font-semibold text-[#1A2B5F] ring-1 ring-[#1D4ED8]/20'
                      : 'font-medium text-slate-600 hover:bg-slate-100/80 hover:text-[#0B1535]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.external && <ArrowUpRight className="h-3 w-3 text-[#E8920A]" />}
                </span>
              );

              return item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                >
                  {content}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href="https://forms.gle/Fpcrq4bimki647M16"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0F1D45] to-[#1D4ED8] px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] text-white shadow-sm transition-all hover:brightness-110 active:translate-y-px sm:inline-flex"
            >
              <span>Book 2027 Intake</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FBBF24]" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1535] lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto border-t border-slate-200 bg-white p-5 lg:hidden"
          >
            <div className="mx-auto flex max-w-lg flex-col divide-y divide-slate-200/80 rounded-2xl border border-slate-200 bg-white">
              {nav.map((item, idx) => {
                const active = !item.external && isActive(item.href);
                const row = (
                  <div
                    className={`flex items-center justify-between px-4 py-3.5 ${
                      active ? 'bg-[#EEF4FF] font-semibold text-[#1A2B5F]' : 'text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#E8920A]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px]">{item.label}</span>
                    </div>
                    {item.external && <ArrowUpRight className="h-4 w-4 text-[#E8920A]" />}
                  </div>
                );

                return item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    {row}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                    {row}
                  </Link>
                );
              })}
            </div>

            <div className="mx-auto mt-4 grid max-w-lg gap-2.5">
              <a
                href="https://forms.gle/Fpcrq4bimki647M16"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0F1D45] to-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Book 2027 Intake Package</span>
                <ArrowUpRight className="h-4 w-4 text-[#FBBF24]" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${site.tutoring.phone1}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-[#0B1535]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <span>{site.tutoring.phone1Display}</span>
                </a>
                <a
                  href={site.tutoring.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-[#0B1535]"
                >
                  <Send className="h-3.5 w-3.5 text-[#E8920A]" />
                  <span>Tutoring TG</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
