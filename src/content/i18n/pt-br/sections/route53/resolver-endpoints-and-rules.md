---
source: 9dc9cce37255
title: Endpoints e regras do Resolver
facts:
  resolver-default: O VPC Resolver está disponível por padrão em cada VPC e responde a nomes da VPC, zonas hospedadas privadas associadas e nomes públicos.
  resolver-address: O endereço base da rede da VPC mais dois conecta ao VPC Resolver.
  inbound: Endpoints de entrada fornecem endereços IP privados para consultas DNS encaminhadas da sua rede para dentro da VPC.
  inbound-link: Endpoints de entrada exigem conectividade via Direct Connect ou VPN a partir da rede que faz a consulta.
  inbound-forward: O DNS on-premises encaminha o domínio da AWS para os endereços IP do endpoint de entrada; o VPC Resolver retorna a resposta pelo caminho inverso.
  outbound: Endpoints de saída enviam consultas das VPCs para servidores DNS externos usando regras de encaminhamento associadas às VPCs; os endereços IP do endpoint são os endereços de origem dessas consultas.
  outbound-link: Endpoints de saída exigem conectividade via Direct Connect, VPN ou um NAT gateway.
  endpoint-reuse: Um único endpoint de saída pode atender várias VPCs na mesma Região.
  rule: Cada regra de encaminhamento especifica um nome de domínio e os endereços IP dos servidores DNS de destino.
  target-choice: O VPC Resolver seleciona aleatoriamente um IP de destino da regra e tenta outro destino selecionado aleatoriamente se um destino não responder.
  precedence: Uma regra de encaminhamento para o mesmo domínio tem precedência sobre uma zona hospedada privada.
  endpoint-azs: Um endpoint do Route 53 Resolver precisa de pelo menos dois endereços IP em diferentes Zonas de Disponibilidade.
  endpoint-capacity: A capacidade de um endpoint do Route 53 Resolver é limitada por endereço IP do endpoint, portanto endereços IP adicionais aumentam a capacidade; a taxa de transferência também depende da carga de consultas e do rastreamento de conexões.
  custom-dns: Um conjunto de opções DHCP personalizado associado a uma VPC pode especificar os servidores DNS que suas instâncias usam em vez da configuração padrão AmazonProvidedDNS.
  system-rule: Uma regra do sistema faz o VPC Resolver responder por conta própria a consultas de um subdomínio, mesmo quando uma regra de encaminhamento cobre o domínio pai.
cards:
  route53-021:
    q: Uma empresa precisa que servidores DNS on-premises resolvam nomes em uma VPC da AWS por meio de uma conexão privada. Qual recurso do Route 53 atende a isso?
    a: Um endpoint de entrada do Route 53 Resolver recebe consultas DNS encaminhadas da rede on-premises via VPN ou Direct Connect.
  route53-022:
    q: Servidores on-premises precisam resolver nomes de zonas privadas do Route 53 via Direct Connect. O que a equipe deve configurar?
    a: Um endpoint de entrada do Resolver e um encaminhador condicional on-premises que envie consultas desse domínio para os IPs do endpoint.
  route53-023:
    q: Instâncias na VPC precisam resolver um domínio on-premises pelo Route 53 Resolver. Qual configuração é necessária?
    a: Um endpoint de saída e uma regra de encaminhamento de domínio associada às VPCs. Forneça conectividade aos servidores DNS de destino via Direct Connect, VPN ou NAT.
  route53-046:
    q: Uma empresa precisa que várias VPCs em uma Região resolvam um domínio on-premises. Elas podem compartilhar um endpoint de saída do Route 53 Resolver?
    a: Sim. Um único endpoint de saída pode atender várias VPCs na mesma Região, usando regras de encaminhamento associadas às VPCs.
  route53-084:
    q: Servidores DNS on-premises descartam consultas encaminhadas por um endpoint de saída do Amazon Route 53 Resolver. Quais endereços de origem das consultas a equipe de rede deve permitir?
    a: Os endereços IP do endpoint de saída. As consultas encaminhadas por esse endpoint se originam desses endereços.
  route53-085:
    q: Uma equipe projeta um endpoint do Amazon Route 53 Resolver para DNS híbrido. Como seus endereços IP de endpoint devem ser posicionados?
    a: Use pelo menos dois endereços IP em diferentes Zonas de Disponibilidade.
  route53-086:
    q: Um endpoint do Amazon Route 53 Resolver está próximo da capacidade por IP. Qual configuração pode aumentar a capacidade?
    a: Adicione endereços IP ao endpoint. Dimensione considerando a carga de trabalho e o comportamento de rastreamento de conexões, que pode reduzir a taxa de transferência prática.
  route53-087:
    q: Instâncias Amazon EC2 em uma VPC devem usar os servidores DNS da empresa em vez do AmazonProvidedDNS. Qual configuração fornece esses endereços de servidor?
    a: Associe um conjunto de opções DHCP personalizado à VPC e especifique os servidores DNS da empresa.
  route53-125:
    q: O que uma regra do sistema do Route 53 VPC Resolver faz para um subdomínio?
    a: Ela faz o VPC Resolver responder por conta própria a consultas do subdomínio, mesmo quando uma regra de encaminhamento envia o domínio pai para outros servidores DNS.
