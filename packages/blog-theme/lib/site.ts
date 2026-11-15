export interface BlogSite {
  name: string;
  description: string;
  url: string;
  logo: string;
  pages: {
    title: string;
    url: string;
  }[];
  cover: {
    src: string;
    alt: string;
  };
}
