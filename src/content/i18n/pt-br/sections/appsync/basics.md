---
source: f8f280017099
title: Fundamentos do AWS AppSync
facts:
  service: O AWS AppSync fornece APIs GraphQL e de publicação/assinatura (publish-subscribe) serverless.
  multiple-sources: Uma API GraphQL do AppSync pode acessar múltiplas fontes de dados por meio de um único endpoint.
  graphql-selection: O GraphQL permite que o cliente especifique os dados de que precisa.
  events-publish: Uma Event API do AppSync aceita eventos publicados por HTTP ou WebSocket.
  events-subscribe: Uma Event API do AppSync permite que os clientes assinem eventos por WebSockets.
  channel: Um canal do AppSync Events roteia eventos publicados para os clientes inscritos nesse canal.
  rest: As REST APIs do Amazon API Gateway usam métodos HTTP e comunicação cliente-servidor sem estado (stateless).
  gateway-websocket: O Amazon API Gateway também oferece suporte a WebSocket APIs com comunicação bidirecional com estado (stateful).
cards:
  appsync-001:
    q: Uma aplicação móvel precisa de um endpoint GraphQL gerenciado para dados de várias fontes. Qual serviço da AWS atende a esse cenário?
    a: AWS AppSync. Sua API GraphQL pode acessar múltiplas fontes de dados por meio de um único endpoint.
  appsync-002:
    q: Uma aplicação web ou móvel precisa de um serviço serverless para APIs de eventos publish-subscribe. Qual serviço da AWS atende a esse cenário?
    a: AWS AppSync, que fornece APIs GraphQL e publish-subscribe serverless.
  appsync-003:
    q: Quando uma equipe deve escolher o AWS AppSync em vez de uma REST API do Amazon API Gateway?
    a: |-
      Escolha o AWS AppSync quando os clientes precisarem de GraphQL para especificar os dados desejados ou de APIs publish-subscribe.
      Escolha o Amazon API Gateway para REST APIs.
  appsync-004:
    q: Escolher o Amazon API Gateway descarta o uso de WebSocket APIs ao compará-lo com o AWS AppSync?
    a: Não. O API Gateway também oferece WebSocket APIs para comunicação bidirecional com estado (stateful).
---
O AWS AppSync fornece APIs GraphQL gerenciadas para acessar dados de aplicações e Event APIs para publicar e assinar eventos em tempo real. Ele ajuda aplicações a recuperar dados de várias fontes ou entregar atualizações a clientes conectados.

### Como funciona

1. Escolha uma API GraphQL quando os clientes precisarem solicitar dados selecionados de fontes de dados.
2. Escolha uma Event API quando publicadores enviarem eventos para canais e assinantes os receberem por WebSockets. Os publicadores podem usar HTTP ou WebSockets.
3. Para uma REST API, o Amazon API Gateway fornece métodos HTTP e requisições sem estado (stateless). O API Gateway também oferece um tipo separado de WebSocket API.

### Dicas para a prova

- Se a questão mencionar que uma aplicação móvel precisa de dados de várias fontes por meio de um endpoint GraphQL, pense em AWS AppSync, pois uma única API pode acessar essas fontes.
- Se a questão mencionar que clientes conectados precisam receber eventos publicados, pense em uma Event API do AppSync, pois os clientes podem assinar canais por WebSockets.
- Se a questão mencionar que uma REST API usa métodos HTTP, pense em Amazon API Gateway, pois suas REST APIs usam esses métodos.

### Para lembrar

- O AppSync fornece APIs GraphQL e Event APIs.
- Publicadores de Event API podem usar HTTP ou WebSockets. Assinantes usam WebSockets.

> **Pegadinha:** O API Gateway também possui WebSocket APIs. Um requisito de WebSocket por si só não torna o AppSync a única escolha.
