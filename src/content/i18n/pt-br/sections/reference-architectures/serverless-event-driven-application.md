---
source: f968c4c457ce
title: Aplicação serverless orientada a eventos
facts:
  oac: O CloudFront pode enviar solicitações autenticadas para uma origem do S3 com origin access control (OAC), mantendo privado o bucket que armazena um front end web.
  cognito-authorizer: Uma API REST no API Gateway pode usar um user pool do Amazon Cognito como autorizador, como alternativa às permissões do IAM ou a um autorizador do Lambda.
  api-throttling: O throttling e as cotas do API Gateway protegem uma API contra sobrecarga por excesso de solicitações; eles são aplicados com base no melhor esforço.
  ddb-on-demand: On-demand é o modo de taxa de transferência padrão e recomendado do DynamoDB para a maioria das cargas de trabalho, sem capacidade para planejar.
  eventbridge: O EventBridge é um serviço serverless cujos barramentos de eventos recebem eventos e os entregam a zero ou mais destinos, mantendo produtores e consumidores fracamente acoplados.
  sqs-lambda: O Lambda pode processar mensagens de filas SQS padrão e FIFO; as funções devem reportar falhas parciais em lote para que as mensagens bem-sucedidas não sejam reprocessadas.
  sqs-max-concurrency: A simultaneidade máxima em um mapeamento de origem de eventos do SQS limita até onde o Lambda escala para essa fila.
  dlq: Uma dead-letter queue do SQS recebe mensagens que uma fila de origem não conseguiu processar com êxito, isolando-as para depuração; ela deve estar na mesma conta e Região que a fila de origem.
  dlq-alarm: Um alarme do CloudWatch na métrica ApproximateNumberOfMessagesVisible de uma dead-letter queue sinaliza quando mensagens chegam nela.
  step-functions: Os fluxos de trabalho do Step Functions, também chamados de máquinas de estados, orquestram microsserviços e processos como uma série de etapas orientadas a eventos.
  waf-api: O AWS WAF protege recursos regionais, incluindo uma API REST do Amazon API Gateway e um Application Load Balancer.
  xray: O AWS X-Ray coleta dados sobre as solicitações que uma aplicação atende e fornece ferramentas para visualizá-los e filtrá-los a fim de encontrar problemas e oportunidades de otimização.
  active-tracing: O Active tracing do Lambda envia automaticamente segmentos para solicitações amostradas.
  mediaconvert-transcoding: O AWS Elemental MediaConvert converte entradas de vídeo baseadas em arquivo em saídas para distribuição.
  video-input-output: Um fluxo de trabalho de vídeo na AWS pode usar prefixos de entrada e saída separados no S3 para vídeos de origem e arquivos transcodificados.
  api-tracing: Uma API REST do API Gateway é rastreada apenas quando um serviço upstream é rastreado, a menos que o active tracing esteja ativado no estágio, o que faz o próprio API Gateway amostrar solicitações.
  downstream-subsegments: O rastreamento do Lambda registra a invocação; chamadas da função para outros serviços aparecem quando o código é instrumentado, por exemplo com OpenTelemetry, que a AWS recomenda no lugar dos SDKs do X-Ray, em modo de manutenção desde fevereiro de 2026.
