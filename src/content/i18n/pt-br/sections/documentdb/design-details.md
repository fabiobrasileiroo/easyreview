---
source: 1d785e05fdb4
title: Compatibilidade, armazenamento e backups
facts:
  differences: O Amazon DocumentDB possui diferenças funcionais em relação ao MongoDB.
  api: As APIs e operações do MongoDB compatíveis variam conforme o nível de compatibilidade.
  snapshot: Um snapshot manual pode reter dados de backup além do período de retenção de backups.
  storage-growth: O volume do cluster do DocumentDB cresce automaticamente com os dados, até 256 TiB na versão 8.0 e posteriores do mecanismo (128 TiB antes), e é cobrado pelo espaço utilizado.
  document-query-index: O Amazon DocumentDB pode armazenar, consultar e indexar documentos JSON sem impor um único esquema para todos os documentos de uma coleção.
  catalog-workloads: Bancos de dados de documentos atendem bem a catálogos de produtos nos quais diferentes produtos têm diferentes conjuntos de atributos.
cards:
  documentdb-001:
    q: O que uma equipe deve verificar antes de migrar uma aplicação MongoDB para o Amazon DocumentDB?
    a: Verificar as operações de API compatíveis com o nível de compatibilidade e revisar as diferenças funcionais.
  documentdb-006:
    q: Uma equipe precisa reter um backup do Amazon DocumentDB além do período de retenção de backups contínuos. O que ela deve criar?
    a: Um snapshot manual do cluster.
  documentdb-008:
    q: É necessário provisionar o tamanho de armazenamento para um cluster do Amazon DocumentDB?
    a: Não. O volume do cluster cresce automaticamente conforme os dados aumentam, e você paga pelo que usar.
  documentdb-010:
    q: Uma aplicação no Amazon DocumentDB armazena registros JSON cujos campos variam. A aplicação pode consultar e indexar esses dados sem um único esquema imposto à coleção?
    a: Sim. O Amazon DocumentDB oferece suporte a consultas e indexação de dados JSON, e uma coleção não impõe um único esquema a todos os documentos.
  documentdb-011:
    q: Uma equipe está avaliando o Amazon DocumentDB para um catálogo de produtos cujos registros têm atributos diferentes. Por que um modelo de documentos se encaixa?
    a: Documentos podem representar produtos com diferentes conjuntos de atributos, acompanhando a estrutura variável de um catálogo de produtos.
---
Para uma migração para o Amazon DocumentDB, verifique de quais operações do MongoDB a aplicação precisa e como elas se comportam.

Catálogos de produtos são um caso de uso de banco de dados de documentos: produtos diferentes podem ter atributos diferentes. O Amazon DocumentDB pode consultar e indexar dados JSON sem impor um único esquema em toda a coleção.

### Como funciona

1. Verifique as APIs e operações do MongoDB compatíveis com o nível de compatibilidade e revise as diferenças funcionais.
2. O volume do cluster cresce automaticamente conforme os dados aumentam, e o faturamento reflete o espaço utilizado.
3. Crie um snapshot manual do cluster para reter dados de backup além do período de retenção de backups.

### Dicas para a prova

- Se a questão mencionar que um catálogo de produtos tem atributos diferentes para cada produto, pense em um banco de dados de documentos como o Amazon DocumentDB, pois os documentos acomodam essa variação.
- Se a questão mencionar reter um backup além do período de retenção, pense em snapshot manual do cluster, pois ele mantém os dados de backup por mais tempo.
- Se a questão mencionar que o armazenamento deve crescer junto com os dados, pense no crescimento automático do volume do cluster, pois você paga pelo espaço utilizado.

### Para lembrar

- O armazenamento do cluster cresce até 256 TiB na versão 8.0 e posteriores do mecanismo, ou 128 TiB em versões anteriores.
- As APIs e operações do MongoDB compatíveis variam conforme o nível de compatibilidade.

> **Pegadinha:** Compatibilidade com o MongoDB não significa que toda operação seja suportada ou se comporte de forma idêntica. Verifique as APIs compatíveis e as diferenças funcionais.
