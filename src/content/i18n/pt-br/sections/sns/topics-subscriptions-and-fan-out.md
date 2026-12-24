---
source: 2d0f73d88b74
title: Tópicos, assinaturas e fan-out
facts:
  pubsub: O SNS entrega mensagens de forma assíncrona de publicadores para assinantes por meio de tópicos.
  destinations: Os destinos de tópicos SNS Standard incluem SQS, Lambda, HTTP(S), e-mail, SMS, push móvel e Data Firehose.
  push-poll: O SNS envia notificações por push; o SQS retém mensagens para as aplicações processarem depois por meio de polling.
  fanout: Um tópico pode entregar uma mensagem publicada para várias filas SQS assinadas.
  email-confirm: Assinaturas de e-mail devem ser confirmadas antes de receber mensagens e têm suporte direto apenas em tópicos Standard.
  http-confirm: Endpoints HTTP(S) devem processar requisições POST do SNS e confirmar a assinatura antes da chegada das notificações.
  fifo-queues: Tópicos SNS FIFO entregam para filas SQS FIFO e Standard; a ordenação estrita de consumidores exige uma fila FIFO.
  fifo-endpoints: Tópicos SNS FIFO não podem entregar diretamente para endpoints de e-mail, HTTP(S), SMS ou push móvel; a integração com o Lambda usa uma fila SQS assinada.
  fifo-group: Publicadores de SNS FIFO definem MessageGroupId; a ordenação é mantida dentro de cada grupo de mensagens.
  codedeploy: Gatilhos de grupo de implantação do CodeDeploy enviam eventos de implantação, incluindo falhas, para um tópico SNS.
  standard-delivery: Tópicos SNS Standard oferecem entrega pelo menos uma vez (at-least-once) e ordenação de melhor esforço, portanto podem ocorrer duplicatas e mensagens fora de ordem.
  endpoint-types: Os tipos de endpoint de assinatura do SNS são HTTP/HTTPS, e-mail, Amazon SQS, AWS Lambda, Amazon Data Firehose, endpoints de aplicação de plataforma (push móvel) e SMS; uma instância EC2 não é um tipo de endpoint próprio.
  end-user-messaging: O AWS End User Messaging SMS, antigos recursos de SMS, MMS e voz do Amazon Pinpoint, é um serviço de mensagens aplicação-para-pessoa para SMS, MMS, RCS e voz.
  two-way-sms: Com SMS bidirecional, o AWS End User Messaging SMS recebe respostas enviadas por clientes, que podem alimentar serviços como Lambda ou Amazon Lex.
  max-message-size: Tópicos SNS aceitam mensagens de até 256 KiB por padrão; o atributo de tópico MaximumMessageSize eleva esse limite para 1 MiB, e tópicos acima de 256 KiB oferecem suporte a assinaturas Firehose, SQS e Lambda.
  fifo-dedup: Um tópico SNS FIFO aceita, mas não entrega, uma mensagem cujo ID de desduplicação já tenha sido publicado dentro do intervalo de desduplicação de cinco minutos.
  fifo-durability: Tópicos SNS FIFO e filas SQS armazenam mensagens de forma redundante em várias Zonas de Disponibilidade.
  sse-scope: A criptografia do lado do servidor do SNS criptografa apenas os corpos das mensagens com chaves simétricas do KMS; metadados do tópico e da mensagem, como assunto, ID e atributos, não são criptografados.
  delivery-status: O registro de status de entrega do SNS envia resultados de entrega, respostas de endpoints e tempo de permanência da mensagem para o CloudWatch Logs para endpoints compatíveis, incluindo SQS, Lambda, Firehose e HTTPS.
  sms-replies-sns: O AWS End User Messaging SMS pode enviar corpos de mensagens SMS bidirecionais recebidas para um tópico Amazon SNS para processamento.
  private-endpoint: Um endpoint de VPC de interface do Amazon SNS conecta uma VPC de forma privada ao SNS sem exigir internet gateway, instância NAT ou conexão VPN; ele não oferece suporte a assinaturas direcionadas a um endereço IP privado.
  cross-account-topic-policy: Uma política de acesso de tópico do Amazon SNS pode autorizar outra conta da AWS a publicar mensagens nesse tópico.
  fifo-group-rate: Um grupo de mensagens de um tópico SNS FIFO entrega no máximo 300 mensagens por segundo, e grupos diferentes são entregues em paralelo.
  consumer-idempotency: Uma operação idempotente tem o mesmo efeito quando recebe uma requisição idêntica várias vezes, permitindo que clientes tentem novamente com segurança.
  ses-purpose: O Amazon SES envia e-mails de marketing e transacionais, como ofertas e confirmações de pedidos, a partir dos seus próprios endereços e domínios.
