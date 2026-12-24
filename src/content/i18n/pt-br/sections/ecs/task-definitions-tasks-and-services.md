---
source: 2522336bad59
title: Definições de tarefa, tarefas e serviços
facts:
  docker-volume-capacity: Volumes Docker do ECS oferecem suporte a tarefas EC2 e não têm suporte no Fargate.
  alb-dynamic-ports: Um serviço do ECS que usa um Application Load Balancer pode usar portas dinâmicas de host para executar várias tarefas em uma instância de contêiner EC2.
  classic-static-ports: Um Classic Load Balancer não pode usar mapeamento dinâmico de portas para tarefas do ECS, limitando essa configuração a uma tarefa de serviço por host EC2.
  ecs-model-definition: Uma definição de tarefa é uma descrição em JSON dos contêineres e das configurações usadas para executar uma aplicação.
  ecs-model-task-role-arn: O campo taskRoleArn em uma definição de tarefa especifica o perfil do IAM usado pelos contêineres da tarefa para chamar APIs da AWS.
  ecs-model-task: Uma tarefa é uma instância de uma definição de tarefa dentro de um cluster; a mesma definição pode iniciar várias tarefas usando as mesmas imagens de contêiner.
  ecs-model-service: Um serviço mantém sua contagem desejada de tarefas e substitui tarefas que falharam ou foram interrompidas.
  ecs-model-standalone: Tarefas autônomas são adequadas para trabalhos em lote e tarefas executadas uma vez, em vez de continuamente.
  ecs-model-events: Regras do EventBridge podem ter tarefas do ECS como destino, e o EventBridge Scheduler pode iniciar tarefas de forma agendada.
  ecs-model-stop: StopTask interrompe a tarefa em execução especificada.
  ecs-model-replica: REPLICA mantém uma contagem desejada de tarefas em um cluster.
  ecs-model-daemon: DAEMON posiciona uma tarefa em cada instância de contêiner ativa elegível e não tem suporte no Fargate.
  ecs-model-dockerfile: Um Dockerfile descreve a compilação de uma imagem; docker build compila uma imagem, docker run a inicia e docker tag a nomeia para um registro.
  ecs-model-registry: Uma imagem pode ser testada localmente, marcada com o URI de um repositório ECR e enviada ao ECR para ser referenciada por uma definição de tarefa.
  ecs-model-layers: As camadas de imagem são somente leitura; cada contêiner adiciona sua própria camada gravável.
  ecs-model-disposable: Alterações na camada gravável de um contêiner não sobrevivem à substituição do contêiner; dados persistentes exigem armazenamento externo.
  ecs-model-efs: O EFS fornece armazenamento de arquivos persistente compartilhado para tarefas Linux no EC2 e no Fargate.
  ecs-model-efs-version: O Fargate Linux oferece suporte ao EFS a partir da versão de plataforma 1.4.0.
  ecs-model-s3-files: Um volume S3 Files monta uma interface de sistema de arquivos para dados de bucket do S3 usando s3filesVolumeConfiguration.
  ecs-model-s3-security: Volumes S3 Files exigem um perfil do IAM da tarefa e impõem criptografia em trânsito.
  ecs-model-ebs: Volumes de tarefa EBS oferecem suporte ao EC2 e ao Fargate; volumes de tarefas de serviço são efêmeros, enquanto volumes de tarefas autônomas podem persistir.
  ecs-model-bind: Bind mounts podem compartilhar arquivos entre contêineres em uma tarefa e são uma opção de armazenamento efêmero.
  ecs-model-load-balancers: Serviços Fargate oferecem suporte a Application, Network e Gateway Load Balancers.
  ecs-model-routing: Application Load Balancers roteiam HTTP/HTTPS; Network Load Balancers roteiam TCP/UDP; Gateway Load Balancers atendem appliances virtuais.
  ecs-model-classic: Classic Load Balancers não têm suporte para serviços Fargate.
  ecs-model-awsvpc: O Fargate exige rede awsvpc; suas tarefas possuem uma interface de rede elástica.
  ecs-model-ip: Grupos de destino de balanceador de carga para serviços Fargate devem usar destinos ip em vez de destinos instance.
  ecs-model-container: Contêineres empacotam o código da aplicação e suas dependências juntos para que a aplicação execute de forma consistente nos ambientes compatíveis.
  ecs-model-volume: Um volume de tarefa expõe um local de armazenamento aos seus contêineres.
  ecs-model-s3-date: O Amazon S3 Files foi lançado em abril de 2026.
  image-digest: Uma definição de contêiner pode referenciar uma imagem por digest (repository@sha256:...), garantindo que toda tarefa execute exatamente aquela imagem.
  shared-kernel: Contêineres possuem seus próprios sistemas de arquivos, processos e recursos de rede enquanto usam o kernel do host diretamente; cada máquina virtual executa seu próprio sistema operacional convidado.
  cli-create-service: O comando create-service do ECS aceita uma definição de tarefa e uma contagem desejada e assume o cluster padrão quando nenhum cluster é especificado.
  cli-run-task: O comando run-task do ECS inicia uma tarefa a partir de uma definição de tarefa.
  fargate-shared-resources: Contêineres em uma mesma tarefa ECS Fargate compartilham seus recursos de computação e armazenamento efêmero.
  placement-order: Para tarefas EC2, o ECS verifica requisitos de recursos e restrições de posicionamento antes de aplicar estratégias de posicionamento.
  placement-best-effort: Estratégias de posicionamento do ECS no EC2 atuam por melhor esforço; restrições de posicionamento são obrigatórias.
  placement-distinct: A restrição de posicionamento distinctInstance do ECS posiciona tarefas em instâncias de contêiner diferentes.
  placement-api: Estratégias de posicionamento do ECS podem ser definidas ao executar uma tarefa ou ao criar ou atualizar um serviço.
  ecs-service-linked-role: O perfil vinculado ao serviço do ECS permite que o Amazon ECS gerencie recursos da AWS em nome do cliente.
  image-port-publishing: No Docker, EXPOSE identifica uma porta do contêiner; a opção docker run -p cria um mapeamento de porta do host para o contêiner.
  capacity-selection: Um serviço do ECS usa launchType ou capacityProviderStrategy, não ambos; quando nenhum é fornecido, usa a estratégia de provedor de capacidade padrão do cluster.
  component-boundaries: Contêineres relacionados de uma aplicação podem compartilhar uma definição de tarefa; componentes com finalidades diferentes podem usar definições de tarefa separadas.
  service-discovery: A descoberta de serviço do ECS usa o AWS Cloud Map para permitir que aplicações encontrem endpoints de serviço por meio de DNS ou chamadas à API do Cloud Map.
  ec2-host-control: A capacidade EC2 autogerenciada do ECS permite que clientes selecionem e mantenham instâncias e é indicada para aplicações que exigem AMIs personalizadas ou recursos privilegiados.
  fargate-privileges: O AWS Fargate não oferece suporte a contêineres privilegiados nem a acesso do cliente ao host subjacente.
  fargate-subnets: Escolha sub-redes ao executar uma tarefa ECS Fargate ou criar um serviço Fargate; a seleção de sub-rede determina o local de rede da tarefa.
  registry-images: Uma definição de contêiner do ECS pode referenciar imagens no Amazon ECR, Docker Hub ou outros registros de contêineres públicos ou privados.
  essential-container: Toda tarefa do ECS precisa de um contêiner essencial; quando um contêiner essencial para ou falha, o ECS interrompe os demais contêineres da tarefa.
  service-health-checks: Para implantações contínuas do ECS, as verificações de integridade configuradas do contêiner essencial e do destino do balanceador de carga devem ser aprovadas antes que uma tarefa conte como íntegra.
  replica-zone-spread: O agendador de serviço REPLICA do ECS distribui tarefas entre Zonas de Disponibilidade por padrão.
  zone-rebalancing: Com o rebalanceamento de Zona de Disponibilidade, o ECS inicia tarefas em zonas sub-representadas e aguarda que estejam íntegras e em execução antes de interromper tarefas em zonas super-representadas.
  fargate-resource-billing: O AWS Fargate cobra pelos recursos da tarefa sem exigir que os clientes gerenciem a infraestrutura de computação.
  fargate-public-route: A ENI de uma tarefa Fargate possui um IP privado; em uma sub-rede pública a tarefa também pode receber um IP público, e baixar uma imagem exige uma rota para a internet.
  eks-portability: APIs abertas padrão, como a API do Kubernetes, podem facilitar a movimentação de cargas de trabalho de contêineres entre provedores.
