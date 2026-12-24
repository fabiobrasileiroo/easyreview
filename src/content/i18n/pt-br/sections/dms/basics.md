---
source: a0083b2f8283
title: Noções básicas do DMS
facts:
  migrate-data: O AWS Database Migration Service (AWS DMS) migra bancos de dados relacionais, data warehouses, bancos de dados NoSQL e outros repositórios de dados para a AWS ou entre ambientes na nuvem e locais.
  ongoing: O AWS DMS pode fazer uma migração única ou replicar alterações contínuas para manter a origem e o destino sincronizados.
cards:
  dms-019:
    q: Uma empresa precisa mover um banco de dados Oracle local para a AWS enquanto ele continua atendendo os usuários. Qual serviço copia os dados e as alterações contínuas?
    a: AWS Database Migration Service (AWS DMS), com replicação contínua.
  dms-020:
    q: O AWS DMS consegue manter um banco de dados de origem e um de destino sincronizados após a primeira cópia?
    a: Sim. Ele replica alterações contínuas após a migração inicial.
---
O AWS DMS move dados de um banco de dados para outro, inclusive para a AWS, e pode mantê-los sincronizados durante a migração.

### Como funciona

1. Conecte o DMS aos bancos de dados de origem e de destino.
2. Copie os dados existentes.
3. Opcionalmente, replique alterações contínuas até a virada (cutover).

### Dicas para a prova

- Se a questão mencionar migrar um banco de dados para a AWS com pouco tempo de inatividade, pense em AWS DMS.

### Para lembrar

- Migração única ou replicação contínua.

> **Pegadinha:** O DMS move dados; a conversão de esquema entre mecanismos diferentes usa ferramentas de conversão de esquema.