cards:
  sns-003:
    q: O que representam um tópico e uma assinatura do Amazon SNS?
    a: Um tópico é o canal de publicação. Uma assinatura conecta um endpoint destinatário a esse canal para entrega de mensagens.
  sns-004:
    q: Duas aplicações independentes devem receber cada evento do SNS e processá-lo quando estiverem prontas. Qual design a equipe deve usar?
    a: Assinar uma fila SQS separada para cada aplicação no tópico SNS. O SNS faz o fan-out das mensagens e o SQS as retém para cada aplicação consultar por polling.
  sns-005:
    q: Um tópico SNS Standard precisa notificar pessoas e acionar aplicações. Quais tipos de destino ele pode usar?
    a: SQS, Lambda, HTTP(S), e-mail, SMS, push móvel e Data Firehose.
  sns-006:
    q: Uma assinatura de e-mail do SNS existe, mas não recebe mensagens. Qual etapa da assinatura deve ser verificada primeiro?
    a: A confirmação. O destinatário deve confirmar a assinatura de e-mail antes de receber notificações.
  sns-007:
    q: Um tópico SNS FIFO pode notificar diretamente um endereço de e-mail ou endpoint HTTP?
    a: Não. Esses endpoints diretos exigem tópicos Standard. Para processamento com Lambda a partir de tópicos FIFO, use uma fila SQS assinada como origem de eventos da função.
  sns-008:
    q: Um fluxo de trabalho do SNS precisa de ordenação de consumidores para eventos pertencentes a cada cliente. Qual tópico, fila e campo se encaixam?
    a: Use um tópico SNS FIFO com uma fila SQS FIFO e atribua MessageGroupId por cliente. A ordenação ocorre dentro de cada grupo de mensagens.
  sns-009:
    q: Uma equipe precisa receber e-mail quando uma implantação do CodeDeploy falhar, sem adicionar uma função de polling. Como o SNS pode ser usado?
    a: Configure um gatilho de evento de falha no grupo de implantação do CodeDeploy com um tópico SNS e confirme a assinatura de e-mail.
  sns-026:
    q: Um assinante de SNS Standard recebe uma mensagem duplicada e outra fora da ordem de publicação. Isso está fora do contrato de entrega do tópico?
    a: Não. Tópicos Standard oferecem entrega pelo menos uma vez (at-least-once) e ordenação de melhor esforço. As aplicações assinantes devem ser capazes de processar duplicatas e mensagens fora de ordem.
  sns-027:
    q: Uma equipe quer que uma instância EC2 assine diretamente um tópico SNS para reagir a notificações de alarme. Isso é possível?
    a: Não. O SNS entrega para SQS, Lambda, HTTP ou HTTPS, e-mail, SMS, push móvel e Data Firehose, não para uma instância. Assine uma função Lambda ou uma fila SQS consultada por polling pela instância.
  sns-028:
    q: Uma instância Amazon EC2 pode assinar um tópico SNS diretamente?
    a: Não como um tipo de endpoint. O SNS entrega para HTTP/HTTPS, e-mail, SQS, Lambda, Firehose, push móvel e SMS; uma aplicação no EC2 exporia um endpoint HTTP ou leria de uma fila SQS.
  sns-029:
    q: Uma aplicação publica eventos que vários workers independentes devem processar no próprio ritmo. Como o Amazon SNS e o Amazon SQS podem dar suporte a isso?
    a: Assine uma fila SQS separada para cada worker em um tópico SNS. O SNS faz o fan-out de cada mensagem e as filas retêm as mensagens para polling posterior.
  sns-031:
    q: Um publicador precisa enviar mensagens de 700 KiB por meio de um tópico SNS para assinantes SQS e Lambda. É obrigatório descarregar para o S3?
    a: Não necessariamente. Defina o atributo **MaximumMessageSize** do tópico, até **1 MiB**. O padrão é 256 KiB, e tópicos maiores oferecem suporte a assinaturas Firehose, SQS e Lambda.
  sns-032:
    q: Um tópico Amazon SNS usa criptografia do lado do servidor. Um valor sensível colocado em um atributo de mensagem está protegido?
    a: Não. A SSE criptografa apenas o corpo da mensagem; atributos de mensagem, assunto e metadados do tópico permanecem sem criptografia.
  sns-033:
    q: Uma equipe precisa confirmar se mensagens do Amazon SNS chegaram a uma fila SQS e a uma função Lambda. Qual recurso do SNS ajuda?
    a: O registro de status de entrega no CloudWatch Logs. Ele grava resultados de entrega, respostas de endpoints e tempo de permanência da mensagem para endpoints compatíveis.
  sns-035:
    q: Uma aplicação precisa enviar cada evento para várias filas SQS independentes. Como o Amazon SNS pode dar suporte a esse design?
    a: Publique cada evento em um tópico SNS com as filas SQS como assinantes. O tópico pode entregar a mensagem para cada fila.
  sns-039:
    q: Uma aplicação de resposta em uma VPC privada precisa publicar no Amazon SNS sem conectividade com a internet. Qual caminho de acesso se encaixa e ele torna endereços IP privados assinantes válidos do tópico?
    a: Um endpoint de VPC de interface do SNS. Ele fornece conectividade privada ao serviço, mas não habilita assinaturas para endereços IP privados.
  sns-040:
    q: Uma aplicação de resposta de segurança em uma conta da AWS precisa publicar notificações em um tópico Amazon SNS pertencente a outra conta. O que o proprietário do tópico deve configurar?
    a: Uma política de acesso de tópico concedendo `sns:Publish` naquele tópico para a conta publicadora.
  sns-043:
    q: Um tópico Amazon SNS FIFO usa um único grupo de mensagens para todas as mensagens e não consegue entregar mais rápido que 300 por segundo. Como a taxa de transferência pode crescer mantendo a ordenação necessária?
    a: |-
      Use vários IDs de grupo de mensagens, por exemplo um para cada cliente.
      Os grupos são entregues em paralelo e a ordenação é mantida dentro de cada grupo.
  sns-044:
    q: Um publicador tenta reenviar uma mensagem para um tópico Amazon SNS FIFO dez minutos após a primeira tentativa. O ID de desduplicação evita uma duplicata?
    a: |-
      Não. A desduplicação cobre cinco minutos.
      Torne o consumidor idempotente, por exemplo armazenando os IDs das mensagens processadas.
  sns-045:
    q: Quando o Amazon SES se encaixa melhor do que uma assinatura de e-mail no Amazon SNS?
    a: |-
      Para e-mails enviados a clientes a partir do seu próprio domínio, como confirmações de pedidos.
      Uma assinatura de e-mail do SNS serve para alertas a pessoas que a confirmaram.
