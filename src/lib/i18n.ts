import type { Lang } from './schemas';

export const ui = {
  pt: {
    nav: {
      home: 'Início',
      contact: 'Contato',
    },
    hero: {
      cta: 'Falar sobre um projeto',
    },
    footer: {
      note: 'Matheus Mendes — engenharia de software',
    },
    sections: {
      howIWorkWithAi: 'Um processo focado na solução',
      services: 'Serviços',
      skills: 'Stack',
      projects: 'Projetos',
      experience: 'Trajetória',
      contact: 'Contato',
    },
    alsoWorksWith: 'Também trabalho com',
    projects: {
      eyebrow: 'Cases selecionados',
      title: 'Projetos',
      intro: 'O que faço todos os dias e um case de cliente, sem nome nem link por confidencialidade.',
      confidential: 'Cliente confidencial',
      technologies: 'Tecnologias',
      demo: {
        tuneup: {
          label: 'Melhorias aplicadas ao site',
          images: 'Otimizar imagens',
          scripts: 'Tirar scripts sem uso',
          cache: 'Ativar cache',
          hint: 'Ligue e desligue cada melhoria e veja a página carregar. Ilustração, sem medições reais.',
        },
        compare: {
          headline: 'Pagar ficou simples.',
          text: 'Sua venda aprovada em poucos toques.',
          button: 'Começar',
          receipt: 'Pagamento aprovado',
          site: 'Site',
          label: 'Comparar o design no Figma com o site pronto',
          hint: 'Arraste para comparar o design com o site. Ilustração, não é o site do cliente.',
        },
      },
    },
    experience: {
      intro: 'Comecei como estagiário, fazendo de tudo um pouco. Hoje transformo design em sites para diferentes clientes.',
      education: 'Formação',
    },
    contact: {
      title: 'Vamos tirar seu projeto do papel?',
      text: 'Conte o que você precisa. Respondo em até 24h.',
    },
    switchLang: 'EN',
  },
  en: {
    nav: {
      home: 'Home',
      contact: 'Contact',
    },
    hero: {
      cta: 'Discuss a project',
    },
    footer: {
      note: 'Matheus Mendes — software engineering',
    },
    sections: {
      howIWorkWithAi: 'A process built around the solution',
      services: 'Services',
      skills: 'Stack',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    alsoWorksWith: 'Also works with',
    projects: {
      eyebrow: 'Selected work',
      title: 'Projects',
      intro: 'What I do every day and one client case, with name and link left out for confidentiality.',
      confidential: 'Confidential client',
      technologies: 'Technologies',
      demo: {
        tuneup: {
          label: 'Improvements applied to the site',
          images: 'Optimize images',
          scripts: 'Remove unused scripts',
          cache: 'Turn on caching',
          hint: 'Turn each improvement on and off and watch the page load. Illustration, not real measurements.',
        },
        compare: {
          headline: 'Paying made simple.',
          text: 'Your sale approved in a few taps.',
          button: 'Get started',
          receipt: 'Payment approved',
          site: 'Website',
          label: 'Compare the Figma design with the finished website',
          hint: "Drag to compare the design with the website. Illustration only, not the client's site.",
        },
      },
    },
    experience: {
      intro: 'I started as an intern, doing a bit of everything. Today I turn design into websites for a range of clients.',
      education: 'Education',
    },
    contact: {
      title: 'Ready to get your project off the ground?',
      text: 'Tell me what you need. I reply within 24h.',
    },
    switchLang: 'PT',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
