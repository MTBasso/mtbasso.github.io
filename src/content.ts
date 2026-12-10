export type Lang = 'en' | 'pt';

export const EMAIL = 'matheusbasso@proton.me';
export const GITHUB = 'https://github.com/MTBasso';
export const LINKEDIN = 'https://www.linkedin.com/in/MTBasso/';

export interface Shot {
  src: string;
  w: number;
  h: number;
  alt: string;
}

export interface Project {
  id: string;
  name: string;
  tag: string;
  blurb: string;
  stack: string;
  facts: string[];
  /** Caption under the main screenshot; empty when there is none. */
  cap: string;
  live?: { url: string; label: 'play' | 'live' };
  code: string;
  shots: Shot[];
  kind: 'wide' | 'phones' | 'quote';
  /** Accent and background tint, sampled from the project's own screenshots. */
  theme: { a: string; tint: string };
  hasCase: boolean;
}

export interface CaseStudy {
  kicker: string;
  title: string;
  dek: string;
  sections: { h: string; p: string }[];
  /** Index in `sections` after which the code block is shown. */
  codeAfter?: number;
  code?: string;
  quote: { text: string; cite: string };
  second?: { h: string; p: string };
  facts: { k: string; v: string }[];
  shotIds: string[];
}

export interface Copy {
  htmlLang: string;
  title: string;
  description: string;
  nav: { work: string; else: string; contact: string };
  place: string;
  h1: string;
  intro: string;
  labels: { play: string; live: string; code: string; read: string; back: string; langName: string };
  projects: Project[];
  elseH: string;
  prodH: string;
  prod: string;
  ossH: string;
  oss: { before: string; link: string; after: string; url: string };
  stackH: string;
  stack: string;
  contactBig: string;
  cases: Record<string, CaseStudy>;
  notFound: string;
}

const shot = (name: string, w: number, h: number, alt: string): Shot => ({
  src: `/img/${name}.webp`,
  w,
  h,
  alt,
});

const CASTING = { a: '#59f0d2', tint: '#07100f' };
const WINEXP = { a: '#f08a96', tint: '#160b0e' };
const FOLD = { a: '#9bb0ff', tint: '#080a1a' };
const PI = { a: '#d8d6cc', tint: '#121212' };

