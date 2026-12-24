---
source: 066f7b297d80
title: Conceitos básicos do ElastiCache
facts:
  in-memory: O Amazon ElastiCache configura, gerencia e escala um armazenamento de dados ou cache distribuído em memória na nuvem.
  engines: O ElastiCache funciona com os mecanismos Valkey, Memcached e Redis OSS, como um cache sem servidor ou um cluster baseado em nós.
  json-documents: O ElastiCache oferece suporte ao armazenamento e acesso a documentos JSON em clusters Valkey e Redis OSS com versões de mecanismo compatíveis.
  sql-query-cache: As aplicações podem armazenar resultados de consultas SQL em cache no ElastiCache para evitar repetir consultas ao banco de dados.
  cache-cost: Armazenar em cache dados solicitados com frequência pode reduzir a capacidade necessária do banco de dados e diminuir os custos.
cards:
  elasticache-026:
    q: Qual serviço da AWS gerencia e escala um armazenamento de dados ou cache distribuído em memória?
    a: O Amazon ElastiCache configura, gerencia e escala um armazenamento de dados ou cache em memória.
  elasticache-027:
    q: Quais mecanismos de cache uma empresa pode escolher ao usar o Amazon ElastiCache?
    a: Valkey, Memcached e Redis OSS, como um cache sem servidor ou um cluster baseado em nós.
  elasticache-028:
    q: Como adicionar o Amazon ElastiCache na frente de um banco de dados pode ajudar a reduzir custos?
    a: Armazenar em cache dados solicitados com frequência reduz a capacidade necessária do banco de dados e diminui os custos.
  elasticache-033:
    q: Como o Amazon ElastiCache pode reduzir o trabalho repetido em consultas SQL de banco de dados?
    a: Armazene os resultados das consultas em um cache e reutilize-os quando forem solicitados novamente.
---
O Amazon ElastiCache é um cache em memória gerenciado que acelera as leituras.

### Como funciona

1. Crie um cache.
2. A aplicação verifica o cache primeiro.
3. Em caso de cache miss, ela lê o banco de dados e armazena o resultado no cache.

### Dicas para a prova

- Se a questão mencionar que consultas SQL repetidas aumentam a carga do banco de dados, pense em ElastiCache, pois as aplicações podem reutilizar os resultados de consultas em cache.
- Se a questão mencionar armazenar documentos JSON no ElastiCache, pense em Valkey ou Redis OSS com uma versão de mecanismo compatível, pois ambos oferecem suporte a JSON.
- Se a questão mencionar cache em memória para reduzir a carga do banco de dados, pense em ElastiCache.

### Para lembrar

- Armazenamento de dados em memória gerenciado.
- Mecanismos: Valkey, Memcached e Redis OSS.

> **Pegadinha:** Um cache acelera as leituras; ele não substitui o banco de dados como fonte da verdade.
