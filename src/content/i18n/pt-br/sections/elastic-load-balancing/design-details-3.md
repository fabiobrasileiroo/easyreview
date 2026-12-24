---
source: c0beb65b088a
title: Failover do ALB e destinos com peering
facts:
  dns-failover: O failover de DNS do ALB marca um nó de zona como não íntegro no DNS quando a contagem ou a porcentagem de destinos íntegros cai abaixo do limite configurado.
  routing-failover: O failover de roteamento do ALB envia tráfego para todos os destinos disponíveis para um nó, incluindo os não íntegros, quando o limite de destinos íntegros é violado.
  nlb-peered-targets: Destinos de um Network Load Balancer em uma VPC com peering devem ser registrados por endereço IP; grupos de segurança e ACLs de rede devem permitir o tráfego e as verificações de integridade.
  nlb-peer-no-instance-id: Um Network Load Balancer não pode registrar uma instância de uma VPC com peering por ID da instância, na mesma ou em outra Região; registre-a por endereço IP.
  nlb-udp-ip-targets: Para grupos de destino UDP, TCP_UDP, QUIC e TCP_QUIC de um Network Load Balancer, a AWS recomenda não registrar instâncias fora da sua VPC por endereço IP. Elas podem receber tráfego, mas não conseguir responder.
cards:
  elastic-load-balancing-019:
    q: Um ALB deve parar de anunciar uma zona quando há poucos destinos íntegros. Qual configuração se aplica?
    a: Limites de failover de DNS do grupo de destino. Eles marcam o nó da zona como não íntegro no DNS quando a contagem ou a porcentagem íntegra é muito baixa.
  elastic-load-balancing-020:
    q: Um ALB precisa tentar destinos não íntegros antes que a frota íntegra restante fique sobrecarregada. Qual configuração se aplica?
    a: Limites de failover de roteamento. Abaixo do limite, o nó pode enviar tráfego para todos os destinos disponíveis, incluindo os não íntegros.
  elastic-load-balancing-099:
    q: Um Network Load Balancer não consegue rotear para instâncias em uma VPC com peering. Quais controles de registro de destino e rede a equipe deve verificar?
    a: Registre os destinos por endereço IP. Permita o tráfego do listener e das verificações de integridade nos grupos de segurança e ACLs de rede relevantes.
  elastic-load-balancing-157:
    q: Um Network Load Balancer tem um listener UDP e as instâncias ficam em uma VPC com peering. Você pode registrá-las por endereço IP como no TCP?
    a: |-
      Não. A AWS recomenda não fazer isso para UDP, pois as instâncias podem receber tráfego e não conseguir responder.
      Coloque o balanceador de carga na mesma VPC que as instâncias.
---
Os limites de failover do ALB controlam como o DNS e o roteamento respondem quando a capacidade de destinos íntegros cai abaixo de um nível configurado. Para destinos de NLB em uma VPC com peering, as regras de registro e de rede determinam se o tráfego e as verificações de integridade conseguem alcançá-los.

### Como funciona

1. Configure os limites de failover de DNS do ALB usando uma contagem ou porcentagem de destinos íntegros.
2. Quando o limite de DNS é violado, o ALB marca o nó da zona como não íntegro no DNS.
3. Configure os limites de failover de roteamento para controlar quando um nó envia tráfego para todos os destinos disponíveis, incluindo os não íntegros.
4. Registre destinos de NLB em uma VPC com peering por endereço IP. Permita o tráfego do listener e das verificações de integridade nos grupos de segurança e ACLs de rede relevantes.

### Dicas para a prova

- Se a questão mencionar parar de anunciar uma zona do ALB quando houver poucos destinos íntegros, pense em failover de DNS, pois ele marca o nó da zona como não íntegro no DNS.
- Se a questão mencionar tentar destinos não íntegros quando a capacidade íntegra estiver baixa, pense em failover de roteamento, pois o nó pode enviar tráfego para todos os destinos disponíveis.
- Se a questão mencionar que um NLB não consegue rotear para destinos em uma VPC com peering, pense em registro por endereço IP e regras de rede, pois grupos de segurança e ACLs de rede devem permitir o tráfego e as verificações de integridade.
- Se a questão mencionar que destinos UDP fora da VPC do balanceador de carga recebem tráfego e nunca respondem, pense em registro de destino por IP, pois as respostas podem falhar em UDP.

### Para lembrar

- O failover de DNS do ALB usa limites de contagem ou porcentagem de destinos íntegros.
- O failover de roteamento do ALB pode enviar tráfego para destinos não íntegros disponíveis quando seu limite é violado.
- Registre destinos de NLB em uma VPC com peering por endereço IP e permita o tráfego e as verificações de integridade nos grupos de segurança e ACLs de rede.

> **Pegadinha:** O failover de DNS altera a integridade do nó da zona no DNS. O failover de roteamento altera de quais destinos o nó pode receber tráfego, incluindo destinos não íntegros.
