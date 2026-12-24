---
source: 5a93244cb139
title: Planejamento e acompanhamento de migração
facts:
  hub: O AWS Migration Hub fornece um único local para descobrir servidores, planejar migrações e acompanhar o status da migração de cada aplicação, independentemente da ferramenta de migração utilizada.
  hub-closed: O AWS Migration Hub foi encerrado para novos clientes em 7 de novembro de 2025; o AWS Transform oferece recursos semelhantes.
  dms-tracking: O AWS Migration Hub recebe atualizações de status de migração do AWS Application Migration Service e do AWS Database Migration Service.
  evaluator: O Migration Evaluator cria um caso de negócios baseado em dados para a AWS, descobre instâncias on-premises superprovisionadas e compara opções de BYOL com License Included.
  migration-retire: O AWS Migration Hub e o AWS Application Discovery Service serão descontinuados em 31 de março de 2027; a AWS orienta a migração para o AWS Transform.
cards:
  cloud-adoption-030:
    q: Como o Migration Evaluator ajuda uma empresa a dimensionar cargas de trabalho antes de migrar para a AWS?
    a: Ele descobre instâncias on-premises superprovisionadas e cria um caso de negócios baseado em dados para a AWS.
  cloud-adoption-024:
    q: O AWS Migration Hub copia servidores para a AWS por conta própria?
    a: Não. Ele descobre, planeja e acompanha migrações; ferramentas como o AWS Application Migration Service e o AWS DMS realizam a movimentação.
  cloud-adoption-021:
    q: Qual serviço da AWS oferece um único local para acompanhar o status de migração de cada aplicação entre diferentes ferramentas de migração?
    a: AWS Migration Hub. Ele foi encerrado para novos clientes em 7 de novembro de 2025 e **será descontinuado em 31 de março de 2027**; migre para o AWS Transform.
  cloud-adoption-022:
    q: Uma empresa precisa de um caso de negócios comparando seus custos atuais on-premises com a AWS antes de decidir migrar. Qual oferta da AWS ajuda?
    a: Migration Evaluator. Ele identifica servidores superprovisionados e compara opções de licenciamento.
  cloud-adoption-031:
    q: Quais opções de licenciamento o Migration Evaluator pode comparar em um caso de negócios da AWS?
    a: Opções Bring Your Own License e License Included.
---
As ferramentas de planejamento de migração ajudam uma empresa a construir um caso de negócios para a AWS e acompanhar migrações de aplicações. O Migration Evaluator dá suporte ao caso de negócios, enquanto o AWS Migration Hub oferece um único local para planejar e acompanhar migrações.

### Como funciona

1. **Construa o caso:** O Migration Evaluator identifica instâncias on-premises superprovisionadas e compara opções de bring your own license (BYOL) com License Included.
2. **Planeje e acompanhe:** O Migration Hub descobre servidores, ajuda a planejar migrações e mostra o status de migração de cada aplicação entre ferramentas. Ele recebe atualizações do AWS Application Migration Service e do AWS Database Migration Service.

### Dicas para a prova

- Se a questão mencionar iniciar um novo acompanhamento de migração, pense em AWS Transform, pois o Migration Hub será descontinuado em 31 de março de 2027.
- Se a questão pedir um caso de negócios baseado em dados para a AWS, pense em Migration Evaluator, pois ele identifica instâncias superprovisionadas e compara opções de licenciamento.
- Se a questão pedir um único local para acompanhar migrações de aplicações entre ferramentas, pense em AWS Migration Hub, pois ele recebe atualizações de status de migração de outros serviços.

### Para lembrar

- O Migration Hub foi encerrado para novos clientes em 7 de novembro de 2025. O AWS Transform oferece recursos semelhantes.

> **Pegadinha:** O Migration Hub acompanha o status da migração entre ferramentas; o Migration Evaluator cria o caso de negócios. Escolha a ferramenta que se encaixa na questão.
