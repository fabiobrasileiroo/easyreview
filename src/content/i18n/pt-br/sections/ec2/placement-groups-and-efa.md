---
source: 3efb736a720a
title: Grupos de posicionamento e EFA
facts:
  cluster: Um grupo de posicionamento de cluster coloca as instâncias próximas umas das outras em uma única Zona de Disponibilidade para obter baixa latência e alta taxa de transferência; ele pode incluir instâncias em VPCs com peering na mesma Região.
  cluster-one-az: Um grupo de posicionamento de cluster não pode abranger múltiplas Zonas de Disponibilidade; a AWS recomenda iniciar todas as suas instâncias em uma única solicitação com um único tipo de instância para evitar erros de capacidade insuficiente.
  cluster-flow: Com rede aprimorada (enhanced networking), as instâncias em um grupo de posicionamento de cluster podem usar até 10 Gbps para um único fluxo, contra 5 Gbps fora de um.
  partition: Um grupo de posicionamento de partição atribui às partições racks, rede e energia separados para cargas de trabalho distribuídas como HDFS, HBase e Cassandra; o EC2 tenta fazer uma distribuição uniforme, a menos que uma inicialização selecione uma partição específica.
  partition-limits: Um grupo de posicionamento de partição pode abranger Zonas de Disponibilidade em uma Região com até sete partições por zona e mostra qual instância está em qual partição para aplicações com reconhecimento de topologia.
  spread: Um grupo de posicionamento distribuído (spread) em nível de rack separa as instâncias em racks com fontes de rede e energia independentes e pode abranger Zonas de Disponibilidade em uma mesma Região.
  spread-limit: Um grupo de posicionamento distribuído (spread) em nível de rack suporta sete instâncias em execução por Zona de Disponibilidade em uma Região; vários grupos podem conter mais instâncias, mas a separação de hardware é garantida apenas dentro de cada grupo.
  efa: Um Elastic Fabric Adapter (EFA) é um dispositivo de rede para instâncias EC2 que oferece latência menor e mais consistente e maior taxa de transferência para comunicação entre instâncias em cargas de trabalho de IA, ML e HPC, com suporte para MPI e NCCL.
  no-dedicated-hosts: Dedicated Hosts não podem ser iniciados em grupos de posicionamento.
  efa-os-bypass: O EFA permite que aplicações compatíveis ignorem o kernel do sistema operacional e se comuniquem diretamente com o dispositivo de rede.
  efa-windows-cdi: No Windows, o dispositivo EFA de uma interface EFA com ENA oferece suporte apenas a aplicações do AWS Cloud Digital Interface SDK.
  parallelcluster: O AWS ParallelCluster é uma ferramenta de gerenciamento de clusters para implantar e gerenciar clusters de HPC.
  change-stopped: Você pode adicionar uma instância existente a um grupo de posicionamento, movê-la para outro grupo ou removê-la de um grupo, mas a instância precisa estar no estado parado (stopped) primeiro.
  jumbo-frames: Jumbo frames (MTU 9001) transportam mais dados em cada pacote, de modo que os mesmos dados exigem menos pacotes. Eles são uma configuração de rede.
  efa-libfabric: Para usar o bypass de SO do EFA, uma aplicação passa pela API Libfabric, geralmente por meio de MPI ou NCCL. O tráfego pela pilha TCP/IP normal e pelo dispositivo ENA passa pelo sistema operacional.
