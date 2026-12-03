'use client';

import { Image } from 'fumadocs-core/framework';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useHomeLayout } from 'fumadocs-ui/layouts/home';
import { LinkItem } from 'fumadocs-ui/layouts/shared';
import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';
import { blogRoute, draftsRoute } from '@/lib/shared';

export function SiteHeader({ className, ...props }: ComponentProps<'header'>) {
  const {
    props: { nav },
    navItems,
    slots,
  } = useHomeLayout();
  const pageLinks = navItems.filter((item) => {
    return 'url' in item && item.type !== 'menu' && item.type !== 'icon';
  });
  const pathname = usePathname();
  const hasHomeHero = pathname === blogRoute || (process.env.NODE_ENV === 'development' && pathname === draftsRoute);
  const headerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const brand = brandRef.current;
    if (!header || !brand) {
      return;
    }
    const hero = document.getElementById('hero-brand');
    const heroRoot = hero?.closest<HTMLElement>('[data-home-hero]');
    let frame = 0;

    function refresh() {
      frame = 0;
      if (!header || !brand) {
        return;
      }
      const atTop = window.scrollY <= 0;
      const homeTop = hasHomeHero && atTop;
      header.dataset.scrolled = String(!atTop);
      header.dataset.homeTop = String(homeTop);

      const cutoff = header.getBoundingClientRect().bottom;
      const bounds = hero?.getBoundingClientRect();
      const visible =
        !homeTop &&
        (heroRoot?.dataset.heroCopyHidden === 'true' ||
          !bounds ||
          bounds.bottom <= cutoff ||
          bounds.top >= window.innerHeight);
      brand.dataset.visible = String(visible);
      const destination = visible ? brand : hero;
      if (destination) {
        destination.inert = false;
        destination.removeAttribute('aria-hidden');
        if ((visible ? hero : brand)?.contains(document.activeElement)) {
          destination.focus({ preventScroll: true });
        }
      }
      brand.inert = !visible;
      brand.setAttribute('aria-hidden', String(!visible));
      if (hero) {
        hero.inert = visible;
        hero.setAttribute('aria-hidden', String(visible));
      }
    }

    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(refresh);
      }
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    if (hero) {
      observer.observe(hero);
    }
    const heroVisibility = new MutationObserver(schedule);
    if (heroRoot) {
      heroVisibility.observe(heroRoot, { attributes: true, attributeFilter: ['data-hero-copy-hidden'] });
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    refresh();
    return () => {
      observer.disconnect();
      heroVisibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname, hasHomeHero]);

  return (
    <header
      {...props}
      ref={headerRef}
      data-site-header=""
      data-home-top={hasHomeHero}
      className={cn(
        'sticky top-0 z-40 flex min-h-(--site-header-height) shrink-0 items-center gap-6.25 border-b border-white/10 bg-[#121214f5] px-[max(56px,calc((100%-1600px)/2))] backdrop-blur-xl backdrop-saturate-150 supports-backdrop-filter:bg-[#121214b8] max-lg:gap-5 max-lg:px-8 max-sm:gap-2.5 max-sm:px-5 print:hidden',
        'transition-[background-color,border-color,backdrop-filter] duration-250 ease-in-out motion-reduce:transition-none',
        'data-[home-top=true]:border-transparent data-[home-top=true]:bg-transparent data-[home-top=true]:backdrop-filter-none',
        className,
      )}
    >
      <Link
        ref={brandRef}
        href={blogRoute}
        className="mr-auto inline-flex shrink-0 transition-opacity duration-250 ease-in-out data-[visible=false]:pointer-events-none data-[visible=false]:opacity-0 focus-visible:opacity-100 focus-visible:transition-none motion-reduce:transition-none"
        data-visible={!hasHomeHero}
        inert={hasHomeHero}
        aria-hidden={hasHomeHero || undefined}
        aria-label={typeof nav?.title === 'string' ? `${nav.title} home` : 'Blog home'}
      >
        <Image
          src="/images/site/logo.png"
          alt=""
          width={40}
          height={40}
          className="size-8.5 object-contain max-sm:size-6.75"
        />
      </Link>
      {pageLinks.length > 0 && (
        <nav
          aria-label="Pages"
          className="flex items-center gap-6 max-lg:gap-4.5 max-sm:gap-3.5 [&_a]:py-3.5 [&_a]:text-[12px] [&_a]:outline-offset-2 [&_a:hover]:underline max-sm:[&_a]:text-[11px]"
        >
          {pageLinks.map((item, index) => {
            return (
              <LinkItem key={index} item={item}>
                {item.text}
              </LinkItem>
            );
          })}
        </nav>
      )}
      {slots.searchTrigger && (
        <>
          <slots.searchTrigger.full hideIfDisabled className="w-60 shrink-0 rounded-full ps-2.5 max-lg:hidden" />
          <slots.searchTrigger.sm hideIfDisabled className="shrink-0 p-2 lg:hidden" />
        </>
      )}
    </header>
  );
}
