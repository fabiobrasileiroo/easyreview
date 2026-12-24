---
source: 7e74829e083f
title: Cost Anomaly Detection e Cost Optimization Hub
facts:
  cad-root-cause: O Cost Anomaly Detection classifica as causas raiz de uma anomalia por impacto em dólares por serviço da AWS, conta, Região e tipo de uso, e é executado cerca de três vezes ao dia.
  cad-cost-explorer-delay: O Cost Anomaly Detection avalia os dados do Cost Explorer, que podem ter um atraso de até 24 horas em relação ao uso.
  hub-savings: O Cost Optimization Hub estima a economia usando seus próprios preços e descontos e remove recomendações sobrepostas duplicadas.
  cad-monitor-scope: O AWS Cost Anomaly Detection pode analisar serviços da AWS separadamente ou focar em contas membro selecionadas, tags de alocação de custos ou categorias de custo.
  cad-alert-frequency: As assinaturas do AWS Cost Anomaly Detection enviam alertas individuais por meio de um tópico do SNS ou resumos diários e semanais por e-mail.
  hub-delegated-admin: A conta de gerenciamento pode designar uma conta membro como administrador delegado do Cost Optimization Hub, permitindo que essa conta trabalhe com as recomendações da organização.
  hub-admin-limit: O administrador delegado do Cost Optimization Hub não pode habilitar nem desabilitar a participação da conta de gerenciamento.
cards:
  billing-and-cost-management-060:
    q: Uma equipe financeira deseja receber cada alerta do AWS Cost Anomaly Detection assim que ele for detectado, enquanto os gerentes querem um resumo semanal. Quais frequências e canais de assinatura devem escolher?
    a: Use alertas individuais com um tópico do Amazon SNS para cada anomalia detectada e resumos semanais por e-mail para os gerentes.
  billing-and-cost-management-035:
    q: Após um alerta de anomalia, como o AWS Cost Anomaly Detection ajuda a encontrar a causa?
    a: Ele classifica as causas raiz por impacto em dólares por serviço, conta, Região e tipo de uso.
  billing-and-cost-management-058:
    q: Por que o AWS Cost Anomaly Detection pode levar até 24 horas para alertar após um pico repentino de gastos?
    a: |-
      Ele depende dos dados do Cost Explorer, que podem atrasar até 24 horas.
      Após o processamento, a detecção de anomalias é executada cerca de três vezes ao dia.
  billing-and-cost-management-059:
    q: O AWS Cost Anomaly Detection deve focar em uma equipe de negócios identificada por uma tag de alocação de custos. Qual escopo de monitoramento é adequado?
    a: Escolha um escopo de tag de alocação de custos. As outras opções analisam serviços da AWS separadamente, contas membro selecionadas ou categorias de custo.
  billing-and-cost-management-124:
    q: Uma equipe de FinOps precisa visualizar recomendações de economia da AWS para toda a organização, mas não pode usar a conta de gerenciamento. O que deve ser configurado?
    a: |-
      Registre a conta da equipe como administrador delegado do Cost Optimization Hub.
      Uma organização tem um administrador delegado por vez para esse serviço.
---
O AWS Cost Anomaly Detection ajuda a investigar gastos incomuns. O Cost Optimization Hub estima a economia das recomendações usando seus preços e descontos.

### Como funciona

1. Escolha um escopo de monitor do Cost Anomaly Detection: serviços da AWS analisados separadamente, contas membro selecionadas, tags de alocação de custos ou categorias de custo.
2. O Cost Anomaly Detection avalia os dados do Cost Explorer e é executado cerca de três vezes ao dia.
3. Analise as causas raiz classificadas por impacto em dólares por serviço, conta, Região e tipo de uso.
4. O Cost Optimization Hub estima a economia com seus preços e descontos e remove economias duplicadas de recomendações sobrepostas.

### Dicas para a prova

- Se a questão mencionar enviar cada alerta de anomalia de custo prontamente e também fornecer resumos, pense em alertas individuais do SNS e resumos diários ou semanais por e-mail, porque as assinaturas oferecem essas frequências e canais.
- Se a questão mencionar investigar a causa de uma anomalia, pense no Cost Anomaly Detection, porque ele classifica as causas raiz por impacto em dólares.
- Se a questão mencionar que alertas de gastos inesperados podem levar até um dia para disparar, pense no Cost Anomaly Detection, porque os dados do Cost Explorer podem atrasar até 24 horas em relação ao uso.
- Se a questão mencionar monitorar uma equipe identificada por uma tag de alocação de custos, pense em um escopo de tag do Cost Anomaly Detection, porque um monitor pode focar em tags selecionadas.
- Se a questão mencionar recomendações de economia sobrepostas, pense no Cost Optimization Hub, porque ele remove duplicidades.
- Se a questão mencionar recomendações de economia para toda a organização sem acesso à conta de gerenciamento, pense em um administrador delegado do Cost Optimization Hub.

### Para lembrar

- O Anomaly Detection é executado cerca de três vezes ao dia; os dados do Cost Explorer podem atrasar até 24 horas em relação ao uso.
- O Cost Optimization Hub usa seus preços e descontos para estimar a economia.
- O Cost Optimization Hub permite um administrador delegado por organização.

> **Pegadinha:** O Cost Anomaly Detection depende dos dados do Cost Explorer, portanto um pico de gastos pode não aparecer imediatamente.
