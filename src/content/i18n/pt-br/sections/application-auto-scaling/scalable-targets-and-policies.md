---
source: 9cd6b24a3613
title: Destinos escaláveis e políticas
facts:
  service-scope: O Application Auto Scaling escala dimensões de recursos compatíveis, incluindo contagem de tarefas de serviço do ECS, capacidade de tabelas e índices do DynamoDB, réplicas do Aurora e simultaneidade provisionada do Lambda.
  ec2-distinction: Grupos do EC2 Auto Scaling usam o Amazon EC2 Auto Scaling em vez do Application Auto Scaling.
  ecs-capacity: O escalonamento automático de clusters do ECS usa o escalonamento gerenciado em provedores de capacidade do Grupo do Auto Scaling para ajustar as instâncias EC2 disponíveis para as tarefas.
  target-id: Um destino escalável é identificado de forma exclusiva pelo namespace do serviço, ID do recurso e dimensão escalável.
  bounds: Registrar um destino escalável exige capacidade mínima e máxima; as políticas de escalonamento operam dentro desses limites.
  ecs-dimension: Para o escalonamento de serviço do ECS, o namespace é ecs, o ID do recurso é service/cluster-name/service-name e a dimensão é ecs:service:DesiredCount.
  target-tracking: O rastreamento de destino mantém uma métrica de utilização ou taxa de transferência desejada gerenciando alarmes do CloudWatch e calculando alterações de capacidade.
  metric: Uma métrica de rastreamento de destino deve representar uma utilização que varie proporcionalmente à capacidade do destino, como CPU média ou solicitações por destino.
  alarm-ownership: Não crie, edite ou exclua manualmente alarmes do CloudWatch gerenciados por uma política de rastreamento de destino.
  missing-data: Dados de métrica ausentes no rastreamento de destino podem colocar os alarmes em INSUFFICIENT_DATA, impedindo o escalonamento até que novos dados estejam disponíveis.
  multiple: Com várias políticas de rastreamento de destino, qualquer política pode acionar o scale-out, mas todas as políticas com scale-in habilitado precisam concordar antes do scale-in.
  cooldown: Um cooldown dá tempo para uma atividade de escalonamento anterior fazer efeito; um cooldown de scale-in não impede um scale-out urgente.
  cooldown-defaults: O cooldown padrão do rastreamento de destino é de 300 segundos para ECS e Aurora, e 0 ou null para DynamoDB e simultaneidade provisionada do Lambda; null é tratado como zero.
  step: Com o escalonamento por etapas, você gerencia os alarmes do CloudWatch. O ajuste de capacidade depende de quanto a métrica ultrapassa o limite do alarme.
  step-support: O escalonamento por etapas oferece suporte a serviços do ECS e clusters do Aurora, mas não lista DynamoDB ou simultaneidade provisionada do Lambda como destinos escaláveis compatíveis.
  scheduled: Ações programadas alteram a capacidade mínima ou máxima em horários configurados e podem funcionar em conjunto com políticas de escalonamento dinâmico.
  predictive: O escalonamento preditivo do ECS usa a demanda histórica para prever a capacidade, pode funcionar com escalonamento dinâmico e não faz scale-in de tarefas por conta própria.
  predictive-mode: O escalonamento preditivo usa ForecastOnly por padrão; ForecastAndScale habilita alterações de capacidade com base em previsões.
  plan-strategies: "Um plano de escalonamento do AWS Auto Scaling possui três estratégias prontas: 40% de utilização para priorizar disponibilidade, 50% para equilibrar disponibilidade e custo e 70% para priorizar custo."
