---
source: d636f5b83da4
title: Cargas de trabalho VMware na AWS
facts:
  fit: O VMware Cloud on AWS é adequado quando as cargas de trabalho já rodam on-premises no vSphere, exigem migração rápida de muitas VMs, precisam manter seus endereços IP ou precisam do Oracle RAC na nuvem.
  bare-metal: O VMware Cloud on AWS oferece às cargas de trabalho o desempenho de armazenamento NVMe de hosts bare metal do Amazon EC2 com persistência de dados.
  resale: Desde 30 de abril de 2024, a AWS e seus parceiros de canal não revendem mais o VMware on AWS; ele continua disponível pela Broadcom.
  evs: O Amazon Elastic VMware Service (Amazon EVS) implanta e executa um ambiente VMware Cloud Foundation em instâncias bare metal do EC2 dentro da sua Amazon VPC.
  evs-migrate: O Amazon EVS permite estender redes on-premises e migrar cargas de trabalho VMware sem alterar endereços IP, retreinar a equipe ou reescrever runbooks.
cards:
  vmware-cloud-on-aws-001:
    q: Uma empresa executa 2.000 VMs no vSphere on-premises e precisa movê-las para a AWS em semanas, mantendo os endereços IP e as ferramentas VMware. Qual abordagem se encaixa?
    a: |-
      Executar as VMs em um ambiente VMware na AWS: **VMware Cloud on AWS** (pela Broadcom) ou **Amazon EVS**.
      Não há mudança de plataforma e os endereços IP permanecem os mesmos.
  vmware-cloud-on-aws-002:
    q: Uma empresa precisa migrar rapidamente muitas máquinas virtuais vSphere on-premises para a AWS mantendo seus endereços IP. Qual opção de computação híbrida se encaixa?
    a: O VMware Cloud on AWS é adequado para essa migração.
  vmware-cloud-on-aws-003:
    q: Uma empresa deseja estender sua rede on-premises e mover cargas de trabalho VMware para a AWS sem alterar seus endereços IP. Qual serviço se encaixa?
    a: O Amazon Elastic VMware Service (Amazon EVS) oferece suporte a essa migração.
  vmware-cloud-on-aws-004:
    q: O que o Amazon Elastic VMware Service (Amazon EVS) implanta e onde?
    a: Um ambiente VMware Cloud Foundation em instâncias bare metal do EC2 dentro da sua própria VPC.
---
O VMware Cloud on AWS é a opção de realocação para ambientes VMware: as mesmas ferramentas vSphere e VMs, executando em hardware da AWS ao lado de serviços nativos. Em 2024, sua venda passou para a Broadcom, e a AWS adicionou o Amazon EVS para executar o VMware Cloud Foundation na sua própria VPC.

### Como funciona

1. Um data center definido por software VMware é executado em hosts bare metal do EC2.
2. As cargas de trabalho migram do vSphere on-premises com ferramentas VMware, mantendo seus endereços IP.
3. As VMs alcançam serviços nativos da AWS pela rede.

### Dicas para a prova

- Se a questão mencionar vSphere, ferramentas VMware, manter endereços IP ou mover centenas de VMs rápido sem alterações, pense em VMware Cloud on AWS (ou Amazon EVS).
- Se a questão mencionar Oracle RAC na nuvem, pense em VMware Cloud on AWS.
- Se a questão mencionar modernizar ou reduzir licenciamento, pense em fazer rehost no EC2 ou migrar para serviços gerenciados.

### Para lembrar

- Estratégia de realocação: sem conversão de VMs.
- A revenda pela AWS terminou em 30 de abril de 2024; disponível pela Broadcom.
- Amazon EVS: VMware Cloud Foundation em bare metal do EC2 na sua VPC.

> **Pegadinha:** Mover VMs para instâncias EC2 nativas é rehosting (por exemplo, com o AWS Application Migration Service). Manter a plataforma VMware é realocação, e isso é VMware Cloud on AWS ou EVS.
