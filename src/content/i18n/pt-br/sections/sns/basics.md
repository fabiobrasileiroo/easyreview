---
source: 291869ca0c81
title: Fundamentos do SNS
facts:
  pub-sub: "O Amazon SNS entrega mensagens de publicadores para assinantes: os publicadores enviam para um tópico e cada assinante do tópico recebe a mensagem."
  mobile-push: O Amazon SNS pode enviar notificações push diretamente para aplicações em dispositivos móveis.
cards:
  sns-030:
    q: Uma mensagem precisa chegar a assinantes de e-mail, a uma fila do SQS e a uma função Lambda ao mesmo tempo. Qual serviço se encaixa?
    a: Amazon SNS, publicando em um tópico com esses assinantes.
  sns-034:
    q: Para uma aplicação móvel na AWS que precisa notificar seus usuários, qual papel de notificação push o Amazon SNS pode oferecer?
    a: O Amazon SNS pode enviar notificações push diretamente para aplicações em dispositivos móveis.
---
O Amazon SNS é um serviço de mensageria de publicação e assinatura (publish/subscribe): uma mensagem enviada a um tópico chega a vários assinantes.

### Como funciona

1. Crie um tópico.
2. Assinantes, como e-mail, SQS ou Lambda, inscrevem-se nele.
3. Uma mensagem publicada é enviada por push para cada assinante.

### Dicas para a prova

- Se a questão mencionar enviar notificações push para aplicações móveis, pense no Amazon SNS, porque ele pode entregar mensagens para endpoints de aplicações móveis.
- Se a questão mencionar notificar muitos assinantes ao mesmo tempo ou fazer fan-out, pense no SNS.

### Para lembrar

- Os tópicos enviam mensagens por push para todos os assinantes.

> **Pegadinha:** O SNS envia para os assinantes imediatamente por push; o SQS mantém as mensagens até que um consumidor as leia.
