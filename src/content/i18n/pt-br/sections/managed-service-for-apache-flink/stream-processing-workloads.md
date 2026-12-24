---
source: 7490a8502ba1
title: Cargas de trabalho de processamento de streams
facts:
  flink-purpose: O Managed Service for Apache Flink executa aplicações que processam e analisam dados em streaming usando Java, Scala, Python ou SQL.
  flink-flow: Uma aplicação DataStream lê uma fonte, como o Kinesis Data Streams ou um tópico do Amazon MSK, aplica transformações e grava em um sink.
  flink-analytics: Uma aplicação Flink pode enriquecer registros, agregar dados ao longo do tempo e gravar os resultados em um stream do Firehose.
  flink-management: O serviço provisiona a computação e gerencia a resiliência a failover de Zona de Disponibilidade, computação paralela, escalabilidade automática, checkpoints e snapshots.
  flink-studio: O Flink Studio oferece suporte a consultas interativas de streams, enquanto uma aplicação Flink é ideal para cargas de trabalho de streaming de longa duração.
  flink-checkpoint: Com o checkpointing habilitado, uma aplicação em execução cria checkpoints automaticamente e usa o mais recente para se recuperar de falhas.
  flink-snapshot: Um snapshot faz backup do estado da aplicação e pode ser usado para restaurar uma aplicação.
  flink-defaults: O checkpointing vem habilitado por padrão com intervalo de 60000 milissegundos e pausa mínima de 5000 milissegundos.
  flink-kpu: Uma Kinesis Processing Unit fornece uma vCPU, 4 GB de memória e 50 GB de armazenamento para a aplicação em execução.
  firehose-delivery: O Amazon Data Firehose entrega dados em streaming aos destinos e pode transformar os dados antes da entrega.
  renamed: O Amazon Managed Service for Apache Flink chamava-se anteriormente Amazon Kinesis Data Analytics for Apache Flink.
  sql-discontinued: "O Amazon Kinesis Data Analytics for SQL applications foi descontinuado: nenhuma nova aplicação pode ser criada desde 15 de outubro de 2025, e a AWS exclui as existentes a partir de 27 de janeiro de 2026. A AWS recomenda o Managed Service for Apache Flink ou seu Studio."
  flink-apis: As aplicações Flink usam principalmente a DataStream API, que aplica operadores a um stream de registros, ou a Table API, que trata um stream como uma tabela e aceita consultas SQL.
  flink-code-s3: Você envia o código da aplicação para um bucket do Amazon S3 e informa ao serviço o nome do bucket e do objeto ao criar a aplicação.
  flink-sinks: Os sinks comuns incluem Kinesis Data Streams, Apache Kafka ou Amazon MSK, Amazon S3 e Firehose.
  flink-uses: Os usos comuns incluem ETL em streaming antes de um data lake ou data warehouse, métricas contínuas como um placar em tempo real, análises em tempo real e consultas interativas.
