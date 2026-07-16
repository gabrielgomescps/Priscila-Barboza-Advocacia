# Site Advocacia Barboza — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Build a React website (Home, Área, Mentoria pages) for Dra. Priscila Barboza's law practice, recreating the approved design spec exactly, with no backend — contact flows open WhatsApp with a pre-filled message.

**Architecture:** Vite + React (JS) single-page app with `react-router-dom` for real routes (`/`, `/area/:area`, `/mentoria`). Plain CSS files colocated with each component/page, sharing color/font tokens from `src/styles/tokens.css`. All business copy (areas, testimonials, FAQs, mentoria content) lives in `src/data/*.js` modules, separate from markup. Pure logic (WhatsApp URL building, area lookup, contact message formatting) is unit-tested with Vitest; visual/layout correctness is verified manually in the browser since there is no UI test framework in scope.

**Tech Stack:** Vite, React 18, react-router-dom, Vitest (pure-logic unit tests only), plain CSS, Google Fonts (Cormorant Garamond, Instrument Sans).

## Global Constraints

- Project lives in `D:\Claude\PriscilaBarboza\site` (new subfolder; do not touch files in `D:\Claude\PriscilaBarboza` root).
- No TypeScript — plain `.jsx`/`.js`.
- No Tailwind, no CSS-in-JS — plain `.css` files only.
- No backend, no network calls other than opening `wa.me` / `mailto:` links in a new tab.
- Color tokens (exact values): dark `#16130E`, gold `#BE9B5C`, gold-light `#D9BC85`, bg `#F7F3EB`, paper `#FFFCF5`, text `#241F16`.
- Fonts: Cormorant Garamond (serif, titles) and Instrument Sans (sans, body), loaded via Google Fonts `<link>` tags in `index.html`.
- Business data (name, OAB, city, WhatsApp, email, mentoria pricing) lives only in `src/config.js` — never hardcoded elsewhere.
- Copy throughout (bios, testimonials, FAQ answers) is the content already authored in the approved design handoff (`design_handoff_barboza_website/Site-Advocacia.dc.html`) — reuse it verbatim, it is the user's own project content, not to be replaced with new invented copy.
- Every task must end in a state where `npm run build` succeeds from `site/`.

---

## File Structure

```
site/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx
    App.jsx
    config.js
    styles/
      tokens.css
      base.css
    utils/
      whatsapp.js
      whatsapp.test.js
      contactMessage.js
      contactMessage.test.js
    data/
      areas.js
      areas.test.js
      home.js
      mentoria.js
    assets/
      pb-logo.jpg
      priscila.jpg
      priscila-prof.jpg
    components/
      Card.jsx / Card.css
      Accordion.jsx / Accordion.css
      Hero.jsx / Hero.css
      Header.jsx / Header.css
      Footer.jsx / Footer.css
      Fab.jsx / Fab.css
      ContactForm.jsx / ContactForm.css
    pages/
      Home.jsx / Home.css
      AreaPage.jsx / AreaPage.css
      Mentoria.jsx / Mentoria.css
```

---

### Task 1: Scaffold project, copy assets, design tokens

**Files:**
- Create: `site/` (via Vite scaffold command)
- Create: `site/src/assets/pb-logo.jpg`, `site/src/assets/priscila.jpg`, `site/src/assets/priscila-prof.jpg`
- Create: `site/src/styles/tokens.css`
- Create: `site/src/styles/base.css`
- Modify: `site/index.html`
- Modify: `site/src/main.jsx`

**Interfaces:**
- Produces: CSS custom properties on `:root` — `--color-dark`, `--color-gold`, `--color-gold-light`, `--color-bg`, `--color-paper`, `--color-text`, `--font-serif`, `--font-sans` — used by every later task's CSS.
- Produces: utility classes used everywhere downstream: `.serif`, `.ct`, `.sec`, `.sec-paper`, `.sec-areia`, `.eyebrow`, `.h1`, `.h2`, `.lead`, `.dim`, `.btn`/`.btn-p`/`.btn-d`/`.btn-ol`/`.btn-sm`, `.w100`, `.fx`, `.ac`, `.jb`, `.jc`, `.wrap`, `.gap10`/`.gap12`/`.gap24`.

- [x] **Step 1: Scaffold the Vite React project**

Run from `D:\Claude\PriscilaBarboza`:
```bash
npm create vite@latest site -- --template react
cd site
npm install
```

- [x] **Step 2: Install react-router-dom and vitest**

```bash
npm install react-router-dom
npm install -D vitest
```

Add to `site/package.json` `"scripts"`:
```json
"test": "vitest run"
```

- [x] **Step 3: Copy image assets into the project**

```bash
mkdir -p src/assets
cp "../Website advocacia pessoa física.zip" /tmp/pb.zip 2>/dev/null || true
```

Instead of unzipping again, copy directly from the already-extracted handoff folder and from the loose files already present in `D:\Claude\PriscilaBarboza`:
```bash
cp "C:/Users/icaro/AppData/Local/Temp/claude/D--Claude-Skills-superpowers-main/69d94349-939a-4588-b285-860cce5ed28c/scratchpad/pb-site/design_handoff_barboza_website/pb-logo.jpg" src/assets/pb-logo.jpg
cp "C:/Users/icaro/AppData/Local/Temp/claude/D--Claude-Skills-superpowers-main/69d94349-939a-4588-b285-860cce5ed28c/scratchpad/pb-site/design_handoff_barboza_website/priscila.jpg" src/assets/priscila.jpg
cp "../PB Prof imagem.jpg" src/assets/priscila-prof.jpg
```

If the scratchpad path is no longer available, re-extract from `D:\Claude\PriscilaBarboza\Website advocacia pessoa física.zip` (`design_handoff_barboza_website/pb-logo.jpg` and `priscila.jpg`) instead.

- [x] **Step 4: Write design tokens**

Create `site/src/styles/tokens.css`:
```css
:root {
  --color-dark: #16130E;
  --color-gold: #BE9B5C;
  --color-gold-light: #D9BC85;
  --color-bg: #F7F3EB;
  --color-paper: #FFFCF5;
  --color-text: #241F16;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-sans: 'Instrument Sans', system-ui, sans-serif;
}
```

- [x] **Step 5: Write base styles**

Create `site/src/styles/base.css`:
```css
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: var(--font-sans);
  background: var(--color-bg);
  color: var(--color-text);
  -webkit-font-smoothing: antialiased;
}
a { color: var(--color-dark); text-decoration: none; }
a:hover { color: var(--color-gold); }
.serif { font-family: var(--font-serif); font-weight: 600; }
.ct { max-width: 1140px; margin: 0 auto; padding: 0 22px; box-sizing: border-box; }
.sec { padding: 72px 0; }
.sec-paper { background: var(--color-paper); border-top: 1px solid rgba(22,19,14,.07); border-bottom: 1px solid rgba(22,19,14,.07); }
.sec-areia { background: #ECE3D0; }
.eyebrow { letter-spacing: .16em; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #A5854B; margin: 0; }
.h1 { font-size: clamp(38px,7vw,66px); line-height: 1.05; margin: 14px 0 0; letter-spacing: -.01em; }
.h2 { font-size: clamp(29px,4.5vw,44px); line-height: 1.1; margin: 12px 0 0; }
.lead { font-size: 16.5px; line-height: 1.7; color: #57503F; max-width: 660px; margin: 0; }
.dim { color: rgba(245,239,227,.72); }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 15px 28px; border-radius: 999px; font-weight: 600; font-size: 15px; text-decoration: none; cursor: pointer; border: 0; font-family: inherit; line-height: 1; transition: transform .22s, background .22s, color .22s, border-color .22s; }
.btn:hover { transform: translateY(-2px); }
.btn-p { background: var(--color-gold); color: #FFFDF8; }
.btn-p:hover { background: #8F7440; color: #FFFDF8; }
.btn-d { background: var(--color-dark); color: #F5EFE3; }
.btn-d:hover { background: #2E2820; color: #F5EFE3; }
.btn-ol { background: transparent; border: 1px solid rgba(245,239,227,.4); color: #F5EFE3; }
.btn-ol:hover { border-color: var(--color-gold-light); color: #EFD3A0; }
.btn-sm { padding: 11px 18px; font-size: 13px; }
.w100 { width: 100%; }
.fx { display: flex; }
.ac { align-items: center; }
.jb { justify-content: space-between; }
.jc { justify-content: center; }
.wrap { flex-wrap: wrap; }
.gap10 { gap: 10px; }
.gap12 { gap: 12px; }
.gap24 { gap: 24px; }
@media (min-width: 920px) {
  .sec { padding: 104px 0; }
}
```

- [x] **Step 6: Wire up index.html with fonts and title**

Replace `site/index.html` with:
```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dra. Priscila Barboza — Advocacia Trabalhista, Cível e Previdenciária</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [x] **Step 7: Import tokens/base CSS in main.jsx**

Edit `site/src/main.jsx` so its CSS imports are:
```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Leave the default `App.jsx` from the Vite template as-is for now — it gets replaced in Task 8 (final routing).

- [x] **Step 8: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors, `dist/` is created.

- [x] **Step 9: Commit**

```bash
git add site/
git commit -m "Scaffold Vite React project with design tokens and base styles"
```

---

### Task 2: Config module and WhatsApp URL utility

**Files:**
- Create: `site/src/config.js`
- Create: `site/src/utils/whatsapp.js`
- Create: `site/src/utils/whatsapp.test.js`

