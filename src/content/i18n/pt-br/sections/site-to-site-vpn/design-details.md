---
source: a54c8e3a84ac
title: Design de redundância e roteamento de VPN
facts:
  tunnel-failover: Configure ambos os túneis para obter redundância; quando um fica indisponível, o tráfego usa automaticamente o túnel disponível.
  large-restrictions: Os Large Bandwidth Tunnels exigem um transit gateway ou Cloud WAN, ambos os túneis devem usar a mesma largura de banda e não há suporte para VPN acelerada.
  dx-backup: Os Large Bandwidth Tunnels podem fornecer conectividade de backup ou de sobreposição para circuitos do Direct Connect.
  ecmp: O roteamento Equal Cost Multi Path (ECMP) entre várias conexões VPN pode aumentar a largura de banda agregada além da de um único túnel.
  outside-addresses: As opções de endereço externo do túnel incluem IPv4 público, IPv4 privado e IPv6; IPv4 público é o padrão.
  route-options: O Site-to-Site VPN oferece suporte a roteamento estático ou dinâmico usando BGP; conexões VPN do Cloud WAN oferecem suporte a BGP, mas não a roteamento estático.
  ipv6-limits: Conexões VPN em um gateway privado virtual não oferecem suporte a tráfego IPv6, e uma única conexão não pode transportar tráfego IPv4 e IPv6 simultaneamente.
  tgw-ecmp: O AWS Transit Gateway oferece suporte a roteamento ECMP, que pode ser ativado em anexos de VPN para distribuir o tráfego entre vários túneis VPN.
  second-cgw: Uma segunda conexão Site-to-Site VPN com um segundo dispositivo de gateway do cliente protege contra perda de conectividade quando um dispositivo do cliente falha e permite manutenção em um dispositivo.
  tunnel-sa-pair: "Um túnel do Site-to-Site VPN permite um par de associações de segurança: uma associação de entrada e uma associação de saída."
  route-based-interface: Um dispositivo de gateway do cliente que usa Site-to-Site VPN com roteamento dinâmico deve vincular seu túnel IPsec a uma interface lógica usada para peering BGP.
  one-vgw: Uma VPC pode ter apenas um gateway privado virtual anexado por vez; para compartilhar uma conexão VPN entre várias VPCs, use um transit gateway.
cards:
  site-to-site-vpn-002:
    q: Uma empresa precisa que sua Site-to-Site VPN suporte uma indisponibilidade de túnel na AWS. O que ela deve configurar?
    a: Configure ambos os túneis. Se um ficar indisponível, o tráfego usa o túnel disponível.
  site-to-site-vpn-003:
    q: Uma Site-to-Site VPN anexada a um gateway privado virtual pode usar Large Bandwidth Tunnels?
    a: Não. Large Bandwidth Tunnels exigem Transit Gateway ou Cloud WAN.
  site-to-site-vpn-005:
    q: O que pode fornecer conectividade de backup para um circuito do Direct Connect?
    a: Um Large Bandwidth Tunnel do Site-to-Site VPN pode fornecer conectividade de backup.
  site-to-site-vpn-006:
    q: Como um design de Site-to-Site VPN pode escalar a largura de banda agregada além de um único túnel grande?
    a: Use roteamento Equal Cost Multi Path (ECMP) entre várias conexões VPN.
  site-to-site-vpn-008:
    q: Quais tipos de endereço externo de túnel um AWS Site-to-Site VPN pode usar e qual é o padrão?
    a: IPv4 público, IPv4 privado ou IPv6. IPv4 público é o padrão.
  site-to-site-vpn-010:
    q: Uma Site-to-Site VPN do Cloud WAN precisa trocar rotas dinamicamente. Qual protocolo de roteamento é obrigatório?
    a: Use BGP. Conexões VPN do Cloud WAN não oferecem suporte a roteamento estático.
  site-to-site-vpn-011:
    q: Uma única conexão Site-to-Site VPN pode transportar tráfego IPv4 e IPv6 simultaneamente?
    a: Não. São necessárias conexões VPN separadas; uma VPN em gateway privado virtual não oferece suporte a tráfego IPv6.
  site-to-site-vpn-015:
    q: O tráfego pela Site-to-Site VPN superou a capacidade de uma conexão. Qual design aumenta a taxa de transferência agregada da VPN?
    a: Termine as conexões VPN em um transit gateway com ECMP ativado e adicione mais túneis VPN. Transfer Acceleration e Global Accelerator não se aplicam a links VPN.
  site-to-site-vpn-018:
    q: Uma Site-to-Site VPN já tem dois túneis, mas ambos terminam em um único roteador on-premises. Como o design pode resistir à falha desse roteador?
    a: Adicione uma **segunda conexão VPN a um segundo dispositivo de gateway do cliente**. Os dois túneis protegem o lado da AWS; o dispositivo do cliente continua sendo um ponto único de falha.
  site-to-site-vpn-025:
    q: Uma empresa quer reutilizar um firewall on-premises que abre uma associação de segurança separada para cada política de tráfego. Ele pode se conectar ao AWS Site-to-Site VPN como está?
    a: Não como está. Cada túnel permite apenas uma associação de segurança de entrada e uma de saída, portanto o dispositivo deve consolidar todo o tráfego nesse único par. Verifique isso antes de escolher o dispositivo.
  site-to-site-vpn-026:
    q: Uma empresa quer roteamento dinâmico BGP no AWS Site-to-Site VPN. A que o dispositivo de gateway do cliente on-premises deve oferecer suporte?
    a: VPN baseada em rotas. O dispositivo deve vincular o túnel IPsec a uma interface lógica usada para peering BGP.
  site-to-site-vpn-040:
    q: Uma VPC precisa de conexões VPN de duas empresas. Ela pode ter um gateway privado virtual separado para cada uma?
    a: |-
      Não. Uma VPC aceita **um** gateway privado virtual por vez.
      Crie ambas as conexões no mesmo gateway ou use um transit gateway.
