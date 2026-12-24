---
source: 0ffbe5d323b3
title: Noções básicas do MemoryDB
facts:
  purpose: O Amazon MemoryDB é um banco de dados em memória durável.
  durability: O MemoryDB armazena dados de forma durável entre Zonas de Disponibilidade em um log transacional.
cards:
  memorydb-009:
    q: Qual banco de dados da AWS armazena dados em memória e os mantém duráveis entre Zonas de Disponibilidade?
    a: Amazon MemoryDB. Ele usa um log transacional Multi-AZ para durabilidade.
  memorydb-010:
    q: Que tipo de banco de dados é o Amazon MemoryDB?
    a: Um banco de dados em memória durável.
---
O Amazon MemoryDB é um banco de dados em memória durável para aplicações que precisam de acesso rápido aos dados.

### Como funciona

1. O MemoryDB armazena dados da aplicação em memória.
2. Um log transacional armazena os dados de forma durável entre Zonas de Disponibilidade.

### Dicas para a prova

- Se a questão mencionar banco de dados em memória durável, pense em Amazon MemoryDB, porque ele combina armazenamento em memória com um log Multi-AZ.

### Para lembrar

- O MemoryDB armazena dados em memória e usa um log transacional para durabilidade.

> **Pegadinha:** Um banco de dados em memória também pode oferecer durabilidade. O MemoryDB armazena seu log entre Zonas de Disponibilidade.
