---
source: 81301210d121
title: Os 7 Rs da migração
facts:
  seven-rs: As sete estratégias de migração, os 7 Rs, são retire, retain, rehost, relocate, repurchase, replatform e refactor ou re-architect.
  rehost: Rehost, também chamado de lift and shift, move uma aplicação para a AWS sem alterá-la.
  replatform: Replatform, também chamado de lift, tinker and shift, move uma aplicação adicionando alguma otimização, como migrar um banco de dados SQL Server para o Amazon RDS for SQL Server.
  refactor-cost: Refactor é a estratégia de migração mais complexa e cara; para grandes migrações, a AWS recomenda fazer rehost, relocate ou replatform primeiro e modernizar depois.
  rehost-issues: Um problema de plataforma já existente em uma aplicação pode permanecer após uma migração por rehost.
cards:
  cloud-adoption-042:
    q: Fazer rehost de uma aplicação resolve automaticamente um problema de plataforma existente?
    a: Não. O rehost move a aplicação sem alterações de código ou arquitetura, portanto o problema pode permanecer.
  cloud-adoption-010:
    q: Quais são os 7 Rs da migração para a AWS?
    a: Retire, retain, rehost, relocate, repurchase, replatform e refactor (re-architect).
  cloud-adoption-011:
    q: Uma empresa move seus servidores para o Amazon EC2 exatamente como estão, sem alterações de código. Qual estratégia de migração é essa?
    a: Rehost (lift and shift).
  cloud-adoption-012:
    q: Uma empresa move seu banco de dados SQL Server autogerenciado para o Amazon RDS for SQL Server durante a migração. Qual estratégia de migração é essa?
    a: Replatform (lift, tinker and shift). Ela adiciona uma otimização, um banco de dados gerenciado, sem reescrever a aplicação.
  cloud-adoption-018:
    q: Para uma migração de grande porte, uma empresa deve refatorar todas as aplicações enquanto as move para a AWS?
    a: Não. Refactor é a estratégia mais complexa e cara. A AWS recomenda fazer rehost, relocate ou replatform primeiro e modernizar após a migração.
---
Uma estratégia de migração define como uma carga de trabalho é movida para a AWS. A AWS define sete estratégias, os 7 Rs, para escolher como migrar ou tratar uma carga de trabalho.

### Como funciona

1. Escolha um dos 7 Rs para cada carga de trabalho.
2. Para uma migração de grande porte, considere fazer rehost, relocate ou replatform primeiro e modernizar depois.

| Estratégia | Também chamada de | O que acontece |
|---|---|---|
| Rehost | Lift and shift | Move sem alterações |
| Replatform | Lift, tinker and shift | Move com alguma otimização, como um banco gerenciado |

### Dicas para a prova

- Se a questão mencionar que uma aplicação tem um problema de plataforma existente, lembre-se de que o rehost pode mantê-lo, pois a aplicação é movida sem alterações.
- Se a questão mencionar mover uma aplicação sem alterações, pense em rehost.
- Se a questão mencionar mover um banco de dados SQL Server para o Amazon RDS for SQL Server, pense em replatform, pois a migração adiciona uma otimização.
- Se a questão mencionar modernizar durante uma grande migração, considere rehost, relocate ou replatform primeiro, pois refactor é a estratégia mais complexa e cara.

### Para lembrar

- Sete estratégias: retire, retain, rehost, relocate, repurchase, replatform, refactor.
- Refactor é a mais complexa e cara.
- Para uma grande migração, faça rehost, relocate ou replatform primeiro; a modernização pode vir depois.

> **Pegadinha:** O rehost move uma aplicação sem alterações. O replatform adiciona alguma otimização durante a migração.
