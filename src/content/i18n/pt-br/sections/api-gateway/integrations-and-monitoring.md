---
source: 4c8d6f6b69e7
title: Integrações e monitoramento
facts:
  integration-types: Os tipos de integração de REST API são AWS (uma ação de serviço AWS com requisição e resposta mapeadas), AWS_PROXY (Lambda proxy), HTTP (HTTP personalizado com mapeamentos), HTTP_PROXY e MOCK.
  lambda-proxy: Com a integração proxy do Lambda (AWS_PROXY), você não configura a requisição ou resposta de integração; o API Gateway repassa a requisição do cliente para a função, e a AWS recomenda esse tipo para chamar o Lambda.
  custom-mapping: Integrações personalizadas Lambda e HTTP exigem templates de mapeamento para a requisição e a resposta de integração, mas permitem reutilizar esses mapeamentos entre backends com formatos semelhantes.
  request-validation: As respostas de gateway BAD_REQUEST_PARAMETERS e BAD_REQUEST_BODY da REST API retornam o status 400 por padrão quando um validador de requisição habilitado rejeita parâmetros da requisição ou o corpo da requisição.
  integration-timeout: O timeout de integração é de 50 milissegundos a 29 segundos para todos os tipos de integração; APIs regionais e privadas podem solicitar uma cota maior, mas APIs edge-optimized não podem.
  http-api-cors: Quando o CORS está configurado em uma HTTP API, o API Gateway responde automaticamente a requisições preflight OPTIONS, mesmo sem uma rota OPTIONS.
  proxy-502: Se uma integração proxy do Lambda retornar uma saída em um formato diferente da estrutura esperada de statusCode, headers e body, o API Gateway retornará 502 Bad Gateway.
  latency-metrics: A métrica Latency abrange o tempo desde o recebimento da requisição do cliente até o retorno da resposta, incluindo IntegrationLatency, que é apenas o tempo que o backend leva para responder.
  cache-metrics: Com o cache de API ativado, CacheHitCount conta as requisições atendidas pelo cache e CacheMissCount conta as requisições atendidas pelo backend; a estatística Average delas fornece as taxas de acerto e falha de cache.
  request-count: A métrica Count do API Gateway mede o total de requisições em um período.
  error-counts: As métricas 4XXError e 5XXError do API Gateway contam erros de cliente e de servidor, respectivamente.
  forbidden-responses: O API Gateway retorna o status 403 por padrão para a resposta de gateway ACCESS_DENIED quando a autorização falha e para WAF_FILTERED quando o AWS WAF bloqueia uma requisição.
  execution-logs: Os logs de execução da REST API registram as etapas que o API Gateway executa para processar uma requisição, incluindo erros e rastreamentos de execução.
  access-logs: Os logs de acesso da REST API registram quem chamou a API e como, em um formato escolhido a partir de variáveis $context; eles são habilitados separadamente dos logs de execução.
cards:
  api-gateway-040:
    q: Qual tipo de integração de REST API você deve usar para chamar uma função Lambda com o mínimo de configuração?
    a: Integração proxy do Lambda (`AWS_PROXY`). O API Gateway repassa toda a requisição para a função, sem mapeamentos de requisição ou resposta de integração para configurar.
  api-gateway-043:
    q: O backend de uma REST API continua recebendo requisições malformadas. Como o API Gateway pode bloqueá-las antes de chegarem à integração?
    a: Ative a validação de requisição para o método. Requisições inválidas recebem uma resposta 400 e nunca chegam ao backend.
  api-gateway-044:
    q: Uma função Lambda por trás de uma REST API regional precisa de 45 segundos. O timeout de integração padrão permite isso?
    a: Não. O máximo padrão é 29 segundos. Uma API regional ou privada pode solicitar uma cota maior de timeout de integração; uma API edge-optimized não pode, portanto trabalhos longos geralmente migram para um padrão assíncrono.
  api-gateway-050:
    q: Uma aplicação de navegador em outra origem chama uma HTTP API do API Gateway e falha na requisição preflight. O que resolve isso?
    a: "**Configure o CORS na HTTP API.** Assim, o API Gateway responde automaticamente às requisições preflight OPTIONS e adiciona os cabeçalhos CORS."
  api-gateway-051:
    q: Uma REST API do Amazon API Gateway chama vários backends HTTP que compartilham um formato semelhante, e você deseja transformar requisições e respostas com templates reutilizáveis. Qual tipo de integração se aplica?
    a: |-
      Use uma integração HTTP personalizada (ou integração Lambda personalizada para o Lambda) com templates de mapeamento.
      Você pode reutilizar esses mapeamentos entre backends com formatos semelhantes.
  api-gateway-042:
    q: A métrica `Latency` de uma API está alta, mas `IntegrationLatency` está baixa. Onde o tempo está sendo gasto?
    a: No próprio API Gateway em vez do backend, já que `Latency` inclui `IntegrationLatency` mais a sobrecarga do API Gateway.
  api-gateway-045:
    q: Como você mede se o cache do API Gateway está sendo eficaz?
    a: Monitore `CacheHitCount` e `CacheMissCount`. A estatística `Average` delas fornece as taxas de acerto e falha de cache.
  api-gateway-082:
    q: Uma REST API do Amazon API Gateway retorna 403. A resposta pode vir tanto de uma falha de autorização quanto de um bloqueio do AWS WAF?
    a: Sim. `ACCESS_DENIED` e `WAF_FILTERED` têm 403 como padrão; o status por si só não os diferencia.
  api-gateway-083:
    q: Uma resposta de gateway padrão 400 de uma REST API do Amazon API Gateway identifica apenas uma falha de validação do corpo da requisição?
    a: Não. Falhas de validação de parâmetros da requisição e falhas de validação do corpo da requisição têm 400 como padrão.
  api-gateway-134:
    q: Algumas chamadas a uma REST API do API Gateway terminam em erros e timeouts, e os logs do backend não mostram nada. Qual log explica o que aconteceu dentro do API Gateway?
    a: |-
      O log de execução. Ele rastreia como o API Gateway processou a requisição, incluindo erros.
      O log de acesso informa apenas quem chamou a API e como.
