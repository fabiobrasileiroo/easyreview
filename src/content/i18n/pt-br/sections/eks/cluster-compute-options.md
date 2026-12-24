---
source: b3edee52f325
title: Opções de computação do cluster
facts:
  control-plane: O EKS padrão gerencia o control plane do Kubernetes, que agenda cargas de trabalho e mantém o estado do cluster.
  node: Um nó é uma máquina que executa aplicações em contêineres; seu kubelet mantém os contêineres em execução nos respectivos Pods.
  compute-mix: Um cluster EKS pode combinar nós do Auto Mode, grupos de nós gerenciados, nós autogerenciados, Fargate e Hybrid Nodes.
  managed-group: Grupos de nós gerenciados provisionam nós EC2 e os gerenciam usando grupos do Auto Scaling que o EKS administra na sua conta.
  managed-patches: Para uma EKS optimized AMI, a AWS cria imagens com patches e o cliente implanta essas imagens nos grupos de nós gerenciados.
  auto-mode: O EKS Auto Mode gerencia provisionamento de nós, escalabilidade, aplicação de patches no sistema operacional, balanceamento de carga e integração de armazenamento em bloco.
  self-managed: Nós autogerenciados exigem que o cliente faça a manutenção dos nós; Hybrid Nodes executam em máquinas gerenciadas pelo cliente fora da AWS.
  fargate-limits: O EKS Fargate não oferece suporte a DaemonSets, contêineres privilegiados, GPUs, HostPort ou HostNetwork.
  public-default: Novos clusters EKS vêm por padrão com acesso ao endpoint público da API habilitado e acesso ao endpoint privado desabilitado.
  public-private: Com o acesso público e privado à API habilitado, solicitações de API vindas da VPC do cluster usam o endpoint privado; os CIDRs de acesso público restringem apenas o endpoint público.
  private-only: Com o acesso público à API desabilitado e o acesso privado habilitado, o kubectl deve ser executado dentro da VPC ou de uma rede conectada; o grupo de segurança do cluster controla o acesso ao endpoint privado.
  csi-ebs: O driver Container Storage Interface do EBS gerencia volumes EBS para volumes persistentes do Kubernetes, armazenamento que persiste independentemente de um Pod.
  driver-permissions: O driver EBS CSI precisa de permissões do IAM para chamar APIs da AWS; a falta de permissões pode causar UnauthorizedOperation durante o provisionamento de volumes.
  driver-role: Associe o perfil do IAM do driver EBS CSI por meio do Pod Identity ou de IAM roles for service accounts ao configurar o complemento ou a conta de serviço do controlador.
  fargate-ebs: Volumes EBS não podem ser montados por Pods do Fargate.
  fargate-efs: Pods do Fargate podem montar volumes persistentes do EFS provisionados estaticamente sem instalação manual do driver EFS; o provisionamento dinâmico não tem suporte no Fargate.
  envelope-encryption: Clusters EKS no Kubernetes 1.28 ou posterior realizam criptografia de envelope em todos os dados da API do Kubernetes, incluindo Secrets, antes que cheguem ao etcd, usando o KMS com uma chave de propriedade da AWS por padrão ou uma chave do KMS gerenciada pelo cliente à sua escolha.
  eks-connector: O Amazon EKS Connector registra qualquer cluster Kubernetes compatível, como um local ou em outra nuvem, para que seu status, configuração e cargas de trabalho apareçam no console do EKS.
  association: O Pod Identity associa um perfil do IAM a uma conta de serviço em um namespace de um cluster EKS; os Pods usam essa conta de serviço para obter permissões de carga de trabalho.
  trust: Funções do Pod Identity confiam no principal de serviço pods.eks.amazonaws.com, e a mesma confiança de função pode atender a associações em vários clusters sem um provedor OIDC.
  agent: O Pod Identity precisa do Pod Identity Agent nos nós; o Auto Mode o inclui sem instalação separada.
  irsa: IAM roles for service accounts usam um provedor IAM OIDC do cluster e um token de conta de serviço trocado com o STS usando AssumeRoleWithWebIdentity.
  linux-ec2: O Pod Identity tem suporte para Pods em nós de trabalho EC2 Linux, não em nós Fargate ou EC2 Windows.
  access-entry: Uma entrada de acesso do EKS associa um principal do IAM ao acesso ao cluster e pode conceder permissões do Kubernetes por meio de políticas de acesso do EKS ou grupos do Kubernetes e RBAC.
  kubernetes-conformance: O Amazon EKS é compatível com Kubernetes, portanto aplicações compatíveis com Kubernetes e ferramentas da comunidade podem ser usadas com ele.
