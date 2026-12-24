---
source: 4100e768a6e4
title: Workspaces, ingestão e PromQL
facts:
  serverless: O AMP gerencia ingestão, armazenamento e consultas de métricas compatíveis com Prometheus sem que o cliente precise operar servidores.
  replication: As métricas em um workspace são replicadas em três Zonas de Disponibilidade na mesma Região.
  retention-default: As métricas do workspace são retidas por 150 dias por padrão e depois excluídas.
  retention-max: A retenção do workspace pode ser configurada em até 1095 dias.
  query: O AMP usa PromQL, a linguagem de consulta do Prometheus, para filtrar e agregar métricas.
  ingest-first: As métricas devem ser ingeridas em um workspace antes que possam ser consultadas ou usadas para alertas.
  grafana: O Amazon Managed Grafana pode usar o AMP como fonte de dados para painéis.
  grafana-login: Os usuários do Managed Grafana fazem login por meio do IAM Identity Center, SAML 2.0 ou ambos, em vez de autenticação de usuário do IAM.
  metric-definition: Uma métrica é uma variável medida como pontos de dados ao longo do tempo.
  zone-definition: Uma Zona de Disponibilidade é um local isolado dentro de uma Região da AWS.
cards:
  managed-prometheus-001:
    q: O que o Amazon Managed Service for Prometheus armazena e quais são suas configurações de replicação e retenção?
    a: Métricas compatíveis com Prometheus, replicadas em três Zonas de Disponibilidade em uma Região. O padrão de retenção é de 150 dias e pode ser configurado em até 1095 dias.
  managed-prometheus-007:
    q: Uma equipe precisa de consultas PromQL para métricas de contêineres sem manter os servidores de armazenamento de métricas. Qual serviço da AWS se encaixa?
    a: Amazon Managed Service for Prometheus. Ele gerencia a ingestão, o armazenamento e as consultas de métricas e oferece suporte a PromQL.
  managed-prometheus-008:
    q: Um workspace do AMP deve reter métricas por dois anos. A equipe precisa exportá-las após 150 dias?
    a: Não. Configure a retenção do workspace acima do padrão de 150 dias, em até 1095 dias.
  managed-prometheus-009:
    q: Uma equipe tem métricas do AMP e precisa de painéis compartilhados com login da força de trabalho. O que ela pode usar?
    a: Amazon Managed Grafana com o AMP como fonte de dados e IAM Identity Center ou SAML 2.0 para login de usuários.
---
O Amazon Managed Service for Prometheus (AMP) armazena e consulta métricas compatíveis com Prometheus sem exigir que você opere servidores de armazenamento. Uma métrica é um valor medido ao longo do tempo; PromQL é a linguagem usada para selecionar e combinar esses valores.

### Como funciona

1. Envie métricas para um workspace, o destino onde o AMP as armazena.
2. O AMP replica os dados em três Zonas de Disponibilidade dentro de uma Região. Uma Zona de Disponibilidade é um local isolado dentro de uma Região.
3. Use PromQL para filtrar e agregar as métricas armazenadas. O Managed Grafana pode consultar o workspace para painéis.
4. Defina o período de retenção, o tempo em que as métricas permanecem armazenadas antes da exclusão automática.

### Dicas para a prova

- Se a questão mencionar manter PromQL e parar de manter servidores de armazenamento de métricas, pense no AMP, pois ele fornece ingestão, armazenamento e consultas gerenciadas compatíveis com Prometheus.
- Se a questão mencionar reter métricas por mais de 150 dias, pense na configuração de retenção do workspace, pois 150 dias é o padrão e não o máximo.
- Se a questão mencionar painéis compartilhados do AMP com login da força de trabalho, pense no Managed Grafana com IAM Identity Center ou SAML, pois a autenticação do painel usa esses provedores de identidade.

### Para lembrar

- Replicação: três Zonas de Disponibilidade na mesma Região.
- Retenção: 150 dias por padrão; máximo de 1095 dias.
- Ingira as métricas antes de consultá-las ou configurar alertas sobre elas.

> **Pegadinha:** Três Zonas de Disponibilidade não significam três Regiões. A replicação do workspace permanece dentro de uma única Região.
