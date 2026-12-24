---
source: 5cdaa2db5857
title: Equipe de resposta e engajamento proativo
facts:
  srt-role: O Shield Response Team (SRT) é composto por engenheiros que auxiliam clientes do Shield Advanced na resposta a eventos de DDoS.
  support: Os serviços do SRT exigem Business Support ou Enterprise Support, além do Shield Advanced.
  srt-actions: O SRT pode analisar logs do WAF e, com a aprovação do cliente durante o atendimento, alterar uma web ACL para bloquear ataques identificados.
  custom-mitigation: O SRT pode desenvolver mitigações personalizadas contra ataques à infraestrutura e recomendar alterações de arquitetura.
  health: Uma verificação de integridade do Route 53 informa se um recurso atende aos critérios de integridade configurados e pode auxiliar na detecção do Shield Advanced.
  health-exclusion: A detecção baseada em integridade do Shield Advanced está disponível para todos os tipos de recursos, exceto zonas hospedadas do Route 53.
  proactive-trigger: O engajamento proativo usa uma verificação de integridade associada do Route 53 para avaliar o impacto durante um evento detectado pelo Shield Advanced e entrar em contato com o cliente.
  proactive-types: O engajamento proativo cobre eventos de rede e transporte em Elastic IPs e aceleradores padrão do Global Accelerator, além de inundações web no CloudFront e em ALBs.
  contacts: O engajamento proativo exige pelo menos um contato e aceita até dez contatos.
  waf-version: Para recursos protegidos proativamente associados a uma web ACL do WAF, a ACL deve usar o WAF v2.
  managed-rule-exclusion: Eventos detectados apenas pelo Anti-DDoS managed rule group não acionam o engajamento proativo do SRT; use os eventos e métricas dele para notificações.
  srt-around-clock: O Shield Advanced oferece acesso 24 horas por dia ao Shield Response Team para clientes com plano de suporte elegível.
cards:
  shield-003:
    q: O que uma equipe deve configurar para o engajamento proativo do AWS Shield Advanced?
    a: Business ou Enterprise Support, uma verificação de integridade associada do Route 53, engajamento proativo habilitado e pelo menos um contato. Qualquer web ACL do WAF associada deve usar o WAF v2.
  shield-009:
    q: Um ALB protegido pelo Shield Advanced apresenta falha na verificação de integridade do Route 53 durante uma inundação web detectada pelo Shield. Como o SRT pode contatar a equipe de operações automaticamente?
    a: Habilite o engajamento proativo e mantenha os dados de contato atualizados. O SRT usa a verificação de integridade associada para avaliar o impacto do evento.
  shield-010:
    q: Uma equipe precisa de ajuda especializada para analisar logs do AWS WAF durante um ataque DDoS. O que o AWS Shield Response Team pode fazer?
    a: Analisar logs do WAF e, com a aprovação do cliente, alterar a web ACL para bloquear ataques identificados.
  shield-011:
    q: Uma empresa possui o AWS Shield Advanced, mas não tem Business nem Enterprise Support. Ela pode usar os serviços do SRT?
    a: Não. Os serviços do SRT exigem um desses planos de suporte, além do Shield Advanced.
  shield-012:
    q: O AWS Shield Response Team pode alterar uma web ACL do WAF enquanto auxilia em um ataque?
    a: Sim, com a aprovação do cliente durante o atendimento. O SRT pode analisar logs do WAF e aplicar regras para bloquear o tráfego de ataque identificado.
  shield-013:
    q: Como o AWS Shield Advanced pode usar a integridade da aplicação para apoiar a resposta a DDoS?
    a: Associando uma verificação de integridade do Route 53. O Shield Advanced pode usá-la para auxiliar na detecção e avaliar o impacto para o engajamento proativo.
diagrams:
  shield-proactive-response:
    title: Engajamento proativo baseado em integridade
    nodes:
      health:
        label: Verificação do Route 53
      shield:
        label: Evento do Shield
      ops:
        label: SRT contata equipe
    steps:
      - Integridade informa impacto
      - Orientação de contato
---
O Shield Response Team (SRT) oferece suporte especializado durante eventos de DDoS para clientes do Shield Advanced. O engajamento proativo permite que o SRT entre em contato com sua equipe de operações quando um evento detectado pelo Shield afeta a integridade da aplicação.

### Como funciona

1. Assine o Shield Advanced e o Business Support ou Enterprise Support para usar os serviços do SRT.
2. Associe uma verificação de integridade do Route 53 a um recurso protegido elegível. A verificação de integridade testa se o recurso atende aos seus critérios de disponibilidade.
3. Habilite o engajamento proativo e informe os contatos. Use o WAF v2 para qualquer web ACL associada ao recurso.
4. Durante um evento detectado pelo Shield Advanced, o SRT usa o estado da verificação de integridade para avaliar o impacto e segue suas orientações de contato.
5. O SRT pode analisar logs do WAF e, com sua aprovação durante o atendimento, alterar regras de filtragem. Também pode criar mitigações de rede personalizadas.

### Dicas para a prova

- Se a questão mencionar que especialistas em DDoS são necessários fora do horário comercial, pense no Shield Response Team, pois clientes elegíveis do Shield Advanced podem acioná-lo 24 horas por dia.
- Se a questão mencionar que especialistas devem ligar para a equipe de operações durante um evento de DDoS que afeta a integridade, pense em engajamento proativo, pois o Shield combina sua detecção de eventos com a verificação de integridade associada.
- Se a questão mencionar que o Shield Advanced está assinado, mas o acesso ao SRT não está disponível, pense nos requisitos de plano de suporte, pois Business ou Enterprise Support também é obrigatório.
- Se a questão mencionar que apenas um Anti-DDoS managed rule group detectou um evento, pense em notificações separadas por métricas ou eventos, pois essa detecção isolada não aciona o engajamento proativo.

### Para lembrar

- Informe entre um e dez contatos.
- O engajamento proativo oferece suporte a Elastic IPs, aceleradores padrão do Global Accelerator, distribuições do CloudFront e ALBs para os tipos de eventos documentados.
- A detecção baseada em integridade exclui zonas hospedadas do Route 53.
- Qualquer web ACL do WAF associada deve usar o WAF v2.

> **Pegadinha:** Uma verificação de integridade não íntegra por si só não configura um evento de DDoS detectado pelo Shield. O engajamento proativo avalia a integridade durante um evento detectado pelo Shield Advanced.