cards:
  ecs-119:
    q: Uma tarefa do Amazon ECS no Fargate pode usar um volume gerenciado pelo Docker?
    a: Não. Volumes do Docker oferecem suporte a tarefas no EC2, não no Fargate.
  ecs-120:
    q: Como um serviço do Amazon ECS pode posicionar várias cópias de tarefa com balanceamento de carga em uma única instância de contêiner EC2?
    a: Use um Application Load Balancer com mapeamento dinâmico de porta de host. Um Classic Load Balancer não pode usar esse mapeamento.
  ecs-002:
    q: Qual é a diferença entre uma definição de tarefa, uma tarefa e um serviço do ECS?
    a: "Definição: configuração do contêiner. Tarefa: uma instância dessa definição. Serviço: mantém a contagem desejada de tarefas. O Fargate oferece suporte a REPLICA, não a DAEMON."
  ecs-024:
    q: Uma tarefa de serviço do ECS é interrompida com StopTask, mas outra tarefa aparece. Por quê?
    a: O serviço substitui tarefas interrompidas para manter a contagem desejada. StopTask interrompe uma tarefa; ele não reduz a contagem desejada do serviço.
  ecs-025:
    q: Um trabalho em contêiner noturno no ECS precisa ser concluído e encerrado. Como ele deve ser executado?
    a: Use um agendamento do EventBridge Scheduler para iniciar uma tarefa autônoma. Um serviço mantido continuamente é indicado para trabalhos de longa duração.
  ecs-026:
    q: Como preparar uma imagem de contêiner para uma definição de tarefa do ECS?
    a: Escreva um Dockerfile, crie e execute a imagem localmente, aplique a tag com o URI do repositório do ECR e envie-a. Referencie a imagem na definição de tarefa.
  ecs-027:
    q: Duas tarefas Linux do ECS no Fargate precisam compartilhar arquivos depois que qualquer uma delas for substituída. Qual armazenamento é adequado?
    a: Use um volume do EFS. Ele fornece armazenamento persistente compartilhado; a camada gravável do contêiner é descartável. O Fargate Linux exige a versão de plataforma 1.4.0 ou posterior.
  ecs-028:
    q: Uma aplicação do ECS precisa executar operações de arquivo em dados armazenados em um bucket do S3. Qual opção de volume é adequada?
    a: Use o S3 Files com s3filesVolumeConfiguration. Configure um perfil do IAM da tarefa; a criptografia em trânsito é obrigatória.
  ecs-029:
    q: Um volume do EBS anexado a uma tarefa de serviço do ECS preservará automaticamente os dados da aplicação após o término dessa tarefa?
    a: Não. Volumes do EBS anexados a tarefas de serviço são efêmeros. Volumes de tarefas autônomas podem persistir; o EFS é um armazenamento de arquivos persistente compartilhado.
  ecs-030:
    q: Qual balanceador de carga um serviço HTTP do ECS no Fargate deve usar para roteamento de aplicação?
    a: Use um Application Load Balancer. O Fargate também oferece suporte a Network Load Balancers para TCP/UDP e Gateway Load Balancers para appliances virtuais.
  ecs-054:
    q: Um serviço do ECS no Fargate está configurado com um grupo de destino de balanceador de carga do tipo instance. O que deve mudar?
    a: Use destinos do tipo ip. Tarefas do Fargate exigem rede awsvpc e têm suas próprias interfaces de rede. Classic Load Balancers não têm suporte.
  ecs-055:
    q: Substituir um contêiner do ECS preserva as alterações feitas nas camadas da imagem ou em sua camada gravável?
    a: As camadas da imagem são somente leitura. O contêiner grava em sua própria camada descartável; essas alterações não sobrevivem à substituição. Armazene dados persistentes em um volume externo apropriado.
  ecs-070:
    q: Como uma definição de tarefa do ECS pode garantir que cada tarefa execute exatamente a mesma imagem, mesmo que uma tag seja movida?
    a: Referencie a imagem pelo digest (repository@sha256:...) em vez de pela tag.
  ecs-077:
    q: Por que os contêineres iniciam mais rápido e usam menos recursos do que máquinas virtuais?
    a: Contêineres compartilham o kernel do sistema operacional do host; uma máquina virtual executa um sistema operacional convidado completo.
  ecs-078:
    q: Qual campo da definição de tarefa do Amazon ECS atribui um perfil do IAM aos contêineres da aplicação?
    a: Defina taskRoleArn com o perfil do IAM da tarefa.
  ecs-086:
    q: Como create-service e run-task do ECS diferem na manutenção de tarefas?
    a: O create-service cria um serviço que mantém sua contagem desejada. O run-task inicia tarefas autônomas.
  ecs-088:
    q: Quais recursos os contêineres na mesma tarefa do ECS no Fargate compartilham?
    a: Eles compartilham os recursos de computação e o armazenamento efêmero da tarefa.
  ecs-090:
    q: Como as restrições de posicionamento do ECS no EC2 diferem das estratégias de posicionamento?
    a: Restrições são obrigatórias e filtram as instâncias antes das estratégias de melhor esforço. distinctInstance é uma restrição.
  ecs-096:
    q: Qual perfil do ECS permite que o serviço gerencie recursos da AWS em nome de um cliente?
    a: O perfil vinculado ao serviço do ECS.
  ecs-101:
    q: Uma implantação de serviço do Amazon ECS especifica tanto launchType quanto capacityProviderStrategy. O que deve mudar?
    a: Especifique apenas um deles. Um tipo de inicialização seleciona a computação diretamente; uma estratégia de provedor de capacidade seleciona os provedores usados pelo serviço.
  ecs-104:
    q: Uma aplicação do Amazon ECS precisa de várias cópias idênticas em execução. Cada cópia deve ter uma definição de tarefa diferente?
    a: Não. Inicie várias tarefas a partir da mesma definição; cada tarefa instancia a configuração de contêiner e as imagens referenciadas.
  ecs-105:
    q: Uma aplicação do Amazon ECS tem um componente worker cuja contagem de tarefas precisa mudar separadamente do componente web. Como os contêineres devem ser agrupados?
    a: Use definições de tarefa e serviços separados para os componentes independentes. Agrupe os contêineres que atendem a uma finalidade comum.
  ecs-106:
    q: Por que empacotar uma aplicação e suas dependências em uma imagem de contêiner antes de implantá-la com o Amazon ECS?
    a: Para executar a aplicação de forma consistente em todos os ambientes compatíveis usando o código e as dependências empacotados.
  ecs-107:
    q: O código de uma aplicação do Amazon ECS precisa localizar outro serviço do ECS pelo nome DNS conforme os endpoints das tarefas mudam. Qual integração é adequada?
    a: Descoberta de serviço do ECS com o AWS Cloud Map. As aplicações descobrem endpoints de serviço por meio de DNS ou APIs do Cloud Map.
  ecs-109:
    q: Uma aplicação do Amazon ECS pode usar contêineres privilegiados no AWS Fargate?
    a: Não. O Fargate não oferece suporte a contêineres privilegiados nem a acesso ao host subjacente. Escolha computação compatível, como EC2 autogerenciado, para requisitos privilegiados.
  ecs-110:
    q: O que determina os locais de rede disponíveis para uma tarefa ou um serviço do Amazon ECS no Fargate?
    a: As sub-redes da VPC selecionadas. Escolha-as ao executar a tarefa ou criar o serviço.
  ecs-111:
    q: Uma tarefa do Amazon ECS precisa obrigatoriamente extrair sua imagem do Amazon ECR?
    a: Não. As definições de contêiner podem referenciar o ECR, o Docker Hub ou outro registro público ou privado.
  ecs-112:
    q: Um contêiner essencial da aplicação para dentro de uma tarefa do Amazon ECS que também possui um contêiner auxiliar. O que acontece com o auxiliar?
    a: O ECS o interrompe junto com os outros contêineres dessa tarefa. Toda tarefa precisa de pelo menos um contêiner essencial.
  ecs-113:
    q: Uma tarefa em implantação gradual (rolling) do Amazon ECS passa na verificação de integridade do contêiner, mas falha na verificação de integridade configurada do destino do balanceador de carga. Ela conta como íntegra?
    a: Não. Tanto as verificações configuradas dos contêineres essenciais quanto as verificações de destino do balanceador de carga devem ser aprovadas.
  ecs-114:
    q: Como um serviço REPLICA do Amazon ECS distribui tarefas entre Zonas de Disponibilidade por padrão?
    a: Ele distribui as tarefas entre Zonas de Disponibilidade. Um balanceador de carga integrado pode rotear solicitações para as tarefas do serviço.
  ecs-117:
    q: Um trabalho em contêiner do Amazon ECS deve ser executado periodicamente, concluir e evitar hosts EC2 gerenciados pelo cliente. Qual configuração é adequada?
    a: Use o EventBridge Scheduler para iniciar tarefas autônomas no AWS Fargate. Tarefas autônomas podem concluir e encerrar; o Fargate cobra pelos recursos da tarefa sem gerenciamento de host.
  ecs-118:
    q: Cada contêiner implantado com o Amazon ECS precisa de um sistema operacional convidado separado como uma máquina virtual?
    a: Não. Os contêineres têm seus próprios sistemas de arquivos, processos e recursos de rede enquanto usam o kernel do host diretamente.
  ecs-167:
    q: Quando o Amazon EKS é uma escolha melhor do que o Amazon ECS?
    a: Quando uma equipe precisa da API do Kubernetes, por exemplo, para facilitar a movimentação de suas cargas de trabalho entre provedores.
