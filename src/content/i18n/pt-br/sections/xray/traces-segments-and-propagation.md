---
source: a891c1a7e88a
title: Rastreamentos, segmentos e propagação
facts:
  forwarded-ip: Para solicitações encaminhadas, o X-Ray registra o IP do cliente a partir de X-Forwarded-For, que pode ser falsificado.
  trace: Um rastreamento do X-Ray reúne os segmentos associados a uma solicitação e mostra seu caminho pelos serviços.
  segment: Um segmento registra um recurso ou serviço que processa uma solicitação, incluindo seu nome, detalhes da solicitação, horários de início e término, detalhes da resposta e erros ou exceções.
  subsegment: Um subsegmento descreve parte de um segmento, como uma chamada de saída para outro serviço, uma consulta SQL ou um bloco de código personalizado.
  inferred: O X-Ray deriva segmentos inferidos e nós do grafo para serviços como o DynamoDB a partir de subsegmentos de clientes instrumentados.
  api: Os estágios de REST API do API Gateway podem tomar decisões de amostragem e adicionar cabeçalhos de rastreamento a solicitações que não possuam um.
  lambda: O Active tracing do Lambda envia segmentos para solicitações amostradas e segue a decisão de amostragem upstream.
  size: Um documento de segmento do X-Ray pode ter no máximo 64 kB.
  client-header: Cabeçalhos de rastreamento podem vir de clientes; uma aplicação pode remover cabeçalhos recebidos para evitar IDs de rastreamento ou escolhas de amostragem fornecidos pelo cliente.
  sdk-maintenance: Em 25 de fevereiro de 2026, os SDKs e o daemon do AWS X-Ray entraram em modo de manutenção, com lançamentos limitados a correções de segurança; a AWS recomenda usar instrumentação baseada em OpenTelemetry.
  initial-trace-header: Quando uma solicitação não tem cabeçalho de rastreamento, o primeiro serviço integrado ao X-Ray adiciona um; a propagação desse cabeçalho leva o ID de rastreamento e a decisão de amostragem aos serviços downstream.
cards:
  xray-049:
    q: Por que o IP do cliente no X-Ray obtido de uma solicitação encaminhada não deve ser tratado como identidade autenticada?
    a: O X-Ray lê esse valor de X-Forwarded-For, e o cabeçalho pode ser falsificado.
  xray-002:
    q: Qual problema o AWS X-Ray resolve para uma solicitação que atravessa vários serviços?
    a: Ele une o trabalho registrado em um rastreamento para que você possa inspecionar o caminho da solicitação, os tempos e as respostas entre os serviços.
  xray-003:
    q: Como os rastreamentos, segmentos e subsegmentos do X-Ray diferem entre si?
    a: Um rastreamento agrupa uma solicitação. Um segmento descreve um serviço que a processa. Um subsegmento descreve parte desse trabalho, como uma chamada downstream; subsegmentos de cliente também podem gerar nós inferidos.
  xray-036:
    q: Um novo serviço precisa de rastreamento distribuído que chegue ao AWS X-Ray (a partir de 2026). Ele deve adicionar o SDK e o daemon do X-Ray?
    a: Não. Desde fevereiro de 2026 eles estão em modo de manutenção; use instrumentação baseada em OpenTelemetry.
  xray-056:
    q: Como o AWS X-Ray estabelece o contexto de rastreamento quando uma solicitação chega a um serviço integrado sem um cabeçalho de rastreamento?
    a: O primeiro serviço integrado ao X-Ray adiciona o cabeçalho. A propagação downstream leva o ID de rastreamento e a decisão de amostragem entre as chamadas de serviço.
  xray-057:
    q: Quais informações um segmento do AWS X-Ray pode registrar sobre um serviço que processa uma solicitação HTTP?
    a: O nome do serviço, detalhes da solicitação, horários de início e término, detalhes da resposta e erros ou exceções.
