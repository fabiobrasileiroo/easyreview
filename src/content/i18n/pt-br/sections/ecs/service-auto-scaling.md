---
source: 3082ce9cf1f2
title: Escalonamento automático de serviço
facts:
  ecs-scale-desired: O ECS Service Auto Scaling usa o Application Auto Scaling para alterar o número desejado de tarefas do serviço.
  ecs-scale-cpu-memory: O ECS publica métricas médias de CPU e memória do serviço para escalonamento.
  ecs-scale-minute: O ECS envia suas métricas de escalonamento ao CloudWatch em intervalos de um minuto.
  ecs-scale-target: O rastreamento de destino escolhe um valor-alvo de métrica e gerencia automaticamente os alarmes e os ajustes na contagem de tarefas.
  ecs-scale-step: O escalonamento por etapas altera a contagem de tarefas usando ajustes configurados conforme a magnitude da violação de um alarme.
  ecs-scale-scheduled: O escalonamento programado altera a capacidade do serviço com base em data e hora.
  ecs-scale-predictive: O escalonamento preditivo usa a carga histórica para identificar padrões de tráfego diários ou semanais.
  ecs-scale-queue: Serviços worker do SQS podem escalar usando uma métrica personalizada de backlog por tarefa.
  ecs-scale-zero: Uma capacidade mínima de 0 permite escalar para zero; o rastreamento de destino aguarda um ponto de dados de demanda antes de fazer scale-out a partir de zero.
  ecs-scale-cooldown: O período de cooldown é a espera para que uma atividade de escalonamento faça efeito; um scale-out pode interromper o cooldown de um scale-in.
  ecs-scale-missing: O rastreamento de destino não executa nenhuma ação de escalonamento quando a métrica tem dados insuficientes.
  ecs-scale-multiple: Com múltiplas políticas de rastreamento de destino, qualquer política pode solicitar scale-out; o scale-in exige que todas as políticas com scale-in habilitado concordem.
  ecs-scale-alb: O rastreamento de destino com ALBRequestCountPerTarget não tem suporte para o tipo de implantação blue/green.
  ecs-scale-instances: O auto scaling de cluster EC2 usa um provedor de capacidade gerenciado de Grupo do Auto Scaling para alterar a capacidade de instâncias.
  alb-requests-metric: ALBRequestCountPerTarget é uma métrica predefinida de rastreamento de destino para serviços ECS atrás de um Application Load Balancer. Ela exige um rótulo de recurso (resource label) que identifique o grupo de destino do balanceador de carga.
  backlog-target: O valor-alvo de backlog por tarefa é o atraso aceitável pela aplicação dividido pelo tempo médio que uma tarefa leva para processar uma mensagem. Com 10 segundos e 0,1 segundo, o alvo é de 100 mensagens.
  backlog-metric-math: Uma política de rastreamento de destino pode calcular o backlog por tarefa com matemática de métricas (metric math), dividindo ApproximateNumberOfMessagesVisible por RunningTaskCount. A métrica de contagem de tarefas exige o Container Insights.
  metric-inverse: "Uma métrica de rastreamento de destino deve cair quando a capacidade aumenta: o dobro de tarefas deve reduzir o valor pela metade."
  queue-depth-alone: O número de mensagens em uma fila SQS não muda proporcionalmente às tarefas ECS que a processam; portanto, a profundidade da fila isolada é uma métrica ruim para rastreamento de destino.
  waiting-low-cpu: Uma aplicação que passa a maior parte do tempo aguardando serviços downstream, como um banco de dados ou outra API, tende a usar pouca CPU mesmo quando está ocupada.
