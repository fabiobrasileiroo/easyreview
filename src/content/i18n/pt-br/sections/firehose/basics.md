---
source: 5270ff3a9d9b
title: Fundamentos do Firehose
facts:
  delivery: O Amazon Data Firehose é um serviço totalmente gerenciado que entrega dados de streaming em tempo real para destinos como Amazon S3, Amazon Redshift e Amazon OpenSearch Service.
  scales: O Firehose escala automaticamente para acompanhar a taxa de transferência dos dados, portanto não há capacidade para provisionar.
  own-consumers: Aplicações criadas com a Kinesis Client Library ou um AWS SDK leem do Kinesis Data Streams, e o próprio Firehose é um dos consumidores de um stream de dados.
cards:
  firehose-022:
    q: Logs em streaming precisam ser carregados continuamente no Amazon S3 sem escrever código de consumidor. Qual serviço se aplica?
    a: Amazon Data Firehose.
  firehose-033:
    q: Uma aplicação personalizada precisa ler cada registro de streaming por conta própria. Ela deve ler do Amazon Data Firehose ou do Amazon Kinesis Data Streams?
    a: |-
      **Kinesis Data Streams**.
      Seus próprios consumidores leem de um stream de dados. O Firehose apenas entrega registros para o destino configurado.
---
O Amazon Data Firehose carrega dados de streaming em serviços de armazenamento e análise para você.

### Como funciona

1. Crie um stream do Firehose com um destino.
2. Envie dados para ele.
3. O Firehose entrega os dados ao destino.

### Dicas para a prova

- Se a questão mencionar entregar dados de streaming para o S3 ou Redshift sem código, pense no Firehose.
- Se a questão mencionar que sua própria aplicação deve ler o stream, pense no Kinesis Data Streams, pois o Firehose apenas entrega aos seus destinos.
- Se a questão mencionar entrega em streaming sem capacidade para planejar, pense no Firehose, pois ele escala conforme os dados.

### Para lembrar

- Entrega totalmente gerenciada para destinos.
- Sem shards nem capacidade para definir.

> **Pegadinha:** O Firehose entrega dados; o Kinesis Data Streams é para consumidores personalizados em tempo real.
