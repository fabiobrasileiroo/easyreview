---
source: 28dbc523aadc
title: APIs GraphQL e dados em tempo real
facts:
  versioned-sync: A detecção de conflitos, a resolução de conflitos e as operações de sincronização do AppSync exigem uma fonte de dados DynamoDB com controle de versão.
  datastore-sync: O Amplify DataStore funciona offline e usa o AppSync para sincronizar dados compartilhados com a nuvem quando conectado.
  cognito-sync-scope: O Amazon Cognito Sync sincroniza dados do usuário entre dispositivos, enquanto o AppSync também oferece suporte à colaboração em tempo real em dados compartilhados.
  cognito-sync-closed: O Amazon Cognito Sync está fechado para novos clientes.
  schema: Um esquema GraphQL define o formato dos dados disponíveis para os clientes.
  selection: Clientes GraphQL podem especificar os dados de que precisam em uma solicitação.
  multiple-sources: Uma API GraphQL do AppSync pode acessar múltiplas fontes de dados por meio de um único endpoint.
  resolver: Um resolver do AppSync é um código anexado a um campo do esquema que determina como resolver o campo.
  dynamodb: O Amazon DynamoDB é uma fonte de dados GraphQL compatível com o AppSync.
  lambda: O AWS Lambda é uma fonte de dados GraphQL compatível com o AppSync.
  http: Endpoints HTTP são fontes de dados GraphQL compatíveis com o AppSync.
  opensearch: O Amazon OpenSearch Service é uma fonte de dados GraphQL compatível com o AppSync.
  relational: APIs GraphQL do AppSync oferecem suporte a bancos de dados relacionais como fontes de dados.
  mutation: Mutations do GraphQL descrevem alterações nos dados.
  subscription-trigger: Subscriptions GraphQL do AppSync são acionadas por mutations.
  websocket: O AppSync estabelece e mantém uma conexão WebSocket quando um cliente invoca uma subscription GraphQL.
  external-change: Subscriptions GraphQL do AppSync são acionadas por mutations, e não por alterações arbitrárias na fonte de dados.
  authorization: Uma API GraphQL do AppSync pode autorizar solicitações com Amazon Cognito user pools, IAM, OpenID Connect, um autorizador do Lambda ou uma chave de API.
  api-key: Chaves de API do AppSync destinam-se ao desenvolvimento ou a APIs que podem ser públicas com segurança.
  cache: O cache do lado do servidor do AppSync armazena dados na memória para reduzir o acesso direto às fontes de dados.
  cache-resolver: O cache por resolver do AppSync exige que cada resolver em cache seja habilitado explicitamente.
  appsync-writes: Resolvers de pipeline do DynamoDB no AppSync podem usar GetItem para ler e PutItem para gravar itens.
  appsync-domain: Um domínio personalizado do AppSync precisa de um certificado do ACM cobrindo o nome em us-east-1 e um registro DNS apontando para sua distribuição do CloudFront.
cards:
  appsync-011:
    q: Como o AWS AppSync pode dar suporte a um cliente que edita dados compartilhados offline e sincroniza depois?
    a: Use o Amplify DataStore com o AppSync e uma fonte de dados DynamoDB com controle de versão para sincronização e tratamento de conflitos.
  appsync-012:
    q: Um novo cliente pode adotar o Amazon Cognito Sync para uma aplicação?
    a: Não. O Cognito Sync está fechado para novos clientes. Considere o AWS AppSync.
  appsync-006:
    q: O que fazem um esquema e um resolver em uma API GraphQL do AWS AppSync?
    a: O esquema define o formato dos dados. Um resolver trata como um campo é resolvido.
  appsync-007:
    q: Uma aplicação web usando o AWS AppSync precisa receber atualizações em tempo real depois que seus usuários alteram dados via GraphQL. O que ela deve usar?
    a: Subscriptions GraphQL vinculadas a mutations. O AppSync mantém a conexão WebSocket do cliente.
  appsync-008:
    q: Um cliente móvel precisa solicitar apenas campos específicos do DynamoDB, Lambda e OpenSearch por meio de um único endpoint de API. Como o AWS AppSync dá suporte a isso?
    a: |-
      O AppSync fornece uma API GraphQL na qual os clientes especificam os dados exatos de que precisam.
      Resolvers conectam campos a fontes de dados compatíveis, como DynamoDB, Lambda, OpenSearch, endpoints HTTP e bancos de dados relacionais.
  appsync-009:
    q: Quais modos de autorização podem proteger uma API GraphQL do AWS AppSync?
    a: Chaves de API, AWS Lambda, AWS IAM, OpenID Connect e Amazon Cognito user pools.
  appsync-010:
    q: Uma API GraphQL do AWS AppSync lê repetidamente os mesmos dados. Qual recurso pode reduzir o acesso direto à fonte de dados?
    a: Cache do lado do servidor. Ele armazena dados na memória; o cache por resolver exige a habilitação individual de cada resolver.
  api-gateway-053:
    q: Resolvers do DynamoDB no AWS AppSync podem ler e gravar itens?
    a: Sim. Funções de resolver podem usar GetItem e PutItem.
  api-gateway-054:
    q: Qual configuração de certificado e DNS um domínio personalizado do AWS AppSync precisa?
    a: Use um certificado do ACM cobrindo o nome em us-east-1 e aponte o DNS para a distribuição do CloudFront do AppSync.
