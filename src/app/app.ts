import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.bindScrollProgress());
  }

  private bindScrollProgress(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const bar = document.querySelector('.scroll-progress');
    if (!(bar instanceof HTMLElement)) {
      return;
    }

    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      bar.style.transform = 'scaleX(1)';
      return;
    }

    const update = (): void => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    update();
    document.addEventListener('scroll', update, { passive: true });
    this.destroyRef.onDestroy(() => document.removeEventListener('scroll', update));
  }
}
