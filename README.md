# Site de Ronivaldo Ferreira

Site pessoal feito com [Astro](https://astro.build), com versão em português (`/`) e em inglês (`/en/`). A publicação no GitHub Pages é automática a cada push na branch `main`.

## Editar o conteúdo

Todo o texto fica em `src/data/`:

- `pt.ts`: versão em português
- `en.ts`: versão em inglês
- `shared.ts`: nome, e-mail, links dos perfis e dos artigos

Ao mudar um texto, edite as duas versões.

**Fotos** ficam em `public/images/`:

- `retrato.jpg`: foto do topo (temporária). Para trocar, use uma imagem na proporção 4:5 com o mesmo nome.
- `queens.jpg`: foto da visita à Queen's University.

**Currículos:** coloque os PDFs em `public/cv/` e preencha o `href` em `experience.resumes`, nos dois arquivos de idioma (por exemplo, `cv/ronivaldo-ferreira.pdf`). Botões sem `href` não aparecem no site.

A figura do Brasil Participativo (`src/components/TopicMap.astro`) é uma ilustração e não usa dados reais.

## Rodar no computador

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final na pasta dist/
npm run preview  # mostra a versão gerada
```

## Publicar no GitHub Pages

1. No GitHub, crie um repositório **público** chamado `RFS-Junior.github.io`.
2. Na pasta do projeto, envie o código:

   ```bash
   git init
   git add .
   git commit -m "Primeira versão do site"
   git branch -M main
   git remote add origin https://github.com/RFS-Junior/RFS-Junior.github.io.git
   git push -u origin main
   ```

3. No repositório, abra **Settings › Pages** e, em **Build and deployment › Source**, escolha **GitHub Actions**.
4. Acompanhe a aba **Actions**. Quando o workflow terminar, o site estará em <https://rfs-junior.github.io>.

Depois disso, cada push na `main` publica a nova versão.

Se preferir outro nome de repositório (por exemplo, `site`), o endereço vira `https://rfs-junior.github.io/site/`. Nesse caso, adicione `base: '/site'` em `astro.config.mjs`.

## Domínio próprio (opcional)

1. Registre o domínio (por exemplo, `ronivaldoferreira.com.br` no Registro.br).
2. Em `astro.config.mjs`, troque o valor de `site` pelo novo endereço.
3. Configure o DNS seguindo a [documentação do GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
4. Em **Settings › Pages › Custom domain**, informe o domínio e marque **Enforce HTTPS**.

Como a publicação usa GitHub Actions, não é preciso criar arquivo `CNAME`.

## Estrutura

```text
src/
  data/         textos em português e inglês
  components/   seções da página (topo, projetos, experiência, publicações, serviços, contato)
  layouts/      cabeçalho HTML, metadados para buscadores e redes sociais
  pages/        página em português, página em inglês, 404 e robots.txt
  styles/       estilos; as cores ficam no início de global.css
public/         fotos, ícone do site e, se quiser, os currículos em PDF
.github/        workflow que publica no GitHub Pages
```