---
Uma integração conecta um método de API ao seu backend. O tipo de integração define quanto mapeamento você precisa configurar.

### Como funciona

1. Um cliente chama um método. Se a validação de requisição estiver ativada, parâmetros de requisição inválidos ou um corpo de requisição inválido geram uma resposta padrão 400 antes que o backend seja chamado.
2. A requisição de integração envia a chamada ao backend: como está para tipos proxy, ou por meio de templates de mapeamento para tipos personalizados AWS e HTTP.
3. O backend tem até o timeout de integração para responder (29 segundos por padrão).
4. O API Gateway retorna a resposta. Com o CORS configurado em uma HTTP API, o API Gateway também responde automaticamente a requisições preflight OPTIONS.
5. Monitore `Latency`, o tempo total da requisição à resposta, junto com `IntegrationLatency`, a parcela desse tempo gasta pelo backend. Com o cache ativado, a estatística `Average` de `CacheHitCount` e `CacheMissCount` informa as taxas de acerto e falha de cache.
6. Para acompanhar uma requisição específica, ative os logs de execução para ver as etapas de processamento e os logs de acesso para saber quem chamou e como. Cada um é habilitado separadamente.

| Tipo de integração | Backend | Mapeamentos |
|---|---|---|
| AWS_PROXY | Função Lambda | Nenhum |
| AWS | Ação de serviço AWS ou Lambda custom | Requisição e resposta |
| HTTP_PROXY | Endpoint HTTP | Nenhum |
| HTTP | Endpoint HTTP | Requisição e resposta |

### Dicas para a prova

- Se a questão mencionar que uma REST API retorna 403, pense em falha de autorização ou bloqueio pelo AWS WAF, pois ambos os tipos de resposta de gateway têm esse status como padrão.
- Se a questão pedir para comparar volume de requisições e erros, pense em `Count`, `4XXError` e `5XXError`, pois medem requisições e erros de cliente ou servidor.
- Se a questão mencionar chamar o Lambda com o mínimo de configuração, pense em integração proxy do Lambda.
- Se a questão mencionar rejeitar entradas inválidas antes de chegarem ao backend, pense em validação de requisição.
- Se um navegador falhar em uma requisição preflight de uma HTTP API, configure o CORS para que o API Gateway responda automaticamente às requisições OPTIONS.
- Se a questão mencionar que `Latency` está alta, mas `IntegrationLatency` está baixa, pense em tempo gasto no próprio API Gateway em vez do backend, porque `Latency` inclui o tempo da integração mais o trabalho do próprio gateway.
- Se a questão mencionar medir a eficácia do cache de uma API, pense em `CacheHitCount` e `CacheMissCount`, pois suas médias (`Average`) fornecem as taxas de acerto e falha de cache.
- Se a questão mencionar descobrir por que o API Gateway falhou ou atingiu timeout em uma requisição, pense em logs de execução, pois eles rastreiam cada etapa do processamento.

### Para lembrar

- `BAD_REQUEST_PARAMETERS` e `BAD_REQUEST_BODY` retornam 400 por padrão.
- `ACCESS_DENIED` e `WAF_FILTERED` retornam 403 por padrão.
- Timeout de integração: 50 ms a 29 segundos; aumente apenas para APIs regionais ou privadas.

> **Pegadinha:** APIs regionais e privadas podem solicitar uma cota maior de timeout de integração, mas APIs edge-optimized não podem.