diagrams:
  sns-independent-queues:
    title: Uma publicação, filas de assinantes separadas
    nodes:
      publisher:
        label: Publicador
        info: Um publicador envia uma mensagem para o tópico.
      topic:
        label: Tópico SNS
        info: O SNS envia uma cópia por push para cada assinatura correspondente.
      queue-a:
        label: Fila do consumidor A
        info: A fila retém mensagens para sua aplicação consultar por polling depois.
      queue-b:
        label: Fila do consumidor B
        info: Uma assinatura separada entrega para uma fila separada da outra aplicação.
    edges:
      publisher>topic: publicar
      topic>queue-a: cópia A
      topic>queue-b: cópia B
    steps:
      - O publicador envia uma mensagem para o SNS.
      - O SNS envia a mensagem por push para a primeira fila assinada.
      - O SNS também envia a mensagem por push para a outra fila assinada; cada aplicação faz polling em sua própria fila.
---
O Amazon SNS é um serviço de publicação/assinatura (publish/subscribe): um publicador envia uma mensagem para um tópico, e assinaturas conectam esse tópico a endpoints destinatários. Fan-out significa entregar uma publicação para vários assinantes independentes.

### Como funciona

1. Escolha um tipo de tópico e anexe assinaturas para os destinatários. Tópicos Standard podem entregar duplicatas e mensagens fora da ordem de publicação, portanto as aplicações devem lidar com ambos.

   | Destino em tópico Standard | Uso |
   |---|---|
   | SQS | Reter mensagens para processar depois |
   | Lambda | Executar lógica da aplicação |
   | HTTP ou HTTPS | Enviar para um endpoint web |
   | E-mail | Notificar pessoas |
   | SMS | Notificar um número por texto |
   | Push móvel | Notificar uma aplicação móvel |
   | Data Firehose | Enviar eventos a um stream de entrega |

