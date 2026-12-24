---
source: f16699951c62
title: Princípios de design, custo e recuperação
facts:
  game-days: Game days simulam eventos em produção em um cronograma regular para encontrar melhorias e desenvolver experiência no tratamento de eventos.
  general-principles: "Os princípios gerais de design são: parar de adivinhar necessidades de capacidade, testar sistemas em escala de produção, automatizar pensando em experimentação arquitetural, considerar arquiteturas evolutivas, orientar arquiteturas usando dados e melhorar por meio de game days."
  loose-coupling: O pilar de confiabilidade recomenda dependências fracamente acopladas, como filas, streams e fluxos de trabalho, idealmente assíncronas; uma carga de trabalho monolítica é um antipadrão.
  reliability-principles: "Princípios de design do pilar de confiabilidade: recuperar-se automaticamente de falhas, testar procedimentos de recuperação, escalar horizontalmente para aumentar a disponibilidade agregada da carga de trabalho, parar de adivinhar capacidade e gerenciar alterações por meio de automação."
  reliability: Confiabilidade significa que uma carga de trabalho faz o que deve fazer, de forma correta e consistente, sempre que esperado, e abrange operá-la e testá-la ao longo de todo o seu ciclo de vida.
  replace-failed-resource: Um componente sem estado com falha pode ser substituído em vez de reparado como parte das práticas de confiabilidade do Well-Architected.
  soa-microservices: "A arquitetura orientada a serviços divide uma carga de trabalho em serviços que correspondem a funções de negócio. Os microsserviços são mais granulares: cada um é dono de uma única capacidade e de seus dados."
cards:
  well-architected-008:
    q: Qual princípio geral de design do AWS Well-Architected recomenda simular eventos de produção regularmente para encontrar pontos fracos?
    a: Melhorar por meio de game days.
  well-architected-017:
    q: Uma aplicação monolítica falha completamente quando um componente falha. Qual recomendação do Well-Architected resolve isso?
    a: Dependências fracamente acopladas (pilar de confiabilidade), por exemplo, com filas do Amazon SQS entre os componentes.
  well-architected-019:
    q: Uma empresa executa seu banco de dados Amazon RDS em várias Zonas de Disponibilidade para que ele faça failover automaticamente. Qual pilar do Well-Architected isso atende?
    a: "Confiabilidade: recuperar-se automaticamente de falhas e remover pontos únicos de falha."
  well-architected-025:
    q: Qual pilar do AWS Well-Architected recomenda escalar horizontalmente para melhorar a disponibilidade da carga de trabalho?
    a: O pilar de confiabilidade recomenda o escalonamento horizontal para aumentar a disponibilidade.
  well-architected-029:
    q: Como uma carga de trabalho do AWS Well-Architected pode recuperar um componente sem estado com falha?
    a: Substituir o componente em vez de repará-lo no local.
  well-architected-034:
    q: Como os microsserviços diferem de uma arquitetura orientada a serviços no AWS Well-Architected Framework?
    a: |-
      Os microsserviços são mais granulares.
      Cada um é dono de uma única capacidade e de seus dados, enquanto os serviços SOA correspondem a funções de negócio inteiras.
---
Esta seção aborda os princípios gerais de design do AWS Well-Architected Framework e os hábitos do pilar de confiabilidade para sobreviver a falhas. A ideia: um bom design evita suposições, testa com frequência e trata falhas como algo normal.

### Como funciona

1. Aplique os princípios gerais de design: parar de adivinhar necessidades de capacidade, testar sistemas em escala de produção, automatizar pensando em experimentação, considerar arquiteturas evolutivas, orientar arquiteturas usando dados e melhorar por meio de game days.
2. Realize game days: simule eventos em produção em um cronograma regular para encontrar melhorias e desenvolver experiência no tratamento de eventos.
3. Para confiabilidade, use dependências fracamente acopladas, como filas, streams e fluxos de trabalho, idealmente assíncronas. Uma carga de trabalho monolítica é um antipadrão.
4. Siga os princípios de design de confiabilidade: recuperar-se automaticamente de falhas, testar procedimentos de recuperação, escalar horizontalmente para aumentar a disponibilidade agregada da carga de trabalho, parar de adivinhar capacidade e gerenciar alterações por meio de automação.
5. Quando um componente sem estado falhar, substitua-o em vez de repará-lo.

Confiabilidade significa que uma carga de trabalho faz o que deve fazer, de forma correta e consistente, sempre que esperado, e abrange operá-la e testá-la ao longo de todo o seu ciclo de vida.

### Dicas para a prova

- Se a questão mencionar simular eventos de produção regularmente para encontrar pontos fracos, pense em game days, pois esse é um princípio geral de design.
- Se a questão mencionar que um componente com falha derruba um monólito, pense em dependências fracamente acopladas no pilar de confiabilidade, pois o pilar as recomenda e trata um monólito como antipadrão.
- Se a questão mencionar failover automático ou recuperação automática, pense em confiabilidade, pois ela se recupera automaticamente de falhas.
- Se a questão mencionar escalar horizontalmente para disponibilidade, pense em confiabilidade, pois seus princípios de design recomendam escalonamento horizontal para disponibilidade agregada.
- Se a questão mencionar que um componente sem estado falhou, pense em substituí-lo, pois as práticas de confiabilidade permitem a substituição em vez do reparo.

### Para lembrar

- Seis princípios gerais de design; o último é melhorar por meio de game days.
- A confiabilidade favorece acoplamento fraco, idealmente assíncrono.
- Princípios de confiabilidade: recuperar automaticamente, testar recuperação, escalar horizontalmente, parar de adivinhar capacidade, automatizar alterações.
- Substitua um componente sem estado com falha em vez de repará-lo.

> **Pegadinha:** Confiabilidade não se trata apenas de recuperar-se de falhas. Ela também inclui testar os procedimentos de recuperação.