diagrams:
  xray-request-trace:
    title: Um rastreamento entre API Gateway, Lambda e DynamoDB
    nodes:
      client:
        label: Cliente
        info: Uma solicitação sem cabeçalho de rastreamento recebe um do **primeiro serviço integrado ao X-Ray** que ela atinge.
      api:
        sub: Active tracing no estágio
        info: Toma a **decisão de amostragem** usando suas regras de amostragem e adiciona `X-Amzn-Trace-Id` com `Sampled=1` ou `0`. Somente REST APIs.
      lambda:
        info: Com o Active tracing, o Lambda envia segmentos de serviço e de função para solicitações amostradas e segue a decisão de amostragem upstream.
      db:
        sub: nó inferido
        info: O DynamoDB não envia nenhum segmento por conta própria. Um **cliente instrumentado do AWS SDK** registra um subsegmento, e o X-Ray desenha o nó a partir dele.
    edges:
      client>api: solicitação
      api>lambda: cabeçalho de rastreamento
      lambda>db: chamada de SDK
    steps:
      - A solicitação entra no API Gateway, que decide se deve amostrá-la e adiciona o cabeçalho de rastreamento.
      - O Lambda recebe o cabeçalho e, com o Active tracing, envia seus segmentos quando a solicitação é amostrada, conectando os nós em um único rastreamento.
      - Um cliente SDK instrumentado adiciona um subsegmento para a chamada ao DynamoDB, mostrando sua latência e erros.
---
O X-Ray acompanha solicitações registradas em uma aplicação distribuída, ou seja, uma aplicação cujo trabalho abrange vários serviços. Um rastreamento é o registro conectado da solicitação; os segmentos descrevem o trabalho dos serviços e os subsegmentos descrevem operações menores dentro desse trabalho.

### Como funciona

1. O primeiro serviço integrado ao X-Ray adiciona um cabeçalho de rastreamento quando a solicitação não possui nenhum. O cabeçalho leva o ID de rastreamento e a decisão de amostragem para os serviços downstream. Para REST APIs do API Gateway, um estágio pode amostrar solicitações recebidas e adicionar um cabeçalho ausente.
2. Os serviços enviam segmentos descrevendo seu nome, detalhes da solicitação, tempos, resposta e erros ou exceções. Clientes instrumentados adicionam subsegmentos para chamadas a outros serviços ou bancos de dados.
3. O X-Ray coleta os segmentos associados a uma solicitação. Para uma dependência como o DynamoDB, ele cria um nó inferido a partir do subsegmento do cliente.

Um nó inferido é a reconstrução que o X-Ray faz de uma dependência a partir das observações do cliente. O Active tracing do Lambda segue a amostragem upstream e produz segmentos para solicitações amostradas.

### Dicas para a prova

- Se a questão mencionar identificar um cliente encaminhado em um rastreamento do X-Ray, pense em cabeçalho não confiável, porque X-Forwarded-For pode ser falsificado.
- Se a questão mencionar que uma solicitação atravessa vários serviços, pense em um rastreamento do X-Ray, porque ele agrupa os segmentos registrados para essa solicitação.
- Se a questão mencionar que uma operação de serviço precisa de mais detalhes, pense em um subsegmento, porque ele registra parte do trabalho dentro de um segmento.
- Se a questão mencionar que o DynamoDB tem um nó inferido, pense em subsegmentos de clientes instrumentados, porque o X-Ray deriva o nó a partir do registro do cliente.

### Para lembrar

- Um documento de segmento tem tamanho máximo de 64 kB.
- Cabeçalhos de rastreamento recebidos podem vir de clientes; as aplicações podem removê-los para evitar IDs de rastreamento e decisões de amostragem controlados pelo cliente.
- SDKs e daemon do X-Ray: em modo de manutenção desde 25 de fevereiro de 2026; use OpenTelemetry para novas instrumentações.

> **Pegadinha:** Um nó inferido não significa que a dependência emitiu seu próprio segmento de rastreamento. O X-Ray o deriva do subsegmento do cliente.