diagrams:
  ecs-service-replacement:
    title: Um serviço substitui uma tarefa interrompida
    nodes:
      service:
        label: Serviço do ECS
        sub: manter contagem desejada
      stopped:
        label: Tarefa interrompida
        sub: StopTask ou falha
      replacement:
        label: Tarefa substituta
        sub: restaurar contagem desejada
    steps:
      - Uma tarefa de serviço é interrompida ou falha.
      - O agendador do serviço inicia uma substituição para manter sua contagem desejada.
  ecs-zone-rebalancing:
    title: Substituições íntegras precedem a limpeza da zona
    nodes:
      start:
        label: Iniciar tarefas
        sub: zonas sub-representadas
      healthy:
        label: Verificar prontidão
        sub: íntegras e em execução
      stop:
        label: Interromper tarefas excedentes
        sub: zonas super-representadas
    steps:
      - O ECS inicia tarefas em zonas com menos tarefas e aguarda que fiquem íntegras e em execução.
      - O ECS interrompe tarefas excedentes em zonas com mais tarefas.
---
Uma definição de tarefa do ECS descreve como executar uma aplicação em contêineres, que empacotam o código e suas dependências. Uma tarefa é uma cópia em execução; um serviço mantém disponível o número solicitado de cópias.

### Como funciona

