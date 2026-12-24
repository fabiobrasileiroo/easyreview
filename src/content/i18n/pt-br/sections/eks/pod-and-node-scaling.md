---
source: 7e01798cfcab
title: Escalonamento de Pods e nós
facts:
  hpa: O Horizontal Pod Autoscaler altera a contagem de réplicas de Pod para atingir uma meta de métrica configurada; ele não provisiona nós.
  requests: Solicitações de recursos são as reservas de CPU e memória usadas ao agendar Pods; os grupos de nós devem ter capacidade e propriedades de agendamento compatíveis com Pods não agendados.
  ca: O Cluster Autoscaler monitora Pods não agendáveis e nós subutilizados, simula alterações de posicionamento e altera a capacidade desejada do Grupo do EC2 Auto Scaling.
  node-shape: O Cluster Autoscaler espera que os nós dentro de um grupo de nós tenham propriedades de agendamento idênticas, incluindo labels, taints e recursos.
  karpenter: O Karpenter provisiona computação de acordo com os requisitos de computação, armazenamento, aceleração e agendamento da carga de trabalho.
  auto-mode: O Auto Mode baseia-se no Karpenter, cria nós quando os Pods não cabem nos nós existentes, consolida cargas de trabalho e remove nós.
  hpa-downscale: O passo a passo do HPA no EKS documenta um prazo padrão de redução de escala de cinco minutos que pode ser alterado.
  hpa-metrics: O HPA do EKS precisa de uma fonte de métricas, como o Metrics Server, para obter métricas de recursos de CPU e memória.
  vpa-requests: O Kubernetes Vertical Pod Autoscaler ajusta as reservas de CPU e memória para os Pods.
  hpa-built-in: O Horizontal Pod Autoscaler é um recurso padrão da API do Kubernetes e não requer instalação separada no Amazon EKS.
  hpa-kubectl: O passo a passo do Horizontal Pod Autoscaler do Amazon EKS requer um cliente kubectl configurado para se comunicar com o cluster.
  keda-events: O KEDA é um autoscaler orientado a eventos para Kubernetes que escala contêineres pelo número de eventos a processar e funciona com o Horizontal Pod Autoscaler.
  cni-custom: Com rede personalizada, a VPC CNI atribui aos Pods endereços de outras sub-redes além da sub-rede do nó. Isso ajuda quando a sub-rede do nó fica sem endereços IPv4.
  cni-second-cidr: As sub-redes para rede personalizada podem vir de um bloco CIDR adicional que você associa à VPC.
  ip-family-fixed: Você escolhe IPv4 ou IPv6 ao criar um cluster do EKS e não pode alterar depois.
  low-requests-sprawl: Se as solicitações de CPU forem definidas muito baixas, uma aplicação executa muito mais Pods do que precisa, e uma meta do HPA como 50% de CPU multiplica o efeito.
  vpa-audit: A AWS recomenda executar o Vertical Pod Autoscaler em modo de auditoria, no qual ele sugere requests e limits a partir de métricas observadas e não altera nem reinicia Pods.
cards:
  eks-002:
    q: Quais componentes de escalonamento automático alteram a contagem de Pods e a capacidade de nós no EKS?
    a: O HPA altera as réplicas de Pod. O Cluster Autoscaler altera a capacidade desejada do Grupo do Auto Scaling. O Karpenter provisiona computação para os requisitos da carga de trabalho. O Auto Mode baseia-se no Karpenter e gerencia o escalonamento e a consolidação de nós.
  eks-003:
    q: Um HPA do EKS adiciona réplicas, mas os Pods permanecem não agendáveis. O que a equipe deve verificar?
    a: Verificar as solicitações de recursos e os requisitos de agendamento de nós em relação à capacidade disponível do grupo de nós. O HPA não adiciona nós; um autoscaler de nós precisa conseguir criar capacidade compatível com esses Pods.
  eks-025:
    q: Um cluster do EKS precisa de uma instalação do Karpenter gerenciada separadamente para obter o escalonamento de computação do Auto Mode?
    a: O Auto Mode fornece escalonamento de computação gerenciado baseado no Karpenter, incluindo o provisionamento de nós para Pods que não cabem e a consolidação.
  eks-064:
    q: Um HPA do Amazon EKS não consegue obter a utilização de CPU. Qual componente a equipe deve verificar?
    a: Uma fonte de métricas de recursos, como o Metrics Server.
  eks-065:
    q: Qual autoscaler do Amazon EKS ajusta as reservas de CPU e memória do Pod em vez da contagem de réplicas?
    a: Vertical Pod Autoscaler. O HPA ajusta a contagem de réplicas.
  eks-067:
    q: Um cluster do Amazon EKS precisa de uma instalação separada do Horizontal Pod Autoscaler para escalar Pods?
    a: Não. O HPA é um recurso da API do Kubernetes. Ele ainda precisa de uma fonte de métricas.
  eks-143:
    q: Um cluster do EKS não consegue iniciar novos Pods porque a sub-rede do nó não tem endereços IPv4 livres. Como os Pods podem obter endereços sem um novo cluster?
    a: |-
      Use a rede personalizada da VPC CNI com sub-redes de um bloco CIDR adicional da VPC.
      Não é possível alterar o cluster para IPv6 após a criação.
  eks-144:
    q: Um serviço no EKS tem tráfego constante, mas o Horizontal Pod Autoscaler continua executando muito mais Pods do que o esperado com uma meta de CPU de 50%. O que verificar primeiro?
    a: |-
      A solicitação de CPU dos Pods.
      Uma solicitação muito abaixo do uso real leva a muito mais Pods do que o necessário. Corrija a solicitação e depois avalie a meta.
  eks-145:
    q: Uma equipe precisa de melhores solicitações de CPU e memória para Pods no Amazon EKS, mas não aceita reinicializações automáticas. O que atende?
    a: |-
      O Vertical Pod Autoscaler em modo de auditoria, que fornece apenas recomendações.
      Revise-as e teste-as fora de produção primeiro.
