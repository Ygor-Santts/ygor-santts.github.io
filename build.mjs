// Gera index.html (português) e en/index.html (inglês) a partir dos textos abaixo.
// Uso: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs'

const URL_BASE = 'https://ygor-santts.github.io/'
const MAIL = 'ygorpb2@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/ygor-alves-ferreira'
const GITHUB = 'https://github.com/Ygor-Santts'

const pt = {
  lang: 'pt-BR', dir: '', path: '', other: 'en/', otherLabel: 'English', cv: 'curriculo-ygor-alves.pdf',
  title: 'Ygor Alves, desenvolvedor full stack',
  desc: 'Desenvolvedor full stack com mais de 4 anos de experiência em Vue, Nuxt, Angular, TypeScript e Node.js. Projetos, arquitetura e experiência.',
  skip: 'Ir para o conteúdo',
  nav: [['#projetos', 'Projetos'], ['#experiencia', 'Experiência'], ['#contato', 'Contato']],
  h1: 'Da tela ao banco de dados.',
  lead: 'Sou Ygor Alves, desenvolvedor full stack em Uberlândia, MG. Há mais de 4 anos construo produtos com Vue, Nuxt, Angular e TypeScript, e levo a mesma atenção para a API, o banco e o deploy.',
  see: 'Ver projetos', getCv: 'Baixar currículo',
  altDesk: 'Tela de busca do Easy Work no computador, com filtros e cartões de profissionais', altPhone: 'Tela inicial do Easy Work no celular',
  ewT: 'Easy Work: três aplicações, um produto',
  ewP: ['Um marketplace que liga quem precisa de um serviço a profissionais da mesma região. Fiz o app em Vue 3, o painel de administração e a API em NestJS com MySQL.',
    'Publiquei tudo em um VPS com Docker, HTTPS automático e backup diário. Hoje o projeto está fora do ar. As telas desta página são do código rodando localmente, com dados de exemplo.'],
  traceT: 'Siga uma busca pelo sistema', whoL: 'Quem está buscando', guest: 'Visitante', member: 'Conta confirmada',
  steps: [
    ['App', 'Vue 3 + Pinia', 'A pessoa procura um eletricista', 'O app usa a localização do celular e um raio de 10, 30 ou 50 km. Sem permissão de localização, a busca continua por estado e cidade.'],
    ['API', 'NestJS', 'A API confere quem está pedindo', 'A rota aceita visitantes, mas identifica quem tem sessão. É aqui que se decide se o telefone do profissional pode sair na resposta.'],
    ['Banco', 'MySQL', 'O banco encontra as cidades próximas', 'A distância é calculada na própria consulta, com a fórmula de Haversine. As cidades do Brasil já vêm com latitude e longitude.'],
    ['Resposta', 'JSON', '', ''],
  ],
  resGuest: ['O visitante não recebe o telefone', 'O dado nem sai do servidor. Esconder só na tela deixaria o número exposto na resposta da API.'],
  resMember: ['Com e-mail confirmado, o contato aparece', 'Exigir a confirmação evita que contas descartáveis sejam usadas para coletar telefones.'],
  traceN: 'Código resumido a partir do projeto. Profissional e telefone são fictícios.',
  facts: [['3', 'aplicações: app, painel e API'], ['79', 'testes de ponta a ponta na API'], ['2', 'idiomas no app: português e inglês'], ['7', 'dias de backup guardados no servidor']],
  shots: [['ew-admin-c', 'Painel de administração do Easy Work com categorias para revisar', 'Painel: profissões sugeridas por trabalhadores só aparecem para clientes depois da revisão.'], ['ew-admin-u', 'Lista de contas no painel do Easy Work', 'Contas: busca por nome, e-mail ou telefone, com filtros por tipo de conta.']],
  finT: 'Finanças: o que você gastou de verdade',
  finP: 'Um app de controle financeiro que lê extratos em OFX, CSV e PDF. Dinheiro guardado ou movido entre as próprias contas não conta como gasto, e o resumo do mês sai em uma frase.',
  finL: [['Importação que aprende.', 'Sugere categorias, ignora o que já foi lançado e pode ser desfeita.'], ['Assistente com IA.', 'Usa a API da Claude para encontrar erros e propor correções. Nada muda sem a sua confirmação.'], ['Atualização segura.', 'Faz backup, atualiza e volta sozinho à versão anterior se algo falhar.']],
  finTech: 'Node.js, JavaScript, SQLite, PWA, Electron e Docker', finBtn: 'Ver código no GitHub', finAlt: 'Tela inicial do app Finanças com o resumo do mês', finN: 'Valores de exemplo.',
  expT: 'Experiência',
  jobs: [
    ['Digiall.ai', 'Desenvolvedor Front-end', 'jan. 2025 a nov. 2026', 'Conduzi a modernização de uma plataforma educacional white-label, com migração gradual de um sistema legado em Nuxt para Vue 3. Escrevi testes unitários e de ponta a ponta e resolvi incidentes e gargalos de performance.', 'Vue 3, Nuxt, Pinia, TypeScript, Vitest, Cypress'],
    ['Hit Digital', 'Desenvolvedor Front-end Pleno', 'abr. 2024 a fev. 2026', 'Para a Movida, defini a arquitetura front-end de uma plataforma corporativa em monorepo e criei o Design System. Para a Aviva Resorts, construí o front-end desde o primeiro dia.', 'Angular 17, NgRx, Nx, Storybook, Nuxt, Directus, Jest'],
    ['Udikar', 'Desenvolvedor Full Stack', 'jan. 2023 a mar. 2024', 'Desenvolvi apps híbridos e funcionalidades de back-end, com autenticação e regras de negócio, e mantive sistemas em .NET, Java e Laravel. Fui promovido de júnior a pleno.', 'Ionic, Capacitor, Node.js, TypeScript, .NET, Java, PHP'],
    ['Kontrip Viagens', 'Desenvolvedor Front-end', 'ago. a dez. 2022', 'Criei o cadastro de clientes com validação por token e painéis com gráficos e tabelas interativas.', 'Angular, TypeScript, PrimeNG, ApexCharts'],
    ['A&amp;L Informática', 'Estágio em Front-end', 'jul. a set. 2021', 'Construí páginas responsivas e dei manutenção em sistemas internos.', 'HTML, CSS, JavaScript, Git'],
  ],
  smallT: 'Outros projetos no ar',
  small: [['https://clientes-placas.vercel.app', 'Clientes e placas', 'Cadastro e consulta por final da placa, com os dados salvos no navegador. Vue 3, Vuetify e IndexedDB.'], ['https://ygor-santts.github.io/Personal/', 'Carrossel em Vue', 'Componente com toque, arraste, teclado e reprodução automática. Vue 3, Nuxt e Tailwind.']],
  stT: 'Com o que eu trabalho',
  stack: [['Front-end', ['Vue 3, Nuxt (SSR), Pinia', 'Angular, RxJS, NgRx', 'TypeScript, JavaScript', 'Tailwind CSS, SCSS', 'Ionic, Capacitor, PWA']], ['Back-end', ['Node.js, NestJS', 'APIs REST, JWT', 'MySQL', '.NET, Java e Laravel (manutenção)', 'Directus']], ['Arquitetura', ['Design System, Storybook', 'Monorepo com Nx', 'Micro-frontends', 'White-label', 'Atomic Design']], ['Qualidade e entrega', ['Vitest, Jest', 'Cypress, Supertest', 'Docker, Caddy, Nginx', 'GitHub Actions, GitLab CI', 'Acessibilidade']]],
  edu: [['Tecnólogo em Sistemas para Internet', 'Universidade Cruzeiro do Sul, em andamento, com conclusão prevista para 2028. Antes, cursei 8 períodos de Ciência da Computação no IFTM, sem concluir.'], ['Idiomas', 'Português nativo e inglês intermediário (B1/B2), usado no trabalho.']],
  endT: 'Vamos conversar?', endP: 'Estou aberto a vagas remotas de front-end e full stack.',
  code: 'Código deste site',
}

