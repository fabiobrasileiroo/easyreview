---
source: 2bba4401f960
title: Zonas de borda de operadoras
facts:
  what: O AWS Wavelength implanta serviços padrão de computação e armazenamento da AWS na borda das redes de provedores de serviços de comunicação para oferecer baixa latência a dispositivos móveis e usuários finais.
  zone: Uma Wavelength Zone fica nas instalações de uma operadora, é associada a uma Região da AWS e é uma extensão lógica dessa Região gerenciada pelo plano de controle da Região.
  subnet: Você estende uma VPC para uma Wavelength Zone criando uma sub-rede do Wavelength nela e iniciando recursos como instâncias EC2 nessa sub-rede.
  carrier-gateway: Um carrier gateway permite tráfego de entrada da rede da operadora em uma localidade e tráfego de saída para a rede da operadora e a internet.
  services: Em Wavelength Zones, você pode criar instâncias EC2, volumes EBS, sub-redes de VPC e carrier gateways, além de usar o EC2 Auto Scaling, o Systems Manager e, em zonas selecionadas, Application Load Balancers.
  eks-wavelength: Um cluster EKS para o Wavelength é criado em uma Zona de Disponibilidade da VPC, não em uma Wavelength Zone; seus nós de trabalho são executados como grupos de nós autogerenciados em sub-redes de Wavelength Zones.
  eks-fargate-unavailable: O Amazon EKS não pode implantar Pods do Fargate em Wavelength Zones.
  gateway-subnet-requirement: Um carrier gateway fica disponível apenas para uma VPC com uma sub-rede em uma Wavelength Zone.
cards:
  wavelength-001:
    q: Um jogo para dispositivos móveis precisa de latência na casa de poucos milissegundos para jogadores em uma rede 5G de operadora. Onde os servidores do jogo devem ser executados?
    a: Em uma **AWS Wavelength Zone**, dentro da rede da operadora.
  wavelength-002:
    q: Qual gateway permite que o tráfego da rede da operadora alcance instâncias EC2 em uma sub-rede do AWS Wavelength?
    a: Um carrier gateway.
  wavelength-003:
    q: Como posicionar instâncias EC2 em uma AWS Wavelength Zone?
    a: Estenda sua VPC com uma sub-rede do Wavelength nessa zona e inicie as instâncias nela.
  wavelength-004:
    q: Baixa latência para usuários em uma área metropolitana pela internet comum, versus baixa latência para dispositivos móveis em uma rede 5G de operadora. Qual infraestrutura da AWS atende a cada caso?
    a: |-
      - Usuários metropolitanos: **Local Zones**.
      - Dispositivos móveis 5G: **Wavelength Zones**.
  wavelength-005:
    q: Uma aplicação Kubernetes deve ser executada na borda da rede 5G de uma operadora. Como ela é implantada com o EKS?
    a: Crie o cluster EKS em uma Zona de Disponibilidade comum e execute grupos de nós autogerenciados em sub-redes de Wavelength Zones.
  wavelength-008:
    q: O Amazon EKS pode implantar Pods do Fargate em AWS Wavelength Zones?
    a: Não. Use nós de trabalho EC2 autogerenciados compatíveis em sub-redes do Wavelength.
  wavelength-009:
    q: Onde um carrier gateway do AWS Wavelength pode ser usado?
    a: Em uma VPC com uma sub-rede de Wavelength Zone.
---
O AWS Wavelength é voltado para tráfego móvel sensível à latência: análise de vídeo, streaming de jogos e veículos conectados. O tráfego permanece dentro da rede 5G da operadora em vez de viajar até uma Região.

### Como funciona

1. Habilite uma Wavelength Zone vinculada à sua Região.
2. Crie uma sub-rede do Wavelength na sua VPC e inicie instâncias EC2 (e volumes EBS) nela.
3. Adicione um carrier gateway para que dispositivos na rede da operadora possam alcançar as instâncias.
4. O restante da aplicação continua em execução nas sub-redes regionais da mesma VPC.

| Necessidade | Infraestrutura |
|---|---|
| Baixa latência para dispositivos móveis 5G | Wavelength Zones |
| Baixa latência para usuários em uma área metropolitana | Local Zones |
| Infraestrutura AWS no seu data center | AWS Outposts |

### Dicas para a prova

- Se a questão mencionar usar um carrier gateway, pense em uma VPC com uma sub-rede de Wavelength Zone, pois o gateway atende ao tráfego da operadora dessa zona.
- Se a questão mencionar executar cargas de trabalho EKS em uma Wavelength Zone, pense em nós EC2 autogerenciados, pois Pods do Fargate não podem ser executados lá.
- Se a questão mencionar 5G, rede de operadora ou borda móvel, pense em AWS Wavelength.
- Se a questão mencionar uma cidade ou área metropolitana sem menção a operadoras, pense em Local Zones.

### Para lembrar

- Wavelength Zone: local da operadora, extensão de uma Região.
- Sub-rede do Wavelength mais carrier gateway.
- EC2, EBS, Auto Scaling e ALB em zonas selecionadas.

> **Pegadinha:** Wavelength, Local Zones e Outposts aproximam a AWS. A palavra decisiva é quem é o dono do local: uma operadora (Wavelength), a AWS em uma área metropolitana (Local Zones) ou você (Outposts).
