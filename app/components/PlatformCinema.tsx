'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Film, Pause, Play } from 'lucide-react';
import { site } from '@/app/content/site';

const chapters = [
  { label: '01 Overview', time: 0.6 },
  { label: '02 Tutoring', time: 4.2 },
  { label: '03 2027 Intake', time: 8.2 },
  { label: '04 Results', time: 12.2 },
];

export default function PlatformCinema() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;

    const tryPlay = () => {
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    };

    tryPlay();

    if (typeof IntersectionObserver !== 'undefined') {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting && v.paused) {
            tryPlay();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(v);
      return () => obs.disconnect();
    }
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const jumpTo = (time: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.currentTime = time;
    v.play().catch(() => {});
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/20 bg-[#050A19]/90 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md">
      {/* Compact Header & Chapter Jump Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-white/[0.04] px-4 py-3">
        <div className="flex items-center gap-2">
          <Film className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" />
          <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#7DD3FC] uppercase">
            Inside Eagle Pathway · Feature Walkthrough
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {chapters.map((ch) => (
            <button
              key={ch.label}
              type="button"
              onClick={() => jumpTo(ch.time)}
              className="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 font-mono text-[10px] font-semibold text-blue-100 transition-colors hover:border-[#38BDF8]/60 hover:bg-[#1D4ED8] hover:text-white"
            >
              {ch.label}
            </button>
          ))}
        </div>
      </div>

      {/* 16:9 Live Autoplay Cinema Player */}
      <div className="relative aspect-video w-full bg-[#050A19]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/eagle-pathway-showcase-poster.jpg"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onClick={togglePlay}
          className="h-full w-full cursor-pointer object-cover"
        >
          <source src="/videos/eagle-pathway-showcase.webm" type="video/webm" />
          <source src="/videos/eagle-pathway-showcase.mp4" type="video/mp4" />
        </video>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
          className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#060D21]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#1D4ED8]"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{isPlaying ? 'Pause' : 'Play Film'}</span>
        </button>
      </div>

      {/* Clean Bottom Portal Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-4 py-2.5 text-[11px] text-blue-200/80">
        <span>Tutoring · 2027 Scholarships · Web &amp; Mobile App</span>
        <a
          href={site.portal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#FBBF24] hover:underline"
        >
          <span>web.eaglespathway.com</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
