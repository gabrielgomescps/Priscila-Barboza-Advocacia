# Site — Dra. Priscila Barboza Advocacia

Site institucional (Vite + React + React Router) para a advogada Priscila Barboza — áreas Trabalhista, Cível e Previdenciário — e a página de vendas da Mentoria para novos advogados.

**No ar:** https://site-peach-delta-19.vercel.app

## Desenvolvimento

```
npm install
npm run dev      # servidor local com HMR
npm run lint     # oxlint
npm test         # vitest
npm run build    # build de produção em dist/
```

## Deploy

Publicado na Vercel, conectado a este repositório — todo push em `master` gera um deploy automático de produção. O `vercel.json` reescreve todas as rotas para `index.html`, necessário para o roteamento client-side do React Router funcionar em acessos diretos (`/mentoria`, `/area/:area`).
