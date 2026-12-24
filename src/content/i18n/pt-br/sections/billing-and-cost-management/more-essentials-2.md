---
source: 3cf57e05f052
title: Alertas de gastos e chargeback
facts:
  cad-what: O AWS Cost Anomaly Detection usa machine learning para detectar e alertar sobre padrões de gastos incomuns, levando em conta a sazonalidade e o crescimento natural para reduzir falsos positivos.
  cad-alerts: O Cost Anomaly Detection envia alertas individualmente ou em relatórios agregados por e-mail ou para um tópico do Amazon SNS, que o Amazon Q Developer in chat applications pode encaminhar para um canal do Slack.
  reservation-budget-alerts: O AWS Budgets pode alertar quando a utilização ou a cobertura de reservas cai abaixo do limite configurado.
  billing-conductor-chargeback: O AWS Billing Conductor fornece dados de custo personalizados para chargeback.
  billing-conductor-invoice: O AWS Billing Conductor não altera a fatura da AWS.
cards:
  billing-and-cost-management-033:
    q: Uma equipe financeira quer receber um alerta quando os gastos diários sobem inesperadamente, sem definir limites fixos para cada serviço. Qual recurso da AWS se aplica?
    a: "**AWS Cost Anomaly Detection**, que aprende padrões de gastos com ML e alerta por e-mail ou SNS."
  billing-and-cost-management-054:
    q: Para um portfólio de reservas da AWS que não atinge o planejado, como o AWS Budgets pode notificar a equipe sobre sua cobertura ou utilização?
    a: Configure um orçamento de reservas com um limite para cobertura ou utilização; o AWS Budgets pode alertar quando a métrica cair abaixo dele.
  billing-and-cost-management-051:
    q: Uma empresa quer dados personalizados de chargeback sem alterar sua fatura da AWS. Qual serviço se aplica?
    a: O AWS Billing Conductor cria dados de chargeback personalizados separadamente da fatura da AWS.
---
A AWS oferece ferramentas para detectar gastos incomuns, monitorar metas de reservas e gerar dados personalizados de chargeback. Cada uma atende a uma necessidade diferente de gerenciamento de custos.

### Como funciona

1. O AWS Cost Anomaly Detection usa machine learning para detectar padrões de gastos incomuns, considerando sazonalidade e crescimento natural para reduzir alertas falsos.
2. Ele envia alertas individuais ou relatórios agregados por e-mail ou para o Amazon SNS. O Amazon Q Developer in chat applications pode encaminhar alertas do SNS para um canal do Slack.
3. Um orçamento de reservas do AWS Budgets alerta quando a utilização ou a cobertura cai abaixo do limite configurado.
4. O AWS Billing Conductor fornece dados de custo personalizados para chargeback sem alterar a fatura da AWS.

### Dicas para a prova

- Se a questão mencionar detectar um padrão de gastos inesperado, pense no AWS Cost Anomaly Detection, pois ele usa machine learning para identificar gastos incomuns.
- Se a questão mencionar alertar quando a cobertura ou utilização de reservas cair abaixo de uma meta, pense em um orçamento de reservas, pois ele monitora o limite configurado.
- Se a questão mencionar criar dados personalizados de chargeback sem alterar a fatura da AWS, pense no AWS Billing Conductor, pois ele fornece dados de custo personalizados separadamente.

### Para lembrar

- Alertas de anomalia podem chegar individualmente ou em relatórios agregados por e-mail ou Amazon SNS.
- Orçamentos de reservas podem alertar sobre cobertura ou utilização.

> **Pegadinha:** Os dados personalizados de chargeback do AWS Billing Conductor não alteram a fatura da AWS.