const en = {
  ...pt,
  lang: 'en', dir: '../', path: 'en/', other: '../', otherLabel: 'Português', cv: 'resume-ygor-alves.pdf',
  title: 'Ygor Alves, full stack developer',
  desc: 'Full stack developer with 4+ years of experience in Vue, Nuxt, Angular, TypeScript and Node.js. Projects, architecture and experience.',
  skip: 'Skip to content',
  nav: [['#projetos', 'Projects'], ['#experiencia', 'Experience'], ['#contato', 'Contact']],
  h1: 'From the screen to the database.',
  lead: 'I’m Ygor Alves, a full stack developer in Uberlândia, Brazil. For over 4 years I’ve built products with Vue, Nuxt, Angular and TypeScript, and I bring the same care to the API, the database and the deploy.',
  see: 'See projects', getCv: 'Download resume',
  altDesk: 'Easy Work search screen on desktop, with filters and worker cards', altPhone: 'Easy Work home screen on a phone',
  ewT: 'Easy Work: three applications, one product',
  ewP: ['A marketplace connecting people who need a service with professionals nearby. I built the Vue 3 app, the admin panel and the API, in NestJS with MySQL.',
    'I published it all on a VPS with Docker, automatic HTTPS and daily backups. The project is offline today. The screens on this page are the code running locally, with sample data.'],
  traceT: 'Follow a search through the system', whoL: 'Who is searching', guest: 'Visitor', member: 'Confirmed account',
  steps: [
    ['App', 'Vue 3 + Pinia', 'Someone looks for an electrician', 'The app uses the phone’s location and a radius of 10, 30 or 50 km. Without location permission, search still works by state and city.'],
    ['API', 'NestJS', 'The API checks who is asking', 'The route accepts visitors but recognises signed-in users. This is where it decides whether the worker’s phone number may leave the server.'],
    ['Database', 'MySQL', 'The database finds nearby cities', 'Distance is computed inside the query with the Haversine formula. Brazilian cities are preloaded with latitude and longitude.'],
    ['Response', 'JSON', '', ''],
  ],
  resGuest: ['Visitors don’t receive the phone number', 'It never leaves the server. Hiding it only on screen would still expose it in the API response.'],
  resMember: ['With a confirmed email, contact details appear', 'Requiring confirmation keeps throwaway accounts from collecting phone numbers.'],
  traceN: 'Code shortened from the project. The worker and phone number are made up.',
  facts: [['3', 'applications: app, admin and API'], ['79', 'end-to-end tests on the API'], ['2', 'app languages: Portuguese and English'], ['7', 'days of backups kept on the server']],
  shots: [['ew-admin-c', 'Easy Work admin panel with categories to review', 'Admin: trades suggested by workers reach clients only after review.'], ['ew-admin-u', 'Account list in the Easy Work admin panel', 'Accounts: search by name, email or phone, with filters by account type.']],
  finT: 'Finanças: what you really spent',
  finP: 'A personal finance app that reads OFX, CSV and PDF bank statements. Money saved or moved between your own accounts doesn’t count as spending, and the month is summed up in one sentence.',
  finL: [['Imports that learn.', 'It suggests categories, skips what is already recorded and can be undone.'], ['AI assistant.', 'It uses the Claude API to find mistakes and propose fixes. Nothing changes without your approval.'], ['Safe updates.', 'It backs up, updates and rolls back on its own if something fails.']],
  finTech: 'Node.js, JavaScript, SQLite, PWA, Electron and Docker', finBtn: 'View code on GitHub', finAlt: 'Finanças home screen with the monthly summary', finN: 'Sample amounts. The app is in Portuguese.',
  expT: 'Experience',
  jobs: [
    ['Digiall.ai', 'Front-end Developer', 'Jan 2025 to Nov 2026', 'Led the modernization of a white-label education platform, gradually migrating a legacy Nuxt system to Vue 3. Wrote unit and end-to-end tests and resolved incidents and performance bottlenecks.', pt.jobs[0][4]],
    ['Hit Digital', 'Mid-level Front-end Developer', 'Apr 2024 to Feb 2026', 'For Movida, defined the front-end architecture of an enterprise platform in a monorepo and built its Design System. For Aviva Resorts, built the front end from day one.', pt.jobs[1][4]],
    ['Udikar', 'Full Stack Developer', 'Jan 2023 to Mar 2024', 'Built hybrid apps and back-end features, including authentication and business rules, and maintained .NET, Java and Laravel systems. Promoted from junior to mid-level.', pt.jobs[2][4]],
    ['Kontrip Viagens', 'Front-end Developer', 'Aug to Dec 2022', 'Built customer sign-up with token validation and dashboards with charts and interactive tables.', pt.jobs[3][4]],
    ['A&amp;L Informática', 'Front-end Intern', 'Jul to Sep 2021', 'Built responsive pages and maintained internal systems.', pt.jobs[4][4]],
  ],
  smallT: 'Other projects online',
  small: [[pt.small[0][0], 'Clients and plates', 'Registration and lookup by licence plate ending, with data stored in the browser. Vue 3, Vuetify and IndexedDB.'], [pt.small[1][0], 'Vue carousel', 'A component with touch, drag, keyboard and autoplay. Vue 3, Nuxt and Tailwind.']],
  stT: 'What I work with',
  stack: [pt.stack[0], ['Back end', ['Node.js, NestJS', 'REST APIs, JWT', 'MySQL', '.NET, Java and Laravel (maintenance)', 'Directus']], ['Architecture', ['Design System, Storybook', 'Nx monorepo', 'Micro-frontends', 'White-label', 'Atomic Design']], ['Quality and delivery', ['Vitest, Jest', 'Cypress, Supertest', 'Docker, Caddy, Nginx', 'GitHub Actions, GitLab CI', 'Accessibility']]],
  edu: [['Associate Degree in Internet Systems', 'Universidade Cruzeiro do Sul, in progress, expected in 2028. Before that, 8 semesters of Computer Science at IFTM (degree not completed).'], ['Languages', 'Native Portuguese and intermediate English (B1/B2), used at work.']],
  endT: 'Let’s talk?', endP: 'I’m open to remote front-end and full stack roles.',
  code: 'This site’s code',
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const code = [
  `const params = {
  jobOccupationIds: [eletricista.id],
  latitude, longitude,
  radiusKm: 30,
}

results.value = await searchWorkers(params)`,
  `@Get('paginated')
@UseGuards(OptionalJwtAuthGuard)
search(@Query() dto, @Request() req) {
  return this.view.get(
    dto,
    Boolean(req.user?.emailVerified),
  )
}`,
  `SELECT id, 6371 * 2 * ASIN(SQRT(
  POW(SIN(RADIANS(latitude - ?) / 2), 2) +
  COS(RADIANS(?)) * COS(RADIANS(latitude)) *
  POW(SIN(RADIANS(longitude - ?) / 2), 2)
)) AS distance
FROM city
HAVING distance <= ?
ORDER BY distance`,
].map(esc)
const json = (phone) => `{
  "data": [{
    "name": "Marcos Exemplo",
    "occupations": ["Eletricista"],
    "cities": ["Uberlândia"],
${phone ? '    <mark>"phone": "34 95550-0100"</mark>,\n' : ''}    "averageRating": 4.9
  }],
  "total": 1
}`

const page = (t) => {
  const d = t.dir
  const panes = [...t.steps.slice(0, 3).map((s, i) => [s[2], s[3], code[i]]), [...t.resGuest, json(false)]]
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<link rel="canonical" href="${URL_BASE}${t.path}">
<link rel="alternate" hreflang="pt-BR" href="${URL_BASE}">
<link rel="alternate" hreflang="en" href="${URL_BASE}en/">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${URL_BASE}${t.path}">
<meta property="og:image" content="${URL_BASE}img/og.png?v=2">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f1116">
<link rel="icon" href="${d}img/icon.svg?v=2" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600&family=Sofia+Sans+Condensed:wght@800&display=swap">
<link rel="stylesheet" href="${d}style.css?v=2">
</head>
<body>
<a class="skip" href="#projetos">${t.skip}</a>
<header class="hero">
  <div class="wrap">
    <div class="top"><a href="${d || './'}${t.path}">Ygor Alves</a><nav>${t.nav.map(([h, n], i) => `<a href="${h}"${i < 2 ? ' class="hide"' : ''}>${n}</a>`).join('')}<a href="${t.other}" hreflang="${t.lang === 'en' ? 'pt-BR' : 'en'}">${t.otherLabel}</a></nav></div>
    <div class="open">
      <div>
        <h1>${t.h1}</h1>
        <p class="lead">${t.lead}</p>
        <div class="acts"><a class="btn full" href="#projetos">${t.see}</a><a class="btn" href="${d}${t.cv}" download>${t.getCv}</a></div>
      </div>
      <div class="stage">
        <img class="desk" src="${d}img/ew-busca-d.webp" width="1600" height="1000" alt="${t.altDesk}">
        <img class="phone" src="${d}img/ew-home-m.webp" width="640" height="1385" alt="${t.altPhone}">
      </div>
    </div>
  </div>
</header>
<main>
<section class="band" id="projetos">
  <div class="wrap">
    <div class="split"><h2>${t.ewT}</h2><div>${t.ewP.map((p, i) => `<p${i ? ' style="margin-top:14px"' : ''}>${p}</p>`).join('')}</div></div>
    <div class="trace">
      <div class="bar"><h3>${t.traceT}</h3><div class="who" role="group" aria-label="${t.whoL}"><button type="button" data-who="guest" aria-pressed="true">${t.guest}</button><button type="button" data-who="member" aria-pressed="false">${t.member}</button></div></div>
      <div class="steps" role="tablist" aria-label="${t.traceT}">${t.steps.map((s, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="pane${i}" aria-selected="${i === 3}" tabindex="${i === 3 ? 0 : -1}"><b>${s[0]}</b><span>${s[1]}</span></button>`).join('')}</div>
      ${panes.map(([h, p, c], i) => `<div class="pane" role="tabpanel" id="pane${i}" aria-labelledby="tab${i}"${i === 3 ? '' : ' hidden'}><div><h3>${h}</h3><p>${p}</p></div><pre tabindex="0"><code>${c}</code></pre></div>`).join('\n      ')}
    </div>
    <p class="note">${t.traceN}</p>
    <dl class="facts">${t.facts.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join('')}</dl>
    <div class="shots">${t.shots.map(([f, a, c]) => `<figure><img loading="lazy" src="${d}img/${f}.webp" width="1600" height="1000" alt="${a}"><figcaption>${c}</figcaption></figure>`).join('')}</div>
  </div>
</section>
<section class="band fin">
  <div class="wrap split">
    <div><h2>${t.finT}</h2><p>${t.finP}</p><ul>${t.finL.map(([b, p]) => `<li><b>${b}</b> ${p}</li>`).join('')}</ul><p class="note">${t.finTech}. ${t.finN}</p><a class="btn" href="${GITHUB}/gestao-financeira">${t.finBtn}</a></div>
    <img class="phone" src="${d}img/fin-m.webp" width="640" height="1385" alt="${t.finAlt}">
  </div>
</section>
<section class="band" id="experiencia">
  <div class="wrap">
    <h2>${t.expT}</h2>
    <ol class="jobs">${t.jobs.map(([c, r, w, p, k]) => `<li><h3>${c}</h3><div><b>${r}</b><p class="when">${w}</p></div><div><p>${p}</p><p class="tech">${k}</p></div></li>`).join('')}</ol>
    <h3 style="margin-top:56px">${t.smallT}</h3>
    <div class="small" style="margin-top:20px">${t.small.map(([u, n, p]) => `<a href="${u}"><h3>${n}</h3><p>${p}</p></a>`).join('')}</div>
  </div>
</section>
<section class="band stack">
  <div class="wrap">
    <h2>${t.stT}</h2>
    <div class="cols">${t.stack.map(([n, l]) => `<div><h3>${n}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    <div class="edu">${t.edu.map(([n, p]) => `<div><h3>${n}</h3><p>${p}</p></div>`).join('')}</div>
  </div>
</section>
</main>
<footer class="band end" id="contato">
  <div class="wrap">
    <h2>${t.endT}</h2><p>${t.endP}</p>
    <a class="mail" href="mailto:${MAIL}">${MAIL}</a>
    <div class="foot"><a href="${LINKEDIN}">LinkedIn</a><a href="${GITHUB}">GitHub</a><a href="${d}${t.cv}" download>${t.getCv}</a><a href="${GITHUB}/ygor-santts.github.io">${t.code}</a></div>
  </div>
</footer>
<script type="application/json" id="res">${JSON.stringify({ guest: [...t.resGuest, json(false)], member: [...t.resMember, json(true)] }).replace(/</g, '\\u003c')}</script>
<script src="${d}app.js"></script>
</body>
</html>
`
}

mkdirSync('en', { recursive: true })
writeFileSync('index.html', page(pt))
writeFileSync('en/index.html', page(en))
console.log('ok')
