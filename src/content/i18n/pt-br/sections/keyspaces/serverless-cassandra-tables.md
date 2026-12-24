---
source: d4fa638ed952
title: Tabelas Cassandra serverless
facts:
  what: O Amazon Keyspaces é um serviço de banco de dados gerenciado, escalável e altamente disponível, compatível com Apache Cassandra, sem servidores para provisionar, atualizar com patches ou gerenciar.
  same-code: Cargas de trabalho Cassandra existentes são executadas no Amazon Keyspaces com o mesmo código de aplicação e as mesmas ferramentas de desenvolvimento do Cassandra.
  serverless: O Amazon Keyspaces é serverless; você paga pelos recursos que usa e as tabelas aumentam e reduzem a escala conforme o tráfego.
  capacity-modes: As tabelas do Amazon Keyspaces usam capacidade sob demanda (pague por leitura e gravação, sem planejamento) ou capacidade provisionada (defina leituras e gravações por segundo para tráfego previsível), e o modo pode ser alterado uma vez por dia.
  three-copies: O Amazon Keyspaces armazena três cópias dos seus dados em várias Zonas de Disponibilidade.
  cql: As aplicações acessam o Amazon Keyspaces por meio de um endpoint de serviço usando Cassandra Query Language (CQL).
cards:
  keyspaces-001:
    q: Uma empresa executa Apache Cassandra no EC2 e deseja um banco de dados gerenciado e serverless que mantenha seu código CQL e drivers. Qual serviço da AWS é adequado?
    a: "**Amazon Keyspaces (for Apache Cassandra)**."
  keyspaces-002:
    q: Quais dois modos de capacidade as tabelas do Amazon Keyspaces oferecem e quando escolher cada um?
    a: |-
      - **Sob demanda**: tráfego imprevisível, pagamento por solicitação.
      - **Provisionada**: tráfego previsível, definição de leituras e gravações por segundo.
  keyspaces-003:
    q: Quantas cópias dos dados o Amazon Keyspaces mantém e onde?
    a: Três cópias em várias Zonas de Disponibilidade.
  keyspaces-004:
    q: Uma equipe deseja migrar uma carga de trabalho Cassandra para o Amazon DynamoDB para evitar gerenciar servidores. Qual serviço da AWS evitaria reescrever o código CQL de acesso a dados?
    a: Amazon Keyspaces, que é compatível com Cassandra; o DynamoDB possui sua própria API.
---
O Amazon Keyspaces é o ambiente gerenciado para cargas de trabalho Cassandra: o mesmo CQL, drivers e ferramentas, com a AWS cuidando dos servidores, escalabilidade e replicação.

### Como funciona

1. Crie um keyspace e tabelas com CQL ou pelo console.
2. Escolha capacidade sob demanda ou provisionada por tabela.
3. Aponte os drivers Cassandra existentes para o endpoint do Keyspaces.
4. O Keyspaces mantém três cópias entre AZs e escala conforme o tráfego.

### Dicas para a prova

- Se a questão mencionar Apache Cassandra ou CQL e gerenciado ou serverless, pense no Amazon Keyspaces.
- Se a questão mencionar NoSQL de coluna larga com código Cassandra existente, pense no Keyspaces, não no DynamoDB.

### Para lembrar

- Compatível com Cassandra, serverless, CQL.
- Capacidade sob demanda ou provisionada; alteração uma vez por dia.
- Três cópias entre AZs.

> **Pegadinha:** DynamoDB e Keyspaces são ambos NoSQL serverless. Apenas o Keyspaces executa código Cassandra existente sem alterações.