2. Confirme assinaturas de e-mail e HTTP(S) antes de esperar notificações. Endpoints HTTP(S) devem aceitar requisições POST do SNS, incluindo a confirmação de assinatura.
3. Autorize publicadores entre contas com a política de acesso do tópico. Um publicador em uma VPC privada pode acessar o SNS por meio de um endpoint de VPC de interface sem internet gateway, instância NAT ou VPN. Publique no tópico. O SNS envia por push aos assinantes; consumidores do SQS fazem polling, ou seja, consultam a fila em busca de mensagens aguardando. Filas separadas permitem que aplicações independentes retenham e processem suas próprias cópias.
4. Para processamento ordenado, combine um tópico SNS FIFO com uma fila SQS FIFO. FIFO significa primeiro a entrar, primeiro a sair. Defina `MessageGroupId` para identificar eventos cuja ordem deve ser preservada. A ordenação se aplica dentro de um grupo.
5. Para notificações de implantação, configure um gatilho de evento de grupo de implantação do CodeDeploy para enviar eventos, incluindo falhas, para um tópico SNS. Habilite o registro de status de entrega para endpoints compatíveis para gravar resultados, respostas de endpoints e tempo de permanência da mensagem no CloudWatch Logs.

### Dicas para a prova

- Se a questão mencionar processar respostas para um número de SMS bidirecional, pense em um tópico SNS, pois o AWS End User Messaging SMS pode enviar mensagens recebidas para ele.
- Se a questão mencionar que cada aplicação precisa de uma cópia independente e pode ficar temporariamente offline, pense em SNS com uma fila SQS por aplicação, pois cada fila retém suas mensagens entregues.
- Se a questão mencionar e-mail de falha de implantação sem polling, pense em um gatilho nativo do CodeDeploy para o SNS, pois o grupo de implantação pode emitir o evento diretamente.
- Se a questão mencionar que uma assinatura de e-mail não recebe nada, pense em confirmação, pois o SNS aguarda a confirmação do destinatário.
- Se a questão mencionar que uma instância EC2 deve assinar um tópico SNS, pense em assinantes Lambda, SQS ou HTTPS, pois uma instância não é um tipo de assinatura do SNS.

### Para lembrar

- Políticas de tópico podem autorizar publicadores entre contas. Endpoints de interface fornecem acesso privado ao SNS, mas não habilitam assinaturas de IP privado.
- O SNS faz push; consumidores do SQS fazem polling.
- Tópicos Standard: entrega pelo menos uma vez (at-least-once) e ordenação de melhor esforço.
- O SNS FIFO pode entregar para filas Standard, mas a ordenação estrita de consumidores exige filas FIFO.
- Tópicos FIFO não têm suporte direto a e-mail, HTTP(S), SMS ou push móvel.
- Tópicos FIFO armazenam mensagens em várias Zonas de Disponibilidade.
- A SSE criptografa apenas os corpos das mensagens, com chaves simétricas do KMS.
- Logs de status de entrega vão para o CloudWatch Logs para endpoints compatíveis como SQS, Lambda, Firehose e HTTPS.
- SNS FIFO: 300 mensagens por segundo em cada grupo, desduplicação de cinco minutos.

> **Pegadinha:** Um tópico SNS FIFO sozinho não consegue preservar o processamento ordenado por meio de uma fila SQS Standard. Escolha uma fila FIFO quando a ordenação do consumidor importar.
