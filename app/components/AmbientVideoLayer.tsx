'use client';

import { useEffect, useRef } from 'react';

export default function AmbientVideoLayer({
  opacityClass = 'opacity-90',
  scrimClass = 'from-[#060D21]/45 via-[#060D21]/25 to-[#060D21]/75',
}: {
  opacityClass?: string;
  scrimClass?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/eagle-pathway-bg-poster.jpg"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${opacityClass}`}
      >
        <source src="/videos/eagle-pathway-bg.webm" type="video/webm" />
        <source src="/videos/eagle-pathway-bg.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${scrimClass}`}
      />
    </>
  );
}
