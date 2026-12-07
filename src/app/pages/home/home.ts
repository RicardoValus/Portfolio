import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { About } from '../../components/about/about';
import { Carmelus } from '../../components/carmelus/carmelus';
import { Contact } from '../../components/contact/contact';
import { Education } from '../../components/education/education';
import { Experience } from '../../components/experience/experience';
import { Hero } from '../../components/hero/hero';
import { Library } from '../../components/library/library';
import { Metrics } from '../../components/metrics/metrics';
import { Projects } from '../../components/projects/projects';
import { Stack } from '../../components/stack/stack';
import { SeoService } from '../../seo/seo.service';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Hero,
    Metrics,
    About,
    Carmelus,
    Experience,
    Projects,
    Stack,
    Education,
    Library,
    Contact,
  ],
  templateUrl: './home.html',
})
export class Home {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.applyHome();
  }
}