cards:
  eks-004:
    q: O Amazon EKS sempre gerencia apenas o control plane?
    a: Não. O EKS padrão gerencia o control plane; o Auto Mode também gerencia a computação e a integração de infraestrutura. Grupos de nós gerenciados ainda exigem que você implante imagens de nós com patches.
  eks-007:
    q: Uma equipe de EKS precisa de cargas de trabalho com GPU e de um agente de nó privilegiado. Ela deve escolher o Fargate?
    a: Use nós EC2 adequados. O Fargate não oferece suporte a GPUs, contêineres privilegiados nem DaemonSets.
  eks-009:
    q: Uma equipe de EKS desabilita o acesso público à API. Onde seu cliente kubectl deve ser executado?
    a: Dentro da VPC do cluster ou em uma rede conectada, com acesso permitido pelo grupo de segurança do cluster. CIDRs de acesso público não concedem acesso ao endpoint privado.
  eks-010:
    q: Uma aplicação EKS no Fargate precisa de armazenamento de arquivos persistente. Ela pode montar um volume EBS?
    a: Use um volume persistente EFS provisionado estaticamente. O Fargate não pode montar volumes EBS e não oferece suporte ao provisionamento dinâmico do EFS.
  eks-011:
    q: Uma reivindicação de volume persistente EBS no EKS falha com UnauthorizedOperation. O que a equipe deve configurar?
    a: Conceda ao driver EBS CSI um perfil do IAM com permissões de API do EBS, associada por meio do Pod Identity ou de IAM roles for service accounts. Apenas uma solicitação de armazenamento não concede permissões da AWS.
  eks-060:
    q: Secrets do Kubernetes em um cluster EKS devem ser criptografados com uma chave que a empresa controla e audita no CloudTrail. O que ela deve configurar?
    a: Criptografia de envelope do EKS com sua própria chave do KMS gerenciada pelo cliente. O EKS já realiza criptografia de envelope dos dados da API com uma chave de propriedade da AWS por padrão.
  eks-061:
    q: Uma empresa deseja ver seus clusters Kubernetes locais ao lado de seus clusters EKS no console do EKS. Qual recurso faz isso?
    a: Amazon EKS Connector, que registra os clusters externos para visualização no console.
  eks-001:
    q: Como o EKS Pod Identity e as IAM roles for service accounts diferem para permissões de carga de trabalho?
    a: Ambos associam uma função de carga de trabalho a uma conta de serviço. O Pod Identity usa o agente do nó e confia em `pods.eks.amazonaws.com` sem um provedor OIDC do cluster. O IRSA usa OIDC e identidade web do STS. O Pod Identity oferece suporte a Pods em EC2 Linux, não no Fargate.
  eks-063:
    q: Como uma entrada de acesso do Amazon EKS pode conceder permissões do Kubernetes a um perfil do IAM?
    a: Associe uma política de acesso do EKS ou mapeie o principal para grupos do Kubernetes com permissões de RBAC.
  eks-066:
    q: Aplicações e ferramentas compatíveis com Kubernetes podem ser executadas no Amazon EKS?
    a: Sim. O EKS é compatível com Kubernetes.
---
O Amazon EKS executa o Kubernetes, um sistema que posiciona e mantém cargas de trabalho em contêineres. Seu control plane armazena o estado do cluster e agenda o trabalho. Um nó é a máquina que executa esse trabalho; seu agente kubelet mantém os contêineres em execução dentro de Pods, as unidades que o Kubernetes agenda.

