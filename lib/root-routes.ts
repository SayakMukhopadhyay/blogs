interface RootRouteSource {
  label: string;
  pages: readonly { slugs: readonly string[] }[];
}

/** Combine content routes and validate their single-segment shape before static export. */
export function generateRootStaticParams(sources: RootRouteSource[]): { slug: string }[] {
  const params: { slug: string }[] = [];

  for (const { label, pages } of sources) {
    for (const { slugs } of pages) {
      const slug = slugs[0];
      if (slugs.length !== 1 || !slug || slug === '.' || slug === '..' || /[\\/?#]/.test(slug)) {
        throw new Error(`${label} must use a single root slug, received "${slugs.join('/')}".`);
      }

      params.push({ slug });
    }
  }

  return params;
}
