---
source: "636999788577"
title: Opções de Kubernetes on-premises
facts:
  what: O Amazon EKS Anywhere automatiza a configuração de infraestrutura e as operações do ciclo de vida de clusters Kubernetes em ambientes on-premises e de borda.
  customer-managed: Diferente do Amazon EKS, o EKS Anywhere é gerenciado pelo cliente; o control plane é executado no seu data center ou local de borda e você é responsável pelo ciclo de vida e pela manutenção do cluster.
  platforms: O EKS Anywhere é executado em VMware vSphere, bare metal, Nutanix, Apache CloudStack e AWS Snow, e pode operar de forma isolada (air-gapped).
  outposts-hybrid: Para nós on-premises com um control plane gerenciado pela AWS, o Amazon EKS oferece o EKS on AWS Outposts ou o EKS Hybrid Nodes em suas próprias máquinas físicas ou virtuais.
  local-wavelength: O Amazon EKS também pode executar nós em Local Zones e Wavelength Zones enquanto a AWS gerencia o control plane na Região.
cards:
  eks-anywhere-001:
    q: Uma fábrica sem conexão com a internet precisa executar Kubernetes em seus próprios servidores VMware vSphere usando ferramentas do EKS. Qual opção da AWS se encaixa?
    a: "**Amazon EKS Anywhere**, que é executado de forma isolada (air-gapped) no vSphere com um control plane gerenciado pelo cliente."
  eks-anywhere-002:
    q: Uma empresa quer nós Kubernetes em seu próprio data center, mas deseja que a AWS gerencie o control plane. Quais opções do Amazon EKS se encaixam?
    a: Amazon EKS Hybrid Nodes (suas máquinas) ou Amazon EKS on AWS Outposts.
  eks-anywhere-003:
    q: Quem gerencia o control plane do Kubernetes no Amazon EKS Anywhere?
    a: O cliente. Ele é executado na sua infraestrutura e você cuida do ciclo de vida e da manutenção.
  eks-anywhere-004:
    q: Em qual infraestrutura o Amazon EKS Anywhere pode ser executado?
    a: VMware vSphere, bare metal, Nutanix, Apache CloudStack e AWS Snow.
---
O Amazon EKS oferece várias formas de executar Kubernetes fora de uma Região. A questão decisiva é quem executa o control plane: a AWS (EKS, EKS on Outposts, EKS Hybrid Nodes) ou você (EKS Anywhere).

### Como funciona

1. Instale as ferramentas do EKS Anywhere e crie um cluster na sua plataforma (vSphere, bare metal, Nutanix, CloudStack, Snow).
2. O control plane e os nós são executados no seu hardware, mesmo sem conexão com a AWS.
3. Você atualiza e mantém os clusters; integrações opcionais adicionam observabilidade e identidade da AWS.

| Opção | Control plane | Nós |
|---|---|---|
| Amazon EKS em Região, Local Zone ou Wavelength Zone | AWS, na Região | AWS |
| EKS on AWS Outposts | AWS (Região ou Outposts) | EC2 no Outposts |
| EKS Hybrid Nodes | AWS, na Região | Suas máquinas |
| EKS Anywhere | Você, on-premises | Suas máquinas |

### Dicas para a prova

- Se a questão mencionar Kubernetes on-premises isolado (air-gapped) ou desconectado, pense em EKS Anywhere.
- Se a questão mencionar nós on-premises, mas com control plane gerenciado pela AWS, pense em EKS Hybrid Nodes ou EKS on Outposts.

### Para lembrar

- O EKS Anywhere é gerenciado pelo cliente; oferece suporte a locais isolados (air-gapped).
- Plataformas: vSphere, bare metal, Nutanix, CloudStack, Snow.

> **Pegadinha:** O EKS Anywhere não é "EKS gerenciado pela AWS no seu data center". A AWS não gerencia nada no cluster; você o opera.
