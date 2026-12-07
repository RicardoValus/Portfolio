import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { SeoService } from '../../seo/seo.service';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton],
  templateUrl: './not-found.html',
})
export class NotFound {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.apply({
      title: 'Página não encontrada | Ricardo Medlo Valus',
      description: 'Esse endereço não existe no portfólio de Ricardo Medlo Valus.',
      path: '/pagina-nao-encontrada',
      robots: 'noindex, nofollow',
      jsonLd: null,
    });
  }
}
