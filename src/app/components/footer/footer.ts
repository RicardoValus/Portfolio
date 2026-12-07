import { ChangeDetectionStrategy, Component } from '@angular/core';
import { siteConfig } from '../../data/site.config';
import { INTENT_PAGES } from '../../seo/intent-pages';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = siteConfig;
  protected readonly year = new Date().getFullYear();
  protected readonly intentPages = INTENT_PAGES;
}
