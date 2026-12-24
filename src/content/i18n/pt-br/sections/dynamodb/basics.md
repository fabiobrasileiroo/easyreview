---
source: 58506cbfc862
title: Conceitos básicos do DynamoDB
facts:
  nosql: O Amazon DynamoDB é um banco de dados NoSQL distribuído, serverless e totalmente gerenciado, com desempenho de milissegundos de um dígito em qualquer escala.
  dax: O DAX é um cache em memória para leituras eventualmente consistentes repetidas do DynamoDB, com tempos de resposta em microssegundos.
  hit: O cliente DAX roteia solicitações para um cluster; acertos (hits) evitam leituras na tabela, enquanto erros (misses) leem do DynamoDB e armazenam os resultados em cache.
  strong: O DAX encaminha leituras fortes e TransactGetItems para o DynamoDB sem armazenar seus resultados em cache.
  items: Uma tabela contém itens compostos por atributos nomeados; atributos que não são de chave podem diferir entre itens.
  keys: Uma chave primária simples é uma chave de partição; uma chave primária composta adiciona uma chave de ordenação, e seus valores combinados identificam um item de forma exclusiva.
  global-tables: As DynamoDB global tables replicam uma tabela entre Regiões da AWS com replicação gerenciada, e cada réplica pode atender leituras e gravações.
  document-types: O DynamoDB oferece suporte a tipos de documento, incluindo mapas para armazenar documentos JSON.
  batch-write: O BatchWriteItem grava ou exclui vários itens do DynamoDB em uma ou mais tabelas.
  storage-growth: O DynamoDB gerencia partições de tabela automaticamente, adicionando partições quando as necessidades de armazenamento ou taxa de transferência provisionada aumentam.
  regional-table: Uma tabela do DynamoDB sem global tables é Regional.
  on-demand-capacity: O modo on-demand do DynamoDB ajusta automaticamente a capacidade de leitura e gravação da tabela ao tráfego, sem administração de servidores pelo cliente.
  ssd-storage: O DynamoDB armazena os dados da tabela em partições baseadas em unidades de estado sólido (SSDs).
cards:
  dynamodb-049:
    q: Para uma aplicação de alta frequência construída no Amazon DynamoDB, quais propriedades do serviço dão suporte ao uso de NoSQL serverless com baixa latência conforme a demanda cresce?
    a: O Amazon DynamoDB é um banco de dados NoSQL distribuído, serverless e totalmente gerenciado, com desempenho de milissegundos de um dígito em qualquer escala.
  dynamodb-008:
    q: Qual recurso oferece ao Amazon DynamoDB um cache em memória para tempos de resposta de leitura em microssegundos?
    a: Amazon DynamoDB Accelerator (DAX), um cache em memória para leituras do DynamoDB.
  dynamodb-015:
    q: Todos os itens em uma tabela do Amazon DynamoDB precisam compartilhar exatamente o mesmo conjunto de atributos?
    a: Não. Atributos que não são de chave podem diferir entre itens em uma tabela do DynamoDB.
  dynamodb-071:
    q: Usuários em várias Regiões da AWS precisam ler e gravar os mesmos dados do Amazon DynamoDB com baixa latência em sua própria Região. Qual recurso do DynamoDB se encaixa?
    a: DynamoDB global tables. A AWS replica a tabela entre Regiões, e cada réplica atende leituras e gravações.
  dynamodb-073:
    q: O Amazon DynamoDB pode armazenar documentos JSON?
    a: Sim. O DynamoDB oferece suporte a tipos de documento, como mapas, para documentos JSON.
  dynamodb-074:
    q: Como o Amazon DynamoDB lida com o armazenamento da tabela à medida que os dados crescem?
    a: O DynamoDB expande automaticamente o armazenamento da tabela. Os itens podem ter atributos diferentes que não são de chave.
  dynamodb-075:
    q: Uma tabela do Amazon DynamoDB é replicada entre Regiões sem global tables?
    a: Não. Uma tabela sem global tables é Regional; global tables replicam entre Regiões.
  dynamodb-092:
    q: Qual modo de capacidade do Amazon DynamoDB lida com tráfego de solicitações variável sem planejamento prévio de capacidade de leitura e gravação?
    a: Modo on-demand. O DynamoDB ajusta a capacidade automaticamente, sem servidores para o cliente gerenciar.
---
O Amazon DynamoDB é um banco de dados NoSQL serverless para acesso rápido de chave-valor e documentos.

### Como funciona

1. Crie uma tabela com uma chave.
2. Leia e grave itens por meio da API.
3. O DynamoDB armazena dados em partições baseadas em SSD e adiciona partições conforme as necessidades de armazenamento ou taxa de transferência provisionada aumentam, sem gerenciamento de partições pela aplicação.

### Dicas para a prova

- Se a questão mencionar NoSQL serverless com capacidade que acompanha tráfego imprevisível, pense no modo on-demand do DynamoDB, pois ele ajusta a capacidade de leitura e gravação automaticamente.
- Se a questão mencionar que uma tabela do DynamoDB cresce conforme itens são adicionados, pense em expansão automática de armazenamento, pois o DynamoDB aumenta o armazenamento conforme necessário.
- Se a questão mencionar replicar dados do DynamoDB entre Regiões, pense em global tables, pois uma tabela sem elas é Regional.
- Se a questão mencionar NoSQL serverless ou chave-valor em qualquer escala, pense no DynamoDB.
- Se a questão mencionar armazenar documentos JSON, pense nos tipos de documento do DynamoDB, pois mapas armazenam dados JSON.
- Se a questão mencionar gravar ou excluir vários itens do DynamoDB em uma única solicitação, pense em BatchWriteItem, pois ele lida com ambas as operações em lote.

### Para lembrar

- NoSQL serverless, milissegundos de um dígito.
- Partições baseadas em SSD; gerenciamento de partições automático.
- Global tables: réplicas multi-Região, cada uma aceitando leitura e gravação.

> **Pegadinha:** O DynamoDB é um banco de dados NoSQL. Escolha-o para padrões de acesso de chave-valor e documentos.
