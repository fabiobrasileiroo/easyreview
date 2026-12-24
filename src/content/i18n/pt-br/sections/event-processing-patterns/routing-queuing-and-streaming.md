---
source: 057b48c72b16
title: Roteamento, enfileiramento e streaming
facts:
  route-bus: Um barramento de eventos padrão ou Classic do EventBridge avalia os eventos recebidos em relação aos padrões de regra e envia as correspondências aos destinos configurados.
  route-pipe: Um EventBridge Pipe conecta uma origem suportada a um destino, com filtragem opcional seguida de enriquecimento antes da entrega.
  route-sns: O SNS envia mensagens publicadas para as assinaturas por push; o SQS armazena mensagens para que as aplicações as recuperem por polling.
  route-sqs: Ao receber uma mensagem do SQS, ela fica oculta temporariamente; o consumidor a exclui após o processamento bem-sucedido.
  route-stream: O Kinesis Data Streams armazena sequências de registros em shards, e várias aplicações podem ler um stream de forma independente.
  route-retention: O Kinesis Data Streams retém registros por 24 horas por padrão e suporta retenção de até 365 dias.
  route-firehose: O Firehose entrega registros a um destino configurado, incluindo S3, Redshift, OpenSearch, Splunk, endpoints HTTP ou Snowflake. O Snowflake fecha para novos clientes em 14 de janeiro de 2027, e o suporte para clientes existentes termina após 15 de dezembro de 2027.
  route-buffer: O Firehose armazena em buffer os registros recebidos antes da entrega; um destino S3 combina registros em objetos.
  route-kinesis-source: Um fluxo de entrega do Firehose pode atuar como consumidor do Kinesis Data Streams.
  route-search: O Firehose envia solicitações de indexação em lote ao OpenSearch e espera registros JSON de linha única em UTF-8.
  route-lambda: Os mapeamentos de origem de eventos do Lambda leem registros do Kinesis e podem processar registros mais de uma vez.
  route-athena: O Athena pode consultar dados armazenados no Amazon S3 usando SQL.
  route-partition: Uma chave de partição do Kinesis agrupa registros em um shard; cada shard mantém uma sequência de registros.
  route-cloudwatch: Os filtros de assinatura do CloudWatch Logs podem encaminhar eventos de log para o Kinesis Data Streams.
  route-kcl: A Kinesis Client Library oferece suporte ao consumo tolerante a falhas de registros de stream.
  queue-workers: Uma fila do Amazon SQS pode aceitar mensagens de vários produtores e fornecer trabalho para vários consumidores que recebem mensagens dessa fila.
  stream-after-write: Um registro de stream do DynamoDB descreve uma alteração que já foi feita na tabela.
cards:
  event-processing-patterns-002:
    q: Quando uma aplicação deve usar o Kinesis Data Streams em vez do Firehose?
    a: Use o Kinesis Data Streams quando consumidores independentes precisarem reler registros retidos. Use o Firehose para entrega em buffer a um destino configurado.
  event-processing-patterns-004:
    q: Uma equipe arquiva eventos transformados por meio do Firehose e também precisa de repetição independente dos eventos originais. Qual origem o Firehose deve consumir?
    a: Kinesis Data Streams. Ele retém os registros de origem para que outro consumidor possa relê-los enquanto o Firehose cuida da entrega ao destino.
  event-processing-patterns-006:
    q: Como os barramentos de eventos do EventBridge, o SNS e o SQS diferem em um projeto de processamento de eventos?
    a: As regras do barramento padrão ou Classic do EventBridge roteiam eventos correspondentes. O SNS envia mensagens aos assinantes por push. O SQS armazena mensagens em buffer para consumidores por polling.
  event-processing-patterns-008:
    q: Como o processamento de uma mensagem do SQS difere da leitura de um registro do Kinesis Data Streams?
    a: Um consumidor do SQS exclui uma mensagem processada com sucesso. Um registro do Kinesis permanece disponível durante a retenção para leitores independentes.
  event-processing-patterns-009:
    q: Uma aplicação deve filtrar uma origem SQS, adicionar dados de referência e enviar eventos correspondentes para um destino sem código de integração. Qual recurso do EventBridge se encaixa?
    a: EventBridge Pipes. Um pipe conecta uma origem a um destino com filtragem e enriquecimento opcionais.
  event-processing-patterns-010:
    q: Uma equipe de operações deve rotear apenas eventos de serviço da AWS correspondentes para um destino de automação. Qual mecanismo do EventBridge se encaixa?
    a: Uma regra no barramento de eventos padrão. O EventBridge avalia o padrão da regra e entrega os eventos correspondentes aos seus destinos.
  event-processing-patterns-019:
    q: Vários produtores enviam tarefas em segundo plano para o Amazon SQS. Cada worker de polling precisa ter uma fila separada?
    a: Não. Vários produtores e consumidores podem compartilhar uma fila. Os workers recebem e excluem o trabalho concluído; use leitores independentes do Kinesis Data Streams quando as aplicações precisarem reler os mesmos registros retidos.
  event-processing-patterns-046:
    q: Uma função em um stream do DynamoDB pode mascarar valores confidenciais antes que a tabela os armazene?
    a: |-
      Não. O stream relata uma alteração depois que a tabela já a possui.
      Mascare os valores antes da gravação no DynamoDB.
