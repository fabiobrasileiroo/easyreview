---
source: 7a03fd836a1a
title: Fundamentos do Kinesis Data Streams
facts:
  streams: O Amazon Kinesis Data Streams coleta e processa grandes fluxos de registros de dados em tempo real, lidos por aplicações consumidoras.
  consumer-destinations: Um consumidor do Kinesis Data Streams pode gravar sua saída no Amazon S3 ou no Amazon Redshift.
cards:
  kinesis-data-streams-027:
    q: Onde um consumidor do Kinesis Data Streams pode armazenar sua saída processada?
    a: Ele pode gravar os resultados no Amazon S3 ou no Amazon Redshift.
  kinesis-data-streams-026:
    q: Qual serviço coleta e processa registros de dados em tempo real para aplicações consumidoras?
    a: Amazon Kinesis Data Streams.
---
O Amazon Kinesis Data Streams transporta fluxos de dados em tempo real para que aplicações os processem.

### Como funciona

1. Os produtores inserem registros em um fluxo de dados.
2. O fluxo os armazena em ordem.
3. Os consumidores os leem e processam em tempo real. Eles podem gravar resultados no Amazon S3 ou no Amazon Redshift.

### Dicas para a prova

- Se a questão mencionar dados de streaming em tempo real processados por aplicações personalizadas, pense no Kinesis Data Streams.

### Para lembrar

- Fluxos em tempo real com consumidores.

> **Pegadinha:** O Data Streams exige consumidores; o Firehose entrega dados aos destinos para você.
