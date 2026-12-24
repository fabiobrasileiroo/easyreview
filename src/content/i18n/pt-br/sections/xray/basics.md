---
source: 00ee17446de5
title: Noções básicas do X-Ray
facts:
  tracing: O AWS X-Ray coleta dados sobre as solicitações atendidas por uma aplicação e fornece ferramentas para visualizá-los e filtrá-los, a fim de encontrar problemas e oportunidades de otimização.
  lambda-traces: O AWS Lambda pode enviar rastreamentos de solicitações amostradas para o AWS X-Ray para análise de desempenho e solução de problemas.
cards:
  xray-035:
    q: As solicitações que passam por vários microsserviços estão lentas e a equipe precisa ver qual serviço adiciona o atraso. Qual serviço da AWS se aplica?
    a: AWS X-Ray, que rastreia solicitações entre serviços.
  xray-037:
    q: Como uma equipe pode investigar solicitações lentas do AWS Lambda com o AWS X-Ray?
    a: Habilite o rastreamento do Lambda e use o X-Ray para examinar rastreamentos de solicitações amostradas.
---
O AWS X-Ray rastreia solicitações por uma aplicação para mostrar onde o tempo é gasto e onde ocorrem erros.

### Como funciona

1. Instrumente a aplicação.
2. O X-Ray registra cada solicitação à medida que ela passa pelos serviços.
3. Visualize os rastreamentos para encontrar partes lentas ou com falhas.

### Dicas para a prova

- Se a questão mencionar diagnosticar solicitações lentas do Lambda, pense em rastreamentos do X-Ray, porque o Lambda pode enviar rastreamentos amostrados para análise.
- Se a questão mencionar rastrear solicitações entre microsserviços, pense no X-Ray.

### Para lembrar

- Rastreamento de solicitações.

> **Pegadinha:** O X-Ray rastreia solicitações; o CloudWatch armazena métricas e logs.
