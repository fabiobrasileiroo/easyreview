---
source: 02e21e1b0d98
title: Tipos de endpoint e throttling
facts:
  edge: Um endpoint edge-optimized do API Gateway roteia requisições pelo ponto de presença do CloudFront mais próximo, ajuda clientes geograficamente distribuídos e é o tipo de endpoint padrão para REST APIs.
  regional: Um endpoint Regional do API Gateway destina-se a clientes na mesma Região, como chamadores em EC2, e pode ficar atrás da sua própria distribuição CloudFront ou usar roteamento por latência do Route 53 entre Regiões.
  private: Uma REST API privada do API Gateway é acessada por meio de um VPC endpoint de interface; uma rede local também pode alcançá-la por uma conexão Direct Connect para a VPC.
  token-bucket: O API Gateway aplica throttling com um token bucket por conta e Região; requisições além dos limites de taxa e burst recebem 429 Too Many Requests, e os clientes devem tentar novamente com backoff.
  account-quota: A cota padrão de throttling do API Gateway é de 10.000 requisições por segundo por conta e por Região entre HTTP, REST e WebSocket APIs, com um bucket de burst de 5.000 requisições, e a taxa pode ser aumentada mediante solicitação.
  order: "O API Gateway aplica throttling nesta ordem: limites por cliente ou por método em um plano de uso, limites por método no estágio, o limite da conta por Região e, em seguida, o throttling Regional da AWS."
  stateful-websocket: REST APIs e HTTP APIs no API Gateway oferecem comunicação cliente-servidor stateless, enquanto WebSocket APIs oferecem comunicação stateful e full-duplex entre cliente e servidor.
  stage-cache: O cache de estágio de REST API retorna respostas em cache do endpoint por um TTL cujo padrão é 300 segundos e o máximo é 3.600 segundos; um TTL de 0 desativa o cache, e os métodos podem sobrescrever a configuração do estágio.
  appsync: O AWS AppSync fornece APIs serverless de GraphQL e Pub/Sub que leem de uma ou mais fontes de dados, como o DynamoDB, por meio de um único endpoint GraphQL; resolvers de pipeline executam várias funções em sequência para resolver um campo.
  cross-account-endpoint: Uma política de recursos de REST API privada do API Gateway pode autorizar um VPC endpoint pertencente a outra conta AWS e restringir o acesso com aws:SourceVpce.
cards:
  api-gateway-031:
    q: Uma REST API atende usuários móveis no mundo todo a partir de uma única Região. Qual tipo de endpoint do API Gateway reduz a latência sem configuração extra?
    a: "**Edge-optimized** (padrão para REST APIs): as requisições entram pelo ponto de presença do CloudFront mais próximo."
  api-gateway-032:
    q: Uma API interna deve ser acessível por meio de um VPC endpoint de interface em vez de um endpoint público. Qual tipo de endpoint do Amazon API Gateway se aplica?
    a: Uma API **privada**, acessada por meio de um VPC endpoint de interface.
  api-gateway-033:
    q: Uma API implantada em duas Regiões deve enviar cada usuário para a Região mais próxima sob um único domínio personalizado. Qual tipo de endpoint e recurso de DNS se aplicam?
    a: Endpoints Regionais em cada Região com o mesmo domínio personalizado e roteamento baseado em latência do Route 53.
  api-gateway-034:
    q: Clientes de uma API do API Gateway começam a receber HTTP 429 durante um pico de tráfego. O que isso significa e o que os clientes devem fazer?
    a: |-
      Throttling: as requisições excederam o limite de taxa ou de burst.
      Tente novamente com backoff exponencial; aumente os limites ou adicione cache se a carga for esperada.
  api-gateway-035:
    q: Qual é a cota padrão de taxa de requisições do API Gateway por conta e Região?
    a: 10.000 requisições por segundo com burst de 5.000, compartilhados por todas as APIs na conta e Região (aumentável mediante solicitação).
  api-gateway-036:
    q: Uma API ruidosa em uma conta consome toda a taxa de transferência do API Gateway da Região e prejudica outras APIs. O que a limita?
    a: Defina throttling de estágio ou de método (ou limites de plano de uso por cliente) nessa API, abaixo da cota em nível de conta.
  api-gateway-037:
    q: Qual tipo de API do API Gateway mantém uma conexão stateful e bidirecional entre cliente e servidor?
    a: Uma WebSocket API. REST APIs e HTTP APIs são APIs stateless de requisição-resposta.
  api-gateway-038:
    q: Uma REST API com muitas leituras atrás do Lambda e do Aurora serve dados que mudam raramente. O que reduz a carga no backend com a menor alteração?
    a: Habilite o cache de estágio do API Gateway. As respostas são servidas do cache pelo TTL, que tem padrão de 300 segundos e vai até 3.600 segundos.
  api-gateway-061:
    q: Uma aplicação usa um VPC endpoint de interface em uma conta AWS para invocar uma REST API privada do Amazon API Gateway em outra conta. O que o proprietário da API deve configurar?
    a: Uma política de recursos da API autorizando esse endpoint. Use `aws:SourceVpce` para restringir o acesso ao VPC endpoint pretendido.
---
O tipo de endpoint do API Gateway define onde as requisições entram na AWS, e o throttling define quantas passam.

### Como funciona

1. Escolha um tipo de endpoint por REST API: edge-optimized, Regional ou privado. Uma API privada usa um VPC endpoint de interface. Sua política de recursos pode autorizar um endpoint em outra conta e restringi-lo com `aws:SourceVpce`.
2. Cada requisição consome um token de um bucket que é reabastecido na taxa permitida.
3. Os limites são aplicados do mais restrito para o mais amplo: plano de uso por cliente ou método, limites de método no estágio, conta por Região e, por fim, limites Regionais da AWS.
4. Quando o bucket está vazio, o API Gateway responde com 429 Too Many Requests.

| Tipo de endpoint | Alcance | Ideal para |
|---|---|---|
| Edge-optimized (padrão REST) | Ponto de presença CloudFront mais próximo | Clientes no mundo todo |
| Regional | Mesma Região | Clientes na mesma Região, seu próprio CloudFront, multi-Região com Route 53 |
| Privado | Somente VPC endpoint de interface | APIs internas |

### Dicas para a prova

- Se a questão mencionar clientes globais, pense em edge-optimized; mesma Região ou multi-Região com roteamento por latência, pense em Regional.
- Se a questão mencionar acesso privado à API, pense em um VPC endpoint de interface, pois ele fornece o ponto de entrada privado.
- Se a questão mencionar erros 429 ou proteger o backend contra picos, pense em configurações de throttling, planos de uso e cache.

### Para lembrar

- A política de recursos de uma API privada pode autorizar um endpoint em outra conta.
- Cota padrão da conta: 10.000 requisições por segundo, burst de 5.000, por Região, compartilhada por todas as APIs.
- Ordem do throttling: plano de uso, método do estágio, conta, Regional da AWS.
- 429 significa throttled; tente novamente com backoff.

> **Pegadinha:** A cota da conta é compartilhada por todas as APIs na Região. Sem limites de estágio ou plano de uso, uma API muito movimentada pode causar throttling em todas as outras.