cards:
  ecs-012:
    q: Como um serviço ECS pode escalar automaticamente sua contagem de tarefas?
    a: Use o Application Auto Scaling com rastreamento de destino, escalonamento por etapas, programado, preditivo ou por backlog por tarefa no SQS. Uma capacidade mínima de 0 permite escalar para zero.
  ecs-041:
    q: Um serviço worker do ECS processa mensagens SQS com backlog variável. Qual métrica de escalonamento é adequada?
    a: Use uma métrica personalizada de backlog por tarefa para que a capacidade responda ao trabalho em fila por worker.
  ecs-042:
    q: Um serviço ECS tem políticas de rastreamento de destino de CPU e memória. A CPU exige scale-out, mas a memória não. O que acontece?
    a: O serviço pode fazer scale-out quando qualquer uma das políticas solicitar. O scale-in exige concordância de todas as políticas de rastreamento de destino com scale-in habilitado.
  ecs-043:
    q: Uma métrica de rastreamento de destino do ECS apresenta dados insuficientes. O ECS interpretará isso como carga baixa e removerá tarefas?
    a: Não. O rastreamento de destino não executa nenhuma ação de escalonamento quando há dados insuficientes na métrica.
  ecs-156:
    q: Um serviço ECS atrás de um Application Load Balancer deve manter cerca de 500 requisições por minuto para cada tarefa. Qual métrica de escalonamento é adequada?
    a: |-
      Rastreamento de destino em `ALBRequestCountPerTarget` com alvo de 500.
      CPU ou memória podem permanecer estáveis enquanto as requisições crescem, portanto não mantêm uma taxa de requisições por tarefa.
  ecs-157:
    q: Workers do ECS levam 2 segundos por mensagem SQS, e uma mensagem pode aguardar no máximo 60 segundos. Qual é o valor-alvo de backlog por tarefa?
    a: |-
      30 mensagens: o atraso aceitável dividido pelo tempo de processamento.
      A métrica é o número de mensagens visíveis dividido pelas tarefas em execução, o que pode ser calculado com matemática de métricas na política.
  ecs-158:
    q: Um serviço worker do ECS usa rastreamento de destino no número total de mensagens SQS visíveis e escala mal. Por quê?
    a: |-
      O total não cai proporcionalmente quando tarefas são adicionadas, portanto não descreve a carga de uma única tarefa.
      Monitore o backlog por tarefa.
---
O ECS Service Auto Scaling ajusta quantas tarefas um serviço deve executar conforme a demanda muda. O Application Auto Scaling gerencia essa contagem de tarefas; a capacidade de instâncias EC2 é gerenciada separadamente por meio de provedores de capacidade (capacity providers).

### Como funciona

1. Defina a capacidade mínima e máxima do serviço (os limites permitidos para a contagem de tarefas) e escolha uma política de escalonamento.
2. No rastreamento de destino (target tracking), selecione uma métrica e um valor-alvo. O Application Auto Scaling gerencia os alarmes e altera a capacidade para se aproximar desse alvo. O ECS publica métricas de CPU e memória a cada minuto.
3. Para workers de fila, meça o backlog por tarefa, o trabalho em fila dividido entre os workers. Use uma métrica personalizada do SQS para escalar conforme esse trabalho.
4. Permita um cooldown, uma espera para que uma alteração anterior faça efeito. Um scale-out pode interromper o cooldown de um scale-in quando a demanda sobe.

| Política | Gatilho |
| --- | --- |
| Rastreamento de destino | Manter métrica perto do alvo |
| Escalonamento por etapas | Aplicar um ajuste com base na violação de um alarme |
| Programado | Alterar a capacidade em uma data e hora especificadas |
| Preditivo | Antecipar padrões do histórico de carga |
5. Para requisições de um Application Load Balancer, monitore `ALBRequestCountPerTarget`.

### Dicas para a prova

- Se a questão mencionar que um serviço ECS deve manter a CPU média próxima a um alvo, pense em rastreamento de destino, pois ele gerencia os alarmes e ajustes.
- Se a questão mencionar que a demanda de workers SQS depende do trabalho em fila, pense em backlog por tarefa, pois relaciona o trabalho pendente aos workers.
- Se a questão mencionar que uma entre várias políticas de rastreamento de destino solicita scale-out, pense que o scale-out pode prosseguir, pois qualquer política pode solicitá-lo.
- Se a questão mencionar manter um número de requisições por tarefa, pense em `ALBRequestCountPerTarget`, pois mede requisições e não uso de recursos.
- Se a questão mencionar que os workers mostram CPU baixa enquanto a fila cresce, pense em backlog por tarefa, pois tarefas que aguardam outro sistema não consomem muita CPU.

### Para lembrar

- Capacidade mínima 0 permite escalar para zero; fazer scale-out a partir de zero exige um ponto de dados de demanda.
- O rastreamento de destino não faz nada quando a métrica tem dados insuficientes.
- Com múltiplas políticas de rastreamento de destino, qualquer uma pode solicitar scale-out; todas as políticas com scale-in habilitado precisam concordar para fazer scale-in.
- O rastreamento de destino com `ALBRequestCountPerTarget` não tem suporte em implantações blue/green.
- Alvo de backlog = atraso aceitável dividido pelo tempo de processamento por mensagem.
- CPU baixa não significa ociosidade quando as tarefas aguardam outros serviços.

> **Pegadinha:** Aumentar a contagem desejada de tarefas não adiciona hosts EC2 por si só. Um provedor de capacidade gerenciado escala as instâncias.
