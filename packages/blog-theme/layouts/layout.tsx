import { Inter } from 'next/font/google';
import { Provider } from '../components/provider';
import '../styles/global.css';

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.className} dark scroll-smooth scroll-pt-[calc(var(--site-header-height)+24px)] max-md:has-[[id=article-toc-popover]]:scroll-pt-[calc(var(--site-header-height)+--spacing(10)+24px)] has-[[data-site-header]:focus-within]:scroll-pt-0 scrollbar-gutter-stable`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-fd-background text-fd-foreground">
        <a
          className="fixed top-2 left-2 z-100 -translate-y-8/5 bg-[#f0efeb] px-5 py-3.5 text-[#121214] focus:translate-y-0 print:hidden"
          href="#main"
        >
          Skip to content
        </a>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
