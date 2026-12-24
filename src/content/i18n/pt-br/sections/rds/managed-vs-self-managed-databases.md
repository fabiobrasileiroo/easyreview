---
source: 14a48cf63bd0
title: Bancos de dados gerenciados vs. autogerenciados
facts:
  rds: O Amazon RDS é um serviço gerenciado que facilita a configuração, a operação e a escalabilidade de um banco de dados relacional e gerencia tarefas comuns de administração de banco de dados.
  rds-custom: O Amazon RDS Custom dá aos administradores de banco de dados acesso para personalizar o ambiente do banco de dados e o sistema operacional para aplicativos legados, personalizados e empacotados, enquanto automatiza tarefas de administração.
  nosql-types: Bancos de dados NoSQL são desenvolvidos especificamente para modelos de dados como chave-valor, documento e grafo, e armazenam dados em esquemas flexíveis.
  timestream: O Amazon Timestream é o banco de dados de séries temporais desenvolvido para esse fim; o Timestream for LiveAnalytics é serverless, com armazenamento em memória para dados recentes e armazenamento magnético para histórico, e o Timestream for InfluxDB executa InfluxDB gerenciado.
  timestream-closed: O Amazon Timestream for LiveAnalytics encerrou a aceitação de novos clientes em 20 de junho de 2025; a AWS direciona novas cargas de trabalho para o Timestream for InfluxDB.
  managed-blockchain: O Amazon Managed Blockchain fornece nós públicos de Ethereum e Bitcoin e redes privadas Hyperledger Fabric; ele deixou de aceitar novos clientes em 29 de outubro de 2026, e clientes existentes perdem o acesso após 29 de setembro de 2027.
  custom-engines: O RDS Custom existe para Oracle e SQL Server e concede acesso privilegiado ao banco de dados e ao sistema operacional do host.
  custom-pause: Antes de personalizar um host do RDS Custom, pause a automação do RDS Custom por um período definido para que o monitoramento e a recuperação de instâncias não interfiram; ela é retomada quando a pausa termina.
  model-selection: Um modelo relacional impõe um esquema definido e relacionamentos entre tabelas; modelos NoSQL desenvolvidos especificamente favorecem estruturas de dados flexíveis e padrões de acesso que exigem escalabilidade horizontal.
cards:
  rds-046:
    q: "Quais destes bancos de dados da AWS são NoSQL: Amazon DynamoDB, Amazon Neptune, Amazon DocumentDB, Amazon Aurora?"
    a: DynamoDB (chave-valor), Neptune (grafo) e DocumentDB (documento). O Aurora é relacional.
  rds-060:
    q: Qual serviço gerenciado da AWS ajuda uma empresa a executar um banco de dados relacional sem lidar com a administração rotineira do banco de dados?
    a: O Amazon RDS. Ele ajuda a configurar, operar e escalar bancos de dados relacionais e gerencia tarefas comuns de administração.
  rds-067:
    q: Que tipo de banco de dados o Amazon RDS gerencia e qual é um benefício de usá-lo?
    a: O Amazon RDS gerencia bancos de dados relacionais e cuida de tarefas comuns de administração de banco de dados.
  rds-165:
    q: Um aplicativo que está escolhendo entre o Amazon RDS e um banco de dados NoSQL precisa de relacionamentos impostos entre tabelas e um esquema definido. Qual modelo de dados se encaixa?
    a: Um modelo relacional, como o Amazon RDS. Escolha um modelo NoSQL desenvolvido especificamente quando estruturas flexíveis e seus padrões de acesso atenderem melhor à carga de trabalho.
  rds-166:
    q: Um aplicativo que está escolhendo entre Amazon DynamoDB, Amazon DocumentDB e Amazon Neptune tem dados cuja estrutura muda ao longo do tempo. O que esses modelos NoSQL oferecem?
    a: "Esquemas flexíveis. Eles usam modelos diferentes: chave-valor, documento e grafo, respectivamente."
---
A AWS oferece serviços gerenciados para bancos de dados relacionais, bancos de dados NoSQL e redes blockchain. O Amazon RDS cuida das tarefas comuns de administração para bancos de dados relacionais, enquanto o RDS Custom permite acesso ao ambiente do banco de dados e ao sistema operacional.

### Como funciona

1. Escolha um modelo de banco de dados para os padrões de acesso do aplicativo. Serviços relacionais como Amazon RDS e Amazon Aurora são adequados para esquemas definidos e relacionamentos impostos entre tabelas. Modelos NoSQL geralmente oferecem esquemas flexíveis; escolha acesso por chave-valor, documento ou grafo de acordo com a carga de trabalho.
2. Use o Amazon RDS Custom quando um banco de dados gerenciado precisar de personalização do ambiente do banco de dados ou do sistema operacional.
3. Antes de personalizar um host do RDS Custom for SQL Server, pause a automação para a alteração, de modo que o monitoramento e a recuperação não interfiram. A automação é retomada quando a pausa termina.

Exemplos de tipos de banco de dados:

| Tipo | Serviço |
|---|---|
| Relacional | Amazon RDS, Amazon Aurora |
| NoSQL chave-valor | Amazon DynamoDB |
| Documento | Amazon DocumentDB |
| Grafo | Amazon Neptune |

### Dicas para a prova

- Se a questão mencionar impor relacionamentos entre tabelas, pense em um modelo relacional, pois o banco de dados mantém esses relacionamentos sob um esquema definido.
- Se a questão mencionar estruturas de dados variáveis e escalabilidade horizontal, pense em um modelo NoSQL adequado, pois seu esquema e padrões de acesso podem atender a essa carga de trabalho.
- Se a questão mencionar banco de dados chave-valor, de documentos ou de grafos, pense em NoSQL: DynamoDB, DocumentDB ou Neptune, respectivamente.
- Se a questão mencionar instalar um agente em um host SQL Server gerenciado, pense em RDS Custom for SQL Server e pause a automação antes da alteração.
- Se a questão mencionar redes Hyperledger Fabric gerenciadas ou nós Ethereum, pense em Amazon Managed Blockchain.

### Para lembrar

- Escolha o modelo pelos padrões de acesso: esquemas relacionais impõem relacionamentos entre tabelas; modelos NoSQL geralmente permitem estruturas flexíveis.
- NoSQL: DynamoDB, DocumentDB, Neptune. Relacional: RDS, Aurora.
- O Amazon Managed Blockchain deixou de aceitar novos clientes em 29 de outubro de 2026; o acesso termina após 29 de setembro de 2027.

> **Pegadinha:** O Aurora é relacional, enquanto DynamoDB, DocumentDB e Neptune são bancos de dados NoSQL.
