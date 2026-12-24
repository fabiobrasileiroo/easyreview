---
source: 0b5bd4fb8eb6
title: Noções básicas do Client VPN
facts:
  remote-users: O AWS Client VPN é um serviço gerenciado de VPN baseada em cliente para acessar com segurança recursos da AWS e on-premises de qualquer local com um cliente baseado em OpenVPN.
cards:
  client-vpn-011:
    q: Funcionários remotos precisam de acesso seguro de seus notebooks a recursos em uma VPC. Qual serviço se encaixa?
    a: AWS Client VPN.
---
O AWS Client VPN conecta dispositivos de usuários individuais à AWS e a redes on-premises.

### Como funciona

1. Crie um endpoint do Client VPN.
2. Os usuários se conectam com um cliente baseado em OpenVPN.
3. Eles acessam os recursos permitidos pelo endpoint.

### Dicas para a prova

- Se a questão mencionar usuários remotos individuais se conectando a uma VPC, pense em Client VPN.

### Para lembrar

- Para dispositivos de usuários.

> **Pegadinha:** O Client VPN conecta pessoas; a Site-to-Site VPN conecta redes inteiras.
