---
source: 7c806d528441
title: Conceitos básicos de Site-to-Site VPN
facts:
  network-vpn: O AWS Site-to-Site VPN conecta uma VPC a uma rede remota, como um ambiente on-premises, que as instâncias em uma VPC não conseguem alcançar por padrão.
  gateway-roles: Um gateway do cliente é um recurso da AWS que descreve o dispositivo de gateway do cliente, que é um equipamento físico ou de software no lado do cliente.
  connection-hour: Uma conexão Site-to-Site VPN provisionada e disponível gera cobrança por hora de conexão, além das tarifas padrão de transferência de dados.
  internet-transport: Uma conexão pública do AWS Site-to-Site VPN transporta tráfego criptografado entre uma rede on-premises e uma VPC pela internet.
  aws-side-gateway: Do lado da AWS, uma conexão Site-to-Site VPN termina em um gateway privado virtual ou em um transit gateway. O gateway do cliente representa o lado on-premises.
cards:
  site-to-site-vpn-017:
    q: Uma empresa precisa de uma conexão rápida e criptografada entre a rede do escritório e uma VPC pela internet. Qual serviço atende a isso?
    a: AWS Site-to-Site VPN.
  site-to-site-vpn-007:
    q: Qual é a diferença entre um gateway do cliente e um dispositivo de gateway do cliente no Site-to-Site VPN?
    a: O gateway do cliente é um recurso da AWS que descreve o dispositivo. O dispositivo é o equipamento físico ou de software no lado do cliente.
  site-to-site-vpn-020:
    q: Uma conexão disponível do AWS Site-to-Site VPN gera cobrança quando a transferência de dados de entrada é gratuita?
    a: Sim. A conexão VPN provisionada e disponível tem cobrança por hora de conexão; as tarifas padrão de transferência de dados são cobradas à parte.
  site-to-site-vpn-031:
    q: Qual conexão da AWS usa túneis criptografados pela internet para ligar a rede de um escritório a uma VPC?
    a: AWS Site-to-Site VPN. Uma conexão VPN pública usa a internet como transporte.
  site-to-site-vpn-049:
    q: Em qual gateway uma conexão do AWS Site-to-Site VPN termina no lado da AWS?
    a: |-
      Um gateway privado virtual anexado à VPC ou um transit gateway.
      O gateway do cliente fica no lado on-premises.
---
O AWS Site-to-Site VPN conecta toda uma rede remota a uma VPC com uma conexão criptografada.

### Como funciona

1. Configure um gateway do cliente para a rede remota.
2. Crie a conexão VPN com a AWS.
3. O tráfego entre as redes flui pelos túneis.

### Dicas para a prova

- Se a questão mencionar túneis criptografados pela internet entre um data center e a AWS, pense em Site-to-Site VPN, porque uma conexão VPN pública usa a internet como transporte.
- Se a questão mencionar que a transferência de dados de entrada é gratuita, pense que as cobranças por hora de conexão ainda se aplicam, porque uma conexão Site-to-Site VPN disponível é cobrada separadamente.
- Se a questão mencionar conectar uma rede on-premises a uma VPC com criptografia pelo link de internet existente, pense em Site-to-Site VPN, porque ele transporta tráfego criptografado pela internet em vez de usar uma linha dedicada.

### Para lembrar

- Conecta redes, não usuários individuais.

> **Pegadinha:** O Site-to-Site VPN conecta redes; o Client VPN conecta usuários individuais.
