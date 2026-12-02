import { remarkHeading } from 'fumadocs-core/mdx-plugins/remark-heading';
import type { Root as HastRoot } from 'hast';
import { toHtml } from 'hast-util-to-html';
import type { Root as MdastRoot } from 'mdast';
import remarkDirective from 'remark-directive';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { rehypeImageCaptions } from '@/lib/rehype-image-captions';

function remarkRSSCallouts() {
  return (tree: MdastRoot) => {
    visit(tree, 'containerDirective', (node) => {
      node.data = { ...node.data, hName: 'blockquote' };
      const label = node.children.find((child) => {
        return child.type === 'paragraph' && child.data?.directiveLabel;
      });
      if (label?.type === 'paragraph') {
        label.children = [{ type: 'strong', children: label.children }];
      }
    });
  };
}

function rehypeAbsoluteURLs(articleUrl: string) {
  return (tree: HastRoot) => {
    visit(tree, 'element', (node) => {
      for (const property of ['href', 'src']) {
        const value = node.properties[property];
        if (typeof value === 'string') {
          node.properties[property] = new URL(value, articleUrl).href;
        }
      }
    });
  };
}

export async function renderRSSContent(markdown: string, articleUrl: string): Promise<string> {
  const processor = unified()
    .use(remarkParse)
    .use(remarkDirective)
    .use(remarkRSSCallouts)
    .use(remarkHeading, { generateToc: false })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeImageCaptions)
    .use(rehypeAbsoluteURLs, articleUrl);

  const tree = await processor.run(processor.parse(markdown));
  return toHtml(tree, { allowDangerousHtml: true });
}
