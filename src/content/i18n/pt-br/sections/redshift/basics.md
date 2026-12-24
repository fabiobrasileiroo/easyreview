---
source: 225a902a5074
title: Fundamentos do Redshift
facts:
  warehouse: O Amazon Redshift é um serviço de data warehouse totalmente gerenciado em escala de petabytes; o Redshift Serverless o executa sem gerenciar capacidade.
  redshift-ml: O Redshift ML pode treinar modelos de machine learning com SQL e invocá-los em consultas SQL para previsões.
  spectrum: O Redshift Spectrum pode consultar arquivos diretamente no Amazon S3.
  super-json: O Amazon Redshift pode carregar dados JSON em colunas do tipo de dados SUPER.
  warehouse-purpose: O Amazon Redshift é um data warehouse gerenciado na nuvem que oferece suporte a ferramentas baseadas em SQL e aplicativos de business intelligence.
  encryption-default: O Amazon Redshift criptografa bancos de dados em repouso por padrão, incluindo snapshots de cluster.
  transaction-block: O Amazon Redshift can group multiple commands in a transaction opened with BEGIN and ended with COMMIT or ROLLBACK.
  stream-ingestion: O Amazon Redshift pode ingerir dados do Kinesis Data Streams em uma exibição materializada para análise.
cards:
  redshift-018:
    q: Como o Amazon Redshift pode agrupar operações SQL para que a transação possa ser confirmada ou revertida?
    a: Inicie uma transação com BEGIN e encerre-a com COMMIT ou ROLLBACK.
  redshift-019:
    q: Como o Amazon Redshift pode analisar dados que chegam no Kinesis Data Streams?
    a: Ingira o fluxo em uma exibição materializada do Redshift.
  redshift-012:
    q: Qual serviço de analytics da AWS fornece um data warehouse gerenciado para grandes conjuntos de dados?
    a: O Amazon Redshift é um data warehouse totalmente gerenciado. O Redshift Serverless o executa sem gerenciar capacidade.
  redshift-014:
    q: Como um analista do Amazon Redshift pode treinar um modelo de machine learning e executar previsões usando SQL?
    a: Use o Redshift ML para treinar o modelo e invocá-lo em consultas SQL.
  redshift-015:
    q: Como o Amazon Redshift pode consultar arquivos no S3 sem carregá-los em tabelas do warehouse?
    a: Use o Redshift Spectrum para consultar os arquivos diretamente.
  redshift-016:
    q: Como o Amazon Redshift protege um banco de dados e seus snapshots em repouso por padrão?
    a: O Amazon Redshift criptografa o banco de dados e seus snapshots por padrão.
  redshift-001:
    q: Qual serviço da AWS fornece um data warehouse SQL gerenciado para analytics?
    a: O Amazon Redshift fornece um warehouse gerenciado na nuvem para ferramentas de SQL e business intelligence.
---
O Amazon Redshift é o data warehouse da AWS para análises em grandes conjuntos de dados.

### Como funciona

1. Carregue dados no Redshift ou execute o Redshift Serverless.
2. Execute consultas SQL analíticas.
3. Conecte ferramentas de BI para relatórios.

O Redshift ML oferece suporte a treinamento e previsão de modelos com SQL. O Redshift Spectrum consulta arquivos diretamente no S3. Colunas SUPER podem armazenar dados JSON.

### Dicas para a prova

- Se a questão mencionar aplicar ou desfazer um grupo de instruções do Redshift em conjunto, pense em uma transação explícita, pois COMMIT ou ROLLBACK encerra o bloco.
- Se a questão mencionar analisar um fluxo do Kinesis no Redshift, pense em ingestão de streaming em uma exibição materializada, pois o Redshift pode ingerir o fluxo.
- Se a questão mencionar data warehouse ou análise OLAP, pense em Redshift.
- Se a questão mencionar treinar um modelo e fazer previsões com SQL no Redshift, pense em Redshift ML, pois ele oferece suporte a ambas as operações.
- Se a questão mencionar consultar arquivos do S3 a partir do Redshift sem carregá-los, pense em Redshift Spectrum, pois ele lê os arquivos diretamente.

### Para lembrar

- Warehouse em escala de petabytes.

> **Pegadinha:** O Redshift é para analytics; aplicativos transacionais usam RDS ou Aurora.
