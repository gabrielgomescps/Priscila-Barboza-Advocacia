# Site Advocacia — Dra. Priscila Barboza — Design Spec

## Contexto

Recriar em React um site institucional para a advogada Dra. Priscila Barboza (Direito Trabalhista, Cível e Previdenciário, atendimento a pessoa física), incluindo uma página de vendas para mentoria de novos advogados. A fonte é um handoff de design de alta fidelidade gerado pelo Claude Design (`Website advocacia pessoa física.zip`, extraído do design_handoff_barboza_website/), que fornece HTML de referência (`Site-Advocacia.dc.html`), paleta de cores, tipografia e especificação de páginas/componentes em `README.md`. O HTML de referência não deve ser copiado diretamente — é prototipagem para recriação em React.

## Localização do projeto

Novo projeto em `D:\Claude\PriscilaBarboza\site` (subpasta dedicada ao código, separada dos assets soltos e do zip já presentes na raiz de `D:\Claude\PriscilaBarboza`).

## Stack

- Vite + React (JavaScript, sem TypeScript)
- `react-router-dom` para rotas reais
- CSS puro (sem Tailwind/CSS-in-JS), replicando fielmente a paleta, tipografia e classes utilitárias do handoff (`.btn`, `.h1`, `.acard`, etc.)
- Fontes Google: Cormorant Garamond (títulos, serif) e Instrument Sans (corpo)
- Sem backend: nenhuma chamada de rede, nenhum servidor

## Paleta de cores

- Primária (escuro): `#16130E`
- Secundária (ouro): `#BE9B5C`
- Destaque (ouro claro): `#D9BC85`
- Fundo padrão: `#F7F3EB`
- Fundo papel: `#FFFCF5`
- Texto principal: `#241F16`

## Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/area/:area` (`trabalhista`, `civel`, `previdenciario`) | Página de Área (componente único, conteúdo por parâmetro) |
| `/mentoria` | Mentoria |

- Um único componente `AreaPage` lê o parâmetro `area` da URL e busca seu conteúdo (direitos comuns, casos atendidos, FAQs específicas) em `src/data/areas.js` — evita duplicar três componentes quase idênticos.
- Navegação interna usa `<Link>` do `react-router-dom`.
- Navegação para uma âncora dentro de uma página (ex.: `/#contato`) faz scroll suave via `useEffect` observando `location.hash` após a montagem da página.
- Rota desconhecida (404) redireciona para Home.

## Páginas e seções (conteúdo herdado do README do handoff)

### Home
Hero (foto direita, texto esquerda, overlay escuro) → Sobre (grid foto+bio, @pbarbozaadvocacia) → 3 Áreas (cards clicáveis linkando para `/area/:area`) → 4 Passos (fluxo de atendimento) → 3 Depoimentos → 6 FAQs (accordion) → Formulário de Contato.

### Área (`/area/:area`)
Hero específico da área → Direitos comuns (números + descrições) → Casos atendidos (chips) → FAQ da área (3–5 itens) → CTA band (WhatsApp).

### Mentoria (`/mentoria`)
Hero ("Método P Barboza", "do zero ao seu primeiro escritório") → Para quem é / Não é (checkmarks + X) → 4 Pilares do programa → Bônus (5 itens em chips) → Sobre a mentora (foto + bio) → 2 Depoimentos de mentorados → Preço (card com parcelamento + garantia de 7 dias) → 5 FAQs.

## Componentes

- `Header` — fixo, logo + menu (desktop/mobile) + botão WhatsApp
- `Footer` — 4 colunas (logo+bio, nav, áreas, contato) + linha legal
- `Fab` — botão WhatsApp flutuante, canto inferior direito
- `Card` — usado para áreas e depoimentos (hover eleva, glow de borda)
- `Accordion` — FAQ, ícone dinâmico, abre/fecha
- `ContactForm` — campos Nome, Email, WhatsApp, Área, Mensagem → ao enviar, monta URL `wa.me/{numero}?text={mensagem}` (URL-encoded) com os dados preenchidos e abre em nova aba
- `Hero` — reutilizado entre Home/Área/Mentoria com variações de conteúdo via props

## Dados editáveis

Arquivo único `src/config.js` centraliza os dados de negócio, para edição futura sem tocar em componentes:

```js
export const config = {
  nome: "Dra. Priscila Barboza",
  oab: "OAB/SP 123.456",
  cidade: "Campinas – SP",
  whatsapp: "5519993930660", // formato internacional p/ wa.me
  email: "contato@barbozaadvocacia.adv.br",
  valorMentoria: "R$ 1.997",
  parcelasMentoria: "12x de R$ 197",
  garantiaDias: 7,
};
```

## Imagens

Copiadas para `src/assets/` no novo projeto:

- `pb-logo.jpg` (do zip) — logo do header/footer, `mix-blend-mode: screen`
- `priscila.jpg` (do zip, idêntico a `PB imagem.jpg` já solto na pasta) — foto de fundo do Hero
- `PB Prof imagem.jpg` (já solta na pasta, headshot profissional) — preenche os dois slots de foto do handoff (`foto-advogada` na seção Sobre da Home, `foto-mentora` na seção Mentoria)

## Responsividade

Mobile-first, breakpoints em `<600px`, `600–920px`, `>920px`, seguindo o handoff:
- Hero: foto de fundo desaparece no mobile, alinhada à direita no desktop
- Grids: 1 coluna no mobile, 2–3 colunas no desktop
- Tipografia com `clamp()` para escalar títulos

## Fora de escopo

- Qualquer backend, banco de dados, envio de e-mail automático ou analytics
- CMS ou painel de edição de conteúdo (edição é direto no código/`config.js`)
- Internacionalização (site é só em português)
- Deploy/hospedagem (tratado depois, se solicitado)

## Testes / verificação

Sem framework de testes automatizados (projeto de conteúdo/apresentação, baixo risco lógico). Verificação será visual: rodar o dev server e conferir cada página/rota no navegador (desktop e mobile), conferir que os links de WhatsApp geram a URL `wa.me` correta, e que o accordion/menu mobile funcionam.
