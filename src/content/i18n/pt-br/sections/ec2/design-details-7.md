---
source: 6fe296f3b2e0
title: Resolução de endereços e acessibilidade no EC2
facts:
  eip-quota: Cada conta da AWS tem uma cota padrão de cinco endereços Elastic IP por Região; endereços de um pool BYOIP não contam para essa cota.
  split-horizon-dns: Hostnames privados do EC2 são resolvidos apenas dentro da VPC; hostnames públicos são resolvidos para endereços privados em consultas de dentro da VPC e para endereços públicos em consultas vindas da internet.
  public-ip-nat: Para acesso do EC2 à internet via IPv4, a instância usa seu endereço privado internamente e o internet gateway traduz o tráfego para o seu endereço IPv4 público.
  enhanced-networking-free: A rede aprimorada (enhanced networking) usa SR-IOV para oferecer maior largura de banda, mais pacotes por segundo e menor latência entre instâncias, sem custo adicional.
  private-ip: Instâncias executadas em uma sub-rede somente IPv6 recebem apenas endereços IPv6, sem nenhum endereço IPv4.
  ipv6-reachability: Interfaces de rede do EC2 podem ter vários endereços IPv6, e a AWS oferece suporte ao endereçamento IPv6 público e privado; regras de roteamento e segurança controlam a acessibilidade.
  private-ipv4: Uma interface do EC2 em uma sub-rede somente IPv4 ou de pilha dupla (dual-stack) tem um endereço IPv4 privado primário e pode ter endereços IPv4 privados secundários dessa sub-rede.
  ena-express: O ENA Express usa o protocolo SRD entre duas instâncias compatíveis que estejam com o recurso ativado. Em uma mesma Região, ele aumenta o limite de um único fluxo de 5 para até 25 Gbps e reduz a latência de cauda dentro de uma Zona de Disponibilidade.
  eip-allocate: AllocateAddress reserva um endereço Elastic IP para a conta. Ele não anexa o endereço a nada.
  eip-associate: AssociateAddress anexa um endereço Elastic IP alocado a uma instância ou a uma interface de rede. Se o endereço estiver em uso em outra instância, ele é movido.
cards:
  ec2-094:
    q: Quantos endereços Elastic IP uma conta pode alocar por Região por padrão?
    a: Cinco. A cota pode ser aumentada, e endereços trazidos com BYOIP não entram na contagem.
  ec2-103:
    q: Duas instâncias na mesma VPC se comunicam usando os nomes DNS públicos uma da outra. O tráfego sai da VPC?
    a: Não. Dentro da VPC, o nome DNS público é resolvido para o endereço IP privado, portanto o tráfego permanece privado.
  ec2-117:
    q: Para o tráfego de internet de uma instância do Amazon EC2 com um endereço IPv4 público, qual tradução de endereço o internet gateway da VPC realiza?
    a: O internet gateway. A instância usa seu endereço privado internamente; a tradução de IPv4 público acontece no gateway.
  ec2-122:
    q: Há alguma cobrança extra ao habilitar a rede aprimorada (enhanced networking) do EC2 para obter maior largura de banda e menor latência?
    a: Não. A rede aprimorada (enhanced networking) não tem custo adicional nos tipos de instância compatíveis.
  ec2-174:
    q: Uma instância do EC2 em uma sub-rede somente IPv6 pode não ter nenhum endereço IPv4?
    a: Sim. Uma instância em uma sub-rede somente IPv6 recebe endereço IPv6, mas nenhum endereço IPv4.
  ec2-200:
    q: Uma interface de rede do Amazon EC2 tem vários endereços IPv6. Apenas atribuir IPv6 significa que todos os endereços são acessíveis pela internet?
    a: Não. A AWS oferece suporte a endereçamento IPv6 público e privado, e a acessibilidade depende das regras de roteamento e segurança.
  ec2-202:
    q: Um hostname privado do Amazon EC2 não pode ser resolvido por um cliente na internet. Onde esse hostname foi projetado para ser resolvido?
    a: Dentro da VPC. Hostnames públicos fornecem o nome voltado para a internet e usam resolução split-horizon.
  ec2-203:
    q: Uma aplicação precisa de endereços IPv4 privados extras em uma interface de rede do Amazon EC2 existente. Que tipo de endereço o operador pode atribuir?
    a: Endereços IPv4 privados secundários da sub-rede da interface.
  ec2-297:
    q: Um único fluxo TCP entre duas instâncias do EC2 na mesma Região para em 5 Gbps, embora as instâncias suportem mais. A aplicação não pode ser alterada. O que pode aumentar esse limite?
    a: |-
      O ENA Express em ambas as instâncias, se seus tipos forem compatíveis.
      Ele aumenta um único fluxo para até 25 Gbps, dentro do limite total da instância.
  ec2-298:
    q: Um script de failover precisa mover um endereço Elastic IP existente para uma instância do EC2 em espera (standby). Qual chamada de API ele usa?
    a: |-
      `AssociateAddress`, que move o endereço para a nova instância.
      `AllocateAddress` reservaria um novo endereço e não mudaria nada nas instâncias.
