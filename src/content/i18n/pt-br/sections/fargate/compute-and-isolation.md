---
source: 810bbcdb24fc
title: Computação e isolamento
facts:
  compute: O Fargate executa contêineres do ECS sem que os clientes precisem provisionar, aplicar patches ou escalar hosts de contêineres.
  task: Uma tarefa do ECS Fargate possui um limite de isolamento que separa seu kernel, CPU, memória e interface de rede das demais tarefas.
  shared: Contêineres dentro de uma tarefa do Fargate compartilham os recursos da tarefa e podem se comunicar via localhost.
  roles: O perfil de tarefa do ECS concede ao código da aplicação permissões de API da AWS; o perfil de execução concede aos agentes permissões para operações como pull de imagens e entrega de logs.
  ec2: Em instâncias de contêiner do ECS EC2, os contêineres podem potencialmente acessar credenciais de outras tarefas ou metadados da instância, a menos que o acesso seja restrito.
  definition: As definições de tarefa do ECS Fargate especificam CPU, memória e compatibilidade com FARGATE, além de exigirem rede awsvpc.
  privileged: O Fargate não oferece suporte a contêineres privilegiados nem a acesso ao host subjacente.
  platform: Uma versão de plataforma do Fargate identifica o kernel e o ambiente de runtime do contêiner; tarefas em execução permanecem em uma revisão durante todo o seu ciclo de vida.
  revision: Uma nova tarefa do Fargate inicia na revisão mais recente da versão de plataforma selecionada.
  scale: Escalar um serviço do ECS Fargate sem alterações utiliza a versão de plataforma especificada pela implantação atual.
  deploy: Alterar a versão de plataforma de um serviço exige uma implantação; forçar uma nova implantação pode substituir tarefas sem alterar a definição do serviço.
  efs: Tarefas do ECS na plataforma Linux do Fargate 1.4.0 ou posterior podem montar sistemas de arquivos EFS persistentes e compartilhados.
  balancers: O ECS Fargate oferece suporte a Application, Network e Gateway Load Balancers.
  targets: Os grupos de destino do balanceador de carga para tarefas do ECS Fargate usam o tipo de destino ip em vez de instance.
  no-classic: Classic Load Balancers não são compatíveis com serviços do ECS Fargate.
  scheduled: O EventBridge Scheduler pode executar tarefas do ECS em horários ou intervalos especificados.
  eks: O EKS executa pods Kubernetes no Fargate com um limite de computação individual por pod.
  selectors: Perfis do EKS Fargate selecionam pods por namespace e rótulos opcionais.
  eks-limits: O EKS Fargate não oferece suporte a DaemonSets, contêineres privilegiados, HostPort, HostNetwork ou GPUs.
  eks-efs: O EKS Fargate oferece suporte a volumes persistentes EFS provisionados estaticamente, não a provisionamento dinâmico.
  eks-ebs: Volumes EBS não podem ser montados em pods do EKS Fargate.
  pricing: O AWS Fargate é cobrado por segundo, com mínimo de um minuto, pela vCPU e memória alocadas a cada tarefa, independentemente de serem totalmente utilizadas.
  fargate-linux-largest: O maior tamanho listado de tarefa Linux do Fargate é de 32 vCPUs com até 244 GB de memória.
  linux-ephemeral-storage: Tarefas Linux do Fargate na versão de plataforma 1.4.0 ou posterior recebem pelo menos 20 GiB de armazenamento efêmero por padrão.
cards:
  fargate-001:
    q: Quem gerencia os hosts de contêineres no ECS Fargate e qual é o limite de isolamento?
    a: A AWS gerencia os hosts de computação do Fargate. Cada tarefa é isolada de outras tarefas, enquanto contêineres dentro de uma mesma tarefa compartilham recursos. Instâncias de contêiner EC2 precisam de controles para restringir o acesso aos metadados da instância e a outras credenciais.
  fargate-004:
    q: Uma aplicação ECS no AWS Fargate precisa de um sistema de arquivos persistente e compartilhado para suas tarefas. Qual opção de armazenamento se encaixa?
    a: Use o Amazon EFS. Tarefas do ECS na plataforma Linux do Fargate 1.4.0 ou posterior podem montar sistemas de arquivos EFS persistentes e compartilhados.
  fargate-005:
    q: O que isola uma tarefa do Amazon ECS Fargate de outra?
    a: Cada tarefa tem seu próprio kernel, CPU, memória e interface de rede.
  fargate-006:
    q: Uma carga de trabalho Kubernetes no EKS precisa de um DaemonSet privilegiado com rede do host. O Fargate é adequado?
    a: Não. O EKS Fargate não oferece suporte a DaemonSets, contêineres privilegiados ou HostNetwork.
  fargate-007:
    q: Como o EKS decide quais pods Kubernetes são executados no Fargate?
    a: Um perfil do Fargate seleciona pods usando um namespace e rótulos opcionais.
  fargate-008:
    q: Um pod do EKS Fargate pode montar um volume persistente EBS?
    a: Não. Use o armazenamento persistente EFS compatível com provisionamento estático quando arquivos compartilhados atenderem à carga de trabalho.
  fargate-009:
    q: Qual tipo de destino um Application Load Balancer deve usar para um serviço do ECS Fargate?
    a: ip. As tarefas do Fargate usam interfaces de rede da tarefa em vez de destinos de instância EC2. Classic Load Balancers não são compatíveis.
  fargate-010:
    q: Uma aplicação em um contêiner do ECS Fargate chama o S3. Suas permissões do S3 devem ser colocadas apenas no perfil de execução da tarefa?
    a: Não. Permissões de API da aplicação pertencem ao perfil de tarefa. O perfil de execução fornece permissões ao agente para inicialização e entrega de logs.
  fargate-016:
    q: Uma equipe quer executar pods Kubernetes sem gerenciar os hosts de computação subjacentes. Qual integração do AWS Fargate se encaixa?
    a: Use o Amazon EKS no Fargate. Cada pod é executado com seu próprio limite de computação.
  fargate-019:
    q: Qual é a maior combinação listada de CPU e memória para uma tarefa Linux do Amazon ECS Fargate?
    a: 32 vCPUs e 244 GB de memória.
  fargate-018:
    q: Quanto de armazenamento efêmero uma tarefa Linux do AWS Fargate recebe por padrão na versão de plataforma 1.4.0 ou posterior?
    a: Pelo menos 20 GiB.
