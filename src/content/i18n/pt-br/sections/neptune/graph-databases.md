---
source: a2a9144fc2e5
title: Bancos de dados de grafos
facts:
  purpose: O Amazon Neptune oferece um banco de dados de grafos totalmente gerenciado, rápido e confiável para aplicações com conjuntos de dados altamente conectados.
  engine: O mecanismo do Neptune é otimizado para armazenar bilhões de relacionamentos e consultar o grafo com latência medida em milissegundos.
  languages: O Neptune oferece suporte às linguagens de consulta de grafos Apache TinkerPop Gremlin, openCypher e SPARQL.
  use-cases: O Neptune viabiliza casos de uso de grafos como mecanismos de recomendação, detecção de fraudes, grafos de conhecimento, descoberta de medicamentos e segurança de rede.
  replicas: Um cluster do Neptune pode ter até 15 Neptune Replicas que compartilham o volume de armazenamento primário, atendem leituras e ficam em outras Zonas de Disponibilidade para alta disponibilidade.
  streams: O Neptune Streams registra cada alteração no grafo, em ordem, para que outros sistemas possam consumir as alterações.
  three-az-storage: Um volume de cluster do Neptune mantém cópias dos dados em três Zonas de Disponibilidade em uma Região.
cards:
  neptune-001:
    q: Uma rede social precisa armazenar e consultar rapidamente relacionamentos entre bilhões de usuários. Qual banco de dados da AWS se encaixa?
    a: Amazon Neptune, um banco de dados de grafos gerenciado para dados altamente conectados.
  neptune-002:
    q: Qual banco de dados da AWS oferece suporte à detecção de fraudes como um caso de uso de grafos?
    a: Amazon Neptune; a detecção de fraudes é um caso de uso típico de grafos.
  neptune-003:
    q: Qual serviço de banco de dados da AWS foi projetado para aplicações com dados altamente conectados?
    a: O Amazon Neptune é um serviço de banco de dados de grafos totalmente gerenciado para conjuntos de dados altamente conectados.
  neptune-004:
    q: O Amazon Neptune é um banco de dados relacional?
    a: Não. É um banco de dados de grafos; os bancos de dados relacionais na AWS são o Amazon RDS e o Aurora.
  neptune-005:
    q: Qual serviço de banco de dados da AWS pode dar suporte a um mecanismo de recomendação usando relacionamentos entre dados?
    a: O Amazon Neptune é um banco de dados de grafos usado para mecanismos de recomendação e outras aplicações de dados conectados.
  neptune-029:
    q: Um cluster do Amazon Neptune com uma única instância mantém seus dados em apenas uma Zona de Disponibilidade?
    a: |-
      Não. O volume do cluster mantém cópias em três Zonas de Disponibilidade.
      Réplicas em outras zonas adicionam capacidade de leitura e um destino de failover para a instância.
---
O Amazon Neptune armazena dados como um grafo: entidades e os relacionamentos entre elas. Isso torna rápidas consultas como "amigos de amigos" ou "contas vinculadas a este dispositivo", em que um banco de dados relacional exigiria muitas junções.

### Como funciona

1. Carregue dados como vértices (entidades) e arestas (relacionamentos).
2. Consulte relacionamentos com Gremlin, openCypher ou SPARQL.
3. O Neptune gerencia réplicas, backups e recuperação.
4. O volume do cluster mantém cópias dos dados em três Zonas de Disponibilidade.

### Dicas para a prova

- Se a questão mencionar relacionamentos, redes sociais, recomendações, redes de fraude ou grafos de conhecimento, pense em Amazon Neptune.

### Para lembrar

- Banco de dados de grafos; bilhões de relacionamentos; consultas em milissegundos.
- Os dados são armazenados em três Zonas de Disponibilidade, mesmo com uma única instância.

> **Pegadinha:** "Dados altamente conectados" aponta para um banco de dados de grafos, não para o DynamoDB ou o RDS.
