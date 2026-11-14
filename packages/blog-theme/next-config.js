import { createMDX } from 'fumadocs-mdx/next';

export function defineBlogConfig() {
  return createMDX()({
    output: 'export',
    images: { unoptimized: true },
    transpilePackages: ['@sayakm/blog-theme'],
    reactStrictMode: true,
  });
}
