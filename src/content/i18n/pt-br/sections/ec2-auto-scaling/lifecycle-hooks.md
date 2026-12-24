---
source: 317fba6f72ad
title: Ganchos de ciclo de vida
facts:
  hook: Um gancho de ciclo de vida pausa a inicialização ou o encerramento da instância para permitir uma ação personalizada antes do próximo estado.
  launch: Um gancho de ciclo de vida de inicialização mantém a instância em Pending:Wait antes de ela ser registrada no balanceador de carga.
  registration: Concluir um gancho de inicialização permite que o Auto Scaling registre a instância inicializada no balanceador de carga.
  terminate: Um gancho de encerramento pausa uma instância em Terminating:Wait para que a automação possa coletar logs antes do encerramento.
  complete: CompleteLifecycleAction conclui uma ação de ciclo de vida e RecordLifecycleActionHeartbeat estende a espera dentro do tempo limite geral.
  default-result: Quando um gancho de ciclo de vida atinge o tempo limite ou sofre uma falha inesperada, seu resultado padrão é ABANDON, salvo configuração em contrário.
  launch-result: CONTINUE em um gancho de ciclo de vida de inicialização permite que a instância entre em serviço.
  launch-abandon: ABANDON em um gancho de ciclo de vida de inicialização permite o encerramento e a substituição da instância.
  best-effort: Ganchos de ciclo de vida de encerramento são de melhor esforço por padrão, e um gancho não pode impedir uma interrupção de capacidade Spot.
  event-lambda: Regras do EventBridge podem filtrar notificações de ciclo de vida e encaminhá-las para Lambda, SNS ou SQS.
  direct-notification-targets: Ganchos de ciclo de vida do EC2 Auto Scaling podem enviar notificações diretamente para um tópico SNS, uma fila SQS ou uma função Lambda.
  ssm: Uma regra do EventBridge pode direcionar para o Systems Manager Run Command para instalar software em um nó gerenciado recém-criado do Auto Scaling ou coletar logs antes do encerramento.
  slow-start: O slow start do ALB aumenta gradualmente o tráfego para um novo destino íntegro; ele é incompatível com os roteamentos least outstanding requests e weighted random.
  termination-timeout: Um gancho de ciclo de vida de encerramento do EC2 Auto Scaling prossegue para o encerramento quando o tempo limite de espera expira.
  termination-events: O EC2 Auto Scaling emite um evento de ação de ciclo de vida de encerramento quando uma instância entra no estado de espera e um evento de encerramento bem-sucedido após o encerramento.
  worker-protection: Um worker do EC2 Auto Scaling pode habilitar a proteção contra scale-in de instância durante um job e desativá-la após o processamento.
  protection-limits: A proteção contra scale-in de instância não impede a substituição de instância não íntegra nem o encerramento manual.
  all-protected: Se todas as instâncias de um grupo tiverem proteção contra scale-in, um evento de scale-in ainda reduz a capacidade desejada, mas nenhuma instância é encerrada até que sua proteção seja desativada.
cards:
  ec2-auto-scaling-014:
    q: Uma instância do EC2 Auto Scaling precisa concluir a instalação de software antes do registro no balanceador de carga. O que o grupo deve usar?
    a: Um gancho de ciclo de vida de inicialização. Mantenha a instância em Pending:Wait, conclua a configuração e finalize a ação de ciclo de vida com CONTINUE.
  ec2-auto-scaling-016:
    q: Uma instância do EC2 Auto Scaling precisa enviar logs antes do encerramento. Qual automação se encaixa?
    a: Use um gancho de ciclo de vida de encerramento com automação do EventBridge, como o Lambda, enquanto a instância aguarda em Terminating:Wait. Conclua a ação depois; o gancho não pode impedir uma interrupção Spot.
  ec2-auto-scaling-022:
    q: Uma aplicação no EC2 Auto Scaling atrás de um ALB precisa inicializar antes do registro e receber requisições gradualmente depois. Quais controles se encaixam?
    a: Um gancho de ciclo de vida de inicialização para a configuração e, depois, ALB slow start para aumentar o tráfego gradualmente após o destino ficar íntegro.
  ec2-auto-scaling-045:
    q: Um gancho de ciclo de vida de inicialização atinge o tempo limite antes de a configuração da instância terminar, e nenhum resultado padrão foi configurado. O que acontece com a instância?
    a: O gancho recorre a ABANDON, então o Auto Scaling encerra a instância e inicia uma substituta.
  ec2-auto-scaling-046:
    q: Uma frota do EC2 Auto Scaling precisa instalar software em novas instâncias gerenciadas após um evento. Qual integração orientada a eventos se encaixa?
    a: Uma regra do EventBridge direcionada ao Systems Manager Run Command. Use um gancho de ciclo de vida de inicialização quando a configuração precisar terminar antes do registro no balanceador de carga.
  ec2-auto-scaling-096:
    q: O que acontece quando um gancho de ciclo de vida de encerramento do EC2 Auto Scaling atinge o tempo limite antes de a coleta de logs terminar?
    a: A instância prossegue para o encerramento quando a espera expira.
  ec2-auto-scaling-097:
    q: Qual evento do EC2 Auto Scaling pode iniciar a coleta de logs antes de uma instância ser encerrada?
    a: O evento de ação de ciclo de vida de encerramento, emitido quando a instância entra no estado de espera.
  ec2-auto-scaling-098:
    q: Um gancho de ciclo de vida do EC2 Auto Scaling pode enviar uma notificação diretamente para uma função Lambda?
    a: Sim. Um gancho pode direcionar diretamente para o Lambda, ou uma regra do EventBridge pode invocar o Lambda a partir de um evento de ciclo de vida.
  ec2-auto-scaling-102:
    q: Como um worker de fila do EC2 Auto Scaling pode evitar scale-in durante um job longo?
    a: Habilite a proteção contra scale-in de instância durante o processamento e desabilite-a quando o job terminar. Isso não impede substituição por falha de integridade nem encerramento manual.
  ec2-auto-scaling-131:
    q: Todas as instâncias de um grupo do EC2 Auto Scaling têm proteção contra scale-in, e o grupo faz scale-in. O que acontece com a capacidade desejada e com as instâncias?
    a: |-
      A capacidade desejada diminui e todas as instâncias continuam em execução.
      O grupo só as encerra depois que a proteção é desativada, então a capacidade real permanece mais alta por um tempo.
