---
source: 9ed4c8242a6a
title: Destinos assíncronos e filas de mensagens mortas
facts:
  dest-record: Um destino assíncrono recebe um registro de invocação JSON contendo detalhes da solicitação e da resposta.
  dest-conditions: Destinos em caso de sucesso capturam invocações assíncronas bem-sucedidas; destinos em caso de falha capturam eventos que excedem a idade máxima ou esgotam as tentativas.
  dest-targets: Destinos assíncronos oferecem suporte a filas padrão do SQS, tópicos padrão do SNS, funções do Lambda e barramentos de eventos do EventBridge.
  dest-s3: Um bucket do S3 tem suporte apenas como destino assíncrono em caso de falha.
  dlq-event: Uma fila de mensagens mortas da função recebe o conteúdo do evento assíncrono descartado sem os detalhes de resposta da função presentes em um registro de destino.
  dlq-targets: Uma fila de mensagens mortas da função pode ser uma fila padrão do SQS ou um tópico padrão do SNS; filas e tópicos FIFO não têm suporte.
  dest-scope: Destinos assíncronos podem ser configurados para uma função, versão ou alias.
  dlq-scope: A configuração da fila de mensagens mortas no nível da função é compartilhada pelas versões publicadas e por $LATEST.
  sqs-source-dlq: Novas tentativas e roteamento de falhas do Lambda acionado por SQS usam o tempo limite de visibilidade e a política de redirecionamento da fila de origem.
  zero-routing: Para invocações assíncronas, definir a simultaneidade reservada como zero envia novos eventos para a DLQ ou o destino em caso de falha configurado sem novas tentativas.
  async-max-age: O Lambda tenta novamente um evento assíncrono com throttling ou falha de sistema por até 6 horas por padrão e descarta um evento que expira ou falha em todas as tentativas.
cards:
  lambda-006:
    q: Uma equipe precisa reter eventos assíncronos do Lambda que expiram ou esgotam as tentativas. O que ela deve configurar?
    a: Configure um destino em caso de falha ou uma fila de mensagens mortas da função. O destino inclui detalhes da solicitação e da resposta; uma DLQ retém o evento sem esses detalhes de resposta.
  lambda-007:
    q: Qual é a diferença entre destinos assíncronos do Lambda e uma DLQ da função?
    a: Destinos podem capturar registros de sucesso ou falha e oferecem suporte a SQS padrão, SNS padrão, Lambda e EventBridge; o S3 é apenas para falha. Uma DLQ da função trata eventos descartados via SQS padrão ou SNS padrão sem o registro de resposta do destino.
  lambda-024:
    q: Uma equipe quer um registro das execuções assíncronas bem-sucedidas do Lambda. Ela pode usar a DLQ da função?
    a: Use um destino em caso de sucesso. Uma DLQ da função trata eventos descartados, não invocações bem-sucedidas.
  lambda-026:
    q: Um destino assíncrono do Lambda pode enviar registros de execução com falha para uma fila SQS FIFO?
    a: Não. O destino SQS deve ser uma fila padrão. FIFO também não tem suporte em uma DLQ da função.
  lambda-234:
    q: Uma aplicação envia trabalho ao AWS Lambda com invocações assíncronas e assume que nenhum evento nunca é perdido. O que está errado?
    a: |-
      O Lambda descarta um evento que expira ou falha em todas as tentativas. Para throttling e erros de sistema, ele tenta novamente por até 6 horas por padrão.
      Configure um destino em caso de falha ou uma fila de mensagens mortas para manter os eventos descartados.
diagrams:
  lambda-async-outcome-routing:
    title: Rotear resultados assíncronos para destinos separados
    nodes:
      success:
        label: Alvo de sucesso
      failure:
        label: Alvo de falha
    steps:
      - Uma execução assíncrona bem-sucedida pode emitir um registro para um destino em caso de sucesso.
      - Um evento que expira ou esgota as tentativas pode emitir um registro para um destino em caso de falha.
---
Destinos assíncronos retêm registros de invocação para que outro serviço possa agir sobre uma execução bem-sucedida ou com falha. Uma fila de mensagens mortas (DLQ) retém eventos descartados para processamento posterior. Pense no destino como um relatório de execução e na DLQ como o evento a ser revisitado.

### Como funciona

1. Escolha `On success` ou `On failure` para o destino assíncrono. Falha inclui esgotar as tentativas ou exceder a idade máxima do evento.
2. O Lambda envia um registro de invocação JSON com os detalhes da solicitação e da resposta para o alvo escolhido.
3. Como alternativa, configure uma DLQ da função. Ela recebe o conteúdo do evento descartado sem os detalhes de resposta da função incluídos em um registro de destino.

| Alvo | Destino assíncrono | DLQ da função |
|---|---|---|
| Fila SQS padrão | Sucesso ou falha | Eventos descartados |
| Tópico SNS padrão | Sucesso ou falha | Eventos descartados |
| Função Lambda | Sucesso ou falha | Sem suporte |
| Barramento de eventos do EventBridge | Sucesso ou falha | Sem suporte |
| Bucket S3 | Apenas falha | Sem suporte |

### Dicas para a prova
- Se a questão mencionar reter os detalhes da resposta e do erro, pense em destino em caso de falha, pois ele inclui um registro de invocação.
- Se a questão mencionar iniciar um trabalho após uma execução assíncrona bem-sucedida, pense em destino em caso de sucesso, pois uma DLQ retém apenas eventos descartados.
- Se a questão mencionar que mensagens acionadas por SQS precisam de uma fila de falhas, pense na política de redirecionamento da fila de origem, pois as configurações assíncronas da função não controlam o polling do SQS.

### Para lembrar

- Destinos assíncronos podem ser definidos em uma função, versão ou alias. A DLQ da função é configurada no nível da função e compartilhada pelas versões.
- Alvos SQS e SNS devem ser padrão. O S3 é apenas um destino em caso de falha.
- Simultaneidade reservada igual a 0 envia novos eventos assíncronos para o destino de falha ou DLQ configurado sem novas tentativas.
- Novas tentativas assíncronas para throttling e erros de sistema duram até 6 horas por padrão; depois disso, o Lambda descarta o evento.

> **Pegadinha:** Uma DLQ da função não captura lotes com falha acionados por SQS. Configure a DLQ na fila SQS de origem.
