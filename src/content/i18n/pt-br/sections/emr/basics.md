---
source: 2142444abda5
title: Conceitos básicos do EMR
facts:
  flink-streams: O Amazon EMR pode executar o Apache Flink para processamento de streams, incluindo entrada do Amazon Kinesis Data Streams.
  big-data: O Amazon EMR é uma plataforma de cluster gerenciada para executar frameworks de big data, como Apache Hadoop e Apache Spark.
  serverless: O Amazon EMR Serverless executa aplicações de análise sem exigir que o usuário gerencie clusters.
  data-transform: O Amazon EMR pode transformar e mover grandes conjuntos de dados entre armazenamentos de dados da AWS.
cards:
  emr-019:
    q: Qual framework pode ser executado no Amazon EMR para processar uma origem do Kinesis Data Streams?
    a: O Apache Flink pode processar o stream usando seu conector do Kinesis.
  emr-013:
    q: Uma equipe precisa de clusters gerenciados do Apache Spark e Hadoop para processar big data. Qual serviço é o mais adequado?
    a: Amazon EMR.
  emr-014:
    q: Qual opção do Amazon EMR executa aplicações de análise sem gerenciar clusters?
    a: Amazon EMR Serverless.
  emr-015:
    q: Qual serviço da AWS pode executar o Apache Spark para processar e transformar grandes conjuntos de dados?
    a: Amazon EMR.
---
O Amazon EMR executa frameworks de big data, como Hadoop e Spark, em clusters gerenciados.

### Como funciona

1. Crie um cluster com os frameworks necessários.
2. Envie trabalhos (jobs) de processamento.
3. O EMR os executa em todo o cluster.

### Dicas para a prova

- Se a questão mencionar processar um stream do Kinesis com um framework em um cluster EMR, pense em Apache Flink, pois ele oferece suporte a um conector do Kinesis.
- Se a questão mencionar processamento e transformação de dados com Spark, pense em Amazon EMR, pois ele executa o Spark e pode transformar dados.
- Se a questão mencionar Hadoop ou Spark, pense em EMR.
- Se a questão mencionar executar análises sem gerenciar clusters, pense em EMR Serverless, pois ele fornece um ambiente de execução sem servidor.

### Para lembrar

- Clusters gerenciados de big data.

> **Pegadinha:** O EMR processa big data; o Athena consulta o S3 com SQL e sem cluster.
