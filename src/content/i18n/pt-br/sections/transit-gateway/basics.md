---
source: 5269b18b429e
title: Noções básicas do Transit Gateway
facts:
  hub: O AWS Transit Gateway é um hub de trânsito de rede que interconecta VPCs e redes on-premises.
cards:
  transit-gateway-010:
    q: Uma empresa tem 50 VPCs e uma rede on-premises que precisam se comunicar entre si sem muitos links de peering. Qual serviço é adequado?
    a: AWS Transit Gateway, um hub central.
---
O AWS Transit Gateway é um hub central que conecta várias VPCs e redes on-premises.

### Como funciona

1. Crie um transit gateway.
2. Anexe VPCs e conexões de VPN ou Direct Connect.
3. Tabelas de rotas decidem quais anexos se comunicam.

### Dicas para a prova

- Se a questão mencionar conectar várias VPCs e redes on-premises por meio de um único hub, pense em Transit Gateway.

### Para lembrar

- Hub para VPCs e redes on-premises.

> **Pegadinha:** O Transit Gateway substitui uma malha de conexões de peering por um único hub.
