# Site de Ronivaldo Ferreira

Site pessoal em [Astro](https://astro.build), em português (`/`) e inglês (`/en/`), publicado no GitHub Pages a cada push na `main`.

## Conteúdo

- **Textos:** `src/data/pt.ts` e `src/data/en.ts` (edite os dois). Nome, e-mail e links ficam em `src/data/shared.ts`.
- **Chat "Pergunte-me algo":** perguntas sugeridas e respostas prontas em `chat`, nos mesmos arquivos. Cada resposta tem a lista de começos de palavra (`stems`) que a escolhem.
- **Fotos:** `public/images/avatar.jpg` (foto do chat, quadrada) e `retrato.jpg` (prévia em redes sociais).
- **Fundo animado do topo:** posições em `src/data/clusters.ts`.
- **Cores e estilos:** `src/styles/global.css` (cores no início do arquivo).

## Rodar localmente

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev     # http://localhost:4321
npm run check   # verifica os tipos e a paridade entre os idiomas
npm run build   # gera dist/
```

## Publicação

As mudanças entram na `main` por pull request, depois que `npm run check` e `npm run build` passam.

O workflow `.github/workflows/deploy.yml` publica em <https://rfs-junior.github.io>. Em **Settings › Pages**, a fonte precisa ser **GitHub Actions**.

Para usar domínio próprio, troque `site` em `astro.config.mjs` e informe o domínio em **Settings › Pages › Custom domain** ([guia](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
