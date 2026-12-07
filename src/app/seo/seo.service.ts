import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE, SITE_ORIGIN } from './site-meta';
import { buildHomeJsonLd } from './structured-data';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  robots: string;
  image?: string;
  jsonLd: unknown | null;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  applyHome(): void {
    this.apply({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      path: '/',
      robots: 'index, follow, max-image-preview:large',
      jsonLd: buildHomeJsonLd(),
    });
  }

  apply(page: PageMeta): void {
    const url = page.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${page.path}`;
    const image = page.image ?? OG_IMAGE;
    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: page.robots });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.upsertLink('canonical', url);
    this.upsertAlternate('pt-BR', url);
    this.upsertAlternate('x-default', url);
    this.meta.removeTag('name="keywords"');
    this.setJsonLd(page.jsonLd);
  }

  private upsertLink(rel: string, href: string): void {
    const selector = `link[rel="${rel}"]`;
    let link = this.document.head.querySelector(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private upsertAlternate(hreflang: string, href: string): void {
    const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
    let link = this.document.head.querySelector(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(data: unknown | null): void {
    const existing = this.document.getElementById('seo-jsonld');
    if (!data) {
      existing?.remove();
      return;
    }
    const script = existing ?? this.document.createElement('script');
    script.id = 'seo-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(data);
    if (!existing) {
      this.document.head.appendChild(script);
    }
  }
}