1. Escreva um Dockerfile, com as instruções para compilar uma imagem. Use `docker build`, teste-a com `docker run` e, em seguida, use `docker tag` e envie a imagem para um repositório do ECR, um armazenamento para imagens de contêiner.
2. Referencie essa imagem em uma definição de tarefa JSON. Agrupe os contêineres que executam juntos e defina CPU, memória, rede, logs, perfis e volumes. Um volume expõe armazenamento como um diretório dentro de um contêiner.
3. Execute uma tarefa autônoma para trabalhos finitos ou crie um serviço para cargas contínuas. Regras do EventBridge podem iniciar tarefas em resposta a eventos; o EventBridge Scheduler as inicia de forma agendada.
4. Escolha `REPLICA` para manter uma contagem desejada. Em instâncias de contêiner elegíveis, `DAEMON` posiciona uma tarefa por instância. O Fargate não oferece suporte a `DAEMON`.
5. Para um serviço, o ECS substitui tarefas interrompidas. `StopTask` interrompe a tarefa selecionada sem reduzir a contagem desejada do serviço.

A mesma definição de tarefa pode iniciar várias tarefas a partir das imagens referenciadas. Empacotar o código e as dependências juntos garante execução consistente em ambientes compatíveis. Os contêineres têm seus próprios sistemas de arquivos, processos e recursos de rede enquanto usam o kernel do host.

