import type { Lang } from './schemas';

export const ui = {
  pt: {
    cookies: {
      label: 'Aviso de cookies',
      text: 'Posso usar cookies do Google Analytics para saber quantas pessoas visitam o site e o que elas veem? Sem o seu ok, nada é medido.',
      more: 'Saiba mais',
      refuse: 'Recusar',
      accept: 'Aceitar',
      manage: 'Mudar escolha de cookies',
    },
    privacy: {
      title: 'Privacidade',
      description: 'Este site só mede visitas de quem aceita. Aqui está o que é coletado, para quê e como mudar de ideia.',
      sections: [
        { title: 'O que é medido', text: 'Se você aceitar, o Google Analytics registra as páginas vistas, de onde a visita veio, a localização aproximada, o tipo de aparelho e navegador e os cliques nos links, incluindo os de contato. Os recursos de publicidade ficam desligados.' },
        { title: 'Para quê', text: 'Para entender quantas pessoas visitam o site e o que desperta interesse, e assim melhorar o conteúdo.' },
        { title: 'Cookies usados', text: 'O Google Analytics cria cookies com nomes que começam com _ga, usados para distinguir um visitante de outro. A sua escolha também fica guardada no navegador, para o aviso não aparecer de novo.' },
        { title: 'Quem recebe os dados', text: 'Os dados são processados pelo Google, que pode armazená-los fora do Brasil.' },
        { title: 'Como mudar de ideia', text: 'Use "Mudar escolha de cookies", no fim de qualquer página. Se você recusar, a medição para e os cookies do Google Analytics são apagados deste site.' },
      ],
      contact: 'Para perguntar sobre os seus dados ou pedir que sejam apagados, escreva para',
      google: 'Como o Google usa os dados',
      googleHref: 'https://policies.google.com/technologies/partner-sites?hl=pt-BR',
    },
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
    cookies: {
      label: 'Cookie notice',
      text: 'May I use Google Analytics cookies to learn how many people visit this site and what they look at? Without your OK, nothing is measured.',
      more: 'Learn more',
      refuse: 'Decline',
      accept: 'Accept',
      manage: 'Change cookie choice',
    },
    privacy: {
      title: 'Privacy',
      description: 'This site only measures visits from people who accept. Here is what is collected, why, and how to change your mind.',
      sections: [
        { title: 'What is measured', text: 'If you accept, Google Analytics records the pages viewed, where the visit came from, approximate location, device and browser type, and clicks on links, including contact links. Advertising features are turned off.' },
        { title: 'Why', text: 'To understand how many people visit the site and what interests them, and improve the content.' },
        { title: 'Cookies used', text: 'Google Analytics creates cookies with names starting with _ga, used to tell one visitor from another. Your choice is also stored in the browser, so the notice does not appear again.' },
        { title: 'Who receives the data', text: 'The data is processed by Google, which may store it outside Brazil.' },
        { title: 'How to change your mind', text: 'Use "Change cookie choice" at the bottom of any page. If you decline, measurement stops and the Google Analytics cookies are deleted from this site.' },
      ],
      contact: 'To ask about your data or request its deletion, write to',
      google: 'How Google uses data',
      googleHref: 'https://policies.google.com/technologies/partner-sites?hl=en',
    },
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
