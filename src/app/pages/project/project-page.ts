import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectBadge } from '../../components/project-badge/project-badge';
import { StackChip } from '../../components/stack-chip/stack-chip';
import {
  availableScreenshots,
  projectBadges,
  projectLinks,
  projects,
  shotHeight,
  shotWidth,
} from '../../data/projects';
import { siteConfig } from '../../data/site.config';
import { INTENT_PAGES } from '../../seo/intent-pages';
import { SeoService } from '../../seo/seo.service';
import { SITE_ORIGIN } from '../../seo/site-meta';
import { buildProjectJsonLd } from '../../seo/structured-data';

@Component({
  selector: 'app-project-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, MatButton, RouterLink, ProjectBadge, StackChip],
  templateUrl: './project-page.html',
})
export class ProjectPage {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly site = siteConfig;
  readonly project = this.readProject();
  readonly badges = projectBadges(this.project);
  readonly links = projectLinks(this.project);
  readonly showScreenshot = availableScreenshots.has(this.project.id);
  readonly shotWidth = shotWidth;
  readonly shotHeight = shotHeight;
  readonly relatedIntents = INTENT_PAGES.filter((page) =>
    page.examples.some((example) => example.href === `/projetos/${this.project.id}`),
  ).slice(0, 3);

  constructor() {
    const path = `/projetos/${this.project.id}`;
    this.seo.apply({
      title: `${this.project.name} | Ricardo Medlo Valus`,
      description: this.project.description.slice(0, 160),
      path,
      robots: 'index, follow, max-image-preview:large',
      image: `${SITE_ORIGIN}${this.project.screenshot}`,
      jsonLd: buildProjectJsonLd(this.project),
    });
  }

  private readProject() {
    const id = this.route.snapshot.data['projectId'];
    const project =
      typeof id === 'string' ? projects.find((entry) => entry.id === id && entry.visible) : undefined;
    if (!project) {
      throw new Error('Project page missing.');
    }
    return project;
  }
}
