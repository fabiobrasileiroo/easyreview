---
source: 10d6a553c3a3
title: Fan-out durável
facts:
  fan-copies: Inscrever filas SQS separadas em um tópico SNS fornece a cada fila inscrita uma cópia das mensagens publicadas para processamento posterior.
  fan-permission: Uma política de fila SQS deve permitir que sns.amazonaws.com chame sqs:SendMessage; aws:SourceArn pode restringir essa permissão a um tópico específico.
  fan-filter: Uma assinatura SNS recebe todas as mensagens publicadas por padrão; uma política de filtro seleciona mensagens usando atributos ou o corpo JSON.
  fan-retention: A retenção de mensagens do SQS tem padrão de 4 dias e pode ser configurada de 1 minuto a 14 dias.
  fan-ddb-readers: A AWS recomenda no máximo dois leitores simultâneos por shard do DynamoDB Streams, pois leitores adicionais podem causar throttling.
  fan-ddb-forward: Um único consumidor Lambda pode encaminhar registros do DynamoDB Streams para o SNS, que entrega cópias às filas SQS inscritas.
  fan-routing: Uma regra de barramento de eventos padrão ou Classic do EventBridge pode rotear um evento correspondente para um tópico SNS.
  fan-retry: O SQS pode mover mensagens com falhas repetidas para uma dead-letter queue de acordo com o maxReceiveCount da política de redrive da fila de origem.
  fan-arn: Um Amazon Resource Name identifica exclusivamente um recurso da AWS.
  fan-policy: Uma política de recursos da fila controla se o SNS tem permissão para enviar mensagens a essa fila SQS.
cards:
  event-processing-patterns-001:
    q: Várias aplicações lendo um stream do DynamoDB sofrem throttling. Como elas podem receber alterações sem que cada uma leia o stream?
    a: Use um consumidor Lambda do stream para publicar no SNS e inscreva uma fila SQS por aplicação. Mais de dois leitores por shard do DynamoDB Streams podem causar throttling.
  event-processing-patterns-003:
    q: Um publicador SNS deve enviar cada evento para três aplicações que podem ficar offline temporariamente. Qual padrão garante trabalho armazenado para cada aplicação?
    a: Inscreva uma fila SQS por aplicação no tópico SNS. Cada fila mantém sua própria cópia dentro do seu período de retenção.
  event-processing-patterns-005:
    q: Uma equipe adiciona aplicações leitoras ao DynamoDB Streams e enfrenta throttling de leitura. Como distribuir as alterações com menos leitores?
    a: Faça um consumidor Lambda encaminhar as alterações para o SNS e inscreva filas SQS separadas. Isso evita um leitor direto do stream por aplicação downstream.
  event-processing-patterns-007:
    q: Duas aplicações precisam de todas as mensagens do SNS, mas processam em ritmos diferentes. Como suas assinaturas SQS devem ser organizadas?
    a: Use uma fila SQS por aplicação. Cada fila armazena uma cópia separada; configure a retenção e o tratamento de falhas para cada fila.
  event-processing-patterns-011:
    q: Existe uma assinatura de tópico SNS, mas sua fila SQS rejeita a entrega. Qual permissão a equipe deve verificar?
    a: A política da fila SQS deve permitir que sns.amazonaws.com execute sqs:SendMessage. Restrinja aws:SourceArn ao tópico desejado.
  event-processing-patterns-012:
    q: Um assinante SNS precisa apenas de tipos de eventos selecionados. O que a equipe deve configurar?
    a: Uma política de filtro nessa assinatura, correspondendo a atributos da mensagem ou ao corpo JSON. Sem um filtro, a assinatura recebe todas as mensagens publicadas.
diagrams:
  event-fanout:
    title: Rotear eventos e armazenar em buffer para consumidores independentes
    nodes:
      source:
        label: Origem do evento
        info: Uma aplicação ou serviço da AWS emite um evento para o barramento de eventos.
      bus:
        sub: regra corresponde ao evento
        info: Uma regra de barramento de eventos padrão ou Classic envia eventos correspondentes para um destino SNS.
      topic:
        label: Tópico SNS
        info: O SNS envia uma cópia para cada assinatura correspondente.
      qa:
        label: Fila SQS A
        sub: consumidor A
        info: Esta fila armazena mensagens para seu próprio consumidor em polling, sujeita à retenção configurada.
      qb:
        label: Fila SQS B
        sub: consumidor B
        info: Esta fila armazena mensagens para seu próprio consumidor em polling, sujeita à retenção configurada.
    edges:
      source>bus: emitir
      bus>topic: corresponder
      topic>qa: publicar
      topic>qb: publicar
    steps:
      - Um produtor envia um evento para o barramento.
      - Uma regra do EventBridge corresponde ao evento e o envia para um tópico SNS.
      - O SNS entrega uma cópia para a fila A para seu consumidor.
      - O SNS entrega outra cópia para a fila B, permitindo processamento independente.
---
Fan-out significa enviar uma cópia de uma mensagem para múltiplos destinos. O SNS com uma fila SQS por aplicação fornece a cada aplicação trabalho armazenado que ela pode processar no seu próprio ritmo.

### Como funciona

1. Inscreva uma fila SQS separada para cada aplicação no tópico SNS. Uma fila é o backlog da aplicação, ou seja, trabalho aguardando processamento.
2. Permita que o SNS envie mensagens na política de recursos de cada fila, o documento de permissão anexado a essa fila. Restrinja a permissão ao tópico desejado com `aws:SourceArn`, seu Amazon Resource Name ou identificador exclusivo de recurso da AWS.
3. Publique no SNS. Por padrão, cada assinatura recebe uma cópia. Um filtro de assinatura pode selecionar apenas atributos correspondentes ou campos do corpo JSON, os valores nomeados em uma mensagem de texto estruturada.
4. Cada aplicação faz polling da própria fila. Configure a retenção e uma dead-letter queue, uma fila separada para mensagens com falhas repetidas, de acordo com as necessidades dessa aplicação.
5. Para alterações do DynamoDB, um consumidor Lambda do stream pode publicar no SNS. Isso reduz os leitores diretos quando mais de dois leitores por shard causam throttling. Regras do EventBridge também podem rotear eventos correspondentes para o SNS, como mostra o diagrama.

### Dicas para a prova

- Se a questão mencionar que todas as aplicações precisam de todas as mensagens apesar de indisponibilidade temporária, pense em SNS com uma fila SQS por aplicação, pois cada uma recebe trabalho armazenado.
- Se a questão mencionar que leitores adicionais do DynamoDB Streams causam throttling, pense em um consumidor Lambda de encaminhamento e fan-out downstream, pois adicionar leitores pode exceder a recomendação de leitura por shard.
- Se a questão mencionar que existe uma assinatura SNS, mas a entrega ao SQS é negada, pense na política de recursos da fila, pois a configuração da assinatura por si só não concede permissão de envio.

### Para lembrar

- A retenção do SQS tem padrão de 4 dias; sua faixa configurável é de 1 minuto a 14 dias.
- O DynamoDB Streams não deve ter mais de dois leitores simultâneos por shard.
- Assinaturas SNS recebem todas as mensagens por padrão; a filtragem é configurada por assinatura.
- O `maxReceiveCount` de uma fila controla a movimentação para sua dead-letter queue.

> **Pegadinha:** Uma fila compartilhada por aplicações não dá a cada aplicação seu próprio backlog. Use uma assinatura SNS e uma fila separadas para cada aplicação que precise de sua própria cópia.