---
Uma API GraphQL do AWS AppSync oferece aos clientes uma forma de solicitar dados selecionados. Um esquema descreve os dados disponíveis, enquanto resolvers tratam os campos em uma solicitação.

### Como funciona

1. Defina um esquema para os dados que os clientes podem solicitar. Os clientes escolhem os campos de que precisam.
2. Anexe resolvers aos campos. Um resolver processa a solicitação e obtém dados de uma fonte de dados quando necessário.
3. Conecte fontes de dados como Amazon DynamoDB, AWS Lambda, endpoints HTTP, Amazon OpenSearch Service ou bancos de dados relacionais.
4. Escolha a autorização da API. As opções incluem chaves de API, AWS Identity and Access Management (IAM), Amazon Cognito user pools, OpenID Connect e AWS Lambda.
5. Para atualizações em tempo real, vincule uma subscription a uma mutation. O AppSync mantém uma conexão WebSocket para o cliente assinante e entrega atualizações quando a mutation aciona a subscription.
6. Habilite o cache do lado do servidor quando solicitações repetidas se beneficiarem de dados mantidos na memória. O cache por resolver exige a habilitação de cada resolver.

### Dicas para a prova

- Se a questão mencionar que vários usuários precisam de dados compartilhados em tempo real, pense em AppSync, porque ele oferece suporte à colaboração e também à sincronização entre dispositivos.
- Se a questão mencionar que alterações offline devem sincronizar e tratar conflitos, pense em Amplify DataStore com AppSync e uma fonte DynamoDB com controle de versão, porque a sincronização e o tratamento de conflitos exigem controle de versão.
- Se a questão mencionar que um novo cliente precisa de sincronização de dados compartilhados, pense em AppSync, porque o Amazon Cognito Sync está fechado para novos clientes.
- Se a questão mencionar que uma aplicação móvel precisa apenas de campos selecionados de uma fonte de dados, pense em GraphQL com AWS AppSync, porque os clientes especificam os dados de que precisam.
- Se a questão mencionar que uma aplicação web precisa de atualizações em tempo real após mutations GraphQL, pense em subscriptions do AppSync, porque mutations as acionam por conexões WebSocket gerenciadas.
- Se a questão mencionar que uma API GraphQL precisa ler e gravar itens do DynamoDB, pense em resolvers do AppSync, porque eles podem usar GetItem e PutItem.
- Se a questão mencionar que um domínio personalizado do AppSync precisa de HTTPS, pense em um certificado do ACM em us-east-1 e DNS apontando para o CloudFront, porque o AppSync usa uma distribuição do CloudFront para o domínio.
- Se a questão mencionar que solicitações repetidas devem reduzir o acesso à fonte de dados, pense em cache do AppSync, porque os dados em cache são mantidos na memória.

### Para lembrar

- Um esquema descreve dados; resolvers tratam campos e podem acessar fontes de dados.
- Subscriptions GraphQL respondem a mutations. Alterações diretas na fonte de dados por si só não as acionam.
- Chaves de API são adequadas para desenvolvimento ou APIs que podem ser públicas com segurança.

> **Pegadinha:** Uma subscription GraphQL do AppSync não observa automaticamente toda alteração direta no banco de dados. Ela responde à sua mutation vinculada.
