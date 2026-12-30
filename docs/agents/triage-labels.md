# Status e categorias das issues

As skills falam em papéis de triagem ("labels"). Aqui, cada papel é um valor escrito no arquivo da issue. Esta é a única lista de valores válidos.

## `Status:`

Cada issue tem um único status.

| Valor | Significado | Situação |
| --- | --- | --- |
| `needs-triage` | O mantenedor precisa avaliar | aberta |
| `needs-info` | Aguarda informações de quem abriu | aberta |
| `ready-for-agent` | Especificada; um agente pode assumir | aberta |
| `ready-for-human` | Precisa ser feita por uma pessoa | aberta |
| `claimed` | Alguém já está trabalhando nela | aberta |
| `resolved` | Concluída | encerrada |
| `wontfix` | Não será feita | encerrada |

Os cinco papéis de triagem das skills usam os mesmos nomes. `claimed` e `resolved` completam o ciclo, porque arquivos locais não têm responsável nem botão de fechar.

## `Category:`

Issues que passaram por `/triage` têm também uma categoria: `bug` (algo quebrado) ou `enhancement` (funcionalidade nova ou melhoria).
