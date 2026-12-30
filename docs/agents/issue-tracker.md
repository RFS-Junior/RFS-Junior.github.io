# Issue tracker: markdown local

Issues e specs deste repositório são arquivos markdown em `.scratch/`, uma pasta **exclusivamente local**. Ela está no `.gitignore` porque o repositório é público e essas anotações são pessoais.

## Privacidade

- `.scratch/` fica fora de commits, branches e PRs. Adicione arquivos ao staging sem `-f`/`--force`, que ignoraria o `.gitignore`. `.github/workflows/validar.yml` recusa PRs que contenham a pasta, mas nesse ponto o conteúdo já foi enviado ao GitHub.
- Commits e PRs explicam a mudança por conta própria, sem copiar trechos nem citar caminhos de `.scratch/`.
- Tudo o que uma skill gerar sobre issues fica em `.scratch/`, mesmo que ela indique outro lugar:
  - recusas de `/triage`: `.scratch/out-of-scope/<conceito>.md`, em vez de `.out-of-scope/`. Consulte essa pasta ao procurar recusas anteriores;
  - pesquisas de `/wayfinder`: `.scratch/<effort>/research/<nome>.md`, em vez de uma branch `research/<nome>` enviada ao remoto.

## Onde a pasta fica

- Há uma única `.scratch/`, na raiz do worktree principal: o primeiro caminho listado por `git worktree list`. Outros worktrees não recebem arquivos ignorados, então leia e grave nela pelo caminho absoluto. Ao delegar uma issue a um subagente, passe esse caminho.
- Buscas que respeitam o `.gitignore` não encontram esses arquivos. Liste-os com `find` ou `ls`.
- O git não guarda cópia nem histórico da pasta. `git clean` com `-x` ou `-X` a apaga; peça autorização ao mantenedor antes de usar.

## Conventions

- Cada funcionalidade tem uma pasta: `.scratch/<feature-slug>/`.
- A spec é `.scratch/<feature-slug>/spec.md`.
- Cada issue é um arquivo: `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numerado a partir de `01`.
- A numeração recomeça em cada pasta, então cite uma issue como `<feature-slug>/<NN>`. Se vier só o número e houver mais de uma pasta, pergunte qual é.
- `Status:`, `Category:` e `Blocked by:` ficam perto do início do arquivo, com ou sem negrito. Os valores estão em `triage-labels.md`.
- Comentários vão no fim do arquivo, sob `## Comments`.
- O texto é em português. Os nomes dos campos, seus valores e os trechos fixos exigidos pelas skills ficam em inglês.

## Ciclo de vida

```
needs-triage ⇄ needs-info
     │
     ├─→ ready-for-agent ─┐
     ├─→ ready-for-human ─┴─→ claimed ─→ resolved
     └─→ wontfix
```

O mantenedor pode mudar o status a qualquer momento. Issues criadas por `/to-tickets` e specs criadas por `/to-spec` já começam em `ready-for-agent`.

- **Assumir**: confirme que as bloqueadoras estão encerradas e grave `Status: claimed` antes de começar.
- **Devolver**: se parar sem concluir, volte ao status anterior e registre em `## Comments` o que falta.
- **Concluir**: quando os critérios de aceite estiverem atendidos e `npm run check` e `npm run build` passarem, marque os critérios e grave `Status: resolved`. Isso indica que o trabalho está pronto na branch, não que o PR foi integrado. Se a revisão do PR pedir mudanças, volte a `claimed`.
- **Recusar**: grave `Status: wontfix` e explique o motivo em `## Comments`.
- **Spec**: passa a `resolved` quando todas as suas issues estiverem encerradas.

Uma issue está **bloqueada** enquanto alguma issue de `Blocked by:` estiver aberta. Se uma bloqueadora terminou em `wontfix`, confirme com o mantenedor se a issue dependente ainda faz sentido.

O status não depende da branch: uma mudança vale na hora para todas as sessões nesta máquina.

## When a skill says "publish to the issue tracker"

Crie o arquivo em `.scratch/<feature-slug>/`. Nada é enviado ao GitHub.

## When a skill says "fetch the relevant ticket"

Leia o arquivo pelo caminho ou pela referência `<feature-slug>/<NN>`.

## Wayfinding operations

Usadas por `/wayfinder`. O **mapa** é um arquivo, e cada ticket de decisão é um arquivo **filho**.

- **Mapa**: `.scratch/<effort>/map.md`.
- **Ticket filho**: `.scratch/<effort>/issues/<NN>-<slug>.md`, com a pergunta no corpo e uma linha `Type:` (`research`, `prototype`, `grilling` ou `task`). Não passa por triagem: sem linha `Status:`, está aberto e livre.
- **Bloqueio**: mesma regra do ciclo de vida.
- **Fronteira**: tickets abertos, sem bloqueio e sem `Status: claimed`. Comece pelo menor número.
- **Assumir**: grave `Status: claimed` antes de começar.
- **Resolver**: escreva a resposta sob `## Answer`, grave `Status: resolved` e acrescente em "Decisions so far", no mapa, um resumo com link.
- **Fora do escopo**: grave `Status: wontfix` e registre o motivo em "Out of scope", no mapa.
