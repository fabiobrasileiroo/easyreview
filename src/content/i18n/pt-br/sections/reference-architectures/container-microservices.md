---
source: 845f8f423200
title: Microsserviços em contêineres no ECS e Fargate
facts:
  ecs: O Amazon ECS é um serviço totalmente gerenciado de orquestração de contêineres para implantar, gerenciar e escalar aplicações em contêineres.
  fargate: O AWS Fargate executa contêineres sem provisionar, configurar ou escalar clusters de instâncias EC2; você define CPU e memória por tarefa.
  eks: O Amazon EKS é um serviço Kubernetes totalmente gerenciado que elimina o trabalho de operar clusters Kubernetes.
  eks-compute: Um cluster EKS pode combinar nós do Auto Mode, grupos de nós gerenciados, nós autogerenciados, Fargate e Hybrid Nodes.
  ecr: O Amazon ECR é um registro de imagens de contêineres gerenciado pela AWS com repositórios privados controlados pelo IAM e também repositórios públicos.
  execution-role: O perfil de execução é usado para pulls de imagens do ECR no Fargate, envio ao awslogs e segredos referenciados.
  secrets: Segredos injetados do Secrets Manager exigem secretsmanager:GetSecretValue no perfil de execução.
  task-role: O perfil da tarefa do ECS concede ao código da aplicação permissões de API da AWS; o perfil de execução concede permissões aos agentes para operações como pulls de imagem e envio de logs.
  alb-rules: Um balanceador de carga recebe solicitações de clientes por meio de listeners e usa regras de listener para roteá-las aos destinos registrados em grupos de destino.
  alb-conditions: As condições do ALB podem corresponder a host-header, path-pattern, http-header, http-request-method, source-ip e query-string.
  stateless: Um sistema stateless não mantém dados de sessão em disco local nem em memória entre solicitações, permitindo substituir servidores livremente e que qualquer instância ou função Lambda atenda a qualquer solicitação, o que possibilita o escalonamento horizontal.
  shared-store: A AWS recomenda armazenar o estado da sessão em um repositório compartilhado, como Amazon DynamoDB, Amazon RDS ou Amazon ElastiCache, para que a aplicação escale entre instâncias sem perder sessões.
  sticky: As sticky sessions em um Application Load Balancer mantêm o cliente em uma mesma instância, mas a sessão é perdida se essa instância falhar e a carga pode ficar desigual.
  efs: Tarefas do ECS na plataforma Linux 1.4.0 ou posterior do Fargate podem montar sistemas de arquivos EFS persistentes e compartilhados.
  async: Tornar as interações assíncronas, por exemplo com Amazon SQS, AWS Step Functions, Amazon EventBridge ou Amazon SNS, é ideal para componentes que não precisam de resposta imediata do componente chamado.
  spot: FARGATE_SPOT usa capacidade ociosa e emite um aviso de interrupção com dois minutos de antecedência.
  spot-fallback: O Fargate não substitui automaticamente a capacidade Spot indisponível por capacidade sob demanda.
  redelivery: Se uma mensagem recebida do SQS não for excluída antes de o visibility timeout expirar, ela voltará a ficar disponível para outro recebimento.
  scale-desired: O ECS Service Auto Scaling usa o Application Auto Scaling para alterar o número desejado de tarefas do serviço.
  scale-target: O rastreamento de destino (target tracking) escolhe uma meta de métrica e gerencia automaticamente os alarmes e os ajustes na contagem de tarefas.
  scale-cpu: O ECS publica métricas médias de CPU e memória do serviço para escalonamento.
  scale-queue: Serviços worker do SQS podem escalar usando uma métrica personalizada de backlog por tarefa.
  asg-provider: Um capacity provider de Grupo do Auto Scaling conecta o posicionamento de tarefas do ECS à capacidade de instâncias EC2.
  a2c: O AWS App2Container é uma ferramenta de linha de comando que empacota aplicações compatíveis em execução em servidores como imagens de contêineres sem exigir o código-fonte.
  a2c-closed: O AWS App2Container deixou de aceitar novos clientes em 7 de novembro de 2025.
  a2c-alternative: A AWS recomenda o AWS Transform para novos projetos de modernização em seu aviso de disponibilidade de ferramentas de modernização .NET.
  dlq: Uma dead-letter queue isola mensagens da fila de origem que não puderam ser processadas com sucesso para diagnóstico e processamento posterior.
  dlq-policy: A RedrivePolicy de uma fila de origem identifica deadLetterTargetArn e maxReceiveCount; o SQS move a mensagem quando sua contagem de recebimentos excede maxReceiveCount.
