---
source: 73337ec47ec3
title: Cotas e aumentos
facts:
  purpose: O Service Quotas permite visualizar e gerenciar cotas dos serviços da AWS em um local central.
  definition: Cotas, também chamadas de limites, são os valores máximos para recursos, ações e itens em uma conta da AWS; cada serviço define suas cotas e padrões, que se aplicam a uma conta, a um recurso ou a uma Região.
  increase: Se as cotas padrão não atenderem às necessidades do negócio, o Service Quotas permite solicitar aumentos, que o AWS Support pode aprovar, negar ou aprovar parcialmente.
  adjustable: O console do Service Quotas mostra se cada cota é ajustável.
  support-case: Solicitações de aumento de limite de serviço também podem ser abertas como chamados no AWS Support por todos os clientes, incluindo o Basic Support.
  automatic-management: O Service Quotas Automatic Management monitora o uso de cotas e notifica em 80% e 95% de utilização pelo AWS Health Dashboard, e-mail, Slack ou EventBridge; o modo Notify and Auto-Adjust também solicita aumentos para você, enquanto o Notify Only apenas alerta.
  notification-configuration: As notificações do Service Quotas Automatic Management podem ser configuradas no AWS User Notifications.
  increase-size: Aumentos de cota menores costumam ser aprovados automaticamente. Os maiores vão para o Support e levam tempo para análise, portanto solicite antes de precisar.
cards:
  service-quotas-001:
    q: Uma empresa atinge o número máximo de instâncias EC2 permitido em sua conta. Onde ela consulta o limite e solicita mais?
    a: No Service Quotas, que exibe as cotas de forma centralizada e envia solicitações de aumento.
  service-quotas-002:
    q: O que é uma cota de serviço da AWS?
    a: O valor máximo para um recurso, ação ou item em uma conta da AWS, também chamado de limite. Cada serviço define seus padrões.
  service-quotas-003:
    q: Toda cota de serviço da AWS pode ser aumentada por solicitação?
    a: Não. Apenas cotas ajustáveis podem ser aumentadas; o console do Service Quotas mostra quais são ajustáveis.
  service-quotas-004:
    q: Uma empresa precisa de um plano pago do AWS Support para solicitar aumento de cota de serviço?
    a: Não. Aumentos de cota estão disponíveis para todos os clientes, pelo Service Quotas ou por chamado no Support, mesmo no plano Basic.
  service-quotas-005:
    q: Uma empresa está planejando um ambiente de espera (standby) para uma carga de trabalho na AWS. Por que deve revisar as cotas de serviço?
    a: As cotas definem valores máximos para recursos e ações da AWS. A empresa pode solicitar aumentos se os padrões não atenderem às suas necessidades.
  service-quotas-006:
    q: Qual recurso do Service Quotas monitora o uso de cotas e pode notificar você ou solicitar aumentos automaticamente conforme o uso se aproxima de um limite?
    a: Service Quotas Automatic Management, que monitora o uso de cotas e alerta ou solicita aumentos conforme o modo configurado.
  service-quotas-023:
    q: Uma empresa planeja um lançamento que exige uma cota de serviço da AWS muito maior. Quando ela deve solicitar o aumento?
    a: |-
      Com bastante antecedência antes do lançamento.
      Aumentos grandes são analisados pelo Support e levam tempo. Os pequenos costumam ser aprovados automaticamente.
---
Toda conta da AWS possui cotas, também chamadas de limites, sobre quantos recursos e ações pode usar. Os padrões protegem as contas e a capacidade da AWS; o Service Quotas exibe esses valores e permite solicitar mais.

### Como funciona

1. Abra o Service Quotas e escolha um serviço para ver suas cotas e valores atuais.
2. Verifique se a cota é ajustável.
3. Solicite um aumento; o AWS Support aprova, nega ou aprova parcialmente.

### Dicas para a prova

- Se a questão mencionar alterar as configurações de entrega das notificações do Service Quotas Automatic Management, pense em AWS User Notifications, pois ele gerencia essa configuração.
- Se a questão mencionar que um limite impede a criação de recursos, pense em solicitação de aumento no Service Quotas.
- Se a questão mencionar visualizar todos os limites em um único lugar, pense em Service Quotas.

### Para lembrar

- Cotas são por conta, e muitas são por Região.
- Solicite aumentos grandes com antecedência.
- Aumentos estão disponíveis em todos os planos de suporte, incluindo o Basic.

> **Pegadinha:** Algumas cotas são fixas. Nem todo limite pode ser aumentado, portanto verifique antes a coluna Adjustable.
