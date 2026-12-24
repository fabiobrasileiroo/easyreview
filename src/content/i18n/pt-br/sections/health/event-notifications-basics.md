---
source: 5f941cad8991
title: Fundamentos de notificação de eventos
facts:
  delivery: O AWS Health envia eventos para o Amazon EventBridge.
  matching: Uma regra do EventBridge invoca seus destinos quando um evento corresponde à regra.
  sns: Um tópico do Amazon SNS pode ser um destino para uma regra do EventBridge que trata eventos do AWS Health.
  lambda: Uma função do AWS Lambda pode ser um destino para uma regra do EventBridge que trata eventos do AWS Health.
  automation: Uma regra do EventBridge pode invocar um documento do AWS Systems Manager Automation em resposta a um evento do AWS Health.
  scheduled: O AWS Health pode notificar uma conta sobre atualizações agendadas para seus recursos.
  issues: O AWS Health informa problemas de serviço que afetam recursos em uma conta.
  action: Os destinos do EventBridge podem enviar notificações ou executar ações corretivas em resposta a eventos do AWS Health.
  rule: As regras do EventBridge correspondem a eventos do AWS Health e invocam destinos como SNS, Lambda e SQS.
  source: O valor de origem aws.health corresponde tanto a eventos públicos quanto a eventos específicos da conta do Health; aws.health* não corresponde.
  organization-feed: A visualização organizacional (organizational view) do AWS Health envia um feed consolidado do EventBridge para a conta gerenciadora ou para um administrador delegado.
cards:
  health-024:
    q: Como uma organização pode receber um feed centralizado do EventBridge com eventos do AWS Health?
    a: Habilite a visualização organizacional (organizational view) para a conta gerenciadora ou para um administrador delegado.
  health-021:
    q: Uma equipe quer uma resposta automática para um evento do AWS Health que afeta seus recursos. Quais serviços podem rotear e executar a resposta?
    a: O Amazon EventBridge pode invocar o AWS Systems Manager Automation ou o AWS Lambda como destino para um evento correspondente.
  health-022:
    q: O AWS Health exige um destino do Amazon SNS para toda regra do Amazon EventBridge que trata seus eventos?
    a: Não. Uma regra pode ter como destino o AWS Lambda ou o AWS Systems Manager Automation para ações automatizadas.
  health-001:
    q: Como uma equipe pode receber notificações sobre eventos do AWS Health que afetam sua conta?
    a: Crie uma regra do EventBridge que corresponda à origem `aws.health` e tenha um tópico do SNS como destino.
---
O AWS Health informa problemas de serviço e alterações agendadas que afetam recursos. Ele envia eventos para o Amazon EventBridge, onde uma regra pode roteá-los para notificação ou para uma resposta automatizada.

### Como funciona

1. O AWS Health envia um evento para o EventBridge.
2. Uma regra do EventBridge verifica o evento em relação ao seu padrão. O padrão usa a origem exata `aws.health`.
3. Quando o evento corresponde, a regra invoca um destino, como um tópico do Amazon SNS, uma função do AWS Lambda ou um documento do AWS Systems Manager Automation.
4. O destino pode notificar a equipe ou executar uma ação corretiva.

### Dicas para a prova

- Se a questão mencionar centralizar eventos do AWS Health em uma organização, pense em visualização organizacional (organizational view), pois ela fornece um feed consolidado do EventBridge.
- Se a questão mencionar notificar uma equipe sobre uma alteração agendada que afeta seus recursos, pense em AWS Health, EventBridge e Amazon SNS, pois uma regra correspondente pode invocar um tópico do SNS.
- Se a questão mencionar responder automaticamente a um evento do AWS Health, pense em uma regra do EventBridge com destino para Lambda ou Systems Manager Automation, pois a regra pode invocar automação.

### Para lembrar

- As regras do EventBridge invocam destinos para eventos do AWS Health correspondentes.
- Os destinos incluem Amazon SNS, AWS Lambda e AWS Systems Manager Automation.
- Corresponda exatamente à origem `aws.health`; o padrão `aws.health*` não corresponde.

> **Pegadinha:** O Amazon SNS é um destino possível. O EventBridge também pode invocar automação para um evento do AWS Health.
