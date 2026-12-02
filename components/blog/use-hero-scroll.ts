'use client';

import { useLayoutEffect, useRef, type RefObject } from 'react';

export function useHeroScroll(
  heroRef: RefObject<HTMLElement | null>,
  targetSelector: string,
  copyRef?: RefObject<HTMLElement | null>,
) {
  const initialization = useRef<{ hero: HTMLElement; canEnhance: boolean } | null>(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const copy = copyRef?.current;
    if (!hero || (copyRef && !copy)) {
      return;
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previous = initialization.current;
    const state =
      previous?.hero === hero
        ? previous
        : {
            hero,
            canEnhance:
              window.scrollY <= 0 ||
              [hero.querySelector('.hero-backdrop'), copy]
                .filter((element): element is Element => {
                  return element != null;
                })
                .every((element) => {
                  return window.getComputedStyle(element).visibility === 'hidden';
                }),
          };
    initialization.current = state;
    let frame = 0;
    let needsMeasure = true;
    let boundaries: { cover: number; copy?: number } | undefined;
    const focusTargets = Array.from(copy?.querySelectorAll('a[href], button') ?? [], (element) => {
      return {
        element,
        tabIndex: element.getAttribute('tabindex'),
      };
    });

    function restoreFocusTargets() {
      for (const { element, tabIndex } of focusTargets) {
        if (tabIndex === null) {
          element.removeAttribute('tabindex');
        } else {
          element.setAttribute('tabindex', tabIndex);
        }
      }
    }

    function reset() {
      delete hero!.dataset.heroMotion;
      delete hero!.dataset.heroCopyHidden;
      restoreFocusTargets();
      boundaries = undefined;
    }

    function fallback() {
      state.canEnhance = false;
      reset();
    }

    function update() {
      frame = 0;
      // Once the static fallback has painted, wait for the top before pinning it.
      if (motion.matches || (!state.canEnhance && window.scrollY > 0)) {
        fallback();
        return;
      }
      if (!state.canEnhance) {
        state.canEnhance = true;
        needsMeasure = true;
      }
      if (needsMeasure) {
        needsMeasure = false;
        // Read natural document coordinates before fixing either visual layer.
        delete hero!.dataset.heroMotion;
        const target = document.querySelector(targetSelector);
        const header = document.querySelector('[data-site-header]');
        if (!target || !header) {
          fallback();
          return;
        }
        const rect = hero!.getBoundingClientRect();
        const firstTop = target.getBoundingClientRect().top + window.scrollY;
        const copyRect = copy?.getBoundingClientRect();
        const copyBottom = copy
          ? Math.max(
              ...Array.from(copy.children, (child) => {
                return child.getBoundingClientRect().bottom + window.scrollY;
              }),
            )
          : undefined;
        if (
          !rect.width ||
          !rect.height ||
          (copyBottom !== undefined && (!Number.isFinite(copyBottom) || copyBottom > window.innerHeight))
        ) {
          fallback();
          return;
        }
        const coverEnd = Math.max(2, firstTop - header.getBoundingClientRect().bottom);
        boundaries = {
          cover: coverEnd,
          copy:
            copyBottom === undefined ? undefined : Math.min(coverEnd - 1, Math.max(1, (firstTop - copyBottom) * 1.5)),
        };
        hero!.style.setProperty('--hero-top', `${rect.top + window.scrollY}px`);
        hero!.style.setProperty('--hero-left', `${rect.left}px`);
        hero!.style.setProperty('--hero-width', `${rect.width}px`);
        hero!.style.setProperty('--hero-height', `${rect.height}px`);
        if (copyRect) {
          hero!.style.setProperty('--hero-copy-top', `${copyRect.top + window.scrollY}px`);
          hero!.style.setProperty('--hero-copy-left', `${copyRect.left}px`);
          hero!.style.setProperty('--hero-copy-width', `${copyRect.width}px`);
          hero!.style.setProperty('--hero-copy-height', `${copyRect.height}px`);
        }
        hero!.dataset.heroMotion = 'true';
      }
      if (!boundaries) {
        return;
      }
      const opacity = (end: number) => {
        const progress = Math.min(1, Math.max(0, window.scrollY / end));
        return 1 - progress * progress * (3 - 2 * progress);
      };
      hero!.style.setProperty('--hero-cover-opacity', String(opacity(boundaries.cover)));
      if (boundaries.copy !== undefined) {
        const copyOpacity = opacity(boundaries.copy);
        hero!.style.setProperty('--hero-copy-opacity', String(copyOpacity));
        const copyHidden = String(copyOpacity === 0);
        if (hero!.dataset.heroCopyHidden !== copyHidden) {
          hero!.dataset.heroCopyHidden = copyHidden;
          if (copyOpacity === 0) {
            for (const { element } of focusTargets) {
              element.setAttribute('tabindex', '-1');
            }
          } else {
            restoreFocusTargets();
          }
        }
      }
    }

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }
    function measure() {
      needsMeasure = true;
      schedule();
    }

    const observer = new ResizeObserver(measure);
    [
      hero,
      ...(copy ? [copy, ...copy.children] : []),
      document.body,
      document.querySelector(targetSelector),
      document.querySelector('[data-site-header]'),
    ]
      .filter((element): element is Element => {
        return element !== null;
      })
      .forEach((element) => {
        return observer.observe(element);
      });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    document.fonts.addEventListener('loadingdone', measure);
    // Resolve restored scroll coordinates before revealing either visual layer.
    update();
    hero.dataset.heroReady = 'true';

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
      document.fonts.removeEventListener('loadingdone', measure);
      reset();
    };
  }, [heroRef, copyRef, targetSelector]);
}