**Interfaces:**
- Produces: `export const config` object with fields `nome`, `oab`, `cidade`, `whatsapp`, `email`, `publicoMentoria`, `valorMentoria`, `parcelasMentoria`, `garantiaDias` — imported by every component/page task from here on.
- Produces: `export function buildWhatsAppUrl(whatsapp: string, message: string): string` — imported by `Header`, `Footer`, `Fab`, `ContactForm`, `Home`, `AreaPage`, `Mentoria`.

- [x] **Step 1: Write the failing test**

Create `site/src/utils/whatsapp.test.js`:
```js
import { describe, it, expect } from 'vitest';
import { buildWhatsAppUrl } from './whatsapp';

describe('buildWhatsAppUrl', () => {
  it('normalizes an 11-digit Brazilian number by prefixing country code 55', () => {
    const url = buildWhatsAppUrl('(19) 99393-0660', 'Olá');
    expect(url).toBe('https://wa.me/5519993930660?text=Ol%C3%A1');
  });

  it('leaves an already-international number untouched', () => {
    const url = buildWhatsAppUrl('5519993930660', 'Oi');
    expect(url).toBe('https://wa.me/5519993930660?text=Oi');
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/utils/whatsapp.test.js`
Expected: FAIL — `Cannot find module './whatsapp'`

- [x] **Step 3: Write config.js and whatsapp.js**

Create `site/src/config.js`:
```js
export const config = {
  nome: 'Dra. Priscila Barboza',
  oab: 'OAB/SP 123.456',
  cidade: 'Campinas – SP',
  whatsapp: '(19) 99393-0660',
  email: 'contato@barbozaadvocacia.adv.br',
  publicoMentoria: 'advogados recém-formados e com até 3 anos de OAB',
  valorMentoria: 'R$ 1.997',
  parcelasMentoria: '12x de R$ 197',
  garantiaDias: 7,
};
```

Create `site/src/utils/whatsapp.js`:
```js
export function buildWhatsAppUrl(whatsapp, message) {
  const digits = String(whatsapp).replace(/\D/g, '');
  const number = digits.length <= 11 ? `55${digits}` : digits;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
```

- [x] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/utils/whatsapp.test.js`
Expected: PASS (2 tests)

- [x] **Step 5: Commit**

```bash
git add site/src/config.js site/src/utils/whatsapp.js site/src/utils/whatsapp.test.js
git commit -m "Add business config and WhatsApp URL utility"
```

---

### Task 3: Areas content data module

**Files:**
- Create: `site/src/data/areas.js`
- Create: `site/src/data/areas.test.js`

**Interfaces:**
- Consumes: nothing (pure data module).
- Produces: `export const areas` — object keyed by `trabalhista` / `civel` / `previdenciario`, each with `{ nome, tag, card, hero, lead, cta, direitos: [{n,t,d}], casos: [string], faq: [{q,a}] }`. `export const areaOrder` — `['trabalhista', 'civel', 'previdenciario']`. `export function getArea(slug)` — returns the area object or `null`. Consumed by `Home` (task 8) and `AreaPage` (task 9).

- [x] **Step 1: Write the failing test**

Create `site/src/data/areas.test.js`:
```js
import { describe, it, expect } from 'vitest';
import { getArea, areaOrder } from './areas';

