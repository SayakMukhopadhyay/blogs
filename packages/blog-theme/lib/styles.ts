// Literal Tailwind compositions shared by the theme's components and pages.
export const contentWidth =
  'mx-auto w-[min(var(--page-width,1220px),calc(100%-112px))] max-lg:w-[calc(100%-64px)] max-sm:w-[calc(100%-40px)]';

export const eyebrow = 'text-[9px] font-[650] leading-[1.6] tracking-[0.14em] uppercase';

export const postImageCredit =
  'absolute right-3.5 bottom-3 z-2 max-w-[calc(100%-28px)] bg-[#121214d9] px-1.75 py-1 text-[9px] leading-[1.7] wrap-anywhere max-sm:right-2 max-sm:bottom-2 max-sm:max-w-[calc(100%-16px)] max-sm:px-1.25 max-sm:py-0.75';

export const fullStop = 'text-[#d6cbb8]';

export const readLink =
  'mt-3.5 inline-flex min-h-11 items-center justify-between gap-7.5 border-b border-[#8c8981] pt-3 pb-2 text-[12px] font-[550] leading-[1.7] [&>span:last-child]:text-[19px]';

export const backLink = 'text-[12px] leading-loose text-fd-muted-foreground';

export const postMeta =
  "flex flex-wrap items-center gap-2.25 text-[11px] leading-[1.7] text-fd-muted-foreground [&>span]:before:mr-2.25 [&>span]:before:content-['·']";
