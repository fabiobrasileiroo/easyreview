---
source: 38963f576467
title: Conceitos básicos do EventBridge
facts:
  event-router: O Amazon EventBridge é um serviço serverless que usa eventos para conectar componentes de aplicações, possibilitando aplicações orientadas a eventos escaláveis e fracamente acopladas.
  rules-route: As regras do EventBridge fazem a correspondência de eventos e os enviam para destinos.
  sqs-queues: O Amazon SQS armazena mensagens em filas para que os consumidores façam polling delas.
  sns-subscribers: O Amazon SNS envia mensagens publicadas aos assinantes.
  scheduler-lambda: O EventBridge Scheduler pode invocar o Lambda em um cronograma recorrente definido por uma expressão cron.
  cloudwatch-alarm-events: O CloudWatch envia um evento ao EventBridge sempre que um alarme muda de estado, permitindo que as regras do EventBridge roteiem essa mudança para destinos.
cards:
  eventbridge-052:
    q: Vários serviços devem reagir quando um pedido é feito, sem que o serviço de pedidos saiba da existência deles. Qual serviço da AWS roteia os eventos?
    a: Amazon EventBridge.
  eventbridge-054:
    q: "Qual serviço faz a correspondência de eventos com regras e os roteia para destinos: Amazon EventBridge, Amazon SQS ou Amazon SNS?"
    a: Amazon EventBridge. O SQS enfileira mensagens para os consumidores, enquanto o SNS envia mensagens aos assinantes.
  eventbridge-056:
    q: Qual serviço da AWS pode invocar uma função Lambda em um cronograma cron recorrente sem um servidor de agendamento?
    a: Amazon EventBridge Scheduler. Configure um agendamento recorrente com o Lambda como destino.
  eventbridge-062:
    q: Como uma mudança de estado de um alarme do CloudWatch pode iniciar uma ação automatizada executada por outro serviço da AWS?
    a: O CloudWatch envia a mudança de estado para o Amazon EventBridge, e uma regra do EventBridge a roteia para um destino.
---
O Amazon EventBridge roteia eventos das origens para os destinos interessados neles.

### Como funciona

1. Uma origem envia um evento para um barramento de eventos.
2. As regras fazem a correspondência dos eventos.
3. Os eventos correspondentes vão para destinos, como funções Lambda.

### Dicas para a prova

- Se a questão mencionar executar uma função Lambda em um cronograma cron, pense no EventBridge Scheduler, pois ele oferece suporte a agendamentos recorrentes com destinos Lambda.
- Se a questão mencionar rotear eventos com base em seu conteúdo, pense nas regras do EventBridge, pois as regras correspondentes enviam eventos para os destinos.
- Se a questão mencionar orientação a eventos ou reagir a eventos de serviços da AWS ou aplicações, pense no EventBridge.
- Se a questão mencionar reagir a uma mudança de estado de um alarme do CloudWatch, pense em uma regra do EventBridge, pois o CloudWatch envia toda mudança de estado de alarme para o EventBridge.

### Para lembrar

- Roteamento de eventos serverless.

> **Pegadinha:** O EventBridge roteia eventos para destinos; o SQS retém mensagens até que um consumidor faça polling delas.