diagrams:
  fargate-task-launch:
    title: O ECS posiciona uma tarefa em computação gerenciada
    nodes:
      definition:
        label: Definição de tarefa
      fargate:
        label: Tarefa do Fargate
    steps:
      - Defina a carga de trabalho de contêiner, CPU, memória e rede para o Fargate.
      - O ECS executa a tarefa com seu próprio limite de computação no Fargate.
---
O Fargate fornece computação para contêineres sem exigir que você gerencie os hosts de trabalho. O ECS executa tarefas, grupos de contêineres implantados juntos, enquanto o EKS executa pods Kubernetes. O limite de isolamento envolve cada tarefa ou pod, e não cada contêiner dentro dele.

### Como funciona

1. Para o ECS, registre uma definição de tarefa do Fargate, a descrição dos contêineres e sua CPU, memória e rede necessárias. O Fargate exige o modo awsvpc, que atribui à tarefa uma interface de rede da VPC.
2. Conceda ao código da aplicação seu perfil de tarefa e às operações de inicialização seu perfil de execução. Contêineres em uma tarefa compartilham recursos e podem se comunicar via localhost; tarefas separadas têm limites de computação distintos.
3. Execute tarefas diretamente ou use uma implantação de serviço do ECS. O EventBridge Scheduler pode iniciar tarefas em horários especificados. A plataforma Linux 1.4.0 ou posterior oferece suporte ao EFS, armazenamento compartilhado de arquivos que persiste além da tarefa.
4. Para o EKS, defina um perfil do Fargate cujos seletores correspondam ao namespace de um pod, seu agrupamento no Kubernetes, e a rótulos opcionais, suas tags de identificação chave-valor. O EKS agenda os pods correspondentes no Fargate.
5. Planeje a substituição de tarefas para atualizações de plataforma. Uma versão de plataforma identifica um ambiente de runtime; uma revisão é uma atualização dentro dessa versão. Tarefas em execução mantêm sua revisão até serem substituídas.

| Requisito da carga de trabalho | Comportamento do Fargate |
|---|---|
| Balanceamento de carga do ECS | Application, Network e Gateway Load Balancers são compatíveis; use destinos IP |
| Classic Load Balancer | Sem suporte no ECS Fargate |
| Contêineres privilegiados ou acesso ao host subjacente | Sem suporte |
| EKS DaemonSet, um pod em cada nó | Sem suporte |
| EKS HostPort ou HostNetwork, que usam portas ou rede do host | Sem suporte |
| Carga de trabalho de GPU no EKS | Sem suporte |
| Arquivos persistentes no EKS | EFS com provisionamento estático, em que o armazenamento é preparado com antecedência |
| Volume EBS no EKS | Não pode ser montado em pods |

### Dicas para a prova

- Se a questão mencionar adotar uma versão de plataforma mais recente de um serviço do ECS, pense em uma nova implantação, porque o aumento de escala mantém a versão da implantação atual.
- Se a questão mencionar arquivos persistentes compartilhados entre tarefas Linux do ECS, pense no EFS em plataformas Fargate compatíveis, porque o sistema de arquivos é compartilhado entre tarefas.
- Se a questão mencionar escolher pods do EKS por namespace e rótulos, pense em perfis do Fargate, porque seus seletores controlam o posicionamento dos pods.

### Para lembrar

- Maior tarefa Linux listada do Fargate: 32 vCPUs e 244 GB de memória.
- Novas tarefas usam a revisão mais recente da versão de plataforma selecionada. O aumento de escala de um serviço inalterado mantém a versão da implantação atual.
- Uma implantação forçada substitui tarefas sem exigir alteração na definição do serviço.
- O perfil de tarefa autoriza chamadas de API da aplicação; o perfil de execução autoriza operações do agente.
- Cargas de trabalho de contêineres no EC2 precisam de restrições nos metadados da instância, o serviço do host que pode expor credenciais do perfil da instância.

> **Pegadinha:** Contêineres dentro da mesma tarefa do Fargate compartilham seus recursos. O isolamento por tarefa não cria um limite de segurança separado entre esses contêineres.
