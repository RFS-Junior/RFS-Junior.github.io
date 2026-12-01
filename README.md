# Site de Ronivaldo Ferreira

Site pessoal em [Astro](https://astro.build), em português (`/`) e inglês (`/en/`), publicado no GitHub Pages a cada push na `main`.

## Conteúdo

- **Textos:** `src/data/pt.ts` e `src/data/en.ts` (edite os dois). Nome, e-mail e links ficam em `src/data/shared.ts`.
- **Fotos:** `public/images/`, com `retrato.jpg` (topo, proporção 4:5) e `queens.jpg`.
- **Currículos:** PDFs em `public/cv/` e o caminho em `experience.resumes` (ex.: `cv/ronivaldo-ferreira.pdf`). Sem caminho, o botão não aparece.
- **Cores:** início de `src/styles/global.css`.

## Rodar localmente

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # gera dist/
```

## Publicação

O workflow `.github/workflows/deploy.yml` publica em <https://rfs-junior.github.io>. Em **Settings › Pages**, a fonte precisa ser **GitHub Actions**.

Para usar domínio próprio, troque `site` em `astro.config.mjs` e informe o domínio em **Settings › Pages › Custom domain** ([guia](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
