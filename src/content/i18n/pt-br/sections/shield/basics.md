---
source: f5aba7517e6f
title: Fundamentos do Shield
facts:
  standard: A AWS oferece proteção automática contra ataques DDoS comuns, como reflexão UDP e SYN floods, sem custo adicional.
  advanced: O AWS Shield Advanced é um serviço gerenciado pago que adiciona proteção contra DDoS para aplicações expostas à internet.
  edge-services: Atender tráfego por meio do Amazon CloudFront e do Amazon Route 53, que operam em locais de borda (edge locations), é uma prática recomendada da AWS para resiliência contra DDoS porque os ataques são absorvidos na borda.
cards:
  shield-015:
    q: Uma aplicação na AWS recebe proteção contra DDoS sem pagar nada a mais?
    a: Sim. Ataques DDoS comuns são cobertos automaticamente sem custo adicional; o Shield Advanced adiciona mais proteção mediante cobrança.
  shield-016:
    q: Quais ataques DDoS comuns a proteção automática do AWS Shield cobre?
    a: Reflexão UDP e SYN floods.
  shield-007:
    q: Uma empresa quer melhorar a resiliência contra DDoS absorvendo o tráfego de ataque nos locais de borda (edge locations) da AWS. Quais serviços deve usar?
    a: Amazon CloudFront e Amazon Route 53. Atender o tráfego por esses serviços de borda ajuda a absorver ataques na borda.
---
O AWS Shield protege aplicações contra ataques de negação de serviço distribuída (DDoS).

### Como funciona

1. Todo cliente da AWS recebe proteção automática contra ataques de rede comuns.
2. O Shield Advanced adiciona proteção gerenciada para recursos escolhidos, mediante cobrança.

### Dicas para a prova

- Se a questão mencionar DDoS, pense em AWS Shield; proteção e suporte adicionais significam Shield Advanced.

### Para lembrar

- Proteção padrão: automática, sem custo adicional.
- Shield Advanced: pago.

> **Pegadinha:** O Shield bloqueia inundações DDoS; o AWS WAF filtra requisições web, como SQL injection.