---
As escolhas de design do AWS Site-to-Site VPN afetam a redundância de túneis, o roteamento e a largura de banda. Um gateway do cliente é o recurso da AWS que descreve o dispositivo de gateway do cliente físico ou de software.

### Como funciona

1. Configure ambos os túneis para que o tráfego possa usar o túnel disponível caso um fique indisponível.
2. Para proteger contra a falha de um dispositivo do cliente, adicione uma segunda conexão VPN com um segundo dispositivo de gateway do cliente. Isso também permite fazer manutenção em um dispositivo enquanto usa o outro.
3. Escolha roteamento estático ou roteamento dinâmico com Border Gateway Protocol (BGP), que troca rotas. Um dispositivo do cliente com roteamento dinâmico deve vincular seu túnel IPsec a uma interface lógica para peering BGP. Conexões VPN do Cloud WAN exigem BGP.
4. Para aumentar a largura de banda agregada além de um túnel, use roteamento Equal Cost Multi Path (ECMP) entre várias conexões VPN. O Transit Gateway pode usar ECMP em anexos de VPN para distribuir o tráfego entre túneis.

### Dicas para a prova

- Se a questão mencionar um dispositivo do cliente baseado em políticas que cria um par de associações de segurança para cada política de tráfego, pense em consolidar em um par por túnel, porque a AWS permite apenas uma associação de entrada e uma de saída em cada túnel.
- Se a questão mencionar que um túnel da AWS pode falhar, pense em configurar ambos os túneis, porque o tráfego pode usar o túnel disponível.
- Se a questão mencionar que o roteador do cliente pode falhar, pense em uma segunda conexão VPN e um segundo dispositivo de gateway do cliente, porque dois túneis sozinhos não protegem contra a falha desse dispositivo.
- Se a questão mencionar que um circuito do Direct Connect precisa de backup, pense em um Large Bandwidth Tunnel, porque ele pode fornecer conectividade de backup ou de sobreposição.
- Se a questão mencionar que a largura de banda agregada precisa exceder um túnel, pense em ECMP entre várias conexões VPN, porque ele pode distribuir o tráfego entre túneis.

### Para lembrar

- Uma associação de segurança define parâmetros para o tráfego protegido em uma direção. Cada túnel oferece suporte a uma associação de entrada e uma de saída.
- Os endereços externos do túnel podem ser IPv4 público, IPv4 privado ou IPv6. IPv4 público é o padrão.
- Uma única conexão não pode transportar tráfego IPv4 e IPv6 simultaneamente. Uma VPN em gateway privado virtual não oferece suporte a tráfego IPv6.
- Um gateway privado virtual por VPC.
- Large Bandwidth Tunnels exigem Transit Gateway ou Cloud WAN. Ambos os túneis devem usar a mesma largura de banda, e VPN acelerada não é suportada.

> **Pegadinha:** Dois túneis em um único dispositivo de gateway do cliente não protegem contra a falha desse dispositivo. Adicione uma segunda conexão VPN com um segundo dispositivo.
