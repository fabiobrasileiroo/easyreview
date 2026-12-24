---
source: 4c480bdbf64b
title: Escolhas de estratégia de migração
facts:
  repurchase: Repurchase, também chamado de drop and shop, substitui uma aplicação por uma versão ou produto diferente, como passar de uma licença tradicional para software como serviço (SaaS).
  refactor: Refactor ou re-architect modifica a arquitetura da aplicação para usar recursos nativos de nuvem visando agilidade, desempenho e escalabilidade.
  refactor-cost: Refactor é a estratégia de migração mais complexa e custosa; para migrações em grande escala, a AWS recomenda fazer rehosting, relocating ou replatforming primeiro e modernizar depois.
  retire: Retire desativa ou arquiva uma aplicação que não tem valor de negócio para ser mantida ou movida, o que elimina seu custo de manutenção e hospedagem.
  retain: Retain mantém uma aplicação no ambiente de origem, por exemplo por residência de dados, alto risco, dependências não resolvidas, atualizações recentes ou hardware especializado.
  relocate: Relocate move muitos servidores de uma só vez de uma plataforma on-premises para uma versão em nuvem dessa plataforma sem novo hardware, reescritas ou alterações operacionais, e também pode mover recursos para outra VPC, Região ou conta.
cards:
  cloud-adoption-013:
    q: Uma empresa substitui seu CRM on-premises por um produto CRM em SaaS. Qual estratégia de migração é essa?
    a: Repurchase (drop and shop).
  cloud-adoption-014:
    q: Uma empresa reconstrói um monólito como microsserviços na AWS para escalar e lançar recursos mais rapidamente. Qual estratégia de migração é essa?
    a: Refactor (re-architect). É a estratégia mais complexa e custosa.
  cloud-adoption-015:
    q: Durante uma avaliação de migração, uma empresa encontra uma aplicação que ninguém usa. Qual estratégia de migração se aplica?
    a: Retire. Desativá-la elimina seus custos de manutenção e hospedagem.
  cloud-adoption-016:
    q: Uma aplicação depende de hardware de fábrica que não possui equivalente na nuvem. Qual estratégia de migração se adequa por enquanto?
    a: Retain. Mantenha-a no ambiente de origem até que possa ser migrada.
  cloud-adoption-017:
    q: Uma empresa move centenas de VMs VMware para uma versão em nuvem do VMware sem comprar hardware nem alterar operações. Qual estratégia de migração é essa?
    a: Relocate. Move servidores para uma versão em nuvem da mesma plataforma.
---
As estratégias de migração descrevem o que fazer com uma aplicação ao migrar para a nuvem. A escolha pode ser substituí-la, reprojetá-la, movê-la para uma versão em nuvem da sua plataforma, mantê-la onde está ou desativá-la.

### Como funciona

1. Avalie se a aplicação tem valor de negócio. Se não tiver, desative-a ou arquive-a (Retire). Se ela precisar permanecer no ambiente de origem, mantenha-a (Retain). Retire, Retain
2. Para substituí-la por um produto ou versão diferente, escolha Repurchase. Por exemplo, uma aplicação com licenciamento tradicional pode ser substituída por software como serviço (SaaS).
3. Para mover servidores para uma versão em nuvem da mesma plataforma sem reescrever aplicações nem alterar operações, escolha Relocate.
4. Para alterar a arquitetura da aplicação a fim de usar recursos nativos de nuvem, escolha Refactor.

| Estratégia | O que acontece |
|---|---|
| Retire | Desativar ou arquivar uma aplicação sem valor de negócio |
| Retain | Manter uma aplicação no ambiente de origem |
| Repurchase | Substituir uma aplicação por outro produto ou versão |
| Relocate | Mover servidores para uma versão em nuvem da mesma plataforma |
| Refactor | Alterar a arquitetura para usar recursos nativos de nuvem |

### Dicas para a prova

- Se a questão mencionar substituir uma aplicação on-premises por SaaS, pense em Repurchase, pois um produto diferente assume o lugar dela.
- Se a questão mencionar reprojetar uma aplicação para escalabilidade, pense em Refactor, pois sua arquitetura muda para usar recursos nativos de nuvem.
- Se a questão mencionar que uma aplicação não tem valor de negócio, pense em Retire, pois desativá-la ou arquivá-la elimina custos de manutenção e hospedagem.
- Se a questão mencionar que uma aplicação depende de hardware especializado, pense em Retain, pois ela pode permanecer no ambiente de origem.
- Se a questão mencionar mover servidores para uma versão em nuvem da mesma plataforma sem alterar operações, pense em Relocate, pois preserva as operações existentes.

### Para lembrar

- Repurchase também é chamado de drop and shop; Refactor também é chamado de re-architect.

> **Pegadinha:** Retire e Retain são escolhas diferentes. Retire desativa ou arquiva uma aplicação sem valor de negócio; Retain a mantém no ambiente de origem.
