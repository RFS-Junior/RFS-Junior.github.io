# Documentação de domínio

Como as skills de engenharia devem usar a documentação de domínio deste repositório.

## Antes de explorar o código

- Leia **`GLOSSARY.md`**, na raiz.
- Leia em **`docs/adr/`** as ADRs da área em que vai trabalhar. A pasta só existe a partir da primeira decisão registrada; se não existir, siga em frente sem comentar.

## Use o vocabulário do glossário

Ao citar um conceito do domínio (título de issue, proposta, hipótese), use o termo de `GLOSSARY.md`, e não os listados em _Evitar_. Os nomes equivalentes no código estão na tabela de arquitetura do `CLAUDE.md`.

Se o conceito não estiver no glossário, verifique se o projeto já usa outro nome para ele. Se for mesmo uma lacuna, aponte-a para `/domain-modeling`.

## Aponte conflitos com ADRs

Se a sua proposta contrariar uma ADR, diga isso explicitamente, com o número, o título e o motivo para reabrir a decisão:

> _Contraria a ADR-NNNN (título da decisão), mas vale reabrir porque…_
