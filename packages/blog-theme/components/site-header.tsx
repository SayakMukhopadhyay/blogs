'use client';

import { Image } from 'fumadocs-core/framework';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useHomeLayout } from 'fumadocs-ui/layouts/home';
import { LinkItem } from 'fumadocs-ui/layouts/shared';
import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from '../lib/cn';

export function SiteHeader({ className, ...props }: ComponentProps<'header'>) {
  const {
    props: { nav },
    navItems,
    slots,
  } = useHomeLayout();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const brand = brandRef.current;
    if (!header || !brand) return;
    const hero = document.getElementById('hero-brand');
    let frame = 0;

    function refresh() {
      frame = 0;
      if (!header || !brand) return;
      const cutoff = header.getBoundingClientRect().bottom;
      const bounds = hero?.getBoundingClientRect();
      const visible = !bounds || bounds.bottom <= cutoff || bounds.top >= window.innerHeight;
      brand.dataset.visible = String(visible);
      const destination = visible ? brand : hero;
      if (destination) {
        destination.inert = false;
        destination.removeAttribute('aria-hidden');
        if ((visible ? hero : brand)?.contains(document.activeElement)) destination.focus({ preventScroll: true });
      }
      brand.inert = !visible;
      brand.setAttribute('aria-hidden', String(!visible));
      if (hero) {
        hero.inert = visible;
        hero.setAttribute('aria-hidden', String(visible));
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(refresh);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    if (hero) observer.observe(hero);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    refresh();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return (
    <header
      {...props}
      ref={headerRef}
      data-site-header=""
      className={cn(
        'sticky top-0 z-40 flex min-h-(--site-header-height) shrink-0 items-center gap-6.25 border-b border-fd-border bg-[#121214f5] px-[max(56px,calc((100%-1600px)/2))] backdrop-blur-md max-lg:gap-5 max-lg:px-8 max-sm:px-5 max-sm:gap-2.5 print:hidden',
        className,
      )}
    >
      <Link
        ref={brandRef}
        href="/"
        className="mr-auto inline-flex min-w-0 items-center gap-2.75 text-[17px] font-[550] tracking-[-0.04em] data-[visible=false]:invisible data-[visible=false]:pointer-events-none max-sm:gap-2 max-sm:text-[14px]"
        data-visible={pathname !== '/'}
        aria-label={typeof nav?.title === 'string' ? `${nav.title} home` : 'Blog home'}
      >
        <Image
          src="/images/site/logo.png"
          alt=""
          width={40}
          height={40}
          className="size-8.5 shrink-0 object-contain max-sm:size-6.75"
        />
        <span className="hidden sm:block">{typeof nav?.title === 'function' ? null : nav?.title}</span>
      </Link>
      <nav
        aria-label="Blog navigation"
        className="flex items-center gap-6 max-lg:gap-4.5 max-sm:gap-3.5 [&_a]:py-3.5 [&_a]:text-[12px] [&_a:hover]:underline max-sm:[&_a]:text-[11px]"
      >
        {navItems.map((item, index) =>
          'url' in item && item.type !== 'menu' && item.type !== 'icon' ? (
            <LinkItem key={index} item={item}>
              {item.text}
            </LinkItem>
          ) : null,
        )}
      </nav>
      {nav?.children}
      {slots.searchTrigger && <slots.searchTrigger.sm hideIfDisabled className="min-h-11 min-w-9 shrink-0" />}
    </header>
  );
}
