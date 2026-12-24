---
source: c610742bd507
title: Investigação de descobertas
facts:
  purpose: O Amazon Detective ajuda a investigar descobertas de segurança e atividades suspeitas para identificar sua causa raiz.
  core-sources: As fontes principais do Detective incluem logs do CloudTrail, VPC Flow Logs e descobertas do GuardDuty para contas inscritas no GuardDuty.
  separate-streams: O Detective usa fluxos independentes de eventos do CloudTrail e de logs de fluxo da VPC sem usar as configurações de registro existentes.
  security-findings: O pacote AWS security findings é um pacote de fontes opcional que ingere descobertas do Security Hub CSPM no Detective.
  security-findings-default: O pacote AWS security findings vem habilitado por padrão para novos grafos de comportamento criados após 16 de maio de 2023.
  graph: O Detective usa dados de eventos e aprendizado de máquina para criar uma visualização interativa do comportamento e das interações dos recursos ao longo do tempo.
  groups: Os grupos de descobertas do Detective reúnem descobertas e entidades relacionadas para investigação.
  accounts: Um administrador do Amazon Detective pode convidar contas-membro para um grafo de comportamento, incluindo contas fora da organização para o grafo de comportamento da organização.
  pivot: O Detective se integra ao GuardDuty e ao Security Hub CSPM para que um investigador possa migrar diretamente de uma descoberta do GuardDuty para o Detective.
  guardduty: O GuardDuty analisa logs da AWS usando inteligência contra ameaças e aprendizado de máquina para identificar atividades potencialmente maliciosas.
  not-aggregator: O AWS Security Hub CSPM coleta, organiza e prioriza descobertas de vários serviços e verifica recursos em relação a padrões de segurança; o Detective serve para investigar a atividade por trás de uma descoberta.
cards:
  detective-001:
    q: Um analista de segurança vê uma descoberta de ameaça do GuardDuty no GuardDuty ou no Security Hub CSPM e quer investigar sua causa raiz ao longo do tempo. Para qual serviço ele deve migrar?
    a: Amazon Detective. Ele usa dados de eventos e aprendizado de máquina para criar um grafo de comportamento interativo para investigar descobertas e atividades suspeitas.
  detective-003:
    q: Uma equipe de segurança precisa investigar descobertas relacionadas e recursos afetados em conjunto. Qual recurso do Amazon Detective ajuda nisso?
    a: Grupos de descobertas (finding groups). Eles reúnem descobertas e entidades relacionadas para investigação.
  detective-004:
    q: Uma equipe de segurança precisa que o Amazon Detective investigue atividades suspeitas em várias contas da AWS. O que pode conectar os dados dessas contas?
    a: Um grafo de comportamento. Um administrador pode convidar contas-membro para contribuir com dados.
  detective-007:
    q: Uma equipe precisa configurar sua trilha existente do CloudTrail ou os VPC Flow Logs para que o Amazon Detective consuma seus fluxos principais de eventos?
    a: Não. O Detective usa fluxos independentes e não utiliza as configurações de registro existentes.
  detective-010:
    q: Uma equipe de segurança precisa que uma conta externa da AWS contribua com dados para seu grafo de comportamento da organização no Amazon Detective. Como adicionar essa conta?
    a: Convide a conta externa como membro do grafo de comportamento da organização.
  detective-013:
    q: Uma empresa quer uma visualização única das verificações de conformidade com falha e das descobertas de segurança de todas as suas contas da AWS. O Amazon Detective é o serviço correto?
    a: |-
      **Não. Use o AWS Security Hub CSPM**, que reúne e prioriza descobertas e verifica padrões de segurança.
      Use o Detective depois disso, para encontrar a causa raiz de uma descoberta.
diagrams:
  detective-source-graph:
    title: Fontes principais alimentam o grafo de comportamento
    nodes:
      graph:
        sub: grafo de comportamento
    steps:
      - O Detective usa eventos do CloudTrail das contas do grafo.
      - O Detective usa eventos de logs de fluxo da VPC de fluxos independentes.
      - O Detective ingere descobertas do GuardDuty para contas inscritas e vincula a atividade ao longo do tempo.
---
O Amazon Detective usa um grafo de comportamento para conectar atividades e recursos ao longo do tempo.

### Como funciona

1. O Detective usa fluxos de eventos independentes do CloudTrail e dos VPC Flow Logs sem usar as configurações de registro existentes.
2. O Detective analisa os dados e cria um grafo de comportamento, uma visualização conectada da atividade e das interações dos recursos.
3. Os investigadores exploram a linha do tempo e os relacionamentos dos recursos para entender uma descoberta. Os grupos de descobertas reúnem descobertas e entidades relacionadas.
4. Um administrador do grafo pode convidar outras contas da AWS para contribuir com dados. Os investigadores podem ir de uma descoberta do GuardDuty no GuardDuty ou no Security Hub CSPM diretamente para o Detective.

### Dicas para a prova

- Se a questão mencionar encontrar atividades potencialmente maliciosas nos logs da AWS, pense em GuardDuty, pois ele analisa logs em busca de ameaças; use o Detective para investigar descobertas.
- Se a questão mencionar investigar descobertas e entidades relacionadas em conjunto, pense em grupos de descobertas, pois eles as reúnem para investigação.
- Se a questão mencionar investigar atividades entre contas, pense em um grafo de comportamento, pois um administrador pode convidar contas-membro para contribuir com dados.
- Se a questão mencionar coletar e priorizar descobertas ou verificar padrões de conformidade, pense em Security Hub CSPM, pois o Detective investiga uma descoberta e não executa verificações de conformidade.

### Para lembrar

- O grafo de comportamento da organização pode incluir contas convidadas de fora da organização.

- O Detective usa fluxos independentes do CloudTrail e de logs de fluxo da VPC sem usar as configurações de registro existentes.

> **Pegadinha:** O Detective investiga descobertas; o GuardDuty identifica atividades potencialmente maliciosas. Eles são complementares, não intercambiáveis.