cards:
  reference-architectures-008:
    q: Uma API REST serverless no API Gateway deve aceitar apenas usuários que fizeram login na aplicação web da empresa, sem código de autorização personalizado. Qual opção se encaixa?
    a: Um **autorizador de user pool do Cognito** na API. Os usuários fazem login no user pool e enviam seu token em cada solicitação.
  reference-architectures-009:
    q: Uma API de pedidos no Lambda deve notificar serviços de cobrança, e-mail e analytics, e novos consumidores continuam sendo adicionados. Como a API pode permanecer inalterada à medida que os consumidores crescem?
    a: |-
      Publique um evento em um barramento de eventos do **EventBridge** e dê a cada consumidor sua própria regra e destino.
      O produtor nunca chama os consumidores diretamente.
  reference-architectures-010:
    q: Uma função do Lambda que consome uma fila SQS chama um banco de dados legado que falha com mais de 20 conexões paralelas. Como a equipe pode limitar a carga sem desacelerar a API que preenche a fila?
    a: Defina a **simultaneidade máxima** no mapeamento de origem de eventos do SQS. As mensagens aguardam na fila em vez de chegarem ao banco de dados todas de uma vez.
  reference-architectures-011:
    q: Algumas mensagens em uma fila SQS falham no processamento todas as vezes e são repetidas várias vezes. Qual recurso as isola para depuração?
    a: Uma **dead-letter queue do SQS**. Mensagens que falham repetidamente são movidas para lá para depuração. Ela deve estar na mesma conta e Região que a fila de origem.
  reference-architectures-012:
    q: Um fluxo de pedidos serverless deve cobrar um cartão, reservar estoque e enviar, com repetições e um estado visível por pedido. Qual serviço coordena as etapas?
    a: "**AWS Step Functions**. Um fluxo de trabalho (máquina de estados) executa cada etapa e mostra onde está cada execução."
  reference-architectures-013:
    q: Uma aplicação serverless deve rotear eventos para múltiplos consumidores sem acoplá-los ao produtor. Qual serviço da AWS se encaixa?
    a: Use o Amazon EventBridge. Seu barramento de eventos recebe eventos e os entrega aos destinos.
  reference-architectures-073:
    q: Uma API serverless no API Gateway (REST) recebe tentativas de injeção de SQL. O AWS WAF pode protegê-la diretamente, sem o CloudFront na frente?
    a: Sim. Uma **web ACL regional do AWS WAF** pode ser associada a uma API REST do API Gateway.
  reference-architectures-074:
    q: Mensagens de pedidos com falha se acumulam em uma dead-letter queue do SQS por dias antes que alguém perceba. O que a equipe deve adicionar?
    a: Um **alarme do CloudWatch** na métrica `ApproximateNumberOfMessagesVisible` da dead-letter queue, para que a equipe seja notificada assim que mensagens chegarem.
  reference-architectures-075:
    q: Algumas solicitações via API Gateway e Lambda estão lentas, e a equipe precisa ver qual chamada downstream causa isso, solicitação por solicitação. O que se encaixa?
    a: |-
      **AWS X-Ray** com active tracing no estágio da API e nas funções do Lambda, além de instrumentação no código da função.
      O active tracing registra as invocações. A instrumentação adiciona cada chamada a outro serviço, com seu tempo.
  reference-architectures-076:
    q: Uma função do Lambda processa mensagens do SQS em lotes de dez. Quando uma mensagem falha, todas as dez são repetidas. Como apenas a mensagem com falha pode ser repetida?
    a: Reporte **falhas parciais em lote** a partir da função, retornando apenas os IDs das mensagens com falha, para que as mensagens bem-sucedidas não sejam processadas novamente.
diagrams:
  serverless-event-driven-application:
    title: Front end web serverless, API e processamento assíncrono de eventos
    nodes:
      users:
        label: Usuários
      cdn:
        sub: front end web
      s3:
        label: Bucket do S3
        sub: site estático, OAC
        info: Armazena a aplicação de página única. Apenas a distribuição pode lê-lo.
      xray:
        sub: rastreamentos
        info: O Active tracing no estágio da API e nas funções registra solicitações amostradas; o código instrumentado adiciona as chamadas ao DynamoDB.
      cognito:
        info: Autentica usuários e emite os tokens que a API verifica.
      waf:
        sub: web ACL regional
      api:
        sub: API REST
        info: Verifica tokens com um **autorizador de user pool do Cognito** e aplica throttling às solicitações antes de chegarem ao Lambda.
      fn:
        sub: API de pedidos
      ddb:
        sub: tabela on-demand
      bus:
        info: As regras roteiam o evento para cada consumidor. Novos consumidores adicionam uma regra, não código na API.
      sfn:
        sub: fluxo de atendimento
      queue:
        label: Fila SQS
        sub: trabalhos de e-mail
        info: Armazena trabalho em buffer para que um consumidor lento nunca deixe a API lenta.
      worker:
        info: Mapeamento de origem de eventos com **simultaneidade máxima** definida e relatório de falhas parciais em lote para repetir apenas mensagens com falha.
      dlq:
        sub: mensagens com falha
      alarm:
        label: Alarme do CloudWatch
        sub: mensagens na DLQ
    groups:
      - Região
    steps:
      - O navegador carrega a aplicação de página única pelo CloudFront, que lê um bucket privado do S3 por meio de origin access control.
      - O usuário faz login com um user pool do Cognito e recebe tokens.
      - A aplicação chama o API Gateway com o token. Um autorizador de user pool do Cognito o verifica, e o throttling protege o backend.
      - Uma web ACL regional do AWS WAF na API REST bloqueia solicitações maliciosas antes que cheguem à função.
      - Uma função do Lambda armazena o pedido em uma tabela do DynamoDB no modo on-demand.
      - A função publica um evento OrderPlaced no EventBridge e retorna imediatamente.
      - As regras do EventBridge iniciam um fluxo de trabalho do Step Functions para atendimento e enviam uma cópia para uma fila SQS.
      - Uma função worker do Lambda consulta a fila e envia o e-mail de confirmação. A simultaneidade máxima limita até onde ela escala, e o relatório de falhas parciais em lote repete apenas as mensagens com falha.
      - Mensagens que continuam falhando vão para uma dead-letter queue para investigação.
      - Um alarme do CloudWatch na contagem de mensagens visíveis da dead-letter queue avisa a equipe assim que algo chega lá.
      - O API Gateway e o Lambda enviam solicitações amostradas para o X-Ray, e o código instrumentado adiciona as chamadas ao DynamoDB, para que chamadas lentas ou com falha apareçam por solicitação.