Use definições de tarefa e serviços separados para componentes que precisam de contagens de tarefas independentes. Mantenha juntos os contêineres que atendem a um propósito comum. Registre uma nova revisão quando a configuração da tarefa mudar e aponte o serviço para essa revisão.

As camadas da imagem são somente leitura. O contêiner adiciona uma camada gravável descartável, portanto alterações feitas nela desaparecem quando o contêiner é substituído. Escolha o armazenamento de forma intencional:

| Armazenamento | Uso |
| --- | --- |
| EFS | Arquivos persistentes compartilhados para tarefas Linux no EC2 ou Fargate |
| EBS | Armazenamento em blocos; volumes de tarefas de serviço são efêmeros, os de tarefas autônomas podem persistir |
| S3 Files | Acesso via sistema de arquivos a dados do S3; exige um perfil da tarefa e criptografia em trânsito |
| Bind mount | Arquivos temporários compartilhados por contêineres na mesma tarefa |

O S3 Files foi lançado em abril de 2026.

Um serviço Fargate pode usar um Application Load Balancer para HTTP/HTTPS, um Network Load Balancer para TCP/UDP ou um Gateway Load Balancer para appliances virtuais, como firewalls. Classic Load Balancers não são compatíveis. O Fargate exige rede `awsvpc`, que fornece a cada tarefa uma interface de rede, sua conexão com a rede. Use destinos `ip` para grupos de destino do balanceador de carga.

