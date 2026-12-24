---
source: 6d0a4b766905
title: Provedores de capacidade
facts:
  ecs-capacity-purpose: Um provedor de capacidade do grupo do Auto Scaling conecta o posicionamento de tarefas do ECS à capacidade de instâncias EC2.
  ecs-capacity-managed: O escalonamento gerenciado permite que o ECS controle o grupo do Auto Scaling usando uma política de rastreamento de destino e alarmes do CloudWatch.
  ecs-capacity-max: O MaxSize do grupo do Auto Scaling deve ser maior que 0 para permitir o scale-out.
  ecs-capacity-provisioning: Se um grupo do Auto Scaling não puder crescer para acomodar tarefas, as tarefas não avançarão além de PROVISIONING.
  ecs-capacity-associate: Associe um provedor de capacidade ao cluster antes de usá-lo em uma estratégia de provedor de capacidade.
  ecs-capacity-base: O valor base de uma estratégia posiciona um número mínimo de tarefas em um provedor antes da distribuição por peso; o padrão de base é 0.
  ecs-capacity-weight: O valor weight da estratégia controla a distribuição relativa de tarefas após o base; pelo menos um provedor deve ter peso positivo.
  ecs-capacity-mix: Um cluster pode ter provedores de capacidade de ASG e Fargate, mas uma estratégia não pode misturar esses dois tipos de provedores.
  ecs-capacity-spot: FARGATE_SPOT usa capacidade ociosa e fornece um aviso de interrupção de dois minutos.
  ecs-capacity-fallback: O Fargate não substitui automaticamente a capacidade Spot indisponível por capacidade sob demanda.
  ecs-capacity-spare: Um targetCapacity abaixo de 100% mantém capacidade de instâncias de reserva para tarefas futuras.
  reservation-metric: O escalonamento gerenciado do ECS usa CapacityProviderReservation, a razão entre as instâncias EC2 necessárias e as instâncias em execução, para controlar a capacidade.
cards:
  ecs-014:
    q: Um serviço ECS EC2 faz scale-out, mas as tarefas permanecem pendentes aguardando recursos de host. Qual controle de capacidade é necessário?
    a: Use um provedor de capacidade do grupo do Auto Scaling com escalonamento gerenciado e verifique seu MaxSize e a adequação das tarefas. O auto scaling do serviço altera a contagem de tarefas; o provedor de capacidade fornece os hosts.
  ecs-045:
    q: Um serviço ECS Fargate Spot não consegue obter capacidade. O Fargate executará essas tarefas automaticamente sob demanda?
    a: Não. O Fargate não substitui automaticamente a capacidade Spot por capacidade sob demanda. Tarefas Spot recebem um aviso de dois minutos quando são interrompidas.
  ecs-046:
    q: Uma equipe do ECS precisa de hosts EC2 de reserva para que as tarefas iniciem sem aguardar a inicialização de instâncias. Qual configuração ajuda?
    a: Defina targetCapacity do provedor de capacidade abaixo de 100% para manter capacidade de instâncias de reserva.
  ecs-047:
    q: Como uma estratégia de provedor de capacidade do ECS usa base e weight?
    a: Atende primeiro ao base de um único provedor e depois distribui as tarefas pelos pesos relativos. O padrão de base é 0, e pelo menos um provedor precisa de peso positivo.
  ecs-082:
    q: Uma única estratégia de provedor de capacidade do Amazon ECS pode dividir tarefas entre um provedor de capacidade do grupo do Auto Scaling do EC2 e um provedor de capacidade do Fargate?
    a: Não. Um cluster pode ter provedores de capacidade do grupo do Auto Scaling e do Fargate, mas uma única estratégia não pode misturar esses dois tipos de provedores.
diagrams:
  ecs-capacity-demand:
    title: A demanda de tarefas vira capacidade EC2
    nodes:
      ecs:
        sub: demanda de tarefas
      asg:
        sub: política gerenciada
      host:
        label: Instâncias EC2
        sub: registram-se no cluster
    steps:
      - O escalonamento gerenciado do ECS ajusta a capacidade desejada do grupo do Auto Scaling a partir da demanda de tarefas.
      - O grupo inicia instâncias que se registram no ECS para hospedar tarefas em espera.
---
Um provedor de capacidade conecta a demanda de tarefas do ECS à computação que as executa. Para o EC2, o escalonamento gerenciado ajusta um grupo do Auto Scaling, o conjunto de hosts que pode crescer ou encolher conforme as tarefas precisam de capacidade.

### Como funciona

1. Associe um provedor de capacidade do grupo do Auto Scaling ao cluster do ECS. Use-o na estratégia de provedor de capacidade do serviço, isto é, nas regras de distribuição de tarefas entre provedores.
2. Atenda ao `base`, uma contagem mínima de tarefas atribuída a um provedor. Distribua as tarefas restantes por `weight`, uma participação relativa. O padrão de `base` é 0; pelo menos um `weight` deve ser positivo.
3. Habilite o escalonamento gerenciado para que o ECS ajuste o grupo do Auto Scaling conforme as tarefas precisem de capacidade EC2. Mantenha `MaxSize` acima de 0 para que o grupo possa crescer.
4. Defina `targetCapacity` abaixo de 100% quando as tarefas precisarem de capacidade de host de reserva.

Um cluster pode conter provedores ASG e Fargate, mas uma estratégia não pode misturar esses tipos. `FARGATE_SPOT` usa capacidade ociosa para cargas de trabalho que toleram interrupção. Ele fornece um aviso de dois minutos; a capacidade Spot indisponível não faz fallback automático para capacidade sob demanda.

### Dicas para a prova

- Se a questão mencionar escalar a capacidade EC2 para posicionamento de tarefas do ECS, pense em escalonamento gerenciado e CapacityProviderReservation, porque a métrica compara instâncias necessárias e em execução.
- Se a questão mencionar que o scale-out do serviço ECS deixa tarefas aguardando recursos EC2, pense em provedor de capacidade gerenciado, porque a contagem desejada de tarefas e a contagem de hosts são controles separados.
- Se a questão mencionar que uma estratégia precisa de uma contagem mínima de tarefas em um provedor, pense em `base`, porque o ECS a atende antes de distribuir por peso.
- Se a questão mencionar que as tarefas devem iniciar sem aguardar hosts, pense em um target abaixo de 100%, porque isso mantém capacidade de reserva.

### Para lembrar

- `base` tem padrão 0; pelo menos um peso de provedor deve ser positivo.
- Um grupo que não pode crescer pode deixar tarefas em `PROVISIONING`.

> **Pegadinha:** O Fargate Spot não garante substituição automática sob demanda quando a capacidade Spot está indisponível.
