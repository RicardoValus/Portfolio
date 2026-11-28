export interface SiteConfig {
  name: string;
  contactEmail: string;
  whatsappPhone: string;
  whatsappUrl: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  siteUrl: string;
  googleAnalyticsId: string;
}

const WHATSAPP_PHONE = '5542999763806';
const WHATSAPP_MESSAGE =
  'Olá Ricardo! Vi seu portfólio (ricardomedlovalus.com.br) e gostaria de conversar com você';

export const siteConfig: SiteConfig = {
  name: 'Ricardo Medlo Valus',
  contactEmail: 'ricardovalus.dev@gmail.com',
  whatsappPhone: WHATSAPP_PHONE,
  whatsappUrl: `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  linkedin: 'https://www.linkedin.com/in/ricardo-medlo-valus-a35429215',
  github: 'https://github.com/RicardoValus',
  cvUrl: '/assets/curriculo-ricardo-medlo-valus.pdf',
  siteUrl: 'https://ricardomedlovalus.com.br',
  googleAnalyticsId: 'G-MBF57N33J9',
};

export const navItems = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'formacao', label: 'Formação' },
  { id: 'biblioteca', label: 'Biblioteca' },
  { id: 'contato', label: 'Contato' },
] as const;

export type NavItem = (typeof navItems)[number];