---
Um design serverless responde a questões que pedem zero servidores para gerenciar, custo que acompanha o uso e componentes que escalam por conta própria. As peças se encaixam em duas metades: um caminho síncrono que atende o usuário e um caminho assíncrono que executa trabalhos mais lentos após a resposta.

### Como funciona

1. O CloudFront entrega o front end web a partir de um bucket privado do S3 por meio de origin access control.
2. Os usuários fazem login com um user pool do Cognito. O API Gateway verifica cada token com um autorizador de user pool, aplica throttling a picos e uma web ACL regional do AWS WAF filtra solicitações maliciosas.
3. Uma função do Lambda grava no DynamoDB, publica um evento no EventBridge e responde ao usuário.
4. As regras do EventBridge distribuem o evento: um fluxo de trabalho do Step Functions coordena trabalhos em múltiplas etapas, e uma fila SQS armazena tarefas mais simples em buffer.
5. Uma função worker esvazia a fila com simultaneidade limitada e reporta falhas parciais em lote. Mensagens que continuam falhando vão para uma dead-letter queue, e um alarme do CloudWatch nela notifica a equipe.
6. O X-Ray rastreia solicitações amostradas entre o API Gateway e o Lambda. A instrumentação no código da função adiciona suas chamadas ao DynamoDB e a outros serviços.

| Necessidade | Serviço | Motivo |
|---|---|---|
| Front end estático | CloudFront e S3 com OAC | Cache na borda; bucket privado |
| Login e acesso à API | Autorizador de user pool do Cognito | Sem código de auth customizado |
| Tratamento de requisições | API Gateway e Lambda | Throttling; escala por requisição |
| Proteção contra exploits web | AWS WAF regional na API REST | Filtra requisições sem CloudFront |
| Dados | DynamoDB on-demand | Sem planejamento de capacidade |
| Fan-out para consumidores | EventBridge | Regras por consumidor; produtor intacto |
| Buffer e proteção de backend | SQS com simultaneidade máxima | Tarefas aguardam na fila |
| Processo ordenado em etapas | Step Functions | Repetições e estado visível |
| Encontrar chamadas lentas | X-Ray com active tracing e código instrumentado | Caminho e tempo de cada solicitação amostrada |

### Dicas para a prova

- Se a questão mencionar manter um vídeo de origem para outro trabalho do MediaConvert, pense em prefixos de entrada e saída separados, porque o objeto de origem permanece disponível.
- Se a questão mencionar converter arquivos de vídeo para distribuição, pense no AWS Elemental MediaConvert, porque ele executa trabalhos de transcodificação baseados em arquivo.
- Se a questão mencionar que a API não deve esperar por trabalhos downstream lentos, pense em publicar um evento ou mensagem e retornar, porque o caminho assíncrono escala por conta própria.
- Se a questão mencionar que muitos serviços devem reagir a um evento e outros virão, pense em regras do EventBridge, porque os consumidores são adicionados sem tocar no produtor.
- Se a questão mencionar que um sistema downstream não suporta picos, pense no SQS entre eles com simultaneidade máxima no mapeamento de origem de eventos, porque as mensagens aguardam na fila.
- Se a questão mencionar autenticar usuários da aplicação para uma API sem escrever código, pense em um autorizador de user pool do Cognito.
- Se a questão mencionar coordenar várias etapas com repetições e rastrear cada pedido, pense no Step Functions.
- Se a questão mencionar saber quando mensagens falham permanentemente, pense em um alarme do CloudWatch na dead-letter queue.

### Para lembrar

- Caminho síncrono: CloudFront, API Gateway, Lambda, DynamoDB.
- Caminho assíncrono: EventBridge para fan-out, SQS para buffer, Step Functions para fluxos de trabalho.
- Dead-letter queue: mesma conta e Região que a fila de origem; alarme em `ApproximateNumberOfMessagesVisible`.
- O AWS WAF pode ser anexado diretamente a uma API REST do API Gateway.

> **Pegadinha:** Chamar cada serviço downstream diretamente da função da API os acopla: um consumidor lento atrasa todas as solicitações. Coloque um barramento de eventos ou uma fila entre eles.
