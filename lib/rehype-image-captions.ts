interface Node {
  type: string;
  tagName?: string;
  name?: string | null;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
}

function contentChildren(node: Node) {
  return node.children?.filter((child) => {
    return child.type !== 'text' || child.value?.trim();
  });
}

function isImage(node: Node) {
  return (
    (node.type === 'element' && node.tagName === 'img') ||
    ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && node.name === 'img')
  );
}

export function rehypeImageCaptions() {
  return function transform(tree: Node) {
    function visit(parent: Node) {
      const siblings = parent.children;
      if (!siblings) {
        return;
      }

      for (let index = 0; index < siblings.length; index++) {
        const paragraph = siblings[index];
        const imageChildren = contentChildren(paragraph);
        if (
          paragraph.type !== 'element' ||
          paragraph.tagName !== 'p' ||
          imageChildren?.length !== 1 ||
          !isImage(imageChildren[0])
        ) {
          visit(paragraph);
          continue;
        }

        let captionIndex = index + 1;
        while (siblings[captionIndex]?.type === 'text' && !siblings[captionIndex].value?.trim()) {
          captionIndex++;
        }
        const caption = siblings[captionIndex];
        const captionChildren = caption && contentChildren(caption);
        if (
          caption?.type !== 'element' ||
          caption.tagName !== 'p' ||
          captionChildren?.length !== 1 ||
          captionChildren[0].tagName !== 'em'
        ) {
          continue;
        }

        siblings.splice(index, captionIndex - index + 1, {
          type: 'element',
          tagName: 'figure',
          properties: { 'data-image-caption': true },
          children: [
            imageChildren[0],
            { type: 'element', tagName: 'figcaption', properties: {}, children: caption.children },
          ],
        });
      }
    }

    visit(tree);
  };
}
