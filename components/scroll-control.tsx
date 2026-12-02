'use client';

import { ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function getStickyHeaderBottom() {
  return Math.max(
    document.querySelector('[data-site-header]')?.getBoundingClientRect().bottom ?? 0,
    document.getElementById('article-toc-popover')?.getBoundingClientRect().bottom ?? 0,
  );
}

export function ScrollControl({ target, label }: { target: string; label: string }) {
  const [mode, setMode] = useState<'down' | 'up' | 'hidden'>('down');
  const modeRef = useRef(mode);

  useEffect(() => {
    let frame = 0;
    function refresh() {
      frame = 0;
      const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const cutoff = getStickyHeaderBottom();
      const destination = Math.min(
        maximum,
        (document.getElementById(target)?.getBoundingClientRect().top ?? 0) + window.scrollY - cutoff - 24,
      );
      const enter = Math.min(maximum * 0.65, Math.max(40, Math.min(window.innerHeight * 0.55, destination * 0.8)));
      const exit = Math.min(140, enter * 0.4);
      modeRef.current =
        maximum <= 4
          ? 'hidden'
          : modeRef.current === 'up'
            ? window.scrollY <= exit
              ? 'down'
              : 'up'
            : window.scrollY >= enter
              ? 'up'
              : 'down';
      setMode(modeRef.current);
    }
    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(refresh);
      }
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [target]);

  return (
    <button
      className="fixed right-6.25 bottom-6.25 z-35 grid size-12.25 cursor-pointer place-items-center rounded-full border border-[#c4c0b6] bg-[#222224ed] p-0 text-[#f3f0e7] shadow-[0_4px_20px_#0004] transition-colors duration-250 ease-in-out hover:bg-[#e1ddd4] hover:text-[#171719] motion-reduce:transition-none [[hidden]]:hidden max-sm:right-4.25 max-sm:bottom-4.25 max-sm:size-11.5 print:hidden"
      type="button"
      hidden={mode === 'hidden'}
      aria-label={mode === 'up' ? 'Back to top' : label}
      aria-controls={mode === 'up' ? 'main' : target}
      onClick={() => {
        const cutoff = getStickyHeaderBottom();
        const top =
          mode === 'up'
            ? 0
            : (document.getElementById(target)?.getBoundingClientRect().top ?? 0) + window.scrollY - cutoff - 24;
        window.scrollTo({
          top,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      }}
    >
      <ArrowDown
        aria-hidden="true"
        data-mode={mode}
        className="transition-transform duration-250 ease-in-out data-[mode=up]:rotate-180 motion-reduce:transition-none"
      />
    </button>
  );
}
