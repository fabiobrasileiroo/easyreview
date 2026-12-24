---
source: 5fc70709a2a8
title: Conceitos básicos do S3 Lifecycle
facts:
  lifecycle-actions: As regras do S3 Lifecycle movem objetos para classes de armazenamento mais econômicas após um tempo definido (ações de transição) e os excluem quando expiram (ações de expiração).
  transition-cost: As transições do S3 Lifecycle podem gerar cobranças por solicitação quando os objetos são movidos para outra classe de armazenamento.
  age-from-creation: O S3 Lifecycle conta os dias de uma regra de transição ou expiração a partir da criação do objeto, e não da última leitura.
cards:
  s3-172:
    q: Logs no S3 são lidos por 30 dias, mantidos por um ano e depois excluídos. Como reduzir custos automaticamente?
    a: "Com uma regra do S3 Lifecycle: fazer transição para uma classe mais econômica após 30 dias, arquivar depois e expirar após um ano."
  s3-220:
    q: Uma transição do Amazon S3 Lifecycle pode gerar cobrança?
    a: Sim. Solicitações de transição podem ter cobranças por solicitação.
  s3-396:
    q: Uma regra do Amazon S3 Lifecycle move objetos para uma classe mais fria após 30 dias. Um objeto é lido todos os dias. Ele permanece no S3 Standard?
    a: Não. A regra conta os dias desde a criação do objeto, portanto as leituras não a adiam. Use o S3 Intelligent-Tiering quando o acesso dever definir a camada.
---
As regras do S3 Lifecycle gerenciam objetos ao longo do tempo, movendo-os para um armazenamento mais econômico e excluindo-os quando não são mais necessários.

### Como funciona

1. Crie uma regra para um bucket ou um prefixo.
2. As ações de transição movem objetos para classes mais econômicas após um número de dias.
3. As ações de expiração excluem objetos ao final de sua retenção.

### Dicas para a prova

- Se a questão mencionar estimar a economia do lifecycle, pense em cobranças de solicitação de transição, pois mover objetos pode gerar uma tarifa por solicitação.
- Se a questão mencionar mover dados antigos para um armazenamento mais econômico ou excluí-los automaticamente, pense em S3 Lifecycle.
- Se a questão mencionar mover objetos que ninguém leu por algum tempo, pense em S3 Intelligent-Tiering, pois uma regra do Lifecycle conta os dias desde a criação.

### Para lembrar

- Transições e expirações, por dias desde a criação do objeto.

> **Pegadinha:** As regras de Lifecycle agem com base na idade do objeto; elas não monitoram padrões de acesso. Quem faz isso é o S3 Intelligent-Tiering.
