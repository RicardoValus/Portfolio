import { carmelus } from '../data/carmelus';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { profile, profilePhotoUrl } from '../data/profile';
import { projects, type Project } from '../data/projects';
import { siteConfig } from '../data/site.config';
import { INTENT_PAGES, type IntentPage } from './intent-pages';
import { HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE, SITE_ORIGIN } from './site-meta';

const PERSON_ID = `${SITE_ORIGIN}/#person`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const CARMELUS_ID = `${SITE_ORIGIN}/#carmelus`;

interface JsonLdNode {
  [key: string]: unknown;
}

export function absoluteUrl(path: string): string {
  if (path === '/') {
    return `${SITE_ORIGIN}/`;
  }
  return `${SITE_ORIGIN}${path}`;
}

function personNode(): JsonLdNode {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.name,
    alternateName: ['Ricardo Valus', 'Medlo Valus', 'Ricardo Medlo'],
    jobTitle: 'Desenvolvedor Angular e Ionic',
    description: profile.about[0],
    url: `${SITE_ORIGIN}/`,
    email: `mailto:${siteConfig.contactEmail}`,
    telephone: `+${siteConfig.whatsappPhone}`,
    image: [`${SITE_ORIGIN}${profilePhotoUrl}`, `${SITE_ORIGIN}/icon-512.png`],
    worksFor: {
      '@type': 'Organization',
      name: experience[0]?.company ?? 'ChatSeguro',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Turvo',
      addressRegion: 'PR',
      addressCountry: 'BR',
    },
    areaServed: [
      { '@type': 'City', name: 'Turvo' },
      { '@type': 'City', name: 'Guarapuava' },
      { '@type': 'City', name: 'Pitanga' },
      { '@type': 'State', name: 'Paraná' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    sameAs: [siteConfig.linkedin, siteConfig.github, carmelus.url],
    knowsAbout: [
      'Angular',
      'Ionic',
      'TypeScript',
      'JavaScript',
      'Capacitor',
      'Electron',
      'PHP',
      'MySQL',
      'MariaDB',
      'Firebase',
      'REST APIs',
      'Android',
      'PWA',
    ],
    knowsLanguage: ['pt-BR', 'en'],
    alumniOf: education
      .filter((entry) => entry.institution === 'UniGuairacá' || entry.institution === 'FETES')
      .map((entry) => ({
        '@type': 'EducationalOrganization',
        name: entry.institution,
      })),
  };
}

function websiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_ORIGIN}/`,
    name: siteConfig.name,
    alternateName: ['Ricardo Valus', 'Medlo Valus', 'Portfólio Ricardo Medlo Valus'],
    description: HOME_DESCRIPTION,
    inLanguage: 'pt-BR',
    publisher: { '@id': PERSON_ID },
  };
}

function graph(nodes: JsonLdNode[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

function carmelusNode(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': CARMELUS_ID,
    name: carmelus.name,
    url: carmelus.url,
    description: carmelus.lead,
    slogan: carmelus.tagline,
    logo: `${SITE_ORIGIN}${carmelus.logo.src}`,
    founder: { '@id': PERSON_ID },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Turvo',
      addressRegion: 'PR',
      addressCountry: 'BR',
    },
  };
}

export function buildHomeJsonLd(): JsonLdNode {
  const visible = projects.filter((project) => project.visible);
  return graph([
    websiteNode(),
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_ORIGIN}/#profilepage`,
      url: `${SITE_ORIGIN}/`,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      about: { '@id': PERSON_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE,
        width: 1200,
        height: 630,
      },
    },
    personNode(),
    carmelusNode(),
    {
      '@type': 'ItemList',
      '@id': `${SITE_ORIGIN}/#projetos`,
      name: 'Projetos de Ricardo Medlo Valus',
      itemListElement: visible.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.name,
        url: absoluteUrl(`/projetos/${project.id}`),
      })),
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_ORIGIN}/#especialidades`,
      name: 'Especialidades',
      itemListElement: INTENT_PAGES.map((page, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: page.h1,
        url: absoluteUrl(page.path),
      })),
    },
  ]);
}

export function buildIntentJsonLd(page: IntentPage): JsonLdNode {
  const pageUrl = absoluteUrl(page.path);
  return graph([
    websiteNode(),
    personNode(),
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      inLanguage: 'pt-BR',
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE,
        width: 1200,
        height: 630,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.h1, item: pageUrl },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: page.h1,
      description: page.lede,
      url: pageUrl,
      provider: { '@id': PERSON_ID },
      areaServed: ['Turvo', 'Guarapuava', 'Pitanga', 'Paraná', 'Brasil'],
    },
  ]);
}

export function buildProjectJsonLd(project: Project): JsonLdNode {
  const pageUrl = absoluteUrl(`/projetos/${project.id}`);
  return graph([
    websiteNode(),
    personNode(),
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${project.name} | Ricardo Medlo Valus`,
      description: project.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      inLanguage: 'pt-BR',
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}${project.screenshot}`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Projetos', item: `${SITE_ORIGIN}/#projetos` },
        { '@type': 'ListItem', position: 3, name: project.name, item: pageUrl },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${pageUrl}#app`,
      name: project.name,
      description: project.description,
      url: pageUrl,
      applicationCategory: project.category,
      operatingSystem: project.category === 'Mobile' ? 'Android, Web' : 'Web',
      author: { '@id': PERSON_ID },
      image: `${SITE_ORIGIN}${project.screenshot}`,
      sameAs: project.repoUrl ? [project.repoUrl] : undefined,
    },
  ]);
}
