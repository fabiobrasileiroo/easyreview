---
source: 6a6827321a1c
title: Kubernetes autogerenciado
facts:
  distro: O Amazon EKS Distro é a distribuição da AWS dos componentes do Kubernetes que servem de base para as ofertas do Amazon EKS.
  open-source: O Amazon EKS Distro é uma distribuição de código aberto do Kubernetes.
  managed: O EKS Distro pode ser usado para autogerenciar clusters do Kubernetes com as ferramentas de sua escolha.
  locations: O EKS Distro pode ser executado em infraestrutura autoprovisionada na AWS, no ambiente local (on-premises) e em outras nuvens.
  components: O EKS Distro inclui componentes do plano de controle e de rede, incluindo etcd, kube-apiserver, CoreDNS e kube-proxy.
  setup: Para criar um cluster do EKS Distro, configure servidores, rede e um sistema operacional em cada servidor.
  patches: O EKS Distro fornece patches de segurança e suporte estendido alinhados à política de ciclo de vida das versões do EKS.
  reproducible: O EKS Distro fornece código-fonte e ferramentas para builds reproduzíveis.
  support: Os AWS Support Plans não cobrem implantações do EKS Distro.
  eks: Para o EKS em Regiões da AWS, a AWS gerencia o plano de controle do Kubernetes.
  anywhere: O EKS Anywhere é gerenciado pelo cliente e automatiza a configuração de infraestrutura e as operações do ciclo de vida de clusters para ambientes on-premises e de borda (edge).
  anywhere-airgap: O EKS Anywhere pode ser executado em ambientes isolados (air-gapped).
cards:
  eks-distro-001:
    q: Qual oferta da AWS fornece uma distribuição do Kubernetes para clusters autogerenciados fora do Amazon EKS?
    a: Amazon EKS Distro. Ele fornece os componentes do Kubernetes usados pelo EKS para clusters autogerenciados.
  eks-distro-002:
    q: Uma equipe quer os componentes do Kubernetes usados pelo Amazon EKS em seus próprios servidores em outra nuvem. O que ela deve considerar?
    a: Amazon EKS Distro. Ele é executado em infraestrutura autoprovisionada, incluindo outras nuvens.
  eks-distro-003:
    q: Uma equipe quer os componentes do Kubernetes usados pelo Amazon EKS em uma infraestrutura gerenciada por ela mesma. Qual distribuição se encaixa?
    a: Use o Amazon EKS Distro para executar um cluster do Kubernetes autogerenciado.
  eks-distro-004:
    q: Uma equipe precisa de um plano de controle do Kubernetes gerenciado pela AWS em uma Região da AWS. Ela deve escolher o Amazon EKS ou um cluster autogerenciado do EKS Distro?
    a: Amazon EKS. A AWS gerencia o plano de controle do EKS em Regiões da AWS.
  eks-distro-005:
    q: Uma equipe precisa de Kubernetes gerenciado pelo cliente com operações automatizadas do ciclo de vida do cluster em um data center isolado (air-gapped). Qual opção do EKS se encaixa?
    a: EKS Anywhere. Ele automatiza as operações do ciclo de vida do cluster e pode ser executado em ambientes isolados (air-gapped).
  eks-distro-006:
    q: O que uma equipe deve preparar antes de criar um cluster do Amazon EKS Distro?
    a: Servidores, rede e um sistema operacional em cada servidor.
---
O Amazon EKS Distro é uma distribuição de código aberto dos componentes do Kubernetes usados pelo Amazon EKS. Ele permite que as equipes executem clusters do Kubernetes em infraestrutura gerenciada por elas.

### Como funciona

1. Prepare os servidores, a rede e um sistema operacional compatível. O Kubernetes coordena cargas de trabalho de contêineres em um cluster de máquinas.
2. Obtenha os builds do EKS Distro e use as ferramentas de sua escolha para criar e gerenciar o cluster.
3. A distribuição inclui componentes do plano de controle, que gerenciam o cluster, e componentes de rede. O plano de controle inclui o servidor de API e o etcd, o banco de dados de configuração do cluster.
4. Aplique os patches de segurança disponíveis ao gerenciar o cluster. Os lançamentos seguem o ciclo de vida das versões do EKS.

| Opção | Gerenciamento |
| --- | --- |
| EKS Distro | Escolha suas ferramentas e gerencie o cluster por conta própria. |
| EKS em uma Região da AWS | A AWS gerencia o plano de controle. |
| EKS Anywhere | O cliente gerencia o cluster; o produto automatiza a configuração e o ciclo de vida on-premises ou na borda. |

### Dicas para a prova

- Se a questão mencionar componentes do EKS em infraestrutura autogerenciada em outra nuvem, pense em EKS Distro, pois ele pode ser executado lá.
- Se a questão mencionar plano de controle gerenciado pela AWS em uma Região da AWS, pense em Amazon EKS, pois a AWS gerencia esse plano de controle.
- Se a questão mencionar operações automatizadas do ciclo de vida do cluster em um data center isolado (air-gapped), pense em EKS Anywhere, pois ele oferece suporte a esse ambiente.

### Para lembrar

- O EKS Distro fornece código-fonte e ferramentas para builds reproduzíveis.
- Implantações do EKS Distro não são cobertas pelos AWS Support Plans.
- O EKS Anywhere é gerenciado pelo cliente, mesmo automatizando as operações do ciclo de vida.

> **Pegadinha:** O EKS Distro é uma distribuição para clusters autogerenciados, não um plano de controle do EKS gerenciado pela AWS.