Escolha computação e rede separadamente da configuração da aplicação:

| Configuração | Finalidade |
| --- | --- |
| `requiresCompatibilities` | Validar requisitos da definição de tarefa em relação à capacidade solicitada |
| `launchType` do serviço | Selecionar computação diretamente |
| `capacityProviderStrategy` do serviço | Selecionar provedores; não pode ser combinado com `launchType` |
| `portMappings` do contêiner | Expor portas da aplicação pela rede da tarefa |
| Sub-redes do Fargate | Selecionar os locais de rede para as tarefas |

Quando nenhuma seleção de computação é fornecida, o serviço usa a estratégia de provedor de capacidade padrão do cluster. O EC2 autogerenciado oferece suporte a AMIs de host personalizadas e requisitos privilegiados. O Fargate não oferece contêineres privilegiados nem acesso ao host; suas cobranças cobrem os recursos da tarefa sem infraestrutura gerenciada pelo cliente.

As definições de contêiner podem referenciar o ECR, o Docker Hub ou outros registros públicos ou privados. Para testes locais, `EXPOSE` identifica uma porta do contêiner; `docker run -p` cria o mapeamento de porta do host para o contêiner.

Toda tarefa precisa de um contêiner essencial. Se um contêiner essencial parar, o ECS interrompe os demais contêineres da tarefa. Durante implantações contínuas, as verificações de integridade configuradas do contêiner essencial e do balanceador de carga devem ser aprovadas antes que uma tarefa seja considerada íntegra.