diagrams:
  asg-launch-hook-flow:
    title: Gancho de inicialização antes do registro no balanceador de carga
    nodes:
      n0:
        label: Espera na inicialização
      n1:
        sub: encaminha notificação
      n2:
        sub: configura e envia CONTINUE
      n3:
        label: Balanceador de carga
        sub: registra instância
    steps:
      - Um gancho de inicialização pausa a instância e emite um evento.
      - Uma regra do EventBridge invoca a ação de configuração.
      - Após a configuração ser concluída com CONTINUE, a instância pode se registrar no balanceador de carga.
---
Um gancho de ciclo de vida pausa uma instância do EC2 Auto Scaling enquanto um trabalho personalizado é concluído. Ele permite concluir a inicialização antes do registro no balanceador de carga e dá tempo à automação de limpeza antes do encerramento. Bootstrapping significa instalar e configurar a aplicação durante a inicialização.

### Como funciona

1. Um gancho de inicialização mantém a instância em Pending:Wait. O Auto Scaling emite um evento de ciclo de vida para o EventBridge.
2. Um script ou ação acionada por evento conclui a configuração. O EventBridge pode encaminhar notificações para o Lambda; um destino Run Command pode instalar software em um nó gerenciado do Systems Manager, ou seja, uma instância gerenciada pelo Systems Manager.
3. Conclua a ação com CONTINUE para permitir o registro e a entrada em serviço. Envie heartbeats se o trabalho precisar de mais tempo.
4. Um gancho de encerramento mantém uma instância em Terminating:Wait enquanto a automação coleta logs.

### Dicas para a prova

- Se a questão mencionar que um worker precisa concluir um job antes do scale-in, pense em proteção contra scale-in de instância, porque o worker pode habilitá-la durante o processamento.
- Se a questão mencionar para coletar logs antes de uma instância do Auto Scaling ser encerrada, pense em um evento de ação de ciclo de vida de encerramento, porque o evento de encerramento bem-sucedido chega após o encerramento.
- Se a questão mencionar para invocar o Lambda para um gancho de ciclo de vida do EC2 Auto Scaling, pense em um destino direto de notificação ou uma regra do EventBridge, porque ambos podem invocar a função.
- Se a questão mencionar que a coleta de logs excede o tempo limite de um gancho de encerramento, pense que o encerramento prossegue, porque a espera expirou.
- Se a questão mencionar para concluir a configuração antes de receber tráfego, pense em gancho de inicialização, porque o registro aguarda a conclusão da ação.
- Se a questão mencionar para coletar logs antes da remoção, pense em gancho de encerramento com automação do EventBridge, porque a instância pausa em Terminating:Wait.
- Se a questão mencionar para inicializar primeiro e aumentar o tráfego gradualmente depois, pense em gancho de inicialização mais ALB slow start, porque eles controlam partes diferentes da inicialização.

### Para lembrar

- Um gancho assume ABANDON por padrão quando atinge o tempo limite ou falha inesperadamente, salvo configuração em contrário.
- O slow start exige um algoritmo de roteamento compatível no ALB; least outstanding requests e weighted random não são compatíveis.
- A proteção contra scale-in mantém as instâncias, não a capacidade desejada.

> **Pegadinha:** Um gancho de encerramento é de melhor esforço por padrão. Ele não pode manter uma instância Spot ativa quando a capacidade é interrompida.
