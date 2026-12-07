import { projects } from '../data/projects';
import { profile } from '../data/profile';

export interface IntentExample {
  name: string;
  text: string;
  href: string;
}

export interface IntentPage {
  slug: string;
  path: string;
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lede: string;
  audience: string;
  delivers: readonly string[];
  examples: readonly IntentExample[];
  related: readonly { label: string; href: string }[];
}

function projectExample(id: string): IntentExample | null {
  const project = projects.find((entry) => entry.id === id && entry.visible);
  if (!project) {
    return null;
  }
  return {
    name: project.name,
    text: project.description,
    href: `/projetos/${project.id}`,
  };
}

function examples(...ids: string[]): IntentExample[] {
  return ids
    .map((id) => projectExample(id))
    .filter((item): item is IntentExample => item !== null);
}

export const INTENT_PAGES: readonly IntentPage[] = [
  {
    slug: 'desenvolvedor-angular',
    path: '/desenvolvedor-angular',
    linkLabel: 'Desenvolvedor Angular',
    title: 'Desenvolvedor Angular em Turvo | Ricardo Medlo Valus',
    description:
      'Desenvolvedor Angular em Turvo/PR: interfaces web, TypeScript e integração com APIs. Atendimento em Guarapuava, Pitanga e remoto no Brasil todo.',
    h1: 'Desenvolvedor Angular',
    eyebrow: 'Angular · TypeScript · Turvo/PR',
    lede: `${profile.valueProp} Base em ${profile.location}, na região de Guarapuava e Pitanga.`,
    audience:
      'Para quem precisa de interface web em Angular, com TypeScript, e integração com APIs ou Firebase, sem inventar um stack paralelo.',
    delivers: [
      'Interfaces web com Angular e TypeScript.',
      'Integração com APIs REST, Firebase e recursos do produto.',
      'Projetos no ar e código público quando o repositório existe.',
    ],
    examples: examples('resenha', 'meet-seguro', 'todo-app', 'correria'),
    related: [
      { label: 'Desenvolvedor Ionic', href: '/desenvolvedor-ionic' },
      { label: 'Desenvolvimento web e APIs', href: '/desenvolvimento-web' },
      { label: 'Aplicativos mobile', href: '/aplicativos-mobile' },
    ],
  },
  {
    slug: 'desenvolvedor-ionic',
    path: '/desenvolvedor-ionic',
    linkLabel: 'Desenvolvedor Ionic',
    title: 'Desenvolvedor Ionic em Turvo | Ricardo Medlo Valus',
    description:
      'Desenvolvedor Ionic e Capacitor em Turvo/PR: apps para Android, web e desktop. Atendimento em Guarapuava, Pitanga e remoto em todo o Brasil.',
    h1: 'Desenvolvedor Ionic',
    eyebrow: 'Ionic · Capacitor · Turvo/PR',
    lede: 'Aplicativos com Ionic e Capacitor, da tela aos recursos nativos. Base em Turvo, Paraná, na região de Guarapuava e Pitanga.',
    audience:
      'Para quem precisa de app Android, PWA ou desktop partindo de Ionic/Angular, com a mesma base de código quando o escopo pedir.',
    delivers: [
      'Apps com Ionic, Angular e Capacitor.',
      'Recursos nativos e plugins quando a rotina do aparelho exige.',
      'Publicação web, Android ou desktop, conforme o projeto.',
    ],
    examples: examples('correria', 'rango', 'garimpo', 'rockers', 'grana'),
    related: [
      { label: 'Aplicativos mobile', href: '/aplicativos-mobile' },
      { label: 'Desenvolvedor Angular', href: '/desenvolvedor-angular' },
      { label: 'Desenvolvimento web e APIs', href: '/desenvolvimento-web' },
    ],
  },
  {
    slug: 'aplicativos-mobile',
    path: '/aplicativos-mobile',
    linkLabel: 'Aplicativos mobile',
    title: 'Aplicativos mobile | Ricardo Medlo Valus',
    description:
      'Aplicativos mobile com Ionic, Capacitor e Angular. Portfólio em Turvo/PR, com atendimento em Guarapuava, Pitanga e de forma remota no Brasil.',
    h1: 'Aplicativos mobile',
    eyebrow: 'Mobile · Ionic · Capacitor',
    lede: 'Apps para a rotina no celular, com Ionic e Capacitor. Alguns também rodam na web e no desktop, quando o projeto pede.',
    audience:
      'Para quem precisa levar agenda, pedido, preço ou outra rotina para o Android, com ou sem modo offline.',
    delivers: [
      'App mobile com Ionic e Capacitor.',
      'Offline-first ou PWA, quando o projeto exige uso sem rede estável.',
      'Stack e links reais de cada app na página do projeto.',
    ],
    examples: examples('correria', 'rango', 'garimpo', 'grana', 'rockers'),
    related: [
      { label: 'Desenvolvedor Ionic', href: '/desenvolvedor-ionic' },
      { label: 'Desenvolvedor Angular', href: '/desenvolvedor-angular' },
      { label: 'Projetos no portfólio', href: '/#projetos' },
    ],
  },
  {
    slug: 'desenvolvimento-web',
    path: '/desenvolvimento-web',
    linkLabel: 'Desenvolvimento web',
    title: 'Desenvolvimento web e APIs | Ricardo Medlo Valus',
    description:
      'Desenvolvimento web e APIs com Angular, PHP, MariaDB e Firebase. Portfólio em Turvo/PR, com atendimento em Guarapuava, Pitanga e remoto no Brasil.',
    h1: 'Desenvolvimento web e APIs',
    eyebrow: 'Web · APIs · Full stack',
    lede: 'Interfaces web em Angular e APIs em PHP com MySQL/MariaDB, ou Firebase quando o produto usa essa base. Trabalho também no desktop com Electron.',
    audience:
      'Para quem precisa de painel, chat, videochamada ou API REST, do Nginx ao Angular, com o que já existe no ar.',
    delivers: [
      'Front-end em Angular e TypeScript.',
      'APIs em PHP (Laminas, Apigility, Mezzio) com MariaDB ou MySQL.',
      'Videochamada e chat com WebRTC ou LiveKit, quando o produto pede.',
    ],
    examples: examples('meet-seguro', 'resenha', 'todo-app', 'tasks-project'),
    related: [
      { label: 'Desenvolvedor Angular', href: '/desenvolvedor-angular' },
      { label: 'Aplicativos mobile', href: '/aplicativos-mobile' },
      { label: 'Projetos no portfólio', href: '/#projetos' },
    ],
  },
];

export function intentPageBySlug(slug: string): IntentPage | undefined {
  return INTENT_PAGES.find((page) => page.slug === slug);
}
