---
source: 915a902538b9
title: Conceitos básicos do Amazon MQ
facts:
  standard-protocols: Os brokers do Amazon MQ oferecem suporte a protocolos de mensagens padrão do setor.
  managed-brokers: O Amazon MQ gerencia brokers de mensagens para Apache ActiveMQ Classic e RabbitMQ.
  cdk-broker: O AWS CDK fornece a construção CfnBroker para criar um broker do Amazon MQ.
cards:
  amazon-mq-007:
    q: Qual serviço gerenciado de broker da AWS oferece suporte a protocolos de mensagens padrão do setor?
    a: Amazon MQ.
  amazon-mq-006:
    q: Qual serviço da AWS gerencia brokers de mensagens Apache ActiveMQ Classic e RabbitMQ?
    a: Amazon MQ.
---
O Amazon MQ gerencia brokers de mensagens, que trocam mensagens entre aplicações.

### Como funciona

1. Escolha um broker Apache ActiveMQ Classic ou RabbitMQ.
2. Crie o broker, inclusive com a construção CfnBroker do AWS CDK.
3. As aplicações se conectam ao broker para trocar mensagens.

### Dicas para a prova

- Se a questão mencionar manter protocolos de mensagens padrão ao migrar um broker para a AWS, pense no Amazon MQ, pois seus brokers oferecem suporte a esses protocolos.
- Se a questão mencionar usar um broker Apache ActiveMQ Classic gerenciado, pense no Amazon MQ, pois ele gerencia esse mecanismo de broker.

### Para lembrar

- Os mecanismos de broker incluem Apache ActiveMQ Classic e RabbitMQ.

> **Pegadinha:** O Amazon MQ gerencia mecanismos de broker existentes. O Amazon SQS é um serviço de filas gerenciado separado.
