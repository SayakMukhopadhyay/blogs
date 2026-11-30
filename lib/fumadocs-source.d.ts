// Dev points this import at the selected profile's generated Fumadocs index.
declare module '@/.source/server' {
  type Config = typeof import('../source.config');
  const builder: import('fumadocs-mdx/runtime/server').ServerCreate<Config>;

  const blog: Awaited<ReturnType<typeof builder.doc<'blog'>>>;
  const pages: Awaited<ReturnType<typeof builder.doc<'pages'>>>;

  export { blog, pages };
}
