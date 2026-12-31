import { useEffect } from 'react';

interface SeoConfig {
  title: string;
  description: string;
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string, createAttrs?: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el && createAttrs) {
    const tag = createAttrs.rel ? 'link' : 'meta';
    el = document.createElement(tag);
    Object.entries(createAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function useSeo({ title, description, type = 'website', image, jsonLd }: SeoConfig) {
  useEffect(() => {
    const fullTitle = title.includes('Mimette') ? title : `${title} — Mimette`;
    document.title = fullTitle;

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteImage = image
      ? image.startsWith('http')
        ? image
        : `${window.location.origin}${image}`
      : undefined;

    setMetaTag('meta[name="description"]', 'content', description, { name: 'description' });
    setMetaTag('meta[property="og:title"]', 'content', fullTitle, { property: 'og:title' });
    setMetaTag('meta[property="og:description"]', 'content', description, { property: 'og:description' });
    setMetaTag('meta[property="og:type"]', 'content', type, { property: 'og:type' });
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl, { property: 'og:url' });
    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle, { name: 'twitter:title' });
    setMetaTag('meta[name="twitter:description"]', 'content', description, { name: 'twitter:description' });
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl, { rel: 'canonical' });

    if (absoluteImage) {
      setMetaTag('meta[property="og:image"]', 'content', absoluteImage, { property: 'og:image' });
      setMetaTag('meta[name="twitter:image"]', 'content', absoluteImage, { name: 'twitter:image' });
    }

    const existingScript = document.getElementById('mimette-route-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'mimette-route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('mimette-route-jsonld');
      if (script) {
        script.remove();
      }
    };
  }, [title, description, type, image, jsonLd]);
}
