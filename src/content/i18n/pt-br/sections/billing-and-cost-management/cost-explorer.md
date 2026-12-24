---
source: 29d79242a780
title: AWS Cost Explorer
facts:
  purpose: O AWS Cost Explorer visualiza e analisa custos e uso com um gráfico principal, relatórios de custos e uso e relatórios de Reserved Instances.
  history-forecast: O Cost Explorer exibe dados de até os últimos 13 meses e prevê gastos para os próximos 18 meses.
  ri-recommendations: O Cost Explorer recomenda quais Reserved Instances comprar.
  free-ui: A interface de usuário do Cost Explorer é gratuita; cada solicitação paginada da API do Cost Explorer custa 0,01 USD, e o Cost Explorer não pode ser desativado depois de habilitado.
  assistant: O Cost Explorer pode responder a perguntas sobre custos feitas em linguagem simples por meio do AWS assistant, explicando tendências, principais fatores e anomalias.
  rightsizing: As recomendações de rightsizing do Cost Explorer mostram instâncias EC2 subutilizadas entre contas-membro em uma única visualização e sugerem reduzi-las ou encerrá-las.
  sp-recommendations: A AWS fornece recomendações de Savings Plans com base no uso anterior, visíveis na conta de gerenciamento ou em uma conta-membro e por meio da API do Cost Explorer.
  hourly-charge: A granularidade por hora no Cost Explorer é opcional e cobrada diariamente por registro de uso por hora mantido nos últimos 14 dias.
  granularity: O Cost Explorer mostra custos em granularidade mensal ou diária; dados por hora e em nível de recurso são recursos opcionais.
  billing-conductor-pricing: O AWS Billing Conductor aplica preços personalizados para gerar custos pro forma para grupos de faturamento.
  ri-coverage-utilization: O AWS Cost Explorer fornece relatórios de utilização e cobertura de reservas.
  forecast-past-usage: O AWS Cost Explorer prevê o uso futuro da AWS com base no uso anterior.
  ri-usage-lookback: O AWS Cost Explorer baseia as recomendações de compra de reservas no uso On-Demand em um período histórico de análise selecionado.
  spend-anomalies: O AWS Cost Anomaly Detection usa machine learning para alertar sobre padrões de gastos incomuns.
  calculator-estimate: A AWS Pricing Calculator estima o custo de uma configuração planejada da AWS.
cards:
  billing-and-cost-management-065:
    q: Um operador precisa identificar instâncias Amazon EC2 subutilizadas entre contas-membro e decidir quais reduzir ou encerrar. Qual recurso do AWS Cost Explorer ajuda?
    a: Use as recomendações de rightsizing do Cost Explorer. Elas mostram instâncias EC2 subutilizadas entre contas-membro e sugerem redução ou encerramento.
  billing-and-cost-management-005:
    q: Qual ferramenta da AWS ajuda uma empresa a visualizar e analisar seus custos e uso?
    a: O AWS Cost Explorer fornece gráficos e relatórios de custos e uso.
  billing-and-cost-management-006:
    q: Como o AWS Cost Explorer pode ajudar uma equipe a planejar seu orçamento na nuvem?
    a: Ele mostra custos passados e prevê gastos futuros.
  billing-and-cost-management-007:
    q: Como o AWS Cost Explorer pode ajudar uma empresa a escolher Reserved Instances?
    a: Ele recomenda Reserved Instances para compra.
  billing-and-cost-management-008:
    q: Uma empresa paga para usar a interface de usuário do AWS Cost Explorer?
    a: Não. A interface de usuário é gratuita; solicitações de API têm cobrança.
  billing-and-cost-management-009:
    q: Como uma equipe pode perguntar ao AWS Cost Explorer sobre os fatores de uma tendência de gastos?
    a: Use o AWS assistant para fazer perguntas sobre custos em linguagem simples.
  billing-and-cost-management-029:
    q: Como o AWS Cost Explorer pode ajudar a identificar capacidade subutilizada do Amazon EC2?
    a: Suas recomendações de rightsizing mostram instâncias subutilizadas e sugerem reduzi-las ou encerrá-las.
  billing-and-cost-management-030:
    q: Quais informações embasam as recomendações de AWS Savings Plans no Cost Explorer?
    a: O uso anterior embasa as recomendações.
  billing-and-cost-management-045:
    q: Que tipo de informação uma empresa pode analisar com o AWS Cost Explorer?
    a: Custos e uso, incluindo relatórios de Reserved Instances.
  billing-and-cost-management-056:
    q: Onde uma equipe pode revisar a utilização e a cobertura de reservas no AWS Cost Explorer?
    a: Use os relatórios de reservas do Cost Explorer.
---
O AWS Cost Explorer é a ferramenta de análise para custos passados e previstos. Ele exibe gráficos de gastos por serviço, conta, tag ou outras dimensões e ajuda a identificar o que gera custos.

### Como funciona

1. Abra o Cost Explorer no console do Billing and Cost Management; a interface é gratuita.
2. Filtre e agrupe custos por serviço, conta, Região, tag e mais.
3. Analise até 13 meses anteriores ou faça previsões para 18 meses à frente.
4. Consulte relatórios de Reserved Instances e recomendações de compra.

| Ferramenta | Pergunta que responde |
|---|---|
| AWS Cost Explorer | Para onde foi o dinheiro e para onde está indo? |
| AWS Budgets | Estamos prestes a ultrapassar nosso limite? |
| AWS Cost and Usage Reports | Qual é cada item de linha, em detalhes completos? |

### Dicas para a prova

- Se a questão mencionar encontrar gastos incomuns, pense em Cost Anomaly Detection, porque ele detecta padrões nos dados de custo.
- Se a questão mencionar estimar uma configuração planejada, pense em AWS Pricing Calculator, porque ela estima custos antes da implantação.

- Se a questão mencionar estimar economias de reserva com base no uso On-Demand anterior, pense nas recomendações do Cost Explorer, porque elas usam o uso de um período histórico selecionado.
- Se a questão mencionar estimar o uso futuro da AWS a partir do uso passado, pense nas previsões do Cost Explorer, porque elas usam o uso histórico.
- Se a questão mencionar revisar cobertura e utilização de reservas, pense nos relatórios de reservas do Cost Explorer, porque eles mostram ambas as métricas.
- Se a questão mencionar aplicar preços personalizados a um grupo de faturamento, pense em AWS Billing Conductor, porque seus dados de faturamento pro forma usam os preços configurados.
- Se a questão mencionar visualizar, analisar ou entender tendências de custo, pense em AWS Cost Explorer.
- Se a questão mencionar recomendações de compra de Reserved Instances, pense em Cost Explorer.
- Se a questão mencionar instâncias EC2 subutilizadas entre contas, pense nas recomendações de rightsizing do Cost Explorer, porque elas as exibem em uma única visualização.

### Para lembrar

- 13 meses de histórico, 18 meses de previsão.
- Console gratuito; API custa 0,01 USD por solicitação paginada.
- Granularidade: mensal ou diária; dados por hora e em nível de recurso são opcionais.

> **Pegadinha:** O Cost Explorer não pode ser desativado depois de habilitado; isso não é motivo para evitá-lo, pois o console é gratuito.