cards:
  application-auto-scaling-001:
    q: Quais cargas de trabalho usam o Application Auto Scaling e como o escalonamento de capacidade de cluster do ECS difere?
    a: O Application Auto Scaling gerencia a contagem de tarefas de serviço do ECS, capacidade do DynamoDB, réplicas do Aurora e simultaneidade provisionada do Lambda. Grupos do EC2 usam o EC2 Auto Scaling; o escalonamento automático de cluster do ECS ajusta instâncias EC2 por meio de provedores de capacidade de ASG.
  application-auto-scaling-002:
    q: Um serviço do Amazon ECS precisa escalar sua contagem de tarefas conforme a demanda muda. Qual serviço de escalonamento da AWS se aplica?
    a: O Application Auto Scaling pode ajustar a contagem de tarefas do serviço ECS dentro da capacidade mínima e máxima configurada.
  application-auto-scaling-003:
    q: Um serviço do ECS deve manter uma utilização média de CPU escolhida sem alarmes mantidos manualmente. Qual política do Application Auto Scaling se aplica?
    a: Rastreamento de destino (target tracking). Ele cria e gerencia alarmes do CloudWatch e calcula alterações de capacidade para se aproximar do alvo.
  application-auto-scaling-004:
    q: Uma aplicação precisa de incrementos de capacidade diferentes para violações de alarme pequenas e grandes. Qual política do Application Auto Scaling se aplica?
    a: Escalonamento por etapas (step scaling). A equipe gerencia os alarmes do CloudWatch e define os ajustes pelo tamanho da violação. Verifique se o recurso oferece suporte ao escalonamento por etapas.
  application-auto-scaling-005:
    q: Uma aplicação do ECS espera uma janela de alto movimento conhecida e precisa de capacidade antes de começar. Qual recurso do Application Auto Scaling se aplica?
    a: Escalonamento programado (scheduled scaling). Aumente a capacidade mínima antes da janela de pico e deixe as políticas dinâmicas operarem dentro dos limites programados.
  application-auto-scaling-006:
    q: Um alarme de rastreamento de destino do Application Auto Scaling entra em INSUFFICIENT_DATA. Amostras ausentes devem ser tratadas como permissão para fazer scale-in?
    a: Não. O rastreamento de destino não consegue escalar enquanto os dados de métrica necessários estiverem ausentes. Restaure o envio das métricas.
  application-auto-scaling-007:
    q: Duas políticas de rastreamento de destino do Application Auto Scaling discordam sobre o scale-in. O que acontece?
    a: O scale-in aguarda até que todas as políticas com scale-in habilitado concordem. Qualquer uma das políticas pode solicitar scale-out.
  application-auto-scaling-008:
    q: Aumentar a contagem de tarefas de um serviço ECS pelo Application Auto Scaling também escala diretamente seu Grupo do EC2 Auto Scaling?
    a: Não. O escalonamento de tarefas do serviço e o escalonamento de instâncias do cluster são separados. Use o escalonamento gerenciado do ECS em um provedor de capacidade de ASG para a capacidade EC2 subjacente.
  application-auto-scaling-009:
    q: Uma aplicação tem um pico diário de tráfego previsível. Como o Application Auto Scaling pode preparar a capacidade?
    a: Use o escalonamento programado para alterar a capacidade mínima ou máxima em horários configurados. Ele pode funcionar em conjunto com o escalonamento dinâmico.
  application-auto-scaling-010:
    q: Um serviço ECS tem padrões de demanda recorrentes e inicialização lenta de tarefas. Como a equipe deve avaliar o escalonamento preditivo?
    a: Comece com ForecastOnly, avalie as previsões e use ForecastAndScale para habilitar alterações de capacidade orientadas por previsão. Combine com escalonamento dinâmico para scale-in e alterações inesperadas.
  application-auto-scaling-012:
    q: Uma aplicação atrás de um plano de escalonamento do AWS Auto Scaling tem picos repentinos de tráfego, e a disponibilidade importa mais do que o custo. Qual estratégia se aplica?
    a: |-
      **Optimize for availability**, que mantém a utilização em 40% e deixa capacidade reserva.
      Optimize for cost mantém 70%.
diagrams:
  application-scaling-loop:
    title: Rastreamento de destino ajusta a contagem de tarefas do serviço ECS
    nodes:
      metric:
        label: Métrica do CloudWatch
      policy:
        label: Política de escalonamento
      ecs:
        label: Contagem de tarefas ECS
    steps:
      - Alarme gerenciado
      - Ajustar dentro dos limites
