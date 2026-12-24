---
source: 80bea0f996b3
title: VPN CloudHub
facts:
  what: O AWS VPN CloudHub permite que sites com conexões Site-to-Site VPN para o mesmo gateway privado virtual se comuniquem entre si, em um modelo hub-and-spoke, com ou sem uma VPC.
  setup: Para o VPN CloudHub, você cria um gateway privado virtual, um gateway do cliente por site com um ASN BGP exclusivo e uma conexão VPN com roteamento dinâmico de cada site.
  no-overlap: Os sites conectados pelo VPN CloudHub não podem ter intervalos de IP sobrepostos, e cada um anuncia seu próprio prefixo via BGP.
  dx-sites: Sites que alcançam o gateway privado virtual pelo Direct Connect podem participar do VPN CloudHub junto com sites VPN.
cards:
  site-to-site-vpn-012:
    q: Uma empresa tem seis filiais, cada uma com uma Site-to-Site VPN para a AWS, e precisa que as filiais se comuniquem entre si de forma econômica usando as VPNs existentes. Qual recurso atende a isso?
    a: "**AWS VPN CloudHub**: todas as VPNs conectadas a um único gateway privado virtual, e o BGP reanuncia o prefixo de cada site para os demais."
  site-to-site-vpn-013:
    q: O que cada gateway do cliente precisa para que o AWS VPN CloudHub funcione?
    a: Um ASN BGP exclusivo e uma conexão VPN com roteamento dinâmico para o gateway privado virtual compartilhado.
  site-to-site-vpn-014:
    q: Duas filiais usam o mesmo intervalo 10.0.0.0/24. O AWS VPN CloudHub pode conectá-las?
    a: Não. Os sites do CloudHub não podem ter intervalos de IP sobrepostos.
  site-to-site-vpn-042:
    q: A matriz usa Direct Connect para um gateway privado virtual, e as filiais usam Site-to-Site VPN para o mesmo gateway. Todos podem se comunicar entre si pelo AWS VPN CloudHub?
    a: Sim. Sites com Direct Connect no mesmo gateway privado virtual podem fazer parte do CloudHub.
---
O AWS VPN CloudHub transforma o gateway privado virtual em um hub, permitindo que filiais que já têm VPNs para a AWS se comuniquem entre si por meio dele.

### Como funciona

1. Crie um gateway privado virtual.
2. Crie um gateway do cliente por site, cada um com um ASN BGP exclusivo.
3. Crie uma conexão VPN com roteamento dinâmico de cada site para esse gateway.
4. Cada site anuncia seu prefixo; o gateway o reanuncia para os demais sites.

### Dicas para a prova

- Se a questão mencionar que filiais precisam se comunicar entre si usando suas VPNs existentes na AWS, pense em VPN CloudHub.
- Se a questão mencionar muitas VPCs e muitos sites em escala, pense em Transit Gateway.

### Para lembrar

- Um gateway privado virtual, BGP, ASN exclusivo por site.
- Sem intervalos de IP sobrepostos entre os sites.
- Sites com Direct Connect no mesmo gateway podem participar.

> **Pegadinha:** Rotas estáticas de VPN não funcionam no CloudHub. Cada site precisa de uma conexão com roteamento dinâmico (BGP) para que os prefixos possam ser reanunciados.