Serviços `REPLICA` distribuem tarefas entre Zonas de Disponibilidade por padrão. O rebalanceamento de Zona de Disponibilidade inicia tarefas em zonas sub-representadas, aguarda substituições íntegras em execução e depois interrompe tarefas excedentes em outros locais. Ele não exige estratégia de posicionamento ou distribuição prévia por Zona de Disponibilidade e não oferece suporte a `maximumPercent` de 100. A descoberta de serviço usa o AWS Cloud Map para que o código da aplicação localize endpoints de serviço por DNS ou chamadas de API.

### Dicas para a prova

- Se a questão mencionar usar um volume gerenciado pelo Docker no ECS, pense em capacidade EC2, pois o Fargate não oferece suporte a volumes Docker.
- Se a questão mencionar posicionar várias cópias balanceadas de uma tarefa de serviço do ECS em uma única instância EC2, pense em um Application Load Balancer com portas dinâmicas de host, pois um Classic Load Balancer não pode usar mapeamento dinâmico de portas.
- Se a questão mencionar escolher uma definição de tarefa e uma contagem desejada com a CLI do ECS, pense em `create-service`, pois ele cria um serviço e usa o cluster padrão quando nenhum cluster é especificado.
- Se a questão mencionar que contêineres em uma mesma tarefa Fargate precisam de recursos temporários compartilhados, pense nos recursos de computação e no armazenamento efêmero da tarefa, pois esses recursos são compartilhados dentro da tarefa.
- Se a questão mencionar configurar o posicionamento do ECS no EC2, pense em `run-task` ou `create-service` e `update-service`, pois essas operações aceitam estratégias de posicionamento.
- Se a questão mencionar que o ECS precisa gerenciar recursos da AWS para um serviço, pense no perfil vinculado ao serviço, pois o ECS o utiliza para operações de serviço.
- Se a questão mencionar iniciar trabalho finito no ECS sem manter uma contagem, pense em `run-task`, pois um serviço do ECS mantém a contagem desejada.
- Se a questão mencionar que o posicionamento no ECS deve obedecer a uma regra de instância, pense em uma restrição, pois as estratégias atuam por melhor esforço após a verificação das restrições.
- Se a questão mencionar que um trabalho noturno no ECS deve encerrar ao concluir, pense em tarefa autônoma agendada, pois um serviço mantém disponibilidade contínua de tarefas.
- Se a questão mencionar que interromper uma tarefa de serviço do ECS cria outra, pense em contagem desejada, pois o serviço substitui tarefas interrompidas.
- Se a questão mencionar que tarefas Linux substitutas precisam dos mesmos arquivos compartilhados, pense em EFS, pois camadas graváveis de contêiner não persistem.
- Se a questão mencionar conceder permissões de API da AWS aos contêineres da aplicação no ECS, pense em `taskRoleArn`, pois ele atribui o perfil do IAM da tarefa.

### Para lembrar

- Uma definição de tarefa agrupa contêineres e suas configurações de runtime; várias tarefas podem reutilizá-la.
- Um serviço pode selecionar uma revisão específica da definição de tarefa.
- Toda tarefa precisa de um contêiner essencial.
- Tipo de inicialização e estratégia de provedor de capacidade do serviço são mutuamente exclusivos.
- O rebalanceamento de Zona de Disponibilidade inicia substituições íntegras antes de remover tarefas excedentes.
- `DAEMON` significa uma tarefa por instância elegível; o Fargate exige `REPLICA` para serviços.
- EFS no Fargate Linux exige versão de plataforma 1.4.0 ou posterior.
- Contêineres compartilham o kernel do host; VMs executam, cada uma, seu próprio sistema operacional convidado.

> **Pegadinha:** Interromper uma tarefa de serviço não impede o serviço de manter sua contagem desejada.
