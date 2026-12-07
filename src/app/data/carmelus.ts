export interface CarmelusPillar {
  label: string;
  text: string;
}

export interface CarmelusLink {
  label: string;
  href: string;
}

export const carmelus = {
  name: 'Carmelus Sistemas',
  role: 'Fundador e desenvolvedor',
  tagline: 'Software sob medida para a rotina real.',
  url: 'https://carmelussistemas.com.br/',
  logo: {
    src: '/assets/companies/carmelus.webp',
    width: 96,
    height: 96,
  },
  lead: 'Software sob medida para pequenos negócios e profissionais que precisam de presença digital e de uma operação que pare de depender do improviso.',
  place: 'Base em Turvo, Paraná, com atendimento em Guarapuava e região e, de forma remota, em todo o Brasil.',
  services:
    'Sites e landing pages, lojas virtuais, manutenção de sistemas, integrações, sistemas web e primeira versão, e aplicativos mobile.',
  pillars: [
    {
      label: 'Presença',
      text: 'Sites, landing pages e lojas. O caminho até o contato fica claro.',
    },
    {
      label: 'Operação',
      text: 'Painel, agenda, MVP e aplicativo para a rotina que já existe.',
    },
    {
      label: 'Continuidade',
      text: 'Correção, integração e evolução com o sistema no ar.',
    },
  ] as const satisfies readonly CarmelusPillar[],
  links: [
    { label: 'Abrir o site da Carmelus', href: 'https://carmelussistemas.com.br/' },
    { label: 'Software sob medida', href: 'https://carmelussistemas.com.br/software-sob-medida' },
  ] as const satisfies readonly CarmelusLink[],
} as const;
