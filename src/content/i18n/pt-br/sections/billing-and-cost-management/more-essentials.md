---
source: eeafda7ab05c
title: Ações e cobertura de orçamento
facts:
  actions: Um orçamento pode acionar uma ação ao atingir um limite, por exemplo aplicando uma política IAM personalizada que nega o provisionamento de mais recursos em uma conta.
  purpose: O AWS Budgets acompanha e toma ações sobre custos e uso da AWS, e pode monitorar a utilização e a cobertura de Reserved Instances e Savings Plans.
  notifications: As notificações de orçamento podem ser enviadas por e-mail e tópicos do Amazon SNS, por exemplo quando a utilização de RI ou Savings Plans cai abaixo de 80% em um dia.
  coverage-budgets: O AWS Budgets pode acompanhar a cobertura de Reserved Instances e Savings Plans, além da utilização, e alertar quando a cobertura cair abaixo de um limite.
  budget-templates: "Os modelos do AWS Budgets criam um orçamento em uma única etapa: um orçamento de gasto zero notifica quando o gasto excede os limites do AWS Free Tier, e um orçamento de custo mensal notifica sobre gastos reais ou previstos acima do valor."
cards:
  billing-and-cost-management-002:
    q: Uma equipe quer que a AWS impeça as pessoas de iniciar novos recursos em uma conta assim que ela atingir seu orçamento. O que pode fazer isso?
    a: Uma ação do AWS Budgets que aplica uma política IAM personalizada negando novos provisionamentos ao atingir o limite.
  billing-and-cost-management-003:
    q: Qual serviço da AWS alerta quando a utilização de Reserved Instances ou Savings Plans cai abaixo de uma meta?
    a: O AWS Budgets, com um orçamento de utilização ou cobertura notificando por e-mail ou Amazon SNS.
  billing-and-cost-management-038:
    q: Qual recurso do AWS Budgets pode alertar quando a cobertura de Compute Savings Plans cai abaixo de um limite?
    a: Um orçamento de cobertura de Savings Plans do AWS Budgets com um limite de cobertura e notificações. Um orçamento de utilização acompanha o problema oposto, o compromisso não utilizado.
  billing-and-cost-management-040:
    q: Um novo aprendiz quer receber um e-mail assim que a conta gastar qualquer valor além do Free Tier. Qual é a configuração mais rápida?
    a: O modelo de orçamento de gasto zero (zero spend budget) no AWS Budgets.
---
O AWS Budgets pode monitorar a cobertura e a utilização de Reserved Instances e Savings Plans, enviar notificações e acionar ações ao atingir um limite de orçamento. Essas opções ajudam uma equipe a acompanhar seus compromissos e responder aos custos.

### Como funciona

1. Escolha um orçamento de cobertura ou utilização de Reserved Instances ou Savings Plans e defina um limite.
2. Configure notificações por e-mail ou Amazon SNS. Uma notificação de utilização pode alertar quando a utilização cair abaixo de uma meta.
3. Para uma ação de orçamento, configure uma política IAM personalizada que negue o provisionamento de mais recursos quando o limite for atingido.
4. Para uma configuração rápida, use o modelo de gasto zero para ser notificado quando os gastos excederem os limites do AWS Free Tier.

### Dicas para a prova

- Se a questão mencionar impedir o provisionamento de novos recursos ao atingir um limite de orçamento, pense em uma ação do AWS Budgets, porque ela pode aplicar uma política IAM personalizada.
- Se a questão mencionar notificar quando a utilização de Reserved Instances ou Savings Plans cair abaixo de uma meta, pense em um orçamento de utilização, porque ele pode enviar notificações por e-mail ou Amazon SNS.
- Se a questão mencionar alertar quando a cobertura de Savings Plans cair abaixo de uma meta, pense em um orçamento de cobertura, porque ele acompanha a cobertura em relação a um limite.
- Se a questão mencionar ser notificado sobre gastos além dos limites do AWS Free Tier com configuração rápida, pense no modelo de orçamento de gasto zero, porque ele cria um orçamento em uma única etapa.

### Para lembrar

- Uma notificação de utilização pode usar uma meta como 80% em um dia.
- O modelo de gasto zero notifica após o gasto exceder os limites do AWS Free Tier.

> **Pegadinha:** Cobertura e utilização são medidas diferentes. Um orçamento de cobertura alerta quando a cobertura cai abaixo do limite; um orçamento de utilização alerta quando a utilização cai abaixo da meta.
