---
source: 402f6dba3afe
title: Conectividade da VPC e papéis dos gateways
facts:
  nat-gateway-managed: Um NAT gateway é gerenciado pela AWS sem manutenção; uma instância NAT é uma instância EC2 gerenciada pelo cliente, incluindo a aplicação de patches.
  peering-tgw: Uma conexão de emparelhamento de VPC roteia tráfego entre duas VPCs, e um transit gateway atua como um hub central que roteia tráfego entre VPCs, conexões VPN e conexões do AWS Direct Connect.
  vpn-only: Uma sub-rede somente VPN tem uma rota para uma conexão Site-to-Site VPN por meio de um virtual private gateway e nenhuma rota para um internet gateway.
  igw: Um internet gateway escala horizontalmente e é redundante e altamente disponível em toda a VPC. O acesso à internet também exige endereços públicos, uma rota de sub-rede adequada e controles de segurança que permitam o tráfego.
cards:
  vpc-033:
    q: Quem mantém e aplica patches em uma instância NAT da Amazon VPC?
    a: O cliente mantém e aplica patches na instância EC2. A AWS gerencia os NAT gateways.
  vpc-049:
    q: Uma empresa quer um hub central para rotear tráfego entre várias Amazon VPCs, conexões VPN e o AWS Direct Connect. Qual componente ela deve usar?
    a: Um transit gateway. Ele atua como um hub central que roteia tráfego entre VPCs, conexões VPN e Direct Connect.
  vpc-050:
    q: Qual rota distingue uma sub-rede somente VPN da Amazon VPC?
    a: Ela roteia para uma conexão Site-to-Site VPN por meio de um virtual private gateway e não tem rota para um internet gateway.
  vpc-156:
    q: Um internet gateway da Amazon VPC exige implantações separadas por Zona de Disponibilidade para alcançar alta disponibilidade?
    a: Não. O internet gateway é escalado horizontalmente, redundante e altamente disponível em toda a VPC.
---
Os componentes de conectividade da VPC roteiam tráfego entre VPCs, redes conectadas e a internet. Seus papéis diferem: a AWS gerencia NAT gateways, enquanto os clientes gerenciam instâncias NAT. O emparelhamento conecta duas VPCs, e um transit gateway fornece um hub de roteamento central.

### Como funciona

1. Um NAT gateway é gerenciado pela AWS. Uma instância NAT é uma instância EC2 que o cliente gerencia e na qual aplica patches.
2. O emparelhamento de VPC roteia tráfego entre duas VPCs. Um transit gateway roteia tráfego entre VPCs, conexões VPN e conexões do AWS Direct Connect por meio de um hub central.
3. Uma sub-rede somente VPN roteia para uma conexão Site-to-Site VPN por meio de um virtual private gateway e não tem rota para um internet gateway.
4. Um internet gateway escala horizontalmente e é redundante e altamente disponível em toda a VPC. O acesso à internet também precisa de endereços públicos, uma rota de sub-rede adequada e controles de segurança que permitam o tráfego.

### Dicas para a prova

- Se a questão perguntar quem aplica patches em uma instância NAT, pense no cliente, porque ela é uma instância EC2 gerenciada pelo cliente.
- Se a questão pedir um hub central para VPCs, conexões VPN e Direct Connect, pense em transit gateway, porque ele roteia tráfego entre eles.
- Se a questão perguntar qual rota uma sub-rede somente VPN possui, pense em uma rota Site-to-Site VPN por meio de um virtual private gateway e nenhuma rota para internet gateway.
- Se a questão perguntar se um internet gateway precisa de implantações separadas para Zonas de Disponibilidade, pense em não, porque ele é redundante e altamente disponível em toda a VPC.

### Para lembrar

- A AWS gerencia NAT gateways; os clientes gerenciam e aplicam patches em instâncias NAT.
- O emparelhamento conecta duas VPCs; um transit gateway é um hub central para VPCs, conexões VPN e Direct Connect.
- Uma sub-rede somente VPN tem uma rota Site-to-Site VPN e nenhuma rota para internet gateway.
- O acesso à internet precisa de mais do que um internet gateway: endereços públicos, uma rota adequada e controles de segurança permissivos.

> **Pegadinha:** Um internet gateway por si só não fornece acesso à internet. Endereços públicos, uma rota de sub-rede adequada e controles de segurança que permitam o tráfego também são obrigatórios.