export const en: Copy = {
  htmlLang: 'en',
  title: 'Matheus Basso · Student developer',
  description:
    'Student developer from Araraquara, Brazil. Full-stack TypeScript projects, from the first spec to a deployed, tested app. Looking for an internship or a junior role.',
  nav: { work: 'Work', else: 'Elsewhere', contact: 'Contact' },
  place: 'Araraquara, SP, Brazil',
  h1: 'I build full-stack TypeScript projects, from the first spec to a deployed, tested app.',
  intro:
    'I’m Matheus, a first-semester student in Araraquara, Brazil. I’m looking for an internship or a junior role.',
  labels: { play: 'Play', live: 'Live', code: 'Code', read: 'Read the case', back: 'All work', langName: 'English' },
  projects: [
    {
      id: 'casting-board',
      name: 'casting-board',
      tag: 'Unofficial fan project, MIT',
      blurb:
        'A Pokémon League roguelike. You challenge gyms across a season of escalating tiers, decide when to switch mid-battle, and build your team in a shop between fights. The whole game is a pure, seeded simulation: the same seed replays the same run, and balance questions get answered by a script instead of by feel.',
      stack: 'React 19 · Vite · Zustand · Vitest',
      facts: ['69 tests', 'strict TypeScript', 'tests + deploy on every push'],
      cap: 'Choosing a starter. The UI only renders what the simulation returns.',
      live: { url: 'https://mtbasso.github.io/casting-board/', label: 'play' },
      code: 'https://github.com/MTBasso/casting-board',
      shots: [
        shot('draft', 1264, 792, 'The starter draft screen: three creature cards and a Begin Season button'),
        shot('battle', 1264, 792, 'A coach-call battle'),
      ],
      kind: 'wide',
      theme: CASTING,
      hasCase: true,
    },
    {
      id: 'winexp',
      name: 'winexp',
      tag: 'Used by a real group',
      blurb:
        'A wine-tasting app for a real wine group. Tasters scan a QR code, rate each pour on their phone with no account, and leave with a carousel of images to share. It runs on a Cloudflare Worker with D1, and the reasoning behind its trade-offs is written down as ADRs.',
      stack: 'React 19 · Cloudflare Workers · D1 · Vitest',
      facts: ['89 tests', '4 ADRs', 'interface in Portuguese'],
      cap: 'The pour being served, and rating it on plain-language axes.',
      live: { url: 'https://wine-tasting.araraquarawinexp.workers.dev', label: 'live' },
      code: 'https://github.com/MTBasso/winexp',
      shots: [
        shot('pour', 780, 1688, 'Phone screen showing the wine currently being served'),
        shot('rate', 780, 1688, 'Phone screen for rating the wine on plain-language questions'),
      ],
      kind: 'phones',
      theme: WINEXP,
      hasCase: true,
    },
    {
      id: 'fold',
      name: 'fold',
      tag: 'Work in progress',
      blurb:
        'An idle game about colonising space. You automate ore extraction across tiers of planets, then fold space: reset the run for a permanent multiplier. The simulation lives apart from the UI, and the rules are written once in a glossary that the code, the docs and the screen all use.',
      stack: 'React 19 · Zustand · Vite · Vitest',
      facts: ['2 ADRs', 'IndexedDB saves', 'CI deploy'],
      cap: 'The solar-system map, with the Mothership docked at a planet.',
      live: { url: 'https://mtbasso.github.io/fold/', label: 'play' },
      code: 'https://github.com/MTBasso/fold',
      shots: [shot('map', 1280, 800, 'The solar-system map with modules in a sidebar')],
      kind: 'wide',
      theme: FOLD,
      hasCase: false,
    },
    {
      id: 'pi-setup',
      name: 'pi-setup',
      tag: 'Tooling',
      blurb:
        'A package for the pi coding agent: subagents that run in terminal panes, observational memory and guardrails. It’s a tool I built for my own workflow, with tests and CI like the rest.',
      stack: 'TypeScript · Vitest · GitHub Actions',
      facts: ['389 tests', 'MIT', 'CI on every push'],
      cap: 'From the README',
      code: 'https://github.com/MTBasso/pi-setup',
      shots: [],
      kind: 'quote',
      theme: PI,
      hasCase: false,
    },
  ],
  elseH: 'Elsewhere',
  prodH: 'A members area for a subscription business',
  prod: 'Client project, so it is private and I won’t link it. I built it: Next.js and React on PostgreSQL, custom OAuth sign-in, media delivered through S3 presigned URLs, Docker deployment, scripted migrations and data imports, and a Vitest suite with auth and member smoke tests.',
  ossH: 'Open source',
  oss: {
    before: 'Fixed a crash on malformed save files in ',
    link: 'PKHeX.Everywhere',
    after: '. Merged, pull request #376.',
    url: 'https://github.com/arleypadua/PKHeX.Everywhere/pull/376',
  },
  stackH: 'Stack',
  stack:
    'TypeScript, React, Next.js, Node.js, PostgreSQL, SQLite and Cloudflare D1, Cloudflare Workers, Docker, Vitest, GitHub Actions, Python.',
  contactBig: 'Looking for an internship or a junior role.',
  notFound: 'That page does not exist.',
  cases: {
    winexp: {
      kicker: 'Case · winexp',
      title: 'The share button that waits',
      dek: 'A tasting app’s whole point is the carousel you post afterwards. Getting that last tap to work on a phone turned out to be a question about five seconds.',
      sections: [
        {
          h: 'What it has to do',
          p: 'Tasters rate each wine as it’s poured, then leave with a carousel of six to ten images (1080×1350) built from their ratings. The last step is the phone’s share sheet.',
        },
        {
          h: 'The problem',
          p: '`navigator.share()` only works inside a user gesture’s “transient activation”, and both WebKit and Chromium grant exactly five seconds of it. Rendering six to ten slides at that size on a mid-range phone doesn’t fit in five seconds, so the carousel can’t be generated inside the share handler.',
        },
        {
          h: 'The decision',
          p: 'Render the whole carousel in advance, in the background, and keep the share button disabled until it’s ready. The handler contains the `share()` call and nothing else.',
        },
        {
          h: 'What it costs',
          p: 'The interface needs a visible “rendering” state. Editing a rating invalidates the carousel and re-renders it. A failed share can’t be retried by code, because the activation is already spent; the taster has to tap again.',
        },
      ],
      quote: {
        text: 'Do not “optimise” this by moving generation into the share handler. It will appear to work on a desktop browser and fail on the phones this product runs on.',
        cite: 'docs/adr/0004 · winexp',
      },
      second: {
        h: 'Ratings never leave the phone',
        p: 'A taster’s ratings and notes stay in their own browser and are never sent anywhere. The group wants the carousel, not the review data, and storing it would bring a database of personal opinions, a consent story under LGPD and a privacy policy. The accepted cost: nobody can ask which bottle people liked most.',
      },
      facts: [
        { k: 'Stack', v: 'React 19, Cloudflare Workers, D1' },
        { k: 'Checks', v: '89 tests, typecheck, CI' },
        { k: 'Written down', v: '4 ADRs' },
        { k: 'Used by', v: 'A real wine group' },
      ],
      shotIds: ['pour', 'rate'],
    },
    'casting-board': {
      kicker: 'Case · casting-board',
      title: 'A game you can replay from a seed',
      dek: 'One rule shaped the whole project: the simulation is pure. State goes in, state comes out.',
      sections: [
        {
          h: 'The rule',
          p: 'Nothing in `src/sim` imports React, touches the DOM, reads a clock or calls `Math.random`. The random seed lives inside the run’s state, so two runs from the same seed produce identical outcomes.',
        },
        {
          h: 'What that bought',
          p: 'Saves are `JSON.stringify` of the run. Balance testing is the same functions called in a loop, with no browser. And the UI can be replaced without touching the game.',
        },
        {
          h: 'Probe before building',
          p: 'Before committing to a mechanic, a small script answers the design question. `switch-probe.ts` asks whether switch-only coach-calling holds up in battle; `evolution-probe.ts` asks whether evolution lines finish inside a season. They are only trustworthy because the sim is seeded.',
        },
        {
          h: 'Written decisions',
          p: '`REDESIGN.md` is a table of settled decisions, each with a “why”. It replaced an earlier league-manager concept, because that design’s biggest risk was that battles were never visible.',
        },
      ],
      codeAfter: 1,
      code: 'src/\n  sim/         pure: no React, no DOM, no clock, no Math.random\n    season/    engine, battle, draft, growth, doctrines, career\n  data/        swappable creature layer\n  persist/     IndexedDB saves\n  ui/season/   React: reads the sim, never simulates',
      quote: {
        text: 'Hold that line and three things stay free.',
        cite: 'README · casting-board',
      },
      facts: [
        { k: 'Stack', v: 'React 19, Vite, Zustand' },
        { k: 'Checks', v: '69 tests, strict TypeScript' },
        { k: 'Ships', v: 'Tests, typecheck, build and deploy on push' },
        { k: 'Note', v: 'Unofficial fan project' },
      ],
      shotIds: ['draft', 'battle'],
    },
  },
};

