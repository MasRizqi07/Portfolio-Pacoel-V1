export interface PageMetadata {
  title: string;
  description: string;
}

export const applyPageMetadata = ({ title, description }: PageMetadata) => {
  document.title = title;

  const entries = [
    { attribute: "name", key: "description", content: description },
    { attribute: "property", key: "og:title", content: title },
    { attribute: "property", key: "og:description", content: description },
    { attribute: "name", key: "twitter:title", content: title },
    { attribute: "name", key: "twitter:description", content: description },
  ] as const;

  for (const item of entries) {
    const selector = `meta[${item.attribute}="${item.key}"]`;
    let tag = document.head.querySelector<HTMLMetaElement>(selector);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(item.attribute, item.key);
      document.head.append(tag);
    }
    tag.content = item.content;
  }
};