diagrams:
  eks-scaling-layers:
    title: Demanda de réplicas e capacidade de nós são separadas
    nodes:
      pods:
        label: Réplicas pendentes
      scaler:
        label: Autoscaler de nós
      nodes:
        label: Capacidade de nós
    steps:
      - O HPA solicita mais réplicas a partir da sua meta de métrica.
      - Réplicas não agendáveis expõem a necessidade de computação adicional.
      - O autoscaler de nós fornece capacidade de nós compatível.
---
O escalonamento no EKS envolve decisões separadas de carga de trabalho e computação. O Horizontal Pod Autoscaler (HPA) altera o número de réplicas de Pod. Um autoscaler de nós fornece máquinas onde esses Pods podem ser executados. Mais réplicas solicitadas precisam de um local compatível para serem alocadas.

### Como funciona

1. Defina solicitações de recursos para os Pods, as reservas de CPU e memória usadas no posicionamento. Configure o HPA com uma meta de métrica.
2. O HPA ajusta a contagem de réplicas para atingir sua meta de métrica.
3. Quando a carga for uma fila acumulada de eventos, use o KEDA para controlar a contagem de réplicas. Quando as réplicas não puderem ser agendadas, use um mecanismo de escalonamento de computação.

| Mecanismo | Ação de escalonamento | Escopo |
|---|---|---|
| KEDA | Altera réplicas de Pod por eventos aguardando, como mensagens em fila | Apenas Pods; combine com um scaler de nós |
| Cluster Autoscaler | Simula posicionamento e ajusta capacidade desejada | Grupos do EC2 Auto Scaling existentes |
| Karpenter | Provisiona computação para requisitos da carga de trabalho | Seleção de instâncias por restrições da carga |
| EKS Auto Mode | Provisiona, consolida e remove nós | Escalonamento de computação gerenciado, baseado no Karpenter |

4. Verifique se as solicitações de recursos cabem nos nós possíveis. Um grupo de nós deve ter labels compatíveis, atributos chave-valor, e taints, restrições sobre quais Pods ele aceita. Mais nós com propriedades de agendamento incompatíveis não resolverão o posicionamento.

### Dicas para a prova

- Se a questão mencionar instalar o HPA no EKS, pense no recurso integrado da API do Kubernetes, pois o HPA precisa de uma fonte de métricas, mas não de uma instalação separada do HPA. Configure o kubectl para acessar o cluster no passo a passo da AWS.
- Se a questão mencionar ajustar reservas de CPU e memória de Pods, pense no Vertical Pod Autoscaler, pois o HPA altera a contagem de réplicas.
- Se a questão mencionar que o HPA aumentou as réplicas, mas elas não podem ser agendadas, pense em capacidade de nós e restrições de posicionamento, pois o HPA altera réplicas sem provisionar nós.

- Se a questão mencionar escalar Pods por profundidade de fila ou backlog de stream, pense no KEDA, pois CPU e memória não mostram os eventos em espera.

### Para lembrar

- O passo a passo do HPA documenta um prazo padrão de redução de escala de cinco minutos; ele é configurável.
- A família de IP de um cluster do EKS é fixa na criação.
- Solicitações de CPU corretas vêm antes das metas do HPA.

> **Pegadinha:** O HPA altera réplicas de Pod, mas não adiciona nós. Pods não agendáveis precisam de capacidade de nós compatível.
