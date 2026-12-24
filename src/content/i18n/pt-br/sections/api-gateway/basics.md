---
source: 60b4e124d8a5
title: Fundamentos do API Gateway
facts:
  apis: O Amazon API Gateway cria, publica, mantém, monitora e protege APIs REST, HTTP e WebSocket em qualquer escala.
  aws-integration: Uma API REST do API Gateway pode se integrar diretamente com serviços da AWS, por exemplo como um proxy para o Amazon Kinesis, sem uma função Lambda intermediária.
  websocket-cost: A definição de preço de APIs WebSocket do API Gateway inclui minutos de conexão.
  cache-cost: O armazenamento em cache opcional de APIs do API Gateway é cobrado por hora de acordo com o tamanho do cache.
  serverless-part: O Amazon API Gateway e o AWS Lambda juntos formam a parte da infraestrutura sem servidor da AWS voltada para as aplicações.
  pay-per-use: O API Gateway não tem taxa mínima. APIs HTTP e REST custam por chamada de API recebida mais os dados transferidos para fora; APIs WebSocket custam por mensagem e por minuto de conexão.
cards:
  api-gateway-048:
    q: Uma equipe precisa de uma porta de entrada gerenciada para uma API REST apoiada por funções Lambda. Qual serviço se encaixa?
    a: Amazon API Gateway.
  api-gateway-030:
    q: O Amazon API Gateway pode enviar requisições diretamente ao Amazon Kinesis sem uma função Lambda?
    a: Sim. Uma API REST pode usar uma integração com serviço da AWS como proxy para o Kinesis.
  api-gateway-055:
    q: Quais tipos de API uma equipe pode criar e gerenciar com o Amazon API Gateway?
    a: APIs REST, HTTP e WebSocket em qualquer escala.
  api-gateway-160:
    q: Uma equipe precisa executar servidores para publicar uma API com o Amazon API Gateway?
    a: Não. O API Gateway faz parte da infraestrutura sem servidor da AWS, junto com o AWS Lambda.
  api-gateway-161:
    q: Como é cobrada uma API HTTP ou REST no Amazon API Gateway?
    a: |-
      Por chamada de API recebida, mais os dados transferidos para fora.
      Não há taxa mínima, portanto uma API sem tráfego não gera custo por requisição.
---
O Amazon API Gateway é uma porta de entrada gerenciada para APIs que chamam funções Lambda ou outros backends.

### Como funciona

1. Defina a API e suas rotas.
2. Conecte cada rota a um backend, como o Lambda.
3. Os clientes chamam a API por meio do API Gateway.

### Dicas para a prova

- Se a questão mencionar estimar uma API WebSocket ou cache de API REST, pense em minutos de conexão e horas de cache, pois ambos contribuem para as cobranças do API Gateway.
- Se a questão mencionar criar ou proteger uma API, pense em API Gateway.

### Para lembrar

- APIs REST, HTTP e WebSocket.

> **Pegadinha:** O API Gateway expõe APIs; ele não executa a lógica de negócios, que fica no backend.
