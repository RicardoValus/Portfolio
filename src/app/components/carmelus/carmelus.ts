import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { carmelus } from '../../data/carmelus';
import { Reveal } from '../../reveal';

@Component({
  selector: 'app-carmelus',
  imports: [NgOptimizedImage, MatButton, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './carmelus.html',
})
export class Carmelus {
  protected readonly company = carmelus;
}