---
O Application Auto Scaling altera a capacidade de um recurso compatível conforme a demanda muda. Ele escala uma dimensão de recurso de uma aplicação, como a contagem de tarefas de um serviço ECS ou a capacidade provisionada do DynamoDB. Uma dimensão escalável é o valor específico de capacidade que o serviço pode alterar.

### Como funciona

1. Registre um destino escalável usando seu namespace de serviço, ID do recurso e dimensão escalável. O namespace identifica o serviço. Defina a capacidade mínima e máxima.
2. Para o ECS, use o namespace `ecs`, o ID do recurso `service/cluster-name/service-name` e a dimensão `ecs:service:DesiredCount`.
3. Escolha um mecanismo de escalonamento. O rastreamento de destino gerencia seus próprios alarmes do CloudWatch; o escalonamento por etapas exige alarmes gerenciados por você. Uma violação de alarme significa que uma métrica ultrapassou o limite configurado.
4. As políticas ajustam a capacidade dentro dos limites do destino. Um cooldown permite que uma alteração anterior faça efeito. Durante um cooldown de scale-in, um scale-out necessário ainda pode ser executado.
5. Use ações programadas para alterar os limites de capacidade antes de cargas previsíveis. Para previsões de demanda histórica do ECS, o escalonamento preditivo pode funcionar em conjunto com políticas dinâmicas.

| Requisito | Mecanismo | Controle |
|---|---|---|
| Manter a utilização média escolhida | Rastreamento de destino | Alarmes e ajustes gerenciados pelo serviço |
| Incrementos diferentes conforme o tamanho da violação do alarme | Escalonamento por etapas | Alarmes gerenciados pelo cliente e ajustes por etapa |
| Preparar-se para uma janela de tempo conhecida | Escalonamento programado | Alterações programadas de mínimo ou máximo |
| Prever demanda recorrente do ECS | Escalonamento preditivo | Previsões de demanda histórica |

O scale-out adiciona capacidade; o scale-in a remove. O rastreamento de destino precisa de uma métrica que reflita a utilização da capacidade, como CPU média ou solicitações por destino. Dados ausentes podem deixar o alarme em `INSUFFICIENT_DATA` e impedir o escalonamento. Deixe os alarmes gerenciados por política sob o controle do Application Auto Scaling.

### Dicas para a prova

- Se a questão mencionar escalar tarefas do ECS, capacidade do DynamoDB, réplicas de leitura do Aurora ou simultaneidade provisionada do Lambda, pense em Application Auto Scaling, porque essas são dimensões de recursos compatíveis.
- Se a questão mencionar manter a utilização próxima a um alvo com o mínimo de gerenciamento de alarmes, pense em rastreamento de destino, porque ele gerencia os alarmes e os ajustes.
- Se a questão mencionar que tarefas do ECS estão sem capacidade de EC2, pense em escalonamento gerenciado de provedor de capacidade do ASG, porque a contagem de tarefas e a capacidade de instâncias do cluster são separadas.
- Se a questão mencionar preparar-se para horário comercial conhecido, pense em escalonamento programado, porque ele pode elevar os limites de capacidade antes que as solicitações cheguem.

### Para lembrar

- Um destino escalável precisa de namespace, ID do recurso, dimensão, mínimo e máximo.
- Metas de plano de escalonamento: 40% para disponibilidade, 50% equilibrado, 70% para custo.
- Cooldown padrão do rastreamento de destino: 300 segundos para ECS e Aurora; 0 ou null para DynamoDB e simultaneidade provisionada do Lambda.
- Com várias políticas de rastreamento de destino, qualquer uma pode fazer scale-out; todas as políticas com scale-in habilitado devem concordar para fazer scale-in.
- O escalonamento preditivo usa `ForecastOnly` por padrão. `ForecastAndScale` habilita o escalonamento orientado por previsão. O escalonamento preditivo sozinho não remove tarefas do ECS.
- O suporte das políticas varia. O escalonamento por etapas não oferece suporte a todos os destinos do Application Auto Scaling.

> **Pegadinha:** O Application Auto Scaling é um serviço separado do EC2 Auto Scaling. Registrar um destino de serviço ECS altera a contagem de tarefas, não o tamanho do Grupo do EC2 Auto Scaling que hospeda essas tarefas.