export const pt: Copy = {
  htmlLang: 'pt-BR',
  title: 'Matheus Basso · Estudante de desenvolvimento',
  description:
    'Estudante de desenvolvimento de Araraquara. Projetos full-stack em TypeScript, da primeira especificação até um app publicado e testado. Procuro estágio ou vaga júnior.',
  nav: { work: 'Projetos', else: 'Outros', contact: 'Contato' },
  place: 'Araraquara, SP, Brasil',
  h1: 'Construo projetos full-stack em TypeScript, da primeira especificação até um app publicado e testado.',
  intro: 'Sou o Matheus, estudante do primeiro semestre em Araraquara. Procuro estágio ou uma vaga júnior.',
  labels: { play: 'Jogar', live: 'No ar', code: 'Código', read: 'Ler o caso', back: 'Todos os projetos', langName: 'Português' },
  projects: [
    {
      ...en.projects[0],
      tag: 'Projeto de fã não oficial, MIT',
      blurb:
        'Um roguelike de Liga Pokémon. Você enfrenta ginásios ao longo de uma temporada de níveis crescentes, decide quando trocar no meio da batalha e monta o time numa loja entre as lutas. O jogo inteiro é uma simulação pura e determinística: a mesma semente repete a mesma partida, e dúvidas de balanceamento são respondidas por um script, não por palpite.',
      facts: ['69 testes', 'TypeScript estrito', 'testes + deploy a cada push'],
      cap: 'Escolhendo o inicial. A interface só desenha o que a simulação devolve.',
      shots: [
        shot('draft', 1264, 792, 'Tela de escolha do inicial: três cartas de criaturas e um botão para começar a temporada'),
        shot('battle', 1264, 792, 'Uma batalha com coach-call'),
      ],
    },
    {
      ...en.projects[1],
      tag: 'Usado por um grupo real',
      blurb:
        'Um app de degustação de vinhos para um grupo de vinho de verdade. O degustador lê um QR code, avalia cada vinho servido no celular, sem conta, e sai com um carrossel de imagens para compartilhar. Roda num Cloudflare Worker com D1, e o raciocínio por trás das escolhas está registrado em ADRs.',
      facts: ['89 testes', '4 ADRs', 'interface em português'],
      cap: 'O vinho sendo servido, e a avaliação em eixos de linguagem simples.',
      shots: [
        shot('pour', 780, 1688, 'Tela do celular mostrando o vinho que está sendo servido'),
        shot('rate', 780, 1688, 'Tela do celular para avaliar o vinho com perguntas simples'),
      ],
    },
    {
      ...en.projects[2],
      tag: 'Em andamento',
      blurb:
        'Um jogo incremental sobre colonizar o espaço. Você automatiza a extração de minério em planetas de níveis crescentes e depois dobra o espaço: reinicia a partida em troca de um multiplicador permanente. A simulação vive separada da interface, e as regras estão escritas uma vez num glossário que o código, os docs e a tela usam.',
      facts: ['2 ADRs', 'saves em IndexedDB', 'deploy por CI'],
      cap: 'O mapa do sistema solar, com a nave-mãe acoplada a um planeta.',
      shots: [shot('map', 1280, 800, 'O mapa do sistema solar com os módulos numa barra lateral')],
    },
    {
      ...en.projects[3],
      tag: 'Ferramentas',
      blurb:
        'Um pacote para o agente de código pi: subagentes que rodam em painéis do terminal, memória observacional e proteções. É uma ferramenta que fiz para o meu próprio fluxo, com testes e CI como o resto.',
      facts: ['389 testes', 'MIT', 'CI a cada push'],
      cap: 'Do README',
    },
  ],
  elseH: 'Outros',
  prodH: 'Uma área de membros para um negócio de assinaturas',
  prod: 'Projeto para cliente, então é privado e não tem link. Eu o desenvolvi: Next.js e React com PostgreSQL, login OAuth próprio, mídia entregue por URLs pré-assinadas do S3, deploy com Docker, migrações e importações de dados por script e testes com Vitest, incluindo testes de fumaça de autenticação e de área de membros.',
  ossH: 'Código aberto',
  oss: {
    before: 'Corrigi um travamento com arquivos de save malformados no ',
    link: 'PKHeX.Everywhere',
    after: '. Pull request nº 376, aceito.',
    url: 'https://github.com/arleypadua/PKHeX.Everywhere/pull/376',
  },
  stackH: 'Ferramentas',
  stack:
    'TypeScript, React, Next.js, Node.js, PostgreSQL, SQLite e Cloudflare D1, Cloudflare Workers, Docker, Vitest, GitHub Actions, Python.',
  contactBig: 'Procuro estágio ou vaga júnior.',
  notFound: 'Essa página não existe.',
  cases: {
    winexp: {
      kicker: 'Caso · winexp',
      title: 'O botão de compartilhar que espera',
      dek: 'O ponto de um app de degustação é o carrossel que a pessoa posta depois. Fazer esse último toque funcionar no celular virou uma questão de cinco segundos.',
      sections: [
        {
          h: 'O que ele precisa fazer',
          p: 'O degustador avalia cada vinho conforme é servido e sai com um carrossel de seis a dez imagens (1080×1350) feitas a partir das avaliações. O último passo é a folha de compartilhamento do celular.',
        },
        {
          h: 'O problema',
          p: 'O `navigator.share()` só funciona dentro da “ativação transitória” de um gesto do usuário, e o WebKit e o Chromium concedem exatamente cinco segundos dela. Renderizar de seis a dez slides desse tamanho num celular intermediário não cabe em cinco segundos, então o carrossel não pode ser gerado dentro do handler de compartilhar.',
        },
        {
          h: 'A decisão',
          p: 'Renderizar o carrossel inteiro antes, em segundo plano, e manter o botão de compartilhar desativado até ficar pronto. O handler contém a chamada `share()` e mais nada.',
        },
        {
          h: 'O que isso custa',
          p: 'A interface precisa de um estado “renderizando” visível. Editar uma avaliação invalida o carrossel e o renderiza de novo. Um compartilhamento que falha não pode ser repetido por código, porque a ativação já foi gasta; a pessoa precisa tocar de novo.',
        },
      ],
      quote: {
        text: 'Não “otimize” isto movendo a geração para dentro do handler de compartilhar. Vai parecer funcionar no navegador de desktop e falhar nos celulares onde este produto roda.',
        cite: 'docs/adr/0004 · winexp (traduzido)',
      },
      second: {
        h: 'As avaliações nunca saem do celular',
        p: 'As notas e anotações do degustador ficam só no navegador dele e não são enviadas a lugar nenhum. O grupo quer o carrossel, não os dados das avaliações, e guardá-los traria um banco de opiniões pessoais, a questão do consentimento pela LGPD e uma política de privacidade. O custo aceito: ninguém consegue perguntar qual garrafa mais agradou.',
      },
      facts: [
        { k: 'Stack', v: 'React 19, Cloudflare Workers, D1' },
        { k: 'Checagens', v: '89 testes, typecheck, CI' },
        { k: 'Registrado', v: '4 ADRs' },
        { k: 'Usado por', v: 'Um grupo de vinho real' },
      ],
      shotIds: ['pour', 'rate'],
    },
    'casting-board': {
      kicker: 'Caso · casting-board',
      title: 'Um jogo que dá para repetir a partir de uma semente',
      dek: 'Uma regra moldou o projeto inteiro: a simulação é pura. O estado entra, o estado sai.',
      sections: [
        {
          h: 'A regra',
          p: 'Nada em `src/sim` importa React, toca o DOM, lê o relógio ou chama `Math.random`. A semente aleatória fica dentro do estado da partida, então duas partidas com a mesma semente dão resultados idênticos.',
        },
        {
          h: 'O que isso garantiu',
          p: 'Salvar é um `JSON.stringify` da partida. Testar o balanceamento é chamar as mesmas funções num laço, sem navegador. E a interface pode ser trocada sem mexer no jogo.',
        },
        {
          h: 'Sondar antes de construir',
          p: 'Antes de fechar uma mecânica, um script pequeno responde à pergunta de design. O `switch-probe.ts` pergunta se o coach-calling só com trocas se sustenta na batalha; o `evolution-probe.ts` pergunta se as linhas de evolução terminam dentro de uma temporada. Só são confiáveis porque a simulação é determinística.',
        },
        {
          h: 'Decisões escritas',
          p: 'O `REDESIGN.md` é uma tabela de decisões fechadas, cada uma com seu “porquê”. Ele substituiu um conceito anterior de gerente de liga, porque o maior risco daquele design era que as batalhas nunca ficavam visíveis.',
        },
      ],
      codeAfter: 1,
      code: 'src/\n  sim/         pura: sem React, sem DOM, sem relógio, sem Math.random\n    season/    engine, battle, draft, growth, doctrines, career\n  data/        camada de criaturas, substituível\n  persist/     saves em IndexedDB\n  ui/season/   React: lê a simulação, nunca simula',
      quote: {
        text: 'Mantenha essa linha e três coisas ficam de graça.',
        cite: 'README · casting-board (traduzido)',
      },
      facts: [
        { k: 'Stack', v: 'React 19, Vite, Zustand' },
        { k: 'Checagens', v: '69 testes, TypeScript estrito' },
        { k: 'Publica', v: 'Testes, typecheck, build e deploy no push' },
        { k: 'Nota', v: 'Projeto de fã não oficial' },
      ],
      shotIds: ['draft', 'battle'],
    },
  },
};

/** The one line of pi-setup's README shown in place of a screenshot. */
export const PI_QUOTE =
  'There is no mode to enter. Everything here is ambient: skills that describe a workflow, tools that spawn workers, and extensions that load on start.';

export const copy: Record<Lang, Copy> = { en, pt };
