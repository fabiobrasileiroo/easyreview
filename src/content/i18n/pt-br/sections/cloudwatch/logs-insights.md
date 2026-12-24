---
source: 8aa908e1b0b9
title: Logs Insights
facts:
  insights-purpose: O CloudWatch Logs Insights pesquisa e analisa interativamente eventos de log armazenados no CloudWatch.
  insights-fields: O Logs Insights descobre campos automaticamente em logs de serviços da AWS compatíveis e em logs de aplicação em JSON.
  insights-cost: As cobranças do Logs Insights dependem do volume de dados verificado, independentemente da linguagem de consulta.
  insights-index: Índices de campo podem reduzir o volume verificado e melhorar o desempenho da consulta.
  insights-ql: A linguagem Logs Insights QL encadeia comandos com pipes, como fields, filter, stats e sort, para selecionar, restringir, agregar e ordenar eventos.
  insights-dashboard: Os resultados de consultas do Logs Insights podem ser adicionados a um painel do CloudWatch.
  insights-scheduled: As consultas agendadas do CloudWatch executam consultas de logs em um cronograma e podem entregar os resultados para o Amazon S3.
  filter-history: Um filtro de métrica recém-criado não processa eventos históricos.
  contributor-insights: As regras do CloudWatch Contributor Insights analisam eventos de log estruturados e classificam os contribuidores por um campo, como a instância ou o IP que gera erros; use regras de exemplo da AWS ou defina regras e filtros personalizados.
  insight-metric: A função INSIGHT_RULE_METRIC da matemática de métricas transforma uma regra do Contributor Insights em uma métrica, permitindo disparar um alarme, por exemplo, quando a participação do principal contribuidor no total estiver muito alta.
  log-anomaly-detection: O CloudWatch Logs pode aprender padrões normais de log e sinalizar desvios com um detector contínuo de anomalias de log ou com uma consulta sob demanda de detecção de anomalias do Logs Insights.
  insights-count-by-field: O stats count da Logs Insights QL pode agrupar contagens de eventos por um campo selecionado.
  insights-opensearch-sql: O CloudWatch Logs Insights oferece suporte a consultas OpenSearch SQL no CloudWatch Logs.
cards:
  cloudwatch-014:
    q: Uma equipe quer a contagem de erros nos logs do CloudWatch da semana passada. Um filtro de métrica recém-criado contará esses eventos armazenados?
    a: Não. Consulte os eventos armazenados com o Logs Insights. Os filtros de métrica começam a publicar apenas para eventos após a criação do filtro.
  cloudwatch-069:
    q: As investigações no CloudWatch Logs Insights estão verificando dados demais. O que pode reduzir o volume verificado?
    a: Crie índices de campo para campos consultados com frequência e limite os grupos e o intervalo de tempo investigados. Os índices permitem que o Logs Insights ignore dados irrelevantes.
  cloudwatch-093:
    q: Uma equipe precisa que uma consulta do CloudWatch Logs Insights seja executada regularmente e salve os resultados no Amazon S3. Qual recurso é adequado?
    a: Use uma consulta agendada com um destino no S3.
  cloudwatch-115:
    q: Uma equipe precisa descobrir qual instância EC2 produz mais linhas de log de erro e gerar um alarme quando uma instância causar mais da metade delas. O que é adequado?
    a: Uma regra do CloudWatch Contributor Insights nos logs, além de um alarme em INSIGHT_RULE_METRIC comparando o principal contribuidor com o total.
  cloudwatch-130:
    q: Uma equipe quer que o CloudWatch Logs encontre padrões incomuns de log sem escrever uma regra para cada erro. Qual recurso é adequado?
    a: Detecção de anomalias de logs. Use um detector para monitoramento contínuo ou uma consulta de detecção de anomalias do Logs Insights para uma investigação.
  cloudwatch-146:
    q: Uma equipe precisa que o Amazon CloudWatch classifique os endereços IP de clientes que geram erros. É necessário escrever toda regra do Contributor Insights do zero?
    a: Não. Use uma regra de exemplo da AWS quando aplicável ou defina uma regra personalizada usando os campos de log e filtros relevantes.
---
O CloudWatch Logs Insights pesquisa eventos de log armazenados para responder a perguntas sobre comportamentos passados. Use-o quando a evidência já estiver nos logs e um filtro de métrica recém-criado começaria tarde demais.

### Como funciona

1. Escolha os grupos de logs e o intervalo de tempo para a investigação.
2. Selecione uma linguagem de consulta para especificar como selecionar e combinar registros.
3. Com a Logs Insights QL, use `fields` para selecionar campos, `filter` para restringir eventos, `stats` para calcular agregações e `sort` para ordenar os resultados. Pipes passam os resultados entre os comandos.
4. Use campos descobertos automaticamente em logs compatíveis e JSON. Índices de campo, estruturas de busca para campos selecionados, podem reduzir a quantidade de dados que uma consulta verifica.
5. Inspecione os resultados ou adicione uma consulta a um painel para visualização recorrente.
6. Use uma consulta agendada para executar análises de log regularmente e entregar os resultados a um destino como o Amazon S3.
7. Para padrões de log inesperados, use a detecção de anomalias de logs. Um detector monitora continuamente; uma consulta de detecção de anomalias do Logs Insights analisa logs sob demanda.
8. Para classificar origens, como endereços IP que geram erros, use o Contributor Insights. Escolha uma regra de exemplo da AWS ou defina você mesmo os campos de contribuidor e os filtros.

### Dicas para a prova

- Se a questão mencionar contar eventos de log por um campo, pense em stats com count, porque o Logs Insights agrupa os resultados.
- Se a questão mencionar consultar o CloudWatch Logs usando SQL, pense em OpenSearch SQL no Logs Insights, porque é uma linguagem de consulta compatível.
- Se a questão mencionar identificar os endereços IP que geram mais erros, pense no Contributor Insights, porque suas regras classificam contribuidores a partir de logs estruturados.
- Se a questão mencionar contar erros já registrados na semana passada, pense no Logs Insights, porque ele consulta eventos armazenados.
- Se a questão mencionar investigar detalhes de solicitações e agregar falhas, pense em filtragem de consulta e estatísticas, porque elas operam sobre os registros de log selecionados.
- Se a questão mencionar reduzir o volume verificado de consultas recorrentes, pense em índices de campo e em um intervalo de tempo focado, porque as cobranças dependem dos dados verificados.
- Se a questão mencionar executar uma consulta de log regularmente e salvar seus resultados no S3, pense em consultas agendadas, porque elas automatizam a execução e a entrega.

### Para lembrar

- O Contributor Insights oferece regras de exemplo da AWS e regras personalizadas para análise de logs.
- Índices de campo podem reduzir o volume verificado pela consulta.

> **Pegadinha:** Um filtro de métrica não conta os eventos armazenados de ontem quando criado hoje. Use uma consulta histórica.
