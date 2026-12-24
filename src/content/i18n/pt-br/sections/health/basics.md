---
source: 20442106fa1e
title: Fundamentos do AWS Health
facts:
  health-events: O AWS Health oferece visibilidade contínua do desempenho dos recursos e da disponibilidade dos serviços e contas da AWS, por meio de eventos que explicam como as alterações podem afetar as aplicações.
  account-events: Os eventos específicos da conta do AWS Health dizem respeito a uma conta e aos seus recursos.
  affected-resources: A guia Affected resources lista os IDs ou ARNs dos recursos quando disponíveis.
  service-health: A página de integridade de serviços do AWS Health Dashboard não exige login nem conta da AWS, mostra o histórico de serviços dos últimos 12 meses e possui um feed RSS; a integridade da sua conta exige login.
  all-customers: Todos os clientes da AWS podem usar o AWS Health Dashboard sem custo adicional.
cards:
  health-017:
    q: Um administrador quer saber se um evento de serviço da AWS afeta os próprios recursos da empresa. Onde ele deve verificar?
    a: No AWS Health (no AWS Health Dashboard).
  health-002:
    q: Um evento de manutenção agendada da AWS afeta instâncias específicas. Onde a equipe pode encontrar os recursos afetados?
    a: Abra o evento do AWS Health específico da conta e sua guia Affected resources.
  health-015:
    q: Onde qualquer pessoa, sem uma conta da AWS, pode ver o status e o histórico de 12 meses dos serviços da AWS?
    a: Na página de integridade de serviços do AWS Health Dashboard. A integridade da sua conta exige login.
  health-018:
    q: Um cliente com AWS Basic Support pode usar o AWS Health Dashboard?
    a: Sim. O painel está disponível para todos os clientes da AWS sem custo adicional.
---
O AWS Health informa eventos da AWS, como interrupções e alterações agendadas, que afetam a sua conta.

### Como funciona

1. A AWS publica eventos sobre serviços e recursos.
2. O AWS Health mostra os que afetam a sua conta.
3. Você se planeja para as alterações ou responde aos problemas.

### Dicas para a prova

- Se a questão mencionar que um cliente do Basic Support precisa de informações de integridade dos serviços da AWS, pense em AWS Health Dashboard, pois todos os clientes da AWS podem usá-lo.
- Se a questão mencionar eventos de serviço da AWS que afetam seus recursos, pense em AWS Health.

### Para lembrar

- Eventos sobre serviços e contas.

> **Pegadinha:** O AWS Health mostra eventos do lado da AWS; o CloudWatch monitora as métricas dos seus próprios recursos.