cards:
  ec2-061:
    q: Uma tarefa de HPC fortemente acoplada precisa da menor latência de rede e da maior taxa de transferência entre 16 instâncias EC2. Qual estratégia de posicionamento se aplica?
    a: Um **grupo de posicionamento de cluster** em uma Zona de Disponibilidade (adicione EFA para tráfego MPI).
  ec2-062:
    q: Um cluster HDFS de 90 instâncias EC2 precisa limitar o impacto da falha de um rack e informar à aplicação quais instâncias compartilham hardware. Qual estratégia de posicionamento se aplica?
    a: "Um **grupo de posicionamento de partição**: as partições não compartilham racks, e os números das partições ficam visíveis para a aplicação."
  ec2-063:
    q: Cinco instâncias EC2 críticas nunca devem compartilhar o hardware subjacente. Qual estratégia de posicionamento se aplica e qual é o seu limite?
    a: "Um **grupo de posicionamento distribuído (spread)**: cada instância em hardware distinto, no máximo sete instâncias em execução por AZ."
  ec2-064:
    q: Um grupo de posicionamento de cluster pode abranger duas Zonas de Disponibilidade para alta disponibilidade?
    a: Não. Um grupo de posicionamento de cluster fica em uma única AZ; use grupos de partição ou distribuídos (spread) para isolamento de falhas.
  ec2-065:
    q: A adição de instâncias a um grupo de posicionamento de cluster existente falha com um erro de capacidade insuficiente. O que a AWS recomenda?
    a: Iniciar todas as instâncias em uma única solicitação com um único tipo de instância; se isso já ocorreu, pare e inicie todas as instâncias do grupo e tente novamente.
  ec2-066:
    q: Qual dispositivo de rede do EC2 acelera a comunicação MPI ou NCCL entre instâncias para HPC e treinamento de ML?
    a: Elastic Fabric Adapter (EFA).
  ec2-132:
    q: Como um EC2 Elastic Fabric Adapter reduz a sobrecarga para aplicações HPC compatíveis?
    a: O bypass de SO permite que as aplicações se comuniquem com o dispositivo EFA sem passar pelo kernel do sistema operacional.
  ec2-133:
    q: Uma equipe pode iniciar EC2 Dedicated Hosts dentro de um grupo de posicionamento?
    a: Não. Dedicated Hosts não podem ser iniciados em grupos de posicionamento.
  ec2-196:
    q: Uma pequena frota do Amazon EC2 precisa de racks separados com fontes de rede e energia independentes em duas Zonas de Disponibilidade de uma Região. Qual estratégia de posicionamento oferece suporte a isso?
    a: Um grupo de posicionamento distribuído (spread) em nível de rack. Ele pode abranger Zonas de Disponibilidade em uma mesma Região.
  ec2-260:
    q: Uma instância EC2 em execução fora de qualquer grupo de posicionamento precisa entrar em um grupo existente. Ela precisa ser encerrada e iniciada novamente?
    a: |-
      Não. Pare a instância, altere seu grupo de posicionamento e inicie-a.
      A mesma alteração move uma instância entre grupos ou a remove de um grupo.
  ec2-299:
    q: Uma aplicação que usa sockets TCP comuns é executada em instâncias EC2 com um EFA. Ela obtém o bypass de SO?
    a: |-
      Não. O bypass exige Libfabric, geralmente por meio de MPI ou NCCL.
      O tráfego TCP continua passando pelo sistema operacional.
  ec2-300:
    q: O que os jumbo frames alteram no tráfego de rede das instâncias EC2?
    a: |-
      Cada pacote transporta mais dados (MTU 9001), de modo que os mesmos dados exigem menos pacotes.
      Eles não alteram onde as instâncias são executadas.
---
Grupos de posicionamento informam ao EC2 como posicionar as instâncias no hardware: próximas para velocidade, separadas para resiliência.

### Como funciona

1. Escolha uma estratégia de posicionamento: cluster para proximidade, partição ou distribuído (spread) para separação de hardware.
2. Inicie instâncias nele; o EC2 as posiciona no hardware seguindo a estratégia. Para um grupo de partição, o EC2 tenta fazer uma distribuição uniforme.
3. Para tráfego de HPC e ML entre instâncias, anexe um Elastic Fabric Adapter (EFA).
4. Para alterar o grupo de uma instância existente, pare-a, modifique o posicionamento e inicie-a. Você não precisa substituí-la.

| Estratégia | Posicionamento | Ideal para |
|---|---|---|
| Cluster | Próximas entre si em uma AZ | HPC, tráfego de baixa latência entre nós |
| Partição | Grupos de racks, até 7 partições por AZ | HDFS, HBase, Cassandra, Kafka |
| Distribuído (Spread) | Cada instância em hardware distinto, máximo de 7 por AZ por grupo | Poucas instâncias críticas |

Grupos distribuídos (spread) em nível de rack fornecem às instâncias racks separados com fontes de rede e energia independentes. Um grupo pode se estender por Zonas de Disponibilidade dentro da mesma Região.

### Dicas para a prova

- Se a questão mencionar gerenciar um cluster de HPC, pense em AWS ParallelCluster, pois ele implanta e gerencia o cluster.
- Se a questão mencionar que uma aplicação HPC precisa de acesso direto ao dispositivo de rede, pense em bypass de SO do EFA, pois aplicações compatíveis podem ignorar o kernel.
- Se a questão mencionar a menor latência ou a maior taxa de transferência entre instâncias, pense em um grupo de posicionamento de cluster (e EFA).
- Se a questão mencionar um grande armazenamento de dados distribuído ou replicado com reconhecimento de rack, pense em grupo de posicionamento de partição.
- Se a questão mencionar algumas instâncias críticas que não devem falhar juntas, pense em grupo de posicionamento distribuído (spread).

### Para lembrar

- Cluster: apenas uma AZ; inicie em uma solicitação com um tipo de instância.
- Partição: até 7 partições por AZ; pode abranger AZs.
- Distribuído (Spread): até 7 instâncias em execução por AZ por grupo.
- Dedicated Hosts: sem grupos de posicionamento.
- Grupos de posicionamento alteram onde as instâncias são executadas. Jumbo frames alteram o tamanho do pacote.

> **Pegadinha:** Um grupo de posicionamento de cluster melhora a velocidade, não a disponibilidade. Ele fica em uma única AZ, portanto uma interrupção da AZ derruba tudo.