diagrams:
  streaming-observability:
    title: Transmitir, entregar e consultar dados operacionais
    nodes:
      producers:
        label: Produtores
        sub: aplicações, CloudWatch Logs
        info: Um produtor grava registros com chaves de partição no Kinesis Data Streams.
      stream:
        sub: reter + repetir
        info: Os registros permanecem disponíveis durante a retenção. Várias aplicações podem consumir o mesmo stream de forma independente.
      firehose:
        sub: buffer + entrega
        info: O Firehose consome o stream e armazena registros em buffer antes da entrega ao destino.
      s3:
        sub: arquivo + Athena
        info: O Firehose armazena lotes como objetos do S3. O Athena pode consultar dados armazenados no S3.
      search:
        sub: busca + painéis
        info: O Firehose usa solicitações em lote para indexar registros no OpenSearch. Os registros de entrada devem ser objetos JSON de linha única em UTF-8.
      fn:
        sub: consumidor personalizado
        info: Um mapeamento de origem de eventos do Lambda lê registros do Kinesis e invoca uma função. O processamento duplicado é possível.
    edges:
      producers>stream: gravar
      stream>firehose: consumir
      firehose>s3: entregar
      firehose>search: ou indexar
      stream>fn: polling
    steps:
      - Produtores gravam registros no stream com chaves de partição.
      - O Firehose lê o stream e armazena registros em buffer para entrega.
      - Um destino S3 armazena lotes como objetos que o Athena pode consultar.
      - Um destino alternativo do OpenSearch indexa os registros em lote.
      - Um consumidor Lambda ou KCL pode ler o mesmo stream de forma independente para processamento personalizado.
---
O processamento de eventos separa o componente que informa uma alteração do componente que a trata. O EventBridge roteia eventos, o SNS distribui cópias, o SQS armazena trabalho em buffer e o Kinesis Data Streams retém registros para leitores independentes.

| Necessidade | Serviço ou recurso | Mecanismo |
|---|---|---|
| Rotear por conteúdo | Barramento padrão ou Classic do EventBridge | Regras avaliam padrões e definem destinos |
| Conectar uma origem a um destino | EventBridge Pipes | Filtrar, enriquecer opcionalmente e então entregar |
| Distribuir cópias | SNS | Enviar mensagem por push às assinaturas |
| Armazenar trabalho em buffer | SQS | Consumidores fazem polling e excluem após concluir |
| Ler e reproduzir uma sequência de registros | Kinesis Data Streams | Consumidores leem registros retidos em shards |
| Entregar registros a armazenamento ou analytics | Firehose | Armazenar registros em buffer e entregá-los a um destino configurado |

Um shard é uma sequência ordenada dentro de um stream do Kinesis. Um consumidor é uma aplicação que lê ou processa mensagens ou registros.

### Como funciona

1. Escolha o roteamento quando o conteúdo do evento determinar o destino. Um barramento de eventos padrão ou Classic compara o evento com os padrões de regra.
2. Escolha o SNS quando os assinantes precisarem de cópias. Adicione uma fila do SQS a uma assinatura quando esse consumidor precisar de trabalho armazenado para fazer polling depois. Uma fila pode aceitar trabalho de vários produtores e atender a vários workers de polling; cada worker exclui as mensagens após o processamento bem-sucedido.
3. Escolha o Kinesis Data Streams quando as aplicações precisarem de posições de leitura separadas e repetição. A leitura não consome o registro retido para outras aplicações.
4. Para entrega gerenciada ao destino, faça o Firehose consumir o Kinesis Data Streams. Ele pode gravar lotes no S3 ou indexar registros no OpenSearch. Um consumidor Lambda pode processar o mesmo stream de forma independente.

### Dicas para a prova

- Se a questão mencionar que várias aplicações precisam reler os eventos originais de forma independente, pense no Kinesis Data Streams, porque cada aplicação pode ler os registros retidos.
- Se a questão mencionar filtrar e enriquecer uma origem antes de enviar a um destino, pense no EventBridge Pipes, porque esse é o seu modelo de integração.
- Se a questão mencionar distribuir uma notificação, mas deixar cada aplicação trabalhar depois, pense no SNS com assinaturas do SQS, porque o SNS envia cópias e o SQS as armazena.
- Se a questão mencionar processar registros passados novamente após a correção de um bug, pense no Kinesis Data Streams dentro de seu período de retenção, porque as mensagens do SQS são excluídas após o processamento e o Firehose apenas entrega registros.

### Para lembrar

- O Kinesis retém dados por 24 horas por padrão, com máximo de 365 dias.
- As mensagens do SQS precisam ser excluídas após o processamento bem-sucedido.
- O Firehose armazena em buffer a entrega ao destino. Redshift, S3 e OpenSearch são opções de destino, não consumidores independentes para repetição.
- A entrada do Firehose para o OpenSearch deve estar em JSON de linha única em UTF-8. O Athena consulta dados armazenados no S3.

> **Pegadinha:** Um pipeline de entrega por si só não explica como outra aplicação repetirá a origem. Mantenha a origem no Kinesis Data Streams quando a releitura independente for necessária.