diagrams:
  route53-hybrid-dns:
    title: DNS híbrido com endpoints do Resolver
    nodes:
      ec2:
        label: Instância EC2
        info: O endereço base da rede da VPC mais dois conecta ao VPC Resolver.
      resolver:
        info: Responde a nomes da VPC, registros de zona hospedada privada e nomes públicos. Uma **regra de encaminhamento** que corresponde ao domínio envia a consulta para fora. Uma regra vence uma zona hospedada privada para o mesmo domínio.
      outb:
        label: Endpoint de saída
        sub: ENIs nas suas sub-redes
        info: "Origem das consultas encaminhadas. Precisa de um caminho até os servidores DNS on-premises: **Direct Connect, VPN ou um NAT gateway**. Um único endpoint pode atender várias VPCs na Região."
      inb:
        label: Endpoint de entrada
        sub: IPs privados
        info: O DNS on-premises encaminha consultas para esses IPs privados via **Direct Connect ou VPN**. O Resolver responde a partir de zonas hospedadas privadas e nomes da VPC.
      onprem:
        label: DNS on-premises
        info: Autoritativo para o domínio on-premises. Precisa de um encaminhador condicional para o domínio da AWS apontando para os IPs do endpoint de entrada.
    groups:
      - VPC
    edges:
      ec2>resolver: consulta
      resolver>outb: regra
      outb>onprem: encaminha
      onprem>inb: encaminha
      inb>resolver: resolve
    steps:
      - Uma instância solicita um nome on-premises ao VPC Resolver.
      - Uma regra de encaminhamento para esse domínio envia a consulta ao endpoint de saída.
      - O endpoint de saída a encaminha pelo enlace privado até o servidor DNS on-premises.
      - Na outra direção, um servidor on-premises encaminha condicionalmente um domínio da AWS para os IPs do endpoint de entrada.
      - O endpoint de entrada entrega a consulta ao VPC Resolver, que responde a partir da zona hospedada privada.
---
O VPC Resolver consulta nomes públicos, nomes da VPC e registros de zonas privadas. Os endpoints do Resolver conectam-no a servidores DNS em outra rede. Entrada (inbound) e saída (outbound) descrevem a direção da consulta DNS em relação à AWS.

### Como funciona

1. Um cliente da VPC consulta o VPC Resolver, acessível no endereço base da rede da VPC mais dois.
2. Para um domínio on-premises, associe uma regra de encaminhamento à VPC. Uma regra de encaminhamento define o domínio e os servidores DNS que devem respondê-lo.
3. O Resolver envia a consulta correspondente por meio de um endpoint de saída. Esse endpoint precisa de um caminho até os servidores de destino via Direct Connect, VPN ou um NAT gateway (Network Address Translation), que traduz endereços de origem privados para tráfego externo.
4. Na direção oposta, configure o servidor on-premises com um encaminhador condicional — uma regra que encaminha apenas um domínio selecionado — apontando para os IPs do endpoint de entrada.
5. O endpoint de entrada recebe a consulta via Direct Connect ou VPN. O VPC Resolver responde a partir da zona privada aplicável e retorna o resultado pelo caminho inverso.


Use pelo menos dois endereços IP de endpoint em diferentes Zonas de Disponibilidade. A capacidade é por endereço IP: adicione endereços quando for necessária mais capacidade e considere a carga de trabalho e o rastreamento de conexões. Filtros de rede no lado de destino devem permitir tráfego proveniente dos endereços do endpoint de saída.

Um conjunto de opções DHCP personalizado pode fornecer os endereços dos servidores DNS da empresa às instâncias na VPC em vez de `AmazonProvidedDNS`.

### Dicas para a prova

- Se a questão mencionar que clientes on-premises precisam de nomes privados da AWS, pense em endpoint de entrada mais encaminhamento condicional, porque a consulta entra na VPC.
- Se a questão mencionar que clientes da VPC precisam de nomes on-premises, pense em endpoint de saída mais uma regra de encaminhamento associada à VPC, porque a consulta sai da AWS para obter a resposta.
- Se a questão mencionar excluir um subdomínio de uma regra de encaminhamento, pense em uma regra do sistema, porque assim o VPC Resolver responde por conta própria.

### Para lembrar

- Endpoints do Resolver exigem pelo menos dois endereços IP em diferentes Zonas de Disponibilidade.
- Os endereços IP do endpoint de saída são os endereços de origem vistos pelos servidores DNS de destino.
- Os endereços do endpoint de entrada são privados.
- Um endpoint de saída pode atender várias VPCs na mesma Região.
- Uma regra de encaminhamento para o mesmo domínio prevalece sobre uma zona privada.
- Os IPs dos servidores DNS de destino são selecionados aleatoriamente, não em uma ordem preferencial.

> **Pegadinha:** Um endpoint de saída não recebe consultas on-premises para uma zona privada da AWS. Essa direção exige um endpoint de entrada.