describe('getArea', () => {
  it('returns the area content for a known slug', () => {
    const area = getArea('civel');
    expect(area.nome).toBe('Direito Cível');
    expect(area.direitos.length).toBeGreaterThan(0);
    expect(area.faq.length).toBeGreaterThan(0);
  });

  it('returns null for an unknown slug', () => {
    expect(getArea('inexistente')).toBeNull();
  });

  it('exposes the three areas in display order', () => {
    expect(areaOrder).toEqual(['trabalhista', 'civel', 'previdenciario']);
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/data/areas.test.js`
Expected: FAIL — `Cannot find module './areas'`

- [x] **Step 3: Write areas.js**

Create `site/src/data/areas.js`:
```js
export const areas = {
  trabalhista: {
    nome: 'Direito Trabalhista',
    tag: 'Para quem trabalha',
    card: 'Demissão, verbas não pagas, horas extras, assédio, trabalho sem registro, acidente de trabalho. Para quem vive do próprio trabalho — e merece respeito por ele.',
    hero: 'Trabalhou? Então você tem direitos. E eles têm valor.',
    lead: 'Demissão, salário atrasado, horas que ninguém pagou, humilhação no ambiente de trabalho: a lei protege quem trabalha — mesmo sem carteira assinada. Aqui você entende o que pode cobrar, em linguagem simples.',
    cta: 'A empresa não fez a parte dela? Vamos conversar.',
    direitos: [
      { n: '01', t: 'Verbas rescisórias', d: 'Saldo de salário, aviso prévio, férias, 13º e FGTS: na demissão, cada valor tem regra e prazo. Se algo não foi pago corretamente, é possível calcular e cobrar na Justiça.' },
      { n: '02', t: 'Horas extras', d: 'Trabalhou além da jornada e não recebeu? As horas extras — e os reflexos delas em férias, 13º e FGTS — podem ser cobradas até 5 anos para trás.' },
      { n: '03', t: 'Assédio moral', d: 'Humilhações, cobranças abusivas e perseguição no trabalho geram direito a indenização. O que você viveu importa — e pode ser provado com mensagens, e-mails e testemunhas.' },
      { n: '04', t: 'Reconhecimento de vínculo', d: 'Trabalhou sem carteira assinada? A lei protege quem trabalhou de fato, mesmo sem registro. É possível reconhecer o vínculo e receber os direitos de todo o período.' },
      { n: '05', t: 'Acidente de trabalho', d: 'Acidentes e doenças causadas pelo trabalho garantem estabilidade no emprego, indenização e benefícios do INSS. A empresa tem responsabilidades que não pode ignorar.' },
    ],
    casos: ['Demissão sem justa causa', 'Rescisão indireta', 'Verbas não pagas', 'Horas extras e banco de horas', 'Assédio moral e sexual', 'Trabalho sem registro', 'Acidente e doença ocupacional', 'Adicional de insalubridade e periculosidade'],
    faq: [
      { q: 'Processar a empresa pode "sujar meu nome" no mercado?', a: 'Não existe lista legal de trabalhadores que processaram empresas — e manter uma seria ilegal. Buscar um direito seu é legítimo, e avaliamos juntos riscos e benefícios antes de qualquer decisão.' },
      { q: 'Até quando posso entrar com a ação?', a: 'Em regra, você tem até 2 anos após o fim do contrato para agir, cobrando os direitos dos últimos 5 anos trabalhados. Por isso, quanto antes analisarmos o caso, melhor.' },
      { q: 'Não tenho provas por escrito. E agora?', a: 'Mensagens de WhatsApp, e-mails, cartões de ponto, testemunhas e registros da própria empresa podem servir de prova. Na análise do caso, mapeamos juntos o que você tem — e o que dá para conseguir.' },
    ],
  },
  civel: {
    nome: 'Direito Cível',
    tag: 'Para o seu dia a dia',
    card: 'Contratos, indenizações por danos morais e materiais, cobranças, problemas de consumo e questões de família — resolvidos com estratégia e linguagem clara.',
    hero: 'Quando o combinado não é cumprido, a lei tem resposta.',
    lead: 'Um contrato descumprido, um produto com defeito, uma cobrança injusta, um dano que ninguém quer reparar: o Direito Cível existe para reequilibrar essas relações — e você não precisa aceitar o prejuízo calado.',
    cta: 'Sofreu um prejuízo que não era seu? Vamos conversar.',
    direitos: [
      { n: '01', t: 'Direito do consumidor', d: 'Produto com defeito, serviço mal prestado, cobrança indevida, negativação injusta: o Código de Defesa do Consumidor está do seu lado e prevê reparação — inclusive por dano moral.' },
      { n: '02', t: 'Indenizações', d: 'Danos morais e materiais causados por empresas ou pessoas podem ser reparados judicialmente. Avalio cada caso com realismo: você sai da consulta sabendo o que é viável.' },
      { n: '03', t: 'Contratos', d: 'Antes de assinar — ou quando o combinado não foi cumprido: análise, negociação e revisão de contratos explicadas em linguagem que você entende.' },
      { n: '04', t: 'Cobranças', d: 'Para quem precisa cobrar uma dívida ou está sendo cobrado de forma abusiva: negociação, defesa e ação judicial quando necessário.' },
      { n: '05', t: 'Família', d: 'Divórcio, pensão alimentícia e guarda dos filhos, conduzidos com a serenidade e a discrição que esses momentos exigem.' },
    ],
    casos: ['Danos morais e materiais', 'Negativação indevida', 'Produto ou serviço com defeito', 'Cobranças abusivas', 'Elaboração e revisão de contratos', 'Acidentes de trânsito', 'Divórcio e pensão alimentícia'],
    faq: [
      { q: 'Todo aborrecimento gera indenização por dano moral?', a: 'Não — e desconfie de quem promete o contrário. O dano moral existe quando a situação ultrapassa o mero aborrecimento e atinge sua dignidade. Na análise do caso, digo com franqueza se vale a pena agir.' },
      { q: 'Fui negativado injustamente. O que fazer?', a: 'Guarde os comprovantes e não pague nada por impulso. É possível exigir a retirada do seu nome dos cadastros, o cancelamento da cobrança e, a depender do caso, indenização.' },
      { q: 'Dá para resolver sem processo?', a: 'Muitas vezes, sim. Notificações e negociação resolvem boa parte dos conflitos com mais rapidez e menos desgaste. O processo é ferramenta — não a única saída.' },
    ],
  },
  previdenciario: {
    nome: 'Direito Previdenciário',
    tag: 'Para quem contribuiu',
    card: 'Aposentadorias, auxílio-doença, BPC/LOAS, pensão por morte, revisões e benefícios negados pelo INSS. Para quem fez a sua parte a vida inteira.',
    hero: 'Você contribuiu a vida inteira. Agora é a vez do INSS fazer a parte dele.',
    lead: 'Benefício negado, perícia injusta, aposentadoria com valor menor do que o devido: são situações mais comuns do que deveriam — e quase sempre têm solução administrativa ou judicial. Vamos entender o seu caso.',
    cta: 'O INSS disse não? Isso não é o fim da história.',
    direitos: [
      { n: '01', t: 'Aposentadorias', d: 'Por idade, por tempo de contribuição ou especial: cada modalidade tem regras próprias, e planejar antes de dar entrada pode mudar o valor do benefício para o resto da vida.' },
      { n: '02', t: 'Benefício por incapacidade', d: 'Auxílio-doença e aposentadoria por incapacidade para quem não pode trabalhar. Se a perícia negou, ainda existem caminhos — recurso administrativo e ação judicial.' },
      { n: '03', t: 'BPC/LOAS', d: 'Um salário mínimo por mês para idosos a partir de 65 anos e pessoas com deficiência em situação de baixa renda — mesmo para quem nunca contribuiu ao INSS.' },
      { n: '04', t: 'Pensão por morte', d: 'Amparo à família em um dos momentos mais difíceis: análise de dependentes, prazos e valores, tratada com agilidade e respeito.' },
      { n: '05', t: 'Revisões e benefícios negados', d: 'Benefício negado ou concedido com valor menor do que o devido? Uma revisão criteriosa do cálculo e do processo pode corrigir erros do INSS.' },
    ],
    casos: ['Aposentadoria por idade', 'Aposentadoria especial', 'Auxílio-doença negado', 'BPC/LOAS', 'Pensão por morte', 'Revisão de benefício', 'Aposentadoria rural', 'Planejamento previdenciário'],
    faq: [
      { q: 'Meu benefício foi negado. E agora?', a: 'A negativa do INSS não é a palavra final. Analisamos o motivo, reunimos os documentos certos e escolhemos o melhor caminho: recurso administrativo ou ação judicial. Muitos benefícios negados são concedidos depois.' },
      { q: 'Nunca contribuí para o INSS. Tenho algum direito?', a: 'Possivelmente, sim. O BPC/LOAS garante um salário mínimo a idosos a partir de 65 anos e a pessoas com deficiência em situação de baixa renda, sem exigir contribuição.' },
      { q: 'Preciso sair de casa para resolver?', a: 'Na maioria dos casos, não. O processo no INSS é digital e o atendimento pode ser feito por WhatsApp e videochamada — com o mesmo cuidado do presencial.' },
    ],
  },
};

export const areaOrder = ['trabalhista', 'civel', 'previdenciario'];

export function getArea(slug) {
  return areas[slug] ?? null;
}
```

- [x] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/data/areas.test.js`
Expected: PASS (3 tests)

- [x] **Step 5: Commit**

```bash
git add site/src/data/areas.js site/src/data/areas.test.js
git commit -m "Add areas content data module"
```

---

### Task 4: Card and Accordion components

**Files:**
- Create: `site/src/components/Card.jsx`, `site/src/components/Card.css`
- Create: `site/src/components/Accordion.jsx`, `site/src/components/Accordion.css`

**Interfaces:**
- Produces: `<Card as={Tag} className="" ...rest}>` — renders `Tag` (default `'div'`) with `card ${className}` and forwards all other props (e.g. `to`, `onClick`). Consumed by `Home` (task 8) and `Mentoria` (task 10).
- Produces: `<Accordion items={[{ q, a }]} />` — self-contained open/close state per item. Consumed by `Home`, `AreaPage`, `Mentoria`.

- [x] **Step 1: Write Card.jsx**

Create `site/src/components/Card.jsx`:
```jsx
import './Card.css';

export default function Card({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
```

- [x] **Step 2: Write Card.css**

Create `site/src/components/Card.css`:
```css
.card--area { background: var(--color-bg); border: 1px solid rgba(22,19,14,.12); padding: 30px 26px 26px; cursor: pointer; transition: transform .25s, box-shadow .25s, border-color .25s; display: flex; flex-direction: column; gap: 14px; }
.card--area:hover { transform: translateY(-5px); border-color: rgba(190,155,92,.6); box-shadow: 0 18px 40px rgba(22,19,14,.12); }
.acard-t { font-size: 25px; margin: 0; line-height: 1.1; }
.acard-d { margin: 0; font-size: 14.5px; line-height: 1.65; color: #5C5546; flex: 1; }
.alink { font-size: 13.5px; font-weight: 600; color: var(--color-dark); display: inline-flex; gap: 7px; align-items: center; }
.arr { transition: transform .25s; display: inline-block; }
.card--area:hover .arr { transform: translateX(4px); }

.card--depo { background: rgba(247,243,235,.05); border: 1px solid rgba(247,243,235,.13); padding: 28px; display: flex; flex-direction: column; gap: 14px; margin: 0; }
.card--depo-light { background: var(--color-paper); border: 1px solid rgba(22,19,14,.12); }
.depo-q { font-size: 46px; color: var(--color-gold-light); line-height: .6; height: 18px; }
.depo-x { margin: 0; font-size: 15px; line-height: 1.7; color: rgba(247,243,235,.9); flex: 1; }
.card--depo-light .depo-x { color: #453F33; }
.depo-a { font-size: 13px; color: rgba(247,243,235,.55); line-height: 1.5; }
.card--depo-light .depo-a { color: #7D7566; }
.depo-n { color: #F5EFE3; font-weight: 600; }
.card--depo-light .depo-n { color: var(--color-text); }
```

- [x] **Step 3: Write Accordion.jsx**

Create `site/src/components/Accordion.jsx`:
```jsx
import { useState } from 'react';
import './Accordion.css';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="faq">
      {items.map((item, i) => (
        <div className="fitem" key={item.q}>
          <button className="fq" onClick={() => setOpenIndex((cur) => (cur === i ? -1 : i))}>
            <span>{item.q}</span>
            <span className="fplus">{openIndex === i ? '−' : '+'}</span>
          </button>
          {openIndex === i && <p className="fa">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
```

- [x] **Step 4: Write Accordion.css**

Create `site/src/components/Accordion.css`:
```css
.faq { border-top: 1px solid rgba(22,19,14,.16); max-width: 840px; margin: 38px 0 0; }
.fitem { border-bottom: 1px solid rgba(22,19,14,.16); }
.fq { background: none; border: 0; padding: 20px 0; font-family: inherit; font-size: 16px; font-weight: 600; color: var(--color-text); text-align: left; width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 18px; cursor: pointer; }
.fplus { font-size: 26px; color: var(--color-gold); font-weight: 500; flex: none; line-height: 1; font-family: var(--font-serif); }
.fa { margin: 0; padding: 0 40px 22px 0; font-size: 15px; line-height: 1.72; color: #5B5445; max-width: 720px; }
```

- [x] **Step 5: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors (these components aren't imported anywhere yet, so this only checks for syntax errors — Vite still compiles unreferenced files if you temporarily import them; skip if build ignores unused files, and instead run `npx eslint src/components/Card.jsx src/components/Accordion.jsx` if ESLint is configured, otherwise proceed to Task 5 where they're consumed for the first real check).

- [x] **Step 6: Commit**

```bash
git add site/src/components/Card.jsx site/src/components/Card.css site/src/components/Accordion.jsx site/src/components/Accordion.css
git commit -m "Add Card and Accordion components"
```

---

### Task 5: Hero component

**Files:**
- Create: `site/src/components/Hero.jsx`, `site/src/components/Hero.css`

**Interfaces:**
- Produces: `<Hero variant="home"|"area"|"mentoria" eyebrow={string} image={url} imageAlt={string}>{children}</Hero>`. Consumed by `Home`, `AreaPage`, `Mentoria` (tasks 8-10).

- [x] **Step 1: Write Hero.jsx**

Create `site/src/components/Hero.jsx`:
```jsx
import './Hero.css';

export default function Hero({ variant = 'home', eyebrow, image, imageAlt, children }) {
  return (
    <section className={`hero hero--${variant}`}>
      {image && (
        <>
          <img className="hero-bg" src={image} alt={imageAlt || ''} />
          <div className="hero-ov" />
        </>
      )}
      <div className="ct">
        <div className="hero-c">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
```

- [x] **Step 2: Write Hero.css**

Create `site/src/components/Hero.css`:
```css
.hero { position: relative; overflow: hidden; background: #0E0C08; color: #F5EFE3; padding: 150px 0 104px; }
.hero-bg { position: absolute; top: 0; right: 0; bottom: 0; left: auto; width: min(52%,620px); height: 100%; object-fit: cover; object-position: 50% 8%; filter: saturate(.85) contrast(1.02); mask-image: linear-gradient(to left,#000 62%,transparent 100%); -webkit-mask-image: linear-gradient(to left,#000 62%,transparent 100%); }
.hero-ov { position: absolute; inset: 0; background: linear-gradient(97deg,rgba(13,10,6,.55) 0%,rgba(13,10,6,.3) 55%,rgba(26,20,11,.16) 100%); }
.hero-c { position: relative; z-index: 2; max-width: 640px; }
.hero .eyebrow { color: #D9BC85; }
.hero-t { color: #FBF6EA; max-width: 860px; }
.hero-em { color: #D9BC85; font-style: italic; font-weight: 500; }
.hero-note { font-size: 13px; color: rgba(245,239,227,.55); margin: 20px 0 0; }

.hero--area { background: #ECE3D0; color: var(--color-text); padding: 126px 0 66px; }
.hero--area .eyebrow { color: #A5854B; }

.hero--mentoria { background: radial-gradient(900px 520px at 12% -14%, rgba(217,188,133,.3), transparent 55%), #16130E; padding: 132px 0 88px; }
.mbadge { display: inline-flex; padding: 7px 15px; border: 1px solid rgba(217,188,133,.55); border-radius: 999px; color: #D9BC85; font-size: 11.5px; letter-spacing: .15em; text-transform: uppercase; font-weight: 600; }

@media (max-width: 919px) {
  .hero-bg { width: 100%; left: 0; mask-image: none; -webkit-mask-image: none; object-position: 50% 8%; }
  .hero-ov { background: linear-gradient(180deg,rgba(13,10,6,.92) 0%,rgba(13,10,6,.82) 100%); }
}
@media (min-width: 920px) {
  .hero { padding: 172px 0 112px; }
  .hero--area { padding: 160px 0 84px; }
  .hero--mentoria { padding: 172px 0 106px; }
}
```

- [x] **Step 3: Commit**

```bash
git add site/src/components/Hero.jsx site/src/components/Hero.css
git commit -m "Add Hero component"
```

---

### Task 6: Header, Footer, Fab and minimal App shell

**Files:**
- Create: `site/src/components/Header.jsx`, `site/src/components/Header.css`
- Create: `site/src/components/Footer.jsx`, `site/src/components/Footer.css`
- Create: `site/src/components/Fab.jsx`, `site/src/components/Fab.css`
- Modify: `site/src/App.jsx` (replace Vite template default with router shell + these three)
- Modify: `site/src/main.jsx` (wrap `<App />` in `<BrowserRouter>`)

**Interfaces:**
- Consumes: `config` (Task 2), `buildWhatsAppUrl` (Task 2).
- Produces: `<Header />`, `<Footer />`, `<Fab />` — no props, self-contained. Consumed by `App.jsx` for the rest of the plan.

- [x] **Step 1: Write Header.jsx**

Create `site/src/components/Header.jsx`:
```jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import logo from '../assets/pb-logo.jpg';
import './Header.css';

const NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Trabalhista', to: '/area/trabalhista' },
  { label: 'Cível', to: '/area/civel' },
  { label: 'Previdenciário', to: '/area/previdenciario' },
  { label: 'Mentoria', to: '/mentoria' },
  { label: 'Contato', to: '/#contato' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);

  return (
    <>
      <header className="hdr">
        <div className="ct fx ac jb hdr-i">
          <Link className="logo fx ac" to="/">
            <img className="logo-img" src={logo} alt="Barboza Advocacia" />
          </Link>
          <nav className="nav-d">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} className="nav-l" to={link.to}>{link.label}</Link>
            ))}
          </nav>
          <div className="fx ac gap10">
            <a className="btn btn-p btn-sm" href={waUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <button className="ham" onClick={() => setMenuOpen((v) => !v)} aria-label="Abrir menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="mmenu">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} className="mm-l" to={link.to} onClick={() => setMenuOpen(false)}>{link.label}</Link>
          ))}
        </div>
      )}
    </>
  );
}
```

- [x] **Step 2: Write Header.css**

Create `site/src/components/Header.css`:
```css
.hdr { position: fixed; top: 0; left: 0; right: 0; z-index: 50; background: rgba(13,11,8,.95); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid rgba(190,155,92,.28); }
.hdr-i { height: 66px; }
.logo-img { height: 54px; width: 132px; object-fit: cover; display: block; mix-blend-mode: screen; }
.logo { text-decoration: none; }
.nav-d { display: none; }
.nav-l { cursor: pointer; font-size: 14px; font-weight: 500; text-decoration: none; color: #D8CEB8; }
.nav-l:hover { color: #D9BC85; }
.ham { display: inline-flex; background: none; border: 0; cursor: pointer; padding: 8px; color: #EDE4D0; }
.mmenu { position: fixed; top: 66px; left: 0; right: 0; z-index: 49; background: #14110B; border-bottom: 1px solid rgba(190,155,92,.3); padding: 8px 22px 18px; display: flex; flex-direction: column; box-shadow: 0 24px 40px rgba(0,0,0,.45); }
.mm-l { padding: 14px 2px; font-size: 16px; text-decoration: none; color: #EDE4D0; border-bottom: 1px solid rgba(240,233,216,.12); cursor: pointer; font-weight: 500; }
@media (min-width: 920px) {
  .hdr-i { height: 74px; }
  .mmenu { display: none; }
  .nav-d { display: flex; align-items: center; gap: 26px; }
  .ham { display: none; }
}
```

- [x] **Step 3: Write Footer.jsx**

Create `site/src/components/Footer.jsx`:
```jsx
import { Link } from 'react-router-dom';
import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import logo from '../assets/pb-logo.jpg';
import './Footer.css';

export default function Footer() {
  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);
  const year = new Date().getFullYear();

  return (
    <footer className="ftr">
      <div className="ct fgrid">
        <div>
          <img src={logo} alt="Barboza Advocacia" style={{ height: 84, width: 'auto', display: 'block', mixBlendMode: 'screen', margin: '-12px 0 2px -8px' }} />
          <p className="ftr-d">Advocacia trabalhista, cível e previdenciária em {config.cidade} — atendimento presencial e online para todo o Brasil.</p>
          <p className="ftr-d">{config.oab}</p>
        </div>
        <div>
          <h4 className="ftr-h">Navegação</h4>
          <nav className="fnav">
            <Link className="f-l" to="/">Início</Link>
            <Link className="f-l" to="/mentoria">Mentoria</Link>
            <Link className="f-l" to="/#contato">Contato</Link>
          </nav>
        </div>
        <div>
          <h4 className="ftr-h">Áreas</h4>
          <nav className="fnav">
            <Link className="f-l" to="/area/trabalhista">Trabalhista</Link>
            <Link className="f-l" to="/area/civel">Cível</Link>
            <Link className="f-l" to="/area/previdenciario">Previdenciário</Link>
          </nav>
        </div>
        <div>
          <h4 className="ftr-h">Contato</h4>
          <nav className="fnav">
            <a className="f-l" href={waUrl} target="_blank" rel="noopener noreferrer">WhatsApp · {config.whatsapp}</a>
            <a className="f-l" href={`mailto:${config.email}`}>{config.email}</a>
            <span className="f-l">{config.cidade}</span>
          </nav>
        </div>
      </div>
      <div className="ct legal">
        © {year} {config.nome} · {config.oab}. Todos os direitos reservados.<br />
        Site de caráter meramente informativo, em conformidade com o Código de Ética e Disciplina da OAB e com o Provimento nº 205/2021 do Conselho Federal da OAB. Nenhum conteúdo desta página constitui promessa de resultado.
      </div>
    </footer>
  );
}
```

- [x] **Step 4: Write Footer.css**

Create `site/src/components/Footer.css`:
```css
.ftr { background: #0E0C08; color: rgba(245,239,227,.72); padding: 58px 0 30px; font-size: 14px; }
.fgrid { display: grid; gap: 34px; }
.ftr-h { font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--color-gold); margin: 0 0 14px; font-weight: 600; }
.fnav { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.f-l { color: rgba(245,239,227,.72); text-decoration: none; cursor: pointer; font-size: 14px; }
.f-l:hover { color: #D9BC85; }
.ftr-d { margin: 12px 0 0; font-size: 13.5px; line-height: 1.7; color: rgba(245,239,227,.55); max-width: 320px; }
.legal { border-top: 1px solid rgba(245,239,227,.14); margin-top: 46px; padding-top: 24px; font-size: 12px; color: rgba(245,239,227,.45); line-height: 1.8; }
@media (min-width: 920px) {
  .fgrid { grid-template-columns: 1.6fr 1fr 1fr 1.3fr; }
}
```

- [x] **Step 5: Write Fab.jsx**

Create `site/src/components/Fab.jsx`:
```jsx
import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import './Fab.css';

export default function Fab() {
  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);

  return (
    <a className="fab fx ac jc" href={waUrl} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
      </svg>
    </a>
  );
}
```

- [x] **Step 6: Write Fab.css**

Create `site/src/components/Fab.css`:
```css
.fab { position: fixed; right: 18px; bottom: 18px; z-index: 60; width: 56px; height: 56px; border-radius: 50%; background: var(--color-dark); color: #EBDFC8; box-shadow: 0 10px 26px rgba(22,19,14,.35); transition: background .25s, transform .25s; }
.fab:hover { background: var(--color-gold); color: #FFFDF8; transform: translateY(-3px); }
```

- [x] **Step 7: Wire a minimal App shell so Header/Footer/Fab are visible**

Replace `site/src/App.jsx` with:
```jsx
import Header from './components/Header';
import Footer from './components/Footer';
import Fab from './components/Fab';

export default function App() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 66, minHeight: '60vh' }}>
        <div className="ct sec"><p>Conteúdo das páginas chega nas próximas tarefas.</p></div>
      </main>
      <Footer />
      <Fab />
    </>
  );
}
```

Wrap it in a router in `site/src/main.jsx`:
```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

- [x] **Step 8: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors.

- [x] **Step 9: Commit**

```bash
git add site/src/components/Header.jsx site/src/components/Header.css site/src/components/Footer.jsx site/src/components/Footer.css site/src/components/Fab.jsx site/src/components/Fab.css site/src/App.jsx site/src/main.jsx
git commit -m "Add Header, Footer, Fab and wire minimal app shell with routing"
```

---

### Task 7: ContactForm component and message-building utility

**Files:**
- Create: `site/src/utils/contactMessage.js`
- Create: `site/src/utils/contactMessage.test.js`
- Create: `site/src/components/ContactForm.jsx`, `site/src/components/ContactForm.css`

**Interfaces:**
- Consumes: `config`, `buildWhatsAppUrl` (Task 2).
- Produces: `export function buildContactMessage(advogadaNome, { nome, email, zap, area, msg })` returning a formatted string. Produces: `<ContactForm />` — no props, self-contained. Consumed by `Home` (Task 8).

- [x] **Step 1: Write the failing test**

Create `site/src/utils/contactMessage.test.js`:
```js
import { describe, it, expect } from 'vitest';
import { buildContactMessage } from './contactMessage';

describe('buildContactMessage', () => {
  it('formats all fields including a provided email', () => {
    const msg = buildContactMessage('Dra. Priscila Barboza', {
      nome: 'João',
      email: 'joao@email.com',
      zap: '(19) 90000-0000',
      area: 'Trabalhista',
      msg: 'Fui demitido sem receber as verbas.',
    });
    expect(msg).toBe(
      'Olá, Dra. Priscila Barboza! Vim pelo site.\n\nNome: João\nE-mail: joao@email.com\nWhatsApp: (19) 90000-0000\nÁrea: Trabalhista\n\nFui demitido sem receber as verbas.'
    );
  });

  it('falls back to an em-dash when email is empty', () => {
    const msg = buildContactMessage('Dra. Priscila Barboza', {
      nome: 'Ana',
      email: '',
      zap: '(19) 91111-1111',
      area: 'Cível',
      msg: 'Comprei um produto com defeito.',
    });
    expect(msg).toContain('E-mail: —');
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/utils/contactMessage.test.js`
Expected: FAIL — `Cannot find module './contactMessage'`

- [x] **Step 3: Write contactMessage.js**

Create `site/src/utils/contactMessage.js`:
```js
export function buildContactMessage(advogadaNome, { nome, email, zap, area, msg }) {
  return `Olá, ${advogadaNome}! Vim pelo site.\n\nNome: ${nome}\nE-mail: ${email || '—'}\nWhatsApp: ${zap}\nÁrea: ${area}\n\n${msg}`;
}
```

- [x] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/utils/contactMessage.test.js`
Expected: PASS (2 tests)

- [x] **Step 5: Write ContactForm.jsx**

Create `site/src/components/ContactForm.jsx`:
```jsx
import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { buildContactMessage } from '../utils/contactMessage';
import './ContactForm.css';

export default function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const message = buildContactMessage(config.nome, {
      nome: data.get('nome'),
      email: data.get('email'),
      zap: data.get('zap'),
      area: data.get('area'),
      msg: data.get('msg'),
    });
    window.open(buildWhatsAppUrl(config.whatsapp, message), '_blank');
  }

  return (
    <form className="frm" onSubmit={handleSubmit}>
      <div>
        <label className="lbl" htmlFor="f-nome">Seu nome</label>
        <input className="inp" id="f-nome" name="nome" required placeholder="Como você se chama?" />
      </div>
      <div className="f2">
        <div>
          <label className="lbl" htmlFor="f-email">E-mail</label>
          <input className="inp" id="f-email" name="email" type="email" placeholder="voce@email.com" />
        </div>
        <div>
          <label className="lbl" htmlFor="f-zap">WhatsApp</label>
          <input className="inp" id="f-zap" name="zap" required placeholder="(DDD) 90000-0000" />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor="f-area">Área do problema</label>
        <select className="inp" id="f-area" name="area" defaultValue="Trabalhista">
          <option>Trabalhista</option>
          <option>Cível</option>
          <option>Previdenciário</option>
          <option>Não sei informar</option>
        </select>
      </div>
      <div>
        <label className="lbl" htmlFor="f-msg">Mensagem</label>
        <textarea className="inp" id="f-msg" name="msg" rows={4} required placeholder="Conte em poucas linhas o que aconteceu." />
      </div>
      <button className="btn btn-d w100" type="submit">Enviar e abrir no WhatsApp</button>
      <p className="frm-note">Ao enviar, o WhatsApp abre com sua mensagem pronta — é só confirmar. Seus dados não ficam armazenados neste site.</p>
    </form>
  );
}
```

- [x] **Step 6: Write ContactForm.css**

Create `site/src/components/ContactForm.css`:
```css
.frm { display: grid; gap: 16px; background: var(--color-paper); border: 1px solid rgba(22,19,14,.12); padding: 28px 24px; }
.lbl { font-size: 11.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #6E6553; display: block; margin: 0 0 7px; }
.inp { width: 100%; box-sizing: border-box; padding: 13px 14px; border: 1px solid rgba(22,19,14,.22); border-radius: 2px; background: #FDFAF3; font-family: inherit; font-size: 15px; color: var(--color-text); }
.inp:focus { outline: 2px solid rgba(190,155,92,.55); border-color: var(--color-gold); }
.f2 { display: grid; gap: 16px; }
.frm-note { margin: 0; font-size: 12px; line-height: 1.6; color: #8C8371; }
@media (min-width: 920px) {
  .f2 { grid-template-columns: 1fr 1fr; }
}
```

- [x] **Step 7: Commit**

```bash
git add site/src/utils/contactMessage.js site/src/utils/contactMessage.test.js site/src/components/ContactForm.jsx site/src/components/ContactForm.css
git commit -m "Add ContactForm component and contact message utility"
```

---

### Task 8: Home page

**Files:**
- Create: `site/src/data/home.js`
- Create: `site/src/pages/Home.jsx`, `site/src/pages/Home.css`

**Interfaces:**
- Consumes: `Hero`, `Card`, `Accordion`, `ContactForm` (Tasks 4, 5, 7), `config`, `buildWhatsAppUrl` (Task 2), `areas`, `areaOrder` (Task 3).
- Produces: `export default function Home()` — consumed by `App.jsx` routing in Task 11.

- [x] **Step 1: Write data/home.js**

Create `site/src/data/home.js`:
```js
import { config } from '../config';

export const passos = [
  { n: '01', t: 'Primeiro contato', d: 'Você me chama no WhatsApp e conta, do seu jeito, o que aconteceu. Sem formulários frios, sem compromisso.' },
  { n: '02', t: 'Análise do caso', d: 'Estudo sua situação e seus documentos com calma e atenção aos detalhes que mudam o rumo de um processo.' },
  { n: '03', t: 'Estratégia', d: 'Apresento os caminhos possíveis, prazos e custos — com honestidade sobre riscos e chances, sem promessas vazias.' },
  { n: '04', t: 'Acompanhamento', d: 'Você recebe atualizações a cada etapa, em linguagem clara, sem precisar ficar cobrando retorno.' },
];

export const depoimentos = [
  { txt: 'Fui demitido depois de nove anos e não recebi quase nada. Ela explicou cada verba que eu tinha direito, com paciência, e conduziu tudo até o acordo na Justiça. Pela primeira vez me senti respeitado.', nome: 'Roberto S.', caso: 'Caso trabalhista · verbas rescisórias' },
  { txt: 'Meu auxílio-doença foi negado duas vezes e eu já não sabia mais o que fazer. Ela refez todo o processo, me preparou para a perícia e me manteve informada em cada etapa. Me senti cuidada de verdade.', nome: 'Maria de Fátima L.', caso: 'Caso previdenciário · benefício por incapacidade' },
  { txt: 'Comprei um carro com defeito e a loja simplesmente sumiu. Ela resolveu por notificação, sem nem precisar de processo. Rápido, claro e sem juridiquês.', nome: 'André P.', caso: 'Caso cível · direito do consumidor' },
];

export const homeFaq = [
  { q: 'Quanto custa uma consulta?', a: 'O valor é informado com transparência no primeiro contato, antes de qualquer compromisso. Em muitos casos trabalhistas e previdenciários, os honorários podem ser combinados no êxito — conversamos abertamente sobre isso na análise do caso.' },
  { q: 'Tenho direitos mesmo sem carteira assinada?', a: 'Sim. A lei protege quem trabalhou de fato, mesmo sem registro. É possível pedir o reconhecimento do vínculo e receber os direitos de todo o período trabalhado.' },
  { q: 'Meu benefício foi negado pelo INSS. E agora?', a: 'Respire: a negativa não é definitiva. Existem prazos para recurso administrativo e para ação judicial — e muitos benefícios negados acabam concedidos depois de uma análise bem feita.' },
  { q: 'Quanto tempo demora um processo?', a: 'Depende da área, da complexidade e da cidade. O que garanto é transparência: você saberá o prazo estimado do seu caso desde o início e será informado a cada movimentação.' },
  { q: 'O atendimento é só presencial?', a: `Não. Atendo presencialmente em ${config.cidade} e online — por WhatsApp e videochamada — para todo o Brasil, com a mesma atenção.` },
  { q: 'Quais documentos preciso ter?', a: 'Cada caso pede documentos diferentes, e você não precisa ter tudo pronto para o primeiro contato. Depois da nossa conversa, envio uma lista simples e objetiva do que reunir.' },
];
```

- [x] **Step 2: Write Home.jsx**

Create `site/src/pages/Home.jsx`:
```jsx
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Accordion from '../components/Accordion';
import ContactForm from '../components/ContactForm';
import { config } from '../config';
import { areas, areaOrder } from '../data/areas';
import { passos, depoimentos, homeFaq } from '../data/home';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import heroImage from '../assets/priscila.jpg';
import profImage from '../assets/priscila-prof.jpg';
import './Home.css';

export default function Home() {
  const waHero = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);
  const primeiroNome = config.nome.replace(/^dra?\.?\s*/i, '').split(/\s+/)[0];

  return (
    <>
      <Hero variant="home" eyebrow={`Advocacia Trabalhista · Cível · Previdenciária — ${config.cidade}`} image={heroImage} imageAlt={config.nome}>
        <h1 className="h1 serif hero-t">
          Você cumpriu a sua parte. <em className="hero-em">Agora é a lei que cumpre a dela.</em>
        </h1>
        <p className="lead dim" style={{ marginTop: 20 }}>
          Advocacia para gente de verdade — trabalhadores, aposentados, segurados do INSS e consumidores. Com escuta, estratégia e zero juridiquês: você entende cada passo do seu caso, do início ao fim.
        </p>
        <div className="fx wrap gap12" style={{ marginTop: 30 }}>
          <a className="btn btn-p" href={waHero} target="_blank" rel="noopener noreferrer">Fale comigo no WhatsApp</a>
          <Link className="btn btn-ol" to="/#areas">Conheça as áreas de atuação</Link>
        </div>
        <p className="hero-note">{config.oab} · Atendimento presencial em {config.cidade} e online para todo o Brasil</p>
      </Hero>

      <section className="sec">
        <div className="ct sobre-grid">
          <div className="foto-frame">
            <div className="foto-in">
              <img src={profImage} alt={config.nome} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div>
            <p className="eyebrow">Quem vai cuidar do seu caso</p>
            <h2 className="h2 serif">Prazer, sou a {primeiroNome}.</h2>
            <p style={{ margin: '8px 0 0', fontSize: 13, letterSpacing: '.04em', color: '#8F7D55', fontWeight: 600 }}>
              Sócia · @pbarbozaadvocacia · Campinas e região
            </p>
            <p className="lead" style={{ marginTop: 18 }}>
              {config.nome} — {config.oab}. Sócia do P Barboza Advocacia, dedica-se à defesa de trabalhadores, segurados do INSS e consumidores em {config.cidade} e em todo o Brasil. Aqui, cada pessoa é ouvida antes de virar processo.
            </p>
            <div className="difs">
              <div className="dif">
                <span className="dif-b" />
                <div>
                  <b className="dif-t">Atendimento humanizado</b>
                  <p className="dif-d">Quem chega até aqui geralmente está em um momento difícil. Você fala com a advogada — não com um protocolo.</p>
                </div>
              </div>
              <div className="dif">
                <span className="dif-b" />
                <div>
                  <b className="dif-t">Comunicação clara</b>
                  <p className="dif-d">Cada etapa do processo explicada em português simples. Se tem uma palavra que você não entendeu, a culpa é minha — pergunte.</p>
                </div>
              </div>
              <div className="dif">
                <span className="dif-b" />
                <div>
                  <b className="dif-t">Acompanhamento próximo</b>
                  <p className="dif-d">Você recebe atualizações do seu caso sem precisar ficar cobrando. Processo parado no escuro, aqui, não existe.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" id="areas">
        <div className="ct">
          <p className="eyebrow">Áreas de atuação</p>
          <h2 className="h2 serif">Onde posso te ajudar.</h2>
          <div className="agrid">
            {areaOrder.map((slug) => (
              <Card as={Link} to={`/area/${slug}`} key={slug} className="card--area">
                <p className="eyebrow">{areas[slug].tag}</p>
                <h3 className="acard-t serif">{areas[slug].nome}</h3>
                <p className="acard-d">{areas[slug].card}</p>
                <span className="alink">Entenda seus direitos <span className="arr">→</span></span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="ct">
          <p className="eyebrow">Como funciona o atendimento</p>
          <h2 className="h2 serif">Um caminho claro, do primeiro contato à decisão.</h2>
          <div className="steps">
            {passos.map((p) => (
              <div className="step" key={p.n}>
                <div className="step-n serif">{p.n}</div>
                <b className="step-t">{p.t}</b>
                <p className="step-d">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec depo-band">
        <div className="ct">
          <p className="eyebrow">Quem já foi defendido</p>
          <h2 className="h2 serif hd-c">Pessoas ouvidas, direitos respeitados.</h2>
          <div className="dgrid">
            {depoimentos.map((d) => (
              <Card className="card--depo" key={d.nome}>
                <div className="depo-q serif">"</div>
                <p className="depo-x">{d.txt}</p>
                <figcaption className="depo-a">
                  <span className="depo-n">{d.nome}</span><br />{d.caso}
                </figcaption>
              </Card>
            ))}
          </div>
          <p className="dnote">Depoimentos ilustrativos — substitua por relatos reais, com autorização por escrito dos clientes.</p>
        </div>
      </section>

      <section className="sec">
        <div className="ct">
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2 className="h2 serif">Perguntas que escuto todos os dias.</h2>
          <Accordion items={homeFaq} />
        </div>
      </section>

      <section className="sec sec-areia" id="contato">
        <div className="ct cgrid">
          <div>
            <p className="eyebrow">Contato</p>
            <h2 className="h2 serif">Me conte o que aconteceu.</h2>
            <p className="lead" style={{ margin: '18px 0 34px' }}>
              Preencha o formulário — sua mensagem chega pronta no meu WhatsApp — ou fale comigo direto pelos canais abaixo. Respondo em até 1 dia útil.
            </p>
            <div className="cline"><span className="cl-k">WhatsApp</span><a className="cl-v" href={waHero} target="_blank" rel="noopener noreferrer">{config.whatsapp}</a></div>
            <div className="cline"><span className="cl-k">E-mail</span><a className="cl-v" href={`mailto:${config.email}`}>{config.email}</a></div>
            <div className="cline"><span className="cl-k">Atendimento</span><span className="cl-v">{config.cidade} · presencial e online</span></div>
            <div className="cline"><span className="cl-k">Registro</span><span className="cl-v">{config.oab}</span></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
```

- [x] **Step 3: Write Home.css**

Create `site/src/pages/Home.css`:
```css
.sobre-grid { display: grid; gap: 56px; }
.foto-frame { position: relative; aspect-ratio: 3/4; max-width: 400px; }
.foto-frame::before { content: ""; position: absolute; inset: -15px; border: 1px solid rgba(190,155,92,.6); z-index: 0; }
.foto-in { position: relative; z-index: 1; width: 100%; height: 100%; }
.difs { display: grid; gap: 18px; margin: 30px 0 0; }
.dif { display: flex; gap: 16px; align-items: flex-start; }
.dif-b { width: 26px; height: 1px; background: var(--color-gold); margin-top: 11px; flex: none; }
.dif-t { display: block; font-size: 15.5px; font-weight: 600; }
.dif-d { margin: 4px 0 0; font-size: 14.5px; line-height: 1.65; color: #615A4B; }
.agrid { display: grid; gap: 18px; margin: 38px 0 0; }
.steps { display: grid; gap: 28px; margin: 40px 0 0; }
.step { border-top: 1px solid rgba(22,19,14,.16); padding-top: 18px; }
.step-n { font-size: 38px; color: var(--color-gold); line-height: 1; }
.step-t { display: block; font-size: 16px; font-weight: 600; margin: 12px 0 0; }
.step-d { margin: 6px 0 0; font-size: 14.5px; line-height: 1.65; color: #615A4B; }
.depo-band { background: var(--color-dark); color: #F5EFE3; }
.hd-c { color: #FBF6EA; }
.dgrid { display: grid; gap: 18px; margin: 40px 0 0; }
.dnote { font-size: 12px; color: rgba(247,243,235,.4); margin: 22px 0 0; }
.cgrid { display: grid; gap: 44px; }
.cline { margin: 0 0 20px; }
.cl-k { display: block; font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; font-weight: 600; color: #8F7D55; margin-bottom: 3px; }
.cl-v { font-size: 16.5px; font-weight: 500; color: var(--color-text); text-decoration: none; }
@media (min-width: 920px) {
  .sobre-grid { grid-template-columns: 400px 1fr; gap: 84px; align-items: center; }
  .agrid { grid-template-columns: repeat(3,1fr); gap: 24px; }
  .steps { grid-template-columns: repeat(4,1fr); }
  .dgrid { grid-template-columns: repeat(3,1fr); }
  .cgrid { grid-template-columns: 1fr 1.1fr; gap: 80px; }
}
```

- [x] **Step 4: Temporarily route Home so the build check is meaningful**

Edit `site/src/App.jsx` to render `<Home />` instead of the placeholder `<main>` block (this is superseded by full routing in Task 11, but gives an immediate visual check now):
```jsx
import Header from './components/Header';
import Footer from './components/Footer';
import Fab from './components/Fab';
import Home from './pages/Home';

export default function App() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 66 }}>
        <Home />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
```

- [x] **Step 5: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors.

- [x] **Step 6: Commit**

```bash
git add site/src/data/home.js site/src/pages/Home.jsx site/src/pages/Home.css site/src/App.jsx
git commit -m "Add Home page"
```

---

### Task 9: AreaPage

**Files:**
- Create: `site/src/pages/AreaPage.jsx`, `site/src/pages/AreaPage.css`

**Interfaces:**
- Consumes: `useParams`/`Navigate` from `react-router-dom`, `Hero`, `Accordion` (Tasks 5, 4), `config`, `buildWhatsAppUrl` (Task 2), `getArea` (Task 3).
- Produces: `export default function AreaPage()` reading `:area` from the route — consumed by `App.jsx` routing in Task 11.

- [x] **Step 1: Write AreaPage.jsx**

Create `site/src/pages/AreaPage.jsx`:
```jsx
import { useParams, Navigate } from 'react-router-dom';
import Hero from '../components/Hero';
import Accordion from '../components/Accordion';
import { config } from '../config';
import { getArea } from '../data/areas';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import './AreaPage.css';

export default function AreaPage() {
  const { area: slug } = useParams();
  const area = getArea(slug);

  if (!area) return <Navigate to="/" replace />;

  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e preciso de ajuda com uma questão de ${area.nome}.`);

  return (
    <>
      <Hero variant="area" eyebrow={area.tag}>
        <h1 className="h1 serif" style={{ maxWidth: 900 }}>{area.hero}</h1>
        <p className="lead" style={{ marginTop: 18 }}>{area.lead}</p>
        <div className="fx wrap gap12" style={{ marginTop: 28 }}>
          <a className="btn btn-d" href={waUrl} target="_blank" rel="noopener noreferrer">Fale comigo no WhatsApp</a>
        </div>
      </Hero>

      <section className="sec">
        <div className="ct">
          <p className="eyebrow">Direitos mais comuns</p>
          <h2 className="h2 serif">O que a lei garante — em português claro.</h2>
          <div className="dlist">
            {area.direitos.map((d) => (
              <div className="drow" key={d.n}>
                <span className="drow-n serif">{d.n}</span>
                <b className="drow-t">{d.t}</b>
                <p className="drow-d">{d.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-paper">
        <div className="ct">
          <p className="eyebrow">Casos atendidos</p>
          <h2 className="h2 serif">Situações que chegam até mim com frequência.</h2>
          <div className="chips">
            {area.casos.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="ct">
          <p className="eyebrow">Dúvidas desta área</p>
          <h2 className="h2 serif">O que costumam me perguntar.</h2>
          <Accordion items={area.faq} />
        </div>
      </section>

      <section className="ctaband">
        <div className="ct fx ac jb wrap gap24">
          <div>
            <h2 className="cta-t serif">{area.cta}</h2>
            <p className="dim cta-s">Primeira conversa sem compromisso. Resposta em até 1 dia útil.</p>
          </div>
          <a className="btn btn-p" href={waUrl} target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0 }}>Fale comigo no WhatsApp</a>
        </div>
      </section>
    </>
  );
}
```

- [x] **Step 2: Write AreaPage.css**

Create `site/src/pages/AreaPage.css`:
```css
.chips { display: flex; flex-wrap: wrap; gap: 10px; margin: 30px 0 0; }
.chip { padding: 10px 17px; border: 1px solid rgba(22,19,14,.24); border-radius: 999px; font-size: 13.5px; font-weight: 500; color: #3A342A; background: var(--color-bg); }
.dlist { display: grid; margin: 38px 0 0; border-top: 1px solid rgba(22,19,14,.16); }
.drow { display: grid; gap: 6px; padding: 24px 0; border-bottom: 1px solid rgba(22,19,14,.16); }
.drow-n { font-size: 19px; color: var(--color-gold); }
.drow-t { font-size: 17px; font-weight: 600; }
.drow-d { margin: 0; font-size: 15px; line-height: 1.7; color: #5C5546; }
.ctaband { background: var(--color-dark); color: #F5EFE3; padding: 66px 0; }
.cta-t { color: #FBF6EA; margin: 0; font-size: clamp(26px,3.6vw,38px); line-height: 1.15; }
.cta-s { margin: 10px 0 0; font-size: 15px; }
@media (min-width: 920px) {
  .drow { grid-template-columns: 56px 280px 1fr; gap: 24px; align-items: baseline; }
}
```

- [x] **Step 3: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors (page not routed yet — this only checks syntax; full route check happens in Task 11).

- [x] **Step 4: Commit**

```bash
git add site/src/pages/AreaPage.jsx site/src/pages/AreaPage.css
git commit -m "Add AreaPage"
```

---

### Task 10: Mentoria page

**Files:**
- Create: `site/src/data/mentoria.js`
- Create: `site/src/pages/Mentoria.jsx`, `site/src/pages/Mentoria.css`

**Interfaces:**
- Consumes: `Hero`, `Card`, `Accordion` (Tasks 5, 4), `config`, `buildWhatsAppUrl` (Task 2).
- Produces: `export default function Mentoria()` — consumed by `App.jsx` routing in Task 11.

- [x] **Step 1: Write data/mentoria.js**

Create `site/src/data/mentoria.js`:
```js
import { config } from '../config';

export const pqSim = [
  'Advogados recém-formados ou com até 3 anos de OAB prontos para deslanchar',
  'Quem quer conquistar os primeiros clientes sem depender de sorte ou indicação',
  'Quem quer construir um escritório lucrativo em Trabalhista, Cível ou Previdenciário',
  'Quem está disposto a aplicar — e não apenas assistir',
];

export const pqNao = [
  'Quem procura fórmula mágica de dinheiro rápido na advocacia',
  'Quem quer só modelos prontos, sem entender a estratégia por trás',
  'Quem não vai reservar tempo para colocar em prática',
];

export const pilares = [
  { n: '01', t: 'Conquistar clientes', d: 'Estratégias práticas para atrair, abordar e conquistar seus primeiros clientes — mesmo começando do zero.' },
  { n: '02', t: 'Posicionamento e autoridade', d: 'Como se posicionar no mercado e transmitir confiança e autoridade desde o primeiro contato.' },
  { n: '03', t: 'Atendimento que fecha contratos', d: 'Como conduzir a consulta, apresentar honorários e fechar contratos com segurança e valor.' },
  { n: '04', t: 'Gestão do escritório', d: 'Organização, rotina, finanças e processos para escalar a sua advocacia com previsibilidade.' },
];

export const bonus = ['Modelos de documentos', 'Checklists práticos', 'Materiais exclusivos', 'Grupo de apoio durante a mentoria', 'Gravações disponíveis por tempo limitado'];

export const mentoriaDepoimentos = [
  { txt: 'Saí da faculdade sabendo teoria e travando no primeiro atendimento. Na mentoria aprendi a conduzir a conversa, precificar e fechar com contrato. Atendi meus três primeiros clientes ainda durante o programa.', nome: 'Camila R.', caso: 'Mentorada · turma anterior' },
  { txt: 'O que mais me ajudou foi ver casos reais sendo destrinchados: da entrevista com o cliente à audiência. É o tipo de coisa que nenhuma aula da faculdade dá.', nome: 'Felipe M.', caso: 'Mentorado · turma anterior' },
];

export const mentoriaFaq = [
  { q: 'Para quem é a mentoria?', a: 'Para advogados recém-formados e com até 3 anos de OAB que querem deslanchar, conquistar clientes e construir um escritório lucrativo. Se você está começando agora, é exatamente para você.' },
  { q: 'Como funcionam os encontros?', a: 'São 4 encontros online e ao vivo, com espaço para perguntas. Todos ficam gravados e disponíveis por tempo limitado para você revisar.' },
  { q: 'Vou receber materiais além das aulas?', a: 'Sim: modelos de documentos, checklists práticos e materiais exclusivos, além do grupo de apoio durante toda a mentoria.' },
  { q: 'E se eu perceber que não é para mim?', a: `Você tem ${config.garantiaDias} dias de garantia incondicional: basta pedir o reembolso dentro do prazo e devolvo o investimento, sem burocracia.` },
  { q: 'Posso parcelar?', a: 'Sim — no cartão, em até 12x. As condições completas são enviadas no WhatsApp antes da inscrição.' },
];
```

- [x] **Step 2: Write Mentoria.jsx**

Create `site/src/pages/Mentoria.jsx`:
```jsx
import Hero from '../components/Hero';
import Card from '../components/Card';
import Accordion from '../components/Accordion';
import { config } from '../config';
import { pqSim, pqNao, pilares, bonus, mentoriaDepoimentos, mentoriaFaq } from '../data/mentoria';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import profImage from '../assets/priscila-prof.jpg';
import './Mentoria.css';

export default function Mentoria() {
  const waMentoria = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Tenho interesse na mentoria e gostaria de saber mais.`);

  return (
    <>
      <Hero variant="mentoria">
        <span className="mbadge">Método P Barboza · Vagas limitadas</span>
        <h1 className="h1 serif hero-t" style={{ marginTop: 24 }}>
          Novos advogados: <em className="hero-em">do zero ao seu primeiro escritório.</em>
        </h1>
        <p className="lead dim" style={{ marginTop: 18 }}>
          A mentoria prática e estratégica que revela o caminho real — o mesmo que percorri para sair do zero, conquistar clientes, formar equipe e viver da advocacia. Sem depender de indicação, sorte ou tentativa e erro.
        </p>
        <p className="serif" style={{ marginTop: 14, fontSize: 23, fontStyle: 'italic', color: '#D9BC85' }}>
          Se eu consegui, você também consegue.
        </p>
        <div className="fx wrap gap12" style={{ marginTop: 30 }}>
          <a className="btn btn-p" href={waMentoria} target="_blank" rel="noopener noreferrer">Quero entrar na mentoria</a>
          <a className="btn btn-ol" href="#investimento">Ver investimento</a>
        </div>
      </Hero>

      <section className="sec">
        <div className="ct">
          <p className="eyebrow">É para você?</p>
          <h2 className="h2 serif">Mentoria certa, para a pessoa certa.</h2>
          <div className="pqgrid">
            <div className="pq pq-sim">
              <h3 className="pq-t serif hd-c">Para quem é</h3>
              <ul className="pql">
                {pqSim.map((i) => <li className="pql-i" key={i}><span className="ck">✓</span><span>{i}</span></li>)}
              </ul>
            </div>
            <div className="pq pq-nao">
              <h3 className="pq-t serif">Para quem não é</h3>
              <ul className="pql">
                {pqNao.map((i) => <li className="pql-i" key={i}><span className="xk">✕</span><span>{i}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper">
        <div className="ct">
          <p className="eyebrow">O programa</p>
          <h2 className="h2 serif">Em 4 encontros online, você vai aprender:</h2>
          <div className="igrid">
            {pilares.map((i) => (
              <div className="step" key={i.n}>
                <div className="step-n serif">{i.n}</div>
                <b className="step-t">{i.t}</b>
                <p className="step-d">{i.d}</p>
              </div>
            ))}
          </div>
          <p className="eyebrow" style={{ marginTop: 54 }}>Você ainda recebe</p>
          <div className="chips">
            {bonus.map((b) => <span className="chip" key={b}>{b}</span>)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="ct sobre-grid">
          <div className="foto-frame">
            <div className="foto-in">
              <img src={profImage} alt={config.nome} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div>
            <p className="eyebrow">Sua mentora</p>
            <h2 className="h2 serif">Quem ensina aqui, atende todos os dias.</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              {config.nome}, sócia do P Barboza Advocacia em {config.cidade} e região, atua nas três áreas que ensina — Trabalhista, Cível e Previdenciário — com casos reais, todos os dias. Na mentoria, você aprende o que funciona na prática: do primeiro atendimento à precificação, da petição ao fechamento do contrato.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-paper">
        <div className="ct">
          <p className="eyebrow">Quem já passou por aqui</p>
          <h2 className="h2 serif">Resultados de quem colocou em prática.</h2>
          <div className="mdgrid">
            {mentoriaDepoimentos.map((d) => (
              <Card className="card--depo card--depo-light" key={d.nome}>
                <div className="depo-q serif">"</div>
                <p className="depo-x">{d.txt}</p>
                <figcaption className="depo-a"><span className="depo-n">{d.nome}</span><br />{d.caso}</figcaption>
              </Card>
            ))}
          </div>
          <p className="mnote">Depoimentos ilustrativos — substitua por relatos reais e autorizados de mentorados.</p>
        </div>
      </section>

      <section className="sec sec-areia" id="investimento">
        <div className="ct">
          <p className="eyebrow">Investimento</p>
          <h2 className="h2 serif">Um passo que se paga no primeiro cliente.</h2>
          <div className="price">
            <p className="price-k">Acesso completo à mentoria</p>
            <div className="price-v serif">{config.valorMentoria}</div>
            <p className="price-p">ou {config.parcelasMentoria} no cartão</p>
            <a className="btn btn-p w100" style={{ marginTop: 22 }} href={waMentoria} target="_blank" rel="noopener noreferrer">Quero entrar na mentoria</a>
            <p className="price-g"><b>{config.garantiaDias} dias de garantia incondicional.</b> Entrou e sentiu que não é para você? Devolvo o investimento, sem perguntas.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="ct">
          <p className="eyebrow">Dúvidas sobre a mentoria</p>
          <h2 className="h2 serif">Antes de decidir, esclareça tudo.</h2>
          <Accordion items={mentoriaFaq} />
        </div>
      </section>
    </>
  );
}
```

- [x] **Step 3: Write Mentoria.css**

Create `site/src/pages/Mentoria.css`:
```css
.pqgrid { display: grid; gap: 18px; margin: 38px 0 0; }
.pq { padding: 32px 28px; }
.pq-sim { background: var(--color-dark); color: #F5EFE3; }
.pq-nao { background: var(--color-paper); border: 1px solid rgba(22,19,14,.14); }
.pq-t { margin: 0; font-size: 23px; }
.pql { display: flex; flex-direction: column; gap: 13px; margin: 20px 0 0; padding: 0; list-style: none; }
.pql-i { display: flex; gap: 12px; font-size: 15px; line-height: 1.6; align-items: flex-start; }
.ck { color: var(--color-gold-light); font-weight: 700; flex: none; }
.xk { color: #A85A44; font-weight: 700; flex: none; }
.igrid { display: grid; gap: 26px; margin: 40px 0 0; }
.mdgrid { display: grid; gap: 18px; margin: 38px 0 0; }
.mnote { font-size: 12px; color: #9C9382; margin: 22px 0 0; }
.price { max-width: 560px; margin: 38px auto 0; background: var(--color-paper); border: 1px solid rgba(190,155,92,.55); padding: 42px 30px; text-align: center; box-shadow: 0 24px 60px rgba(22,19,14,.16); }
.price-k { margin: 0; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; color: #8F7D55; }
.price-v { font-size: 56px; color: var(--color-dark); line-height: 1; margin: 14px 0 0; }
.price-p { margin: 8px 0 0; font-size: 15px; color: #5C5546; }
.price-g { margin: 20px 0 0; font-size: 13.5px; line-height: 1.65; color: #5C5546; }
@media (min-width: 920px) {
  .pqgrid { grid-template-columns: 1fr 1fr; gap: 24px; }
  .igrid { grid-template-columns: 1fr 1fr; gap: 36px 48px; }
  .mdgrid { grid-template-columns: 1fr 1fr; gap: 24px; }
}
```

- [x] **Step 4: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors.

- [x] **Step 5: Commit**

```bash
git add site/src/data/mentoria.js site/src/pages/Mentoria.jsx site/src/pages/Mentoria.css
git commit -m "Add Mentoria page"
```

---

### Task 11: Final routing, scroll-to-hash, 404 redirect, and manual visual verification

**Files:**
- Modify: `site/src/App.jsx` (replace the Task 8 temporary direct-Home render with full `<Routes>`)

**Interfaces:**
- Consumes: `Home` (Task 8), `AreaPage` (Task 9), `Mentoria` (Task 10), `react-router-dom`'s `Routes`/`Route`/`Navigate`/`useLocation`.
- Produces: the complete routed app — this is the final integration point; nothing downstream depends on it.

- [x] **Step 1: Replace App.jsx with full routing**

Replace `site/src/App.jsx` with:
```jsx
import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Fab from './components/Fab';
import Home from './pages/Home';
import AreaPage from './pages/AreaPage';
import Mentoria from './pages/Mentoria';

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

export default function App() {
  return (
    <>
      <Header />
      <ScrollToHash />
      <main style={{ paddingTop: 66 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/area/:area" element={<AreaPage />} />
          <Route path="/mentoria" element={<Mentoria />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Fab />
    </>
  );
}
```

- [x] **Step 2: Run all unit tests**

Run: `npx vitest run` (from `site/`)
Expected: PASS — all tests from Tasks 2, 3, and 7 (7 tests total: 2 whatsapp, 3 areas, 2 contactMessage).

- [x] **Step 3: Verify the build succeeds**

Run: `npm run build` (from `site/`)
Expected: build completes with no errors.

- [x] **Step 4: Commit**

```bash
git add site/src/App.jsx
git commit -m "Wire full routing with scroll-to-hash and 404 redirect"
```

- [x] **Step 5: Manual visual verification**

Use the `run` skill (or `npm run dev` + open a browser) to check, at minimum:
1. `/` — hero image loads, mobile menu opens/closes, all 3 area cards link correctly, FAQ accordion opens/closes, submitting the contact form opens a WhatsApp tab with a pre-filled message.
2. `/area/trabalhista`, `/area/civel`, `/area/previdenciario` — each shows distinct content; visiting `/area/inexistente` redirects to `/`.
3. `/mentoria` — price card, pillars, and FAQ render; "Ver investimento" scrolls to the price section.
4. Resize to mobile width (<600px) and tablet width (600–920px) — layouts collapse to single/two columns as specified, header hamburger menu appears.
5. Footer links and WhatsApp/Fab button all produce valid `wa.me`/`mailto:` URLs.

Report back with a screenshot of the Home page and confirmation that navigation between all three pages works.

---

## Self-Review Notes

- **Spec coverage:** Every section of the approved spec (routes, pages/sections, components, config, images, responsiveness, no-backend contact flow) maps to a task above. Testing section of the spec ("sem framework automatizado... verificação será visual") is honored: Vitest covers only pure logic (Tasks 2, 3, 7), and Task 11 Step 5 is the manual visual pass.
- **Placeholder scan:** No TBD/TODO markers; all code blocks are complete and runnable as written.
- **Type/name consistency:** `buildWhatsAppUrl(whatsapp, message)` (Task 2) is called identically in `Header`, `Footer`, `Fab`, `ContactForm`, `Home`, `AreaPage`, `Mentoria`. `getArea(slug)` (Task 3) and `areaOrder` are used identically in `Home` and `AreaPage`. `Card`'s `as`/`className` props (Task 4) are used consistently in `Home` and `Mentoria`. `Accordion`'s `items={[{q,a}]}` shape (Task 4) matches the data shape produced in `areas.js`, `home.js`, and `mentoria.js`.

## Verification (2026-07-16)

All 11 tasks confirmed implemented and committed (`git log` in `D:\Claude\PriscilaBarboza` shows one commit per task through `9b73e4a`). Re-ran verification in this session:
- `npx vitest run` — 8/8 tests pass (whatsapp, areas, contactMessage).
- `npm run build` — succeeds, `dist/` produced with no errors.
- Manual browser pass via the `pb-site` dev server (`localhost:5173`): Home, `/area/civel`, `/mentoria` all render the correct copy; `/area/inexistente` redirects to Home; FAQ accordion opens and closes; WhatsApp/Fab/footer links all resolve to correct `wa.me`/`mailto:` URLs with proper message encoding; at 375px viewport the desktop nav hides, the hamburger appears, and the mobile menu opens with all 6 links.
- No console errors observed.

Site is feature-complete per the approved design handoff.
