import { Routes } from '@angular/router';
import { projects } from './data/projects';
import { INTENT_PAGES } from './seo/intent-pages';

const visibleProjects = projects.filter((project) => project.visible);

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((module) => module.Home),
  },
  ...INTENT_PAGES.map((page) => ({
    path: page.slug,
    data: { slug: page.slug },
    loadComponent: () => import('./pages/intent/intent-page').then((module) => module.IntentPage),
  })),
  ...visibleProjects.map((project) => ({
    path: `projetos/${project.id}`,
    data: { projectId: project.id },
    loadComponent: () =>
      import('./pages/project/project-page').then((module) => module.ProjectPage),
  })),
  {
    path: 'pagina-nao-encontrada',
    loadComponent: () => import('./pages/not-found/not-found').then((module) => module.NotFound),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((module) => module.NotFound),
  },
];