### Como funciona

1. Escolha a computação para a carga de trabalho. Um cluster pode combinar as opções abaixo.

| Computação | Quem gerencia | Sinal de escolha |
|---|---|---|
| Grupo de nós gerenciado | O EKS provisiona um grupo do EC2 Auto Scaling; você implanta imagens com patches | Capacidade EC2 com ciclo de vida gerenciado |
| Nós autogerenciados | Você mantém os nós | Manutenção direta dos nós |
| Fargate | A AWS fornece computação para Pods correspondentes | Evitar gerenciar máquinas virtuais |
| Auto Mode | O EKS provisiona, escala e aplica patches nos nós e integra balanceamento de carga e armazenamento em bloco | Infraestrutura do cluster gerenciada |
| Hybrid Nodes | Você gerencia máquinas fora da AWS | Computação local |

2. Um DaemonSet, que executa uma cópia de um Pod nos nós, não pode ser executado no Fargate. Contêineres privilegiados, GPUs, `HostPort` ou `HostNetwork` também não.
3. Escolha como operadores e nós alcançam o endpoint da API do Kubernetes, o endereço de gerenciamento do cluster.

| Acesso público | Acesso privado | Caminho da API |
|---|---|---|
| Habilitado | Desabilitado | Padrão para novos clusters; endpoint público |
| Habilitado | Habilitado | Tráfego da VPC do cluster usa o endpoint privado; CIDRs de acesso público restringem acesso da internet |
| Desabilitado | Habilitado | Clientes devem estar na VPC ou rede conectada; grupo de segurança do cluster controla o acesso |

4. Para armazenamento persistente, use um volume persistente, que mantém o armazenamento independentemente de um Pod. O driver Container Storage Interface (CSI) conecta solicitações de armazenamento do Kubernetes às APIs de armazenamento da AWS. Conceda permissões do IAM ao driver EBS CSI por meio do Pod Identity ou de IAM roles for service accounts.

| Opção de armazenamento | Suporte no Fargate |
|---|---|
| EBS | Não pode montar EBS |
| Volume persistente EFS | Provisionamento estático; sem instalação manual de driver |

### Dicas para a prova

- Se a questão mencionar usar ferramentas e aplicações Kubernetes na AWS, pense em Amazon EKS, pois ele é compatível com Kubernetes.
- Se a questão mencionar conceder permissões do Kubernetes a um principal do IAM, pense em entrada de acesso do EKS com uma política de acesso ou grupo do Kubernetes e RBAC, pois a entrada conecta o principal ao acesso ao cluster.
- Se a questão mencionar que uma carga de trabalho do EKS precisa de GPU ou agente de nó privilegiado, pense em nós EC2, pois o Fargate não oferece suporte a esses recursos.
- Se a questão mencionar que a API do Kubernetes não deve ter acesso público, pense em acesso ao endpoint privado com acesso público desabilitado, pois os clientes de gerenciamento deverão usar a VPC ou uma rede conectada.
- Se a questão mencionar que um Pod do Fargate precisa de armazenamento de arquivos persistente, pense em EFS provisionado estaticamente, pois o Fargate não pode montar EBS.
- Se a questão mencionar que a criação de volume EBS falha com `UnauthorizedOperation`, pense em permissões do IAM e associação de função do driver CSI, pois o driver chama APIs da AWS.

### Para lembrar

- Novos clusters vêm por padrão com acesso público à API habilitado e acesso privado desabilitado.
- CIDRs de acesso público, ou seja, intervalos de endereços IP permitidos, não controlam o endpoint privado.
- Grupos de nós gerenciados ainda exigem a implantação de imagens de nós com patches.

> **Pegadinha:** Escolher grupos de nós gerenciados não transfere para a AWS a implantação de AMIs com patches. O Auto Mode inclui a aplicação de patches no sistema operacional.
