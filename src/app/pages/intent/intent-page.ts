import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { siteConfig } from '../../data/site.config';
import { intentPageBySlug } from '../../seo/intent-pages';
import { SeoService } from '../../seo/seo.service';
import { SITE_ORIGIN } from '../../seo/site-meta';
import { buildIntentJsonLd } from '../../seo/structured-data';

@Component({
  selector: 'app-intent-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton, RouterLink],
  templateUrl: './intent-page.html',
})
export class IntentPage {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly site = siteConfig;
  readonly page = this.readPage();

  constructor() {
    this.seo.apply({
      title: this.page.title,
      description: this.page.description,
      path: this.page.path,
      robots: 'index, follow, max-image-preview:large',
      jsonLd: buildIntentJsonLd(this.page),
    });
  }

  private readPage() {
    const slug = this.route.snapshot.data['slug'];
    const page = typeof slug === 'string' ? intentPageBySlug(slug) : undefined;
    if (!page) {
      throw new Error(`Intent page missing for ${SITE_ORIGIN}`);
    }
    return page;
  }
}
