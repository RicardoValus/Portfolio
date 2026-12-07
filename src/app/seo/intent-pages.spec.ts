import { HOME_DESCRIPTION, HOME_TITLE } from './site-meta';
import { INTENT_PAGES } from './intent-pages';
import { buildHomeJsonLd, buildIntentJsonLd } from './structured-data';
import { projects } from '../data/projects';

describe('páginas de intenção do portfólio', () => {
  it('should keep unique titles and descriptions inside SEO limits', () => {
    expect(HOME_TITLE.length).toBeLessThanOrEqual(60);
    expect(HOME_DESCRIPTION.length).toBeGreaterThanOrEqual(140);
    expect(HOME_DESCRIPTION.length).toBeLessThanOrEqual(160);

    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const page of INTENT_PAGES) {
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeGreaterThanOrEqual(140);
      expect(page.description.length).toBeLessThanOrEqual(160);
      expect(page.path).toBe(`/${page.slug}`);
      expect(titles.has(page.title)).toBe(false);
      expect(descriptions.has(page.description)).toBe(false);
      titles.add(page.title);
      descriptions.add(page.description);
      expect(page.examples.length).toBeGreaterThan(0);
    }
  });

  it('should build JSON-LD without invented ratings or street addresses', () => {
    const payload =
      JSON.stringify(buildHomeJsonLd()) +
      INTENT_PAGES.map((page) => JSON.stringify(buildIntentJsonLd(page))).join('');
    expect(payload).not.toContain('AggregateRating');
    expect(payload).not.toContain('streetAddress');
    expect(payload).not.toContain('"priceRange"');
    expect(projects.some((project) => project.visible)).toBe(true);
  });
});
