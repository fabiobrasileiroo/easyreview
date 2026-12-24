---
source: 27d8346c9586
title: Previsões de orçamento e uso diário
facts:
  forecast-history: O AWS Budgets requer cerca de cinco semanas de dados de uso para gerar previsões de orçamento.
  budget-forecast-alert: O AWS Budgets pode emitir alertas sobre gastos previstos em relação a um limite escolhido.
  daily-usage-budget: Um orçamento de uso acompanha uma quantidade de uso, como horas de execução, e pode usar um período diário para alertar sobre o uso de um único dia.
cards:
  billing-and-cost-management-057:
    q: Uma equipe quer que o AWS Budgets a avise quando o gasto previsto exceder o orçamento. Qual alerta ela deve escolher?
    a: Um alerta de custo previsto.
  billing-and-cost-management-125:
    q: Uma equipe quer um alerta em qualquer dia em que suas instâncias EC2 rodarem mais horas do que o planejado. Qual configuração do AWS Budgets se encaixa?
    a: |-
      Um orçamento de uso em horas de execução com período diário.
      Um orçamento de custo mensal reagiria ao gasto total do mês, não a um único dia mais longo.
---
As previsões do AWS Budgets exigem histórico de uso, e os orçamentos podem alertar quando o gasto previsto atinge um limite escolhido. Um orçamento também pode acompanhar o uso por dia.

### Como funciona

1. Aguarde cerca de cinco semanas de dados de uso para que o AWS Budgets gere previsões.
2. Configure o AWS Budgets para alertar sobre o gasto previsto em relação a um limite escolhido.

### Dicas para a prova

- Se a questão mencionar que uma conta nova não consegue obter uma previsão de orçamento, pense em histórico de uso, porque o AWS Budgets precisa de cerca de cinco semanas de dados.
- Se a questão mencionar para alertar quando o gasto previsto atingir um limite, pense em um alerta de previsão do AWS Budgets, porque os orçamentos podem alertar sobre gastos previstos.
- Se a questão mencionar para alertar sobre horas de uso por dia, pense em um orçamento de uso diário, porque ele mede uso e não dinheiro.

### Para lembrar

- As previsões do AWS Budgets precisam de cerca de cinco semanas de dados de uso.

> **Pegadinha:** Não espere que o AWS Budgets gere uma previsão sem histórico suficiente. Ele requer cerca de cinco semanas de dados de uso.
