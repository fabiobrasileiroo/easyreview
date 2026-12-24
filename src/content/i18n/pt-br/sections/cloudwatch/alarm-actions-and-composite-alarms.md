---
source: 8b1847470ab2
title: Ações de alarme e alarmes compostos
facts:
  metric-actions: Alarmes de métrica podem acionar notificações do SNS, funções do Lambda, ações do EC2, ações de Auto Scaling e ações compatíveis do Systems Manager.
  composite-rule: Um alarme composto avalia estados de outros alarmes, em vez de valores de métricas.
  composite-operators: As regras compostas usam testes ALARM, OK e INSUFFICIENT_DATA com AND, OR, NOT e parênteses.
  composite-actions: Alarmes compostos oferecem suporte a ações do SNS, do Lambda, do Systems Manager e a CloudWatch investigations.
  composite-no-ec2: Alarmes compostos não podem executar ações do EC2 nem do Auto Scaling.
  cross-account-composite: Não há suporte para a criação de alarmes compostos entre contas.
  ec2-actions: As ações de alarme do EC2 incluem interromper, encerrar, reiniciar e recuperar.
  ec2-recover: Para falhas de status do sistema do EC2, use um alarme de recuperação em StatusCheckFailed_System; StatusCheckFailed_Instance não aciona recuperação.
  alarm-eventbridge: O CloudWatch envia eventos de mudança de estado de alarme para o Amazon EventBridge, um serviço separado de roteamento de eventos cujas regras podem direcionar esses eventos para destinos.
  ec2-stop-root: As ações de interromper e iniciar no EC2 se aplicam a instâncias baseadas em EBS.
  action-once: Com exceção das ações do Auto Scaling, uma ação de alarme do CloudWatch é executada apenas quando o alarme muda de estado; ela não se repete enquanto o alarme permanece nesse estado.
  alarm-events-builtin: O CloudWatch envia um evento ao EventBridge sempre que um alarme muda de estado, permitindo que uma regra do EventBridge reaja sem uma ação do SNS no alarme.
  investigations: O CloudWatch investigations usa IA generativa para examinar métricas, logs, rastreamentos e eventos de implantação e sugerir hipóteses de causa raiz; em dezembro de 2026, a AWS indica o AWS Ops Agent para uma experiência aprimorada.
  investigation-action: Um alarme inicia ou complementa uma investigação no CloudWatch investigations quando suas ações incluem o ARN de um grupo de investigação.
  investigation-dedupe: Alarmes cujo ARN do grupo de investigação termina com o mesmo valor de DEDUPE_STRING alimentam uma única investigação em vez de criar investigações separadas.
cards:
  cloudwatch-010:
    q: Vários alarmes relacionados do CloudWatch acionam a mesma equipe. Qual tipo de alarme pode combinar essas condições em uma única notificação?
    a: Um alarme composto. Sua regra testa os estados de outros alarmes com operadores como AND, OR e NOT, permitindo notificar a equipe com base na condição combinada.
  cloudwatch-011:
    q: Um alarme composto do CloudWatch pode recuperar uma instância EC2 ou executar uma política do Auto Scaling?
    a: Não. Use um alarme de métrica para ações do EC2 ou do Auto Scaling. Um alarme composto pode notificar o SNS, invocar o Lambda, usar ações compatíveis do Systems Manager ou iniciar uma investigação.
  cloudwatch-027:
    q: Uma equipe precisa de uma única notificação para alarmes relacionados do CloudWatch e de recuperação automática do EC2. Como configurar as ações?
    a: Use um alarme composto para a notificação combinada e um alarme de métrica para a recuperação do EC2. Alarmes compostos não podem executar a ação de recuperação.
  cloudwatch-034:
    q: O que pode reagir automaticamente a uma mudança de estado de alarme do CloudWatch?
    a: Configure ações de alarme como SNS, Lambda, EC2, Auto Scaling ou Systems Manager. Uma regra do EventBridge também pode rotear o evento de mudança de estado. Use StatusCheckFailed_System para um alarme de recuperação por falha de sistema.
  cloudwatch-196:
    q: Uma aplicação precisa rotear mudanças de estado de alarmes do Amazon CloudWatch para um fluxo de trabalho orientado a eventos. Qual serviço separado da AWS recebe esses eventos?
    a: Amazon EventBridge. As regras podem corresponder aos eventos de mudança de estado de alarme e roteá-los para destinos.
  cloudwatch-275:
    q: Um alarme do CloudWatch enviou uma mensagem do Amazon SNS e permaneceu em ALARM por seis horas. Por que nenhum lembrete chegou?
    a: |-
      As ações do SNS são executadas apenas quando o alarme muda de estado.
      As ações do Auto Scaling são a exceção.
  cloudwatch-277:
    q: Um alarme do CloudWatch deve abrir por conta própria uma investigação de causa raiz assistida por IA. O que você adiciona ao alarme?
    a: O ARN de um grupo do CloudWatch investigations como ação de alarme.
  cloudwatch-278:
    q: Cinco alarmes do CloudWatch disparam para uma única falha e criam cinco investigações. Como eles podem compartilhar uma única?
    a: Adicione o mesmo `DEDUPE_STRING` ao ARN do grupo de investigação em cada ação de alarme.
