# CLAUDE.md

Este arquivo orienta o Claude Code (claude.ai/code) ao trabalhar neste repositório.

Site pessoal de Ronivaldo Ferreira: site estático em Astro, em português (`/`) e inglês (`/en/`), publicado no GitHub Pages em <https://rfs-junior.github.io>.

## Comandos

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # verifica os tipos, inclusive a paridade entre pt.ts e en.ts
npm run build    # gera dist/
npm run preview  # serve o dist/ gerado
```

Quando um agente executa `dev` ou `preview`, o servidor pode continuar em segundo plano depois que o comando termina. Encerre com `npx astro dev stop` ou `npx astro preview stop`; com a porta 4321 ocupada, o próximo servidor sobe em outra.

## Fluxo de trabalho

- Cada funcionalidade ou correção tem a sua branch, criada a partir da `main`, e entra na `main` por pull request. Todo push na `main`, inclusive o merge de um PR, publica o site (`.github/workflows/deploy.yml`).
- `npm run check` e `npm run build` precisam passar antes de abrir ou atualizar um PR. O build sozinho não verifica tipos. `.github/workflows/validar.yml` repete os dois em cada PR.
- O projeto não usa testes unitários nem E2E, por decisão do mantenedor. Quando uma skill pedir testes ou TDD, valide com `check`, `build` e a conferência no navegador das páginas afetadas, nos dois idiomas. Adotar um framework de testes depende de uma nova decisão do mantenedor.

## Convenções

- **Português brasileiro:** documentação, issues locais, comentários de código, nomes de etapas dos workflows, mensagens de commit e PRs. Parte do histórico está em inglês e fica como está.
- **Inglês:** identificadores e classes CSS. Termos técnicos e nomes de bibliotecas podem ficar em inglês.

## Arquitetura

**O conteúdo fica separado da marcação.** Cada idioma tem um objeto de conteúdo (`src/data/pt.ts` e `src/data/en.ts`) que segue `SiteContent`, definido em `src/data/types.ts`. `src/pages/index.astro` e `src/pages/en/index.astro` têm a mesma composição e só mudam o import. O layout, os componentes de seção e o `ChatCard` recebem o objeto inteiro como `t`; `Icon` e `ClusterField` não dependem do idioma.

- Uma mudança de texto vai nos dois arquivos de idioma. Um campo novo começa em `types.ts`.
- Uma seção nova entra nas duas páginas.
- `src/data/parity.ts` faz o `check` falhar quando os idiomas divergem em campos, tamanho de listas, `icon` ou `kind`. `stems` e `titleLang` podem variar. A paridade não avalia a tradução nem os destinos dos links.
- `src/data/shared.ts` guarda o que é igual nos dois idiomas (e-mail, URLs, listas de autores e tecnologias). `NAME` também está lá, mas o nome se repete em textos de `pt.ts` e `en.ts` e no título de `404.astro`.
- Textos fora dos arquivos de idioma: a página `404.astro` (bilíngue), a sigla e os nomes dos idiomas em `Header.astro` e os dados estruturados (cidade e universidade) em `Base.astro`.

**Seções, chaves e tipos têm nomes diferentes.** As definições estão em `GLOSSARY.md`.

| Seção (id em pt / en) | Componente | Chave em `SiteContent` | Tipo dos itens |
| --- | --- | --- | --- |
| `servicos` / `services` | `Services.astro` | `services` | `Mission` |
| `projetos` / `projects` | `Quests.astro` | `projects` | `Quest` |
| `experiencia` / `experience` | `Journey.astro` | `journey` | `Phase` |
| `publicacoes` / `publications` | `Achievements.astro` | `achievements` | `Badge`, `Paper` |
| `contato` / `contact` | `Contact.astro` | `contact` | — |

**Os ids de seção são traduzidos.** Cada um vem do campo `id` nos arquivos de idioma e é usado pelos `href` de `nav`, de `chat.answers` e de algumas fases no mesmo arquivo; renomeie todos juntos. `#inicio` e `#conteudo` são fixos na marcação e iguais nos dois idiomas.

**URLs internas** precisam passar por `withBase()` (`src/lib/url.ts`) para funcionar se o site for publicado em um subcaminho (`base` do Astro). Os `href` dos arquivos de idioma são usados sem conversão e hoje são apenas âncoras, `mailto:` ou endereços externos. Se um deles precisar apontar para um caminho interno, use `resolveHref()`, do mesmo arquivo, no componente. O endereço público é o `site` de `astro.config.mjs`.

**O chat "Pergunte-me algo" não tem backend nem LLM.** `classify()` (`src/lib/chat.ts`) conta quantas palavras da pergunta começam com algum dos `stems` de cada resposta e escolhe a maior contagem. No empate, vence a primeira em `CHAT_ORDER`; sem nenhuma correspondência, usa `fallback`. A função roda no build, para a pergunta `initial`, e no navegador.

- `stems` são minúsculos e sem acento, porque a pergunta é normalizada assim.
- Uma resposta nova exige mudar `ChatKey`, `CHAT_ORDER` e os dois arquivos de idioma.
- `.chat__answer` tem altura fixa, com outro valor em telas de até 600px, e rola quando o texto não cabe. Confira respostas longas nos dois tamanhos.

**O mapa da jornada comporta no máximo 12 fases.** A partir de 1100px, `layout()` em `Journey.astro` distribui as fases em duas linhas de seis, e a grade está em `global.css`. Abaixo disso, o mapa é uma linha vertical. Passar de 12 exige mudar os dois arquivos.

**Ícones** são caminhos SVG em `src/lib/icons.ts`. Os campos `icon` de `types.ts` aceitam listas menores, então um ícone novo usado no conteúdo entra nos dois arquivos.

**Estilos** ficam em `src/styles/global.css`, com as variáveis de cor e fonte no início e um bloco por seção.

- Algumas cores estão fora das variáveis: `src/data/clusters.ts`, `ClusterField.astro`, o `theme-color` em `Base.astro` e `public/favicon.svg`.
- As fontes vêm do Google Fonts; trocar uma exige mudar a variável e o link em `Base.astro`.
- Toda animação precisa respeitar `prefers-reduced-motion`: em CSS, no bloco do fim de `global.css`; em JavaScript, com `matchMedia`, como em `ChatCard.astro`.

**JavaScript no navegador** fica em blocos `<script>` dos próprios componentes, que localizam os elementos por atributos `data-*`.

## Agent skills

### Issue tracker

Issues e specs são arquivos markdown em `.scratch/<feature>/`, uma pasta pessoal, ignorada pelo git, que fica fora de commits e PRs. Leia `docs/agents/issue-tracker.md` antes de criar, assumir ou encerrar uma issue.

### Triage labels

Valores de `Status:` e `Category:` das issues, incluindo os de encerramento. Veja `docs/agents/triage-labels.md`.

### Domain docs

Contexto único: vocabulário em `GLOSSARY.md`; decisões em `docs/adr/`, criado quando houver a primeira. Veja `docs/agents/domain.md`.