---
O comportamento de endereçamento do EC2 determina quais endereços uma instância usa e se o tráfego permanece dentro de uma VPC ou pode alcançar a internet. As respostas de DNS dependem de onde um nome é consultado, enquanto regras de roteamento e segurança determinam a acessibilidade IPv6.

### Como funciona

1. Em sub-redes somente IPv4 ou dual-stack, uma interface de rede tem um endereço IPv4 privado primário e pode ter endereços IPv4 privados secundários dessa sub-rede. Uma instância em uma sub-rede somente IPv6 não tem endereço IPv4.
2. Para acesso à internet via IPv4, a instância usa seu endereço privado internamente. O internet gateway traduz o tráfego para o endereço IPv4 público da instância.
3. Um hostname privado é resolvido apenas dentro da VPC. Um hostname público é resolvido para um endereço privado em consultas dentro da VPC e para um endereço público em consultas vindas da internet.
4. Uma interface de rede pode ter vários endereços IPv6. A AWS oferece suporte a endereçamento IPv6 público e privado; regras de roteamento e segurança controlam a acessibilidade.
5. A rede aprimorada (enhanced networking) usa SR-IOV para oferecer maior largura de banda, mais pacotes por segundo e menor latência entre instâncias, sem custo adicional.
6. A cota padrão de Elastic IP é de cinco endereços por Região. Endereços de um pool BYOIP não contam para essa cota.

### Dicas para a prova

- Se a questão perguntar a cota padrão de Elastic IP, pense em cinco por Região, porque endereços BYOIP não contam para ela.
- Se a questão mencionar que duas instâncias em uma VPC usam os nomes DNS públicos uma da outra, pense em endereços privados, porque hostnames públicos são resolvidos para endereços privados dentro da VPC.
- Se um cliente na internet não conseguir resolver um hostname privado do EC2, pense em resolução exclusiva na VPC, porque hostnames privados são resolvidos apenas dentro da VPC.
- Se a questão perguntar qual componente da VPC traduz o tráfego IPv4 para o endereço público de uma instância, pense em internet gateway, porque a instância usa seu endereço privado internamente.
- Se a questão mencionar que uma instância tem vários endereços IPv6 e perguntar se todos são acessíveis pela internet, pense em não, porque regras de roteamento e segurança controlam a acessibilidade.
- Se uma aplicação precisar de endereços IPv4 privados extras em uma interface, pense em endereços secundários dessa sub-rede, porque a interface pode ter mais do que seu endereço primário.
- Se a questão perguntar se a rede aprimorada (enhanced networking) tem custo extra, pense em sem custo adicional, porque o SR-IOV está incluído nos tipos de instância compatíveis.
- Se uma instância estiver em uma sub-rede somente IPv6, pense em apenas IPv6, porque ela não recebe endereço IPv4.

### Para lembrar

- A cota padrão de Elastic IP é de cinco por Região; endereços BYOIP ficam de fora.
- Interfaces somente IPv4 e dual-stack têm um endereço IPv4 privado primário e podem ter endereços IPv4 privados secundários da sub-rede.
- Uma sub-rede somente IPv6 não fornece nenhum endereço IPv4 à instância.
- Dentro de uma VPC, um hostname público é resolvido para um endereço privado; um hostname privado é resolvido apenas na VPC.
- A acessibilidade IPv6 depende de regras de roteamento e segurança.
- A rede aprimorada (enhanced networking) usa SR-IOV e não tem custo adicional.
- Alocar (allocate) reserva um endereço Elastic IP; associar (associate) o anexa.
- O ENA Express precisa estar ativado em ambas as pontas.

> **Pegadinha:** Um hostname público nem sempre é resolvido para um endereço público. Consultas feitas de dentro da VPC recebem um endereço privado, portanto o nome por si só não significa que o tráfego sai da VPC.