cards:
  reference-architectures-099:
    q: Uma equipe quer executar contêineres sem provisionar, aplicar patches ou escalar hosts EC2, definindo apenas CPU e memória por tarefa. Qual opção de inicialização se encaixa?
    a: "**AWS Fargate** com Amazon ECS (ou EKS)."
  reference-architectures-100:
    q: Uma empresa já executa Kubernetes on-premises e quer as mesmas ferramentas e APIs na AWS sem operar o plano de controle. O que se encaixa?
    a: "**Amazon EKS**, um serviço Kubernetes gerenciado. Seus pods podem ser executados em grupos de nós gerenciados, no Fargate ou em outras opções de computação."
  reference-architectures-101:
    q: As tarefas de contêiner mantêm sessões de usuário em memória, então os usuários perdem a sessão quando as tarefas reduzem a escala. O que resolve isso?
    a: "Tornar as tarefas **stateless**: manter os dados de sessão em um repositório compartilhado, como **DynamoDB** ou **ElastiCache**, para que qualquer tarefa atenda a qualquer solicitação."
  reference-architectures-102:
    q: Um único Application Load Balancer deve enviar /orders para um serviço ECS e /catalog para outro. Como fazer?
    a: "**Regras de listener** com condições **path-pattern**, cada uma encaminhando para o grupo de destino de um serviço."
  reference-architectures-103:
    q: Uma tarefa ECS falha ao iniciar porque não consegue ler uma senha de banco de dados do Secrets Manager, embora o perfil da tarefa permita. O que está errado?
    a: Segredos injetados do Secrets Manager exigem secretsmanager:GetSecretValue no **perfil de execução da tarefa**. O perfil da tarefa cobre apenas chamadas feitas pelo código da aplicação.
  reference-architectures-104:
    q: Um serviço ECS deve adicionar tarefas quando a CPU média subir e removê-las quando cair, sem alarmes para gerenciar manualmente. O que se encaixa?
    a: "**Service Auto Scaling** com uma política de **target tracking** na CPU média. Ele altera a contagem desejada de tarefas e gerencia os alarmes."
  reference-architectures-105:
    q: Um worker de fila no ECS deve escalar conforme o volume de trabalho em espera, não pela CPU. Qual métrica se encaixa?
    a: "Uma métrica personalizada de **backlog por tarefa**: mensagens aguardando divididas pelas tarefas em execução."
  reference-architectures-106:
    q: Workers de fila interrompíveis no ECS devem custar o mínimo possível. Qual capacidade se encaixa e o que acontece se a capacidade Spot estiver indisponível?
    a: "**FARGATE_SPOT**, que emite um aviso de dois minutos antes da interrupção. O Fargate **não** faz fallback automático para capacidade sob demanda."
  reference-architectures-107:
    q: Uma tarefa worker é interrompida enquanto processa uma mensagem SQS que ainda não excluiu. A mensagem é perdida?
    a: Não. Após o **visibility timeout** expirar, a mensagem volta a ficar disponível e outra tarefa a processa, portanto o processamento deve tolerar repetições. Uma mensagem que continua falhando vai para uma **dead-letter queue** após maxReceiveCount recebimentos.
  reference-architectures-108:
    q: Uma empresa quer empacotar aplicações Java e ASP.NET existentes em imagens de contêineres sem o código-fonte. Qual ferramenta foi criada para isso e o que a AWS recomenda para novos projetos?
    a: O **AWS App2Container** empacota essas aplicações em imagens para ECS ou EKS. Ele deixou de aceitar novos clientes em 7 de novembro de 2025, e a AWS direciona novos projetos ao **AWS Transform**.
