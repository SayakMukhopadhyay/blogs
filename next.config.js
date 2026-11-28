import { lstatSync, readlinkSync, realpathSync, symlinkSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createMDX } from 'fumadocs-mdx/next';
import { siteId } from './lib/profiles.ts';

const publicPath = fileURLToPath(new URL('./public', import.meta.url));
const profilePublic = realpathSync(new URL(`./content/${siteId()}/public`, import.meta.url));
const existing = lstatSync(publicPath, { throwIfNoEntry: false });

if (existing && !existing.isSymbolicLink()) {
  throw new Error('Move the old generated root public directory so Next can link the selected profile assets.');
}

if (!existing || readlinkSync(publicPath) !== profilePublic) {
  if (existing) unlinkSync(publicPath);
  symlinkSync(profilePublic, publicPath, 'junction');
}

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default withMDX(config);
