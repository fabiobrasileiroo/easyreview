---
source: 66b41e6d7b19
title: Dimensionamento adequado de recursos
facts:
  purpose: O Compute Optimizer analisa métricas de configuração e utilização de recursos para recomendar tamanhos e identificar recursos ociosos.
  opt-in: O Compute Optimizer exige que uma conta faça a adesão (opt-in) antes de analisar os recursos.
  organization: Uma conta de gerenciamento da organização pode habilitar a adesão para todas as contas-membro, incluindo novos membros adicionados posteriormente.
  supported: O Compute Optimizer abrange computação (EC2, grupos do Auto Scaling, Lambda, serviços Fargate), volumes EBS, NAT gateways, bancos de dados e caches (RDS, Aurora, DynamoDB, DocumentDB, ElastiCache, MemoryDB), WorkSpaces, SageMaker e licenças de software comercial.
  lookback: O período retrospectivo padrão da análise é de 14 dias; as métricas avançadas de infraestrutura pagas estendem esse período para 93 dias em recursos selecionados.
  lookback-options: As preferências de dimensionamento oferecem períodos retrospectivos de 14 dias e 32 dias sem custo adicional e uma opção paga de 93 dias.
  delay: Depois que métricas suficientes estão disponíveis, a análise pode levar até 24 horas.
  graphs: O Compute Optimizer fornece gráficos de utilização recente e projetada para ajudar a avaliar os trade-offs das recomendações.
  preferences: As preferências de dimensionamento podem ajustar o limite de CPU, a margem de CPU e memória, os períodos retrospectivos e as preferências de família de instâncias; as preferências de utilização de CPU e memória aplicam-se apenas a instâncias EC2.
  memory-metrics: O Compute Optimizer pode usar a utilização de memória do EC2 coletada pelo agente do CloudWatch ou ingerida de produtos externos compatíveis.
  cost-explorer: O Cost Explorer deve estar habilitado para que o Compute Optimizer calcule economias e preencha informações de preço nas recomendações usando dados de faturamento.
  license-manager: O AWS License Manager rastreia o uso de licenças e fornece controles baseados em regras para o consumo de licenças.
  license-recommendations: O Compute Optimizer gera recomendações de licenças de software comercial apenas para o Microsoft SQL Server no EC2.
cards:
  compute-optimizer-001:
    q: Qual serviço da AWS recomenda tamanhos de recursos com base na configuração e na utilização?
    a: O AWS Compute Optimizer analisa a configuração e a utilização de recursos para recomendar tamanhos e identificar recursos ociosos.
  compute-optimizer-002:
    q: Qual é o período retrospectivo padrão do AWS Compute Optimizer e como recursos selecionados podem usar um período maior?
    a: O padrão é de 14 dias. Métricas avançadas de infraestrutura pagas estendem o período para 93 dias em recursos selecionados.
  compute-optimizer-004:
    q: Uma equipe precisa encontrar recursos ociosos e escolher tamanhos melhores de instâncias EC2 com base no uso. Qual serviço da AWS pode ajudar?
    a: O AWS Compute Optimizer analisa a configuração e a utilização para identificar recursos ociosos e recomendar tamanhos.
  compute-optimizer-006:
    q: Uma equipe está avaliando uma recomendação de dimensionamento do AWS Compute Optimizer. O que ela pode usar para avaliar o trade-off de utilização?
    a: Analisar os gráficos de utilização recente e projetada fornecidos pelo Compute Optimizer.
  compute-optimizer-008:
    q: Uma equipe quer que as recomendações de EC2 do AWS Compute Optimizer considerem o uso de memória da instância. O que ela pode configurar?
    a: Coletar métricas de memória com o agente do CloudWatch ou ingeri-las de um produto externo compatível.
---
O AWS Compute Optimizer analisa métricas de configuração e utilização de recursos para recomendar tamanhos e identificar recursos ociosos.

### Como funciona

1. Faça a adesão (opt-in) de uma conta. Uma conta de gerenciamento da organização pode habilitar a adesão para todas as contas-membro, incluindo membros adicionados posteriormente.
2. O Compute Optimizer examina métricas de configuração e utilização de recursos, ou seja, medições de como os recursos são usados. Exemplos compatíveis incluem instâncias EC2 e grupos do Auto Scaling, funções Lambda, volumes EBS, serviços ECS no Fargate, bancos de dados Aurora e RDS, NAT gateways, DynamoDB, ElastiCache, MemoryDB, DocumentDB, WorkSpaces e SageMaker.
3. Assim que métricas suficientes estiverem disponíveis, a análise pode levar até 24 horas.
4. Analise as recomendações junto aos gráficos de utilização recente e projetada. Quando apropriado, ajuste as preferências de dimensionamento, como a margem de CPU e memória (a capacidade reserva mantida acima do uso observado).

### Dicas para a prova

- Se a questão mencionar encontrar um tamanho melhor de EC2 com base no uso, pense em Compute Optimizer, pois ele analisa configuração e utilização.
- Se a questão mencionar analisar um histórico de uso mais longo, pense em métricas avançadas de infraestrutura (enhanced infrastructure metrics), pois a preferência paga estende o período retrospectivo para recursos selecionados.
- Se a questão mencionar aplicar regras de consumo de licenças de software, pense em License Manager, pois ele rastreia licenças e fornece controles baseados em regras.

### Para lembrar

- Período retrospectivo padrão: 14 dias. As preferências de dimensionamento também oferecem 32 dias sem custo adicional, ou 93 dias com métricas avançadas de infraestrutura pagas para recursos selecionados.
- Para métricas de memória do EC2, use o agente do CloudWatch ou a ingestão de métricas externas compatíveis.
- Habilite o Cost Explorer para cálculos de preços e economias usando dados de faturamento.
- As recomendações de licenças de software comercial abrangem Microsoft SQL Server no EC2.

> **Pegadinha:** O Compute Optimizer recomenda configurações, mas o License Manager fornece controles baseados em regras para consumo de licenças.