cards:
  managed-service-for-apache-flink-001:
    q: Qual serviço da AWS executa aplicações Apache Flink para processar dados em streaming, em vez de focar principalmente na entrega?
    a: Amazon Managed Service for Apache Flink. Ele executa aplicações de processamento de streams; o Firehose entrega dados e também pode transformá-los.
  managed-service-for-apache-flink-002:
    q: Uma equipe precisa agregar registros de um stream do Kinesis ao longo do tempo e enviar os resultados para o Firehose. O que pode processar os registros?
    a: Amazon Managed Service for Apache Flink. Uma aplicação Flink pode agregar registros e gravar os resultados no Firehose.
  managed-service-for-apache-flink-003:
    q: Uma equipe deseja consultar um stream de dados interativamente usando SQL. Qual opção do Managed Service for Apache Flink se encaixa?
    a: Flink Studio. Ele oferece suporte a consultas interativas de streams.
  managed-service-for-apache-flink-004:
    q: Como uma aplicação do Managed Service for Apache Flink se recupera de uma falha inesperada quando o checkpointing está habilitado?
    a: Ela usa o checkpoint mais recente criado automaticamente.
  managed-service-for-apache-flink-005:
    q: Uma equipe deseja executar uma aplicação de análise de logs em tempo real no Apache Flink sem gerenciar servidores, escalabilidade ou checkpoints. Qual serviço se encaixa?
    a: Amazon Managed Service for Apache Flink. Ele provisiona a computação e gerencia a escalabilidade, os checkpoints e os snapshots da aplicação.
  managed-service-for-apache-flink-006:
    q: O Amazon Data Firehose precisa executar uma aplicação Apache Flink para transformar dados antes da entrega?
    a: Não. O Firehose pode transformar os dados antes de entregá-los.
  managed-service-for-apache-flink-007:
    q: Uma resposta da prova menciona o Amazon Kinesis Data Analytics para análises em tempo real em um stream. Como esse serviço se chama hoje?
    a: Amazon Managed Service for Apache Flink.
  managed-service-for-apache-flink-020:
    q: Uma arquitetura antiga usa o Amazon Kinesis Data Analytics for SQL applications para consultar um stream. O que o substitui?
    a: |-
      Managed Service for Apache Flink, ou seu Studio para SQL interativo.
      As aplicações SQL foram descontinuadas: a AWS encerrou novas criações em outubro de 2025 e exclui as existentes a partir de 27 de janeiro de 2026.
  managed-service-for-apache-flink-021:
    q: Uma equipe conhece SQL e deseja escrever uma aplicação do Amazon Managed Service for Apache Flink com ele. Qual API do Flink se encaixa?
    a: |-
      A **Table API**.
      Ela trata um stream como uma tabela e aceita SQL. A DataStream API trabalha com operadores em código.
  managed-service-for-apache-flink-022:
    q: De onde o Amazon Managed Service for Apache Flink obtém o código de uma aplicação?
    a: |-
      De um **bucket do Amazon S3**.
      Você envia o código empacotado para lá e informa o nome do objeto ao criar a aplicação.
  managed-service-for-apache-flink-023:
    q: Uma aplicação do Amazon Managed Service for Apache Flink precisa enviar sua saída pelo Firehose para chegar ao Amazon S3?
    a: |-
      Não. Um **sink de arquivo do Flink grava diretamente no S3**.
      Outros sinks comuns são Kinesis Data Streams, Amazon MSK e Firehose.
  managed-service-for-apache-flink-024:
    q: Um jogo precisa dos melhores jogadores de cada minuto a partir de um stream de pontuações. Qual serviço da AWS calcula essas métricas contínuas?
    a: |-
      **Amazon Managed Service for Apache Flink**.
      Ele agrega o stream em janelas de tempo e grava cada resultado em um armazenamento.
diagrams:
  flink-stream-flow:
    title: Processar e entregar um stream
    nodes:
      stream:
        label: Stream do Kinesis
    steps:
      - Uma aplicação Flink lê registros de um stream do Kinesis.
      - A aplicação processa os registros e pode enviar os resultados para o Firehose.
---
O Amazon Managed Service for Apache Flink executa aplicações que analisam dados em streaming, um fluxo contínuo de registros. Pense nele como computação gerenciada para processar registros à medida que chegam.

### Como funciona

1. Escreva uma aplicação Flink com a DataStream API ou a Table API e envie seu código para um bucket do S3. Um conector de origem lê dados externos, como um stream do Kinesis ou um tópico do Amazon MSK.
2. Aplique transformações, como filtragem, enriquecimento ou agregação ao longo do tempo. Um conector de sink grava os resultados em um destino externo, como o Firehose.
3. O serviço provisiona a computação e gerencia a escalabilidade e a resiliência a failover de Zona de Disponibilidade. Ele pode fazer checkpoint de uma aplicação em execução e restaurá-la após uma falha.

### Dicas para a prova

- Se a questão mencionar agregar registros em streaming ao longo do tempo, pense no Managed Service for Apache Flink, pois uma aplicação pode processar os registros e enviar os resultados para o Firehose.
- Se a questão mencionar explorar um stream interativamente, pense no Flink Studio, pois ele oferece suporte a consultas interativas.
- Se a questão mencionar se recuperar de uma falha inesperada, pense em checkpoints, pois a aplicação usa o checkpoint mais recente quando o checkpointing está habilitado.
- Se a questão oferecer o Kinesis Data Analytics for SQL, pense no Managed Service for Apache Flink, pois as aplicações SQL foram descontinuadas em janeiro de 2026.
- Se a questão mencionar limpar e juntar um stream antes de chegar ao data lake, pense em ETL em streaming com o Managed Service for Apache Flink, pois ele transforma os registros à medida que chegam.

### Para lembrar

- O checkpointing vem habilitado por padrão: o intervalo é de 60 segundos e a pausa mínima é de 5 segundos.
- Um checkpoint é um backup usado para recuperação de falhas. Um snapshot faz backup do estado da aplicação para restauração.
- Uma Kinesis Processing Unit fornece uma vCPU, 4 GB de memória e 50 GB de armazenamento para a aplicação em execução.
- O Kinesis Data Analytics for SQL applications foi encerrado em janeiro de 2026.
- DataStream API: operadores em código. Table API: tabelas e SQL.

> **Pegadinha:** O Firehose não se limita à entrega sem transformação. Ele pode transformar dados antes da entrega; use o Flink quando a aplicação precisar de processamento de streams.
