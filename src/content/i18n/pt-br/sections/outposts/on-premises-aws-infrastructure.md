---
source: 3c390554629b
title: AWS on-premises
facts:
  purpose: O AWS Outposts é um serviço totalmente gerenciado que estende a infraestrutura, os serviços, as APIs e as ferramentas da AWS para as instalações do cliente.
  local: O Outposts permite que os clientes criem e executem aplicações on-premises com as mesmas interfaces de programação das Regiões da AWS, usando computação e armazenamento locais para obter menor latência e processamento local de dados.
  managed: Um Outpost é um pool de capacidade de computação e armazenamento da AWS nas instalações do cliente, que a AWS opera, monitora e gerencia como parte de uma Região da AWS.
  resources: Sub-redes em um Outpost podem hospedar recursos como instâncias EC2, volumes EBS, clusters ECS e instâncias RDS.
  outposts-responsibility: Com o AWS Outposts, o cliente é responsável pela segurança física e pelos controles de acesso do local, além de energia, espaço, refrigeração e conectividade de rede; a AWS é responsável pelo hardware do rack, pelo hypervisor, pelos sistemas de armazenamento e pelos serviços da AWS executados nele.
  local-gateway: O gateway local de um rack do Outposts conecta suas sub-redes à rede on-premises.
  direct-routing-overlap: O roteamento direto de VPC de um rack do Outposts não oferece suporte a intervalos CIDR sobrepostos.
  coip-overlap: O roteamento por IP de propriedade do cliente de um rack do Outposts usa tradução de endereços e oferece suporte a intervalos CIDR sobrepostos.
cards:
  outposts-001:
    q: Uma fábrica precisa processar dados localmente com latência muito baixa, mas quer usar as mesmas APIs e ferramentas da AWS que usa na nuvem. Qual serviço da AWS se encaixa?
    a: AWS Outposts, que executa a infraestrutura e os serviços da AWS nas próprias instalações do cliente.
  outposts-002:
    q: Quem opera e gerencia o hardware de um AWS Outpost instalado no data center de um cliente?
    a: A AWS. Ela executa o Outpost como parte de uma Região da AWS.
  outposts-003:
    q: Qual modelo de implantação o AWS Outposts suporta?
    a: Híbrido. Os recursos da AWS são executados on-premises e se conectam à Região da AWS pai.
  outposts-004:
    q: O AWS Outposts é a mesma coisa que as AWS Local Zones?
    a: Não. O Outposts executa capacidade da AWS nas suas próprias instalações; as Local Zones são locais operados pela AWS próximos a grandes cidades.
  outposts-005:
    q: Pelo modelo de responsabilidade compartilhada, quem protege a sala física onde um rack do AWS Outposts está instalado?
    a: O cliente. Ele fornece segurança física, energia, refrigeração e rede no local; a AWS gerencia o hardware do rack, o hypervisor e os serviços.
  outposts-006:
    q: Como um rack do AWS Outposts conecta suas sub-redes à rede on-premises?
    a: Por meio de seu gateway local.
---
O AWS Outposts coloca hardware da AWS no seu data center. Você executa serviços da AWS lá com as mesmas APIs e ferramentas de uma Região, para cargas de trabalho que exigem baixa latência até sistemas on-premises ou que precisam processar dados localmente.

### Como funciona

1. A AWS instala o Outpost no seu local e o conecta a uma Região pai.
2. Crie sub-redes no Outpost e execute recursos nelas: EC2, EBS, ECS, RDS.
3. A AWS opera, monitora e gerencia a capacidade.

### Dicas para a prova

- Se a questão mencionar que um rack do Outposts precisa alcançar uma rede on-premises com intervalos CIDR sobrepostos, pense em roteamento por IP de propriedade do cliente através do gateway local, pois o roteamento direto de VPC não suporta sobreposição.
- Se a questão mencionar serviços da AWS no próprio data center e baixa latência para sistemas on-premises, pense em AWS Outposts.

### Para lembrar

- Totalmente gerenciado pela AWS, nas instalações do cliente.
- Mesmas APIs e ferramentas da Região.

> **Pegadinha:** O Outposts não torna uma carga de trabalho independente da AWS. Ele é gerenciado como parte de sua Região pai.
