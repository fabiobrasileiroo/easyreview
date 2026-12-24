---
source: 4636bf77ec6d
title: Eventos da conta e recursos afetados
facts:
  account-events: Os eventos específicos da conta do AWS Health dizem respeito a uma conta e aos seus recursos.
  public-events: Os eventos públicos descrevem a disponibilidade regional de serviços e não são específicos de uma conta.
  dashboard-tabs: O painel da conta oferece problemas abertos e recentes, alterações agendadas, outras notificações e um log de eventos.
  event-details: Os detalhes do evento incluem o serviço, status, Região, categoria, descrição, linha do tempo de atualizações e contagem de recursos afetados.
  eks-support-notice: O Amazon EKS envia um aviso pelo AWS Health quando uma conta tem clusters executando uma versão do Kubernetes próxima do fim do suporte padrão.
  all-customers: O AWS Health Dashboard está disponível para todos os clientes da AWS sem custo adicional, em todos os planos de suporte.
  eventbridge-sns: As regras do Amazon EventBridge podem rotear eventos do AWS Health específicos da conta para um tópico do Amazon SNS.
cards:
  health-004:
    q: Como os eventos públicos do AWS Health diferem dos eventos específicos da conta?
    a: Os eventos públicos descrevem a disponibilidade regional de serviços; os eventos específicos da conta dizem respeito à conta e aos seus recursos.
  health-014:
    q: Onde uma equipe pode encontrar um aviso da AWS de que a versão do Kubernetes de um cluster do Amazon EKS está próxima do fim do suporte padrão?
    a: No AWS Health Dashboard. O Amazon EKS envia um aviso para contas com clusters afetados.
  health-016:
    q: Uma empresa no AWS Basic Support tem acesso à visualização do AWS Health Dashboard com eventos que afetam sua conta?
    a: Sim. O AWS Health Dashboard está disponível para todos os clientes da AWS sem custo adicional.
  health-019:
    q: Como uma equipe pode enviar notificações de eventos do AWS Health específicos da conta para um tópico do Amazon SNS?
    a: Use uma regra do Amazon EventBridge que corresponda aos eventos do AWS Health e tenha o tópico do SNS como destino.
---
O AWS Health informa eventos de serviço e alterações que podem afetar recursos da AWS. Eventos específicos da conta dizem respeito a uma conta e aos seus recursos.

### Como funciona

1. Analise problemas abertos, alterações agendadas, notificações ou o log de eventos no painel da conta.
2. Selecione um evento para ver sua descrição, linha do tempo de atualizações, Região, status e contagem de recursos afetados.

### Dicas para a prova

- Se a questão mencionar notificar assinantes sobre eventos do AWS Health específicos da conta, pense em uma regra do EventBridge com destino para o SNS, pois a regra roteia os eventos correspondentes para o tópico.
- Se a questão mencionar um aviso de manutenção que diz respeito aos recursos de uma conta, pense em evento específico da conta, pois esses eventos dizem respeito à conta e aos seus recursos.
- Se a questão mencionar que um serviço regional está comprometido, pense em evento público, pois eventos públicos descrevem a disponibilidade regional do serviço, e não uma conta específica.
- Se a questão mencionar que a versão de um cluster do Amazon EKS está próxima do fim do suporte padrão, pense em AWS Health, pois o EKS envia um aviso às contas com clusters afetados.

### Para lembrar

- O AWS Health Dashboard está disponível para todos os clientes da AWS sem custo adicional, em todos os planos de suporte.

> **Pegadinha:** Um evento público não prova que um recurso específico da conta foi afetado. Verifique o evento específico da conta e os recursos afetados.