diagrams:
  container-microservices:
    title: Serviços stateless no Fargate atrás de um balanceador de carga, com worker de fila no Spot
    nodes:
      users:
        label: Clientes
      ecr:
        sub: repositórios de imagens
      secrets:
        sub: segredos injetados
      cw:
        sub: meta de CPU
        info: O target tracking mantém a CPU média próxima à meta alterando a contagem desejada de tarefas do serviço.
      alb:
        sub: regras de caminho
        info: As regras de listener correspondem a path-pattern ou host-header e encaminham para o grupo de destino de cada serviço.
      orders:
        label: Serviço de pedidos
        sub: Tarefas Fargate
        info: O perfil de execução faz o pull da imagem e injeta segredos; o perfil da tarefa concede ao código suas permissões na AWS.
      catalog:
        label: Serviço de catálogo
        sub: Tarefas Fargate
      worker:
        label: Serviço worker
        info: Escala por backlog por tarefa. A capacidade Spot emite um aviso de dois minutos antes da interrupção.
      ddb:
        sub: pedidos e sessões
      efs:
        sub: arquivos compartilhados
      sqs:
        label: Fila SQS
        sub: trabalhos de pedidos
        info: Sua política de redrive define a dead-letter queue e o maxReceiveCount.
      dlq:
        sub: trabalhos com falha
    groups:
      - Região
      - VPC
    steps:
      - A imagem de cada serviço fica no ECR. Quando uma tarefa inicia, o perfil de execução faz o pull da imagem e injeta segredos do Secrets Manager.
      - As regras de listener do balanceador de carga roteiam cada caminho para o grupo de destino do serviço correspondente.
      - Os serviços rodam como tarefas stateless no Fargate, sem servidores para gerenciar. Dados de pedidos e sessões ficam no DynamoDB, para que qualquer tarefa atenda a qualquer solicitação.
      - As tarefas do catálogo montam um sistema de arquivos EFS compartilhado para arquivos de que todas as tarefas precisam.
      - O serviço de pedidos coloca trabalhos lentos em uma fila SQS e responde imediatamente; um serviço worker no Fargate Spot consulta a fila e os processa.
      - O Service Auto Scaling usa target tracking na CPU média para alterar a contagem desejada de tarefas. O worker escala pelo backlog da fila por tarefa.
      - Se o Spot recuperar uma tarefa worker, as mensagens não excluídas voltam a ficar visíveis após o visibility timeout, e outra tarefa tenta processá-las novamente. Uma mensagem recebida mais de maxReceiveCount vezes vai para a dead-letter queue.
---
Questões de contêineres descrevem vários serviços pequenos que precisam escalar de forma independente, implantar sem servidores para gerenciar e suportar tarefas entrando e saindo. A resposta padrão: um balanceador de carga roteando por caminho, serviços stateless no Fargate, estado em armazenamentos gerenciados, filas entre serviços e políticas de escalonamento por serviço.

### Como funciona

1. As imagens ficam no ECR. O perfil de execução da tarefa faz o pull delas e injeta segredos; o perfil da tarefa concede ao código suas permissões na AWS.
2. Um Application Load Balancer roteia cada caminho ou host para o grupo de destino de um serviço ECS.
3. As tarefas são stateless: sessões e dados ficam no DynamoDB, e arquivos compartilhados por todas as tarefas ficam no EFS.
4. Trabalho lento passa pelo SQS até um serviço worker, que pode rodar no Fargate Spot porque uma tarefa perdida apenas atrasa uma mensagem.
5. O Service Auto Scaling altera a contagem desejada de tarefas: target tracking em CPU para serviços web, backlog por tarefa para workers.

| Decisão | Escolha | Quando |
|---|---|---|
| Orquestrador | ECS | Orquestração nativa AWS com menos operação |
| Orquestrador | EKS | Ferramentas e APIs Kubernetes são exigidas |
| Computação | Fargate | Sem hosts para gerenciar; CPU e memória por tarefa |
| Computação | EC2 com capacity provider | Controle de instância; ECS aloca tarefas no Grupo do Auto Scaling |
| Workers interrompíveis | Fargate Spot | Trabalho pode ser reprocessado; sem fallback automático sob demanda |
| Estado compartilhado | DynamoDB, ElastiCache, EFS | Qualquer tarefa deve atender a qualquer solicitação |

### Dicas para a prova

- Se a questão mencionar contêineres sem gerenciar servidores, pense em Fargate.
- Se a questão mencionar manifestos ou ferramentas Kubernetes existentes, pense em EKS.
- Se a questão mencionar rotear caminhos para serviços diferentes atrás de um único endpoint, pense em regras de listener do ALB.
- Se a questão mencionar sessões perdidas quando tarefas reduzem a escala, pense em armazenamento de sessão compartilhado, pois tarefas stateless podem ser substituídas livremente.
- Se a questão mencionar que uma tarefa não consegue fazer pull da imagem ou ler um segredo injetado, pense no perfil de execução da tarefa.
- Se a questão mencionar escalar workers por mensagens aguardando, pense em backlog por tarefa.

### Para lembrar

- Perfil de execução: pulls de imagem, logs, segredos injetados. Perfil da tarefa: chamadas AWS da aplicação.
- Fargate Spot emite aviso de dois minutos e não tem fallback automático para sob demanda.
- Service Auto Scaling altera a contagem desejada de tarefas; um capacity provider vincula tarefas à capacidade EC2.

> **Pegadinha:** Sticky sessions não tornam um serviço stateless. Se uma tarefa com sessões for substituída, esses usuários perdem a sessão; mantenha o estado em um armazenamento compartilhado.
