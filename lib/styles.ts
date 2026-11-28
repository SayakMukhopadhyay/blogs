// Literal Tailwind compositions shared by the theme's components and pages.
export const contentWidth =
  'mx-auto w-[min(var(--page-width,1220px),calc(100%-112px))] max-lg:w-[calc(100%-64px)] max-sm:w-[calc(100%-40px)]';

export const wideContentWidth = `${contentWidth} [--page-width:1600px]`;

export const heroCopyColumn = 'w-1/2 max-sm:w-full';

export const heroContentOverlap = 'mt-[calc(-590px*(91.5/83-1))] max-lg:mt-0';

export const heroFrame =
  'relative z-0 -mt-(--site-header-height) flex min-h-[calc(590px+var(--cover-overlap)+var(--site-header-height))] items-center overflow-hidden pt-(--site-header-height) pb-(--cover-overlap) max-lg:min-h-[calc(540px+var(--site-header-height))] max-sm:min-h-[calc(620px+var(--site-header-height))] print:mt-0!';

export const heroImageCredit =
  'absolute right-9.5 bottom-[calc(20px+var(--cover-overlap))] z-2 max-w-[calc(100%-76px)] bg-[#121214e6] px-2.5 py-1.5 text-[11px] leading-[1.7] wrap-anywhere max-sm:right-5 max-sm:bottom-3.25 max-sm:max-w-[calc(100%-40px)] max-sm:text-[10px]';

export const eyebrow = 'text-[9px] font-[650] leading-[1.6] tracking-[0.14em] uppercase';

export const postImageCredit =
  'absolute right-3.5 bottom-3 z-2 max-w-[calc(100%-28px)] bg-[#121214d9] px-1.75 py-1 text-[9px] leading-[1.7] wrap-anywhere max-sm:right-2 max-sm:bottom-2 max-sm:max-w-[calc(100%-16px)] max-sm:px-1.25 max-sm:py-0.75';

export const fullStop = 'text-[#d6cbb8]';

export const articleRailPane =
  'sticky top-[calc(var(--site-header-height)+24px)] max-h-[calc(100svh-var(--site-header-height)-44px)] overflow-y-auto pt-1.75 pb-4.5 [scrollbar-color:#74716b_transparent] scrollbar-thin scroll-py-3.5 max-md:static max-md:max-h-none max-md:overflow-visible max-md:p-0';

export const postMeta =
  "flex flex-wrap items-center gap-2.25 text-[11px] leading-[1.7] text-fd-muted-foreground [&>*+*]:before:content-['·'] [&>time]:before:mr-2.25";