---
As ações de alarme do CloudWatch transformam uma condição detectada em uma notificação ou resposta. Um alarme composto combina outros alarmes para que sintomas relacionados gerem uma única notificação.

### Como funciona

1. Crie alarmes de métrica para as medições que indicam problemas. Associe respostas diretas quando necessário.
2. Crie uma regra composta como `ALARM("cpu") AND ALARM("errors")`. Ela lê estados dos alarmes filhos, não valores de métricas.
3. Notifique a partir do alarme composto quando a condição combinada for atendida. Use o SNS, um serviço de entrega de mensagens, ou outra ação compatível.
4. Mantenha ações do EC2 e do Auto Scaling nos alarmes de métrica. O CloudWatch envia eventos de mudança de estado de alarme para o Amazon EventBridge, um serviço separado de roteamento de eventos. Regras do EventBridge podem rotear esses eventos para automação.

| Ação | Alarme de métrica | Alarme composto |
| --- | --- | --- |
| Notificação SNS ou função Lambda | Compatível | Compatível |
| Ação do Systems Manager | Compatível | Compatível |
| EC2: parar, encerrar, reiniciar ou recuperar | Compatível | Sem suporte |
| Ação do Auto Scaling | Compatível | Sem suporte |

### Dicas para a prova

- Se a questão mencionar que vários alarmes relacionados geram alertas duplicados, pense em uma condição composta, porque ela combina estados filhos antes de notificar.
- Se a questão mencionar um alerta combinado e recuperação do EC2, pense em ações separadas de alarme composto e de métrica, porque um alarme composto não pode recuperar o EC2.
- Se a questão mencionar que o host do EC2 apresenta falha de status do sistema, pense em recuperação com `StatusCheckFailed_System`, porque a recuperação trata falhas no host subjacente.
- Se a questão mencionar que um alarme notificou uma vez e depois silenciou enquanto o problema persistia, pense em transições de estado, porque ações do SNS não se repetem no mesmo estado.
- Se a questão mencionar que um alarme deve iniciar uma investigação assistida por IA, pense no ARN de um grupo de investigação como ação, porque o CloudWatch investigations coleta então a telemetria relacionada.

### Para lembrar

- Regras compostas usam AND, OR, NOT e testes de estado ALARM, OK, INSUFFICIENT_DATA.
- Não há suporte para criação de alarmes compostos entre contas.
- Mudanças de estado de alarme chegam ao EventBridge mesmo sem nenhuma ação configurada no alarme.

> **Pegadinha:** Um alarme composto que invoca o Lambda não ganha uma ação nativa de recuperação do EC2. Coloque a ação nativa de recuperação no alarme de métrica.
