---
source: be7d75c7dfda
title: Limites de flow logs e espelhamento
facts:
  flow-guardduty: O GuardDuty analisa seu próprio fluxo independente de dados de tráfego do EC2 sem exigir logs de fluxo criados pelo cliente; ele não disponibiliza esses logs para retenção pelo cliente.
  flow-interval: O intervalo de agregação é a janela de captura para combinar um fluxo em um registro, não um agendamento de publicação. Seu máximo padrão é de dez minutos, pode ser definido como um minuto e é de um minuto ou menos para interfaces de instâncias Nitro. O processamento e a entrega levam tempo adicional.
  traffic-mirroring: O VPC Traffic Mirroring copia pacotes de uma interface de rede elástica para um destino (outra interface de rede, um Network Load Balancer ou um endpoint do Gateway Load Balancer) para inspeção de conteúdo; os flow logs registram apenas metadados.
  not-logged: O VPC Flow Logs exclui o tráfego para o servidor DNS da Amazon, metadados de instância em 169.254.169.254, Amazon Time Sync em 169.254.169.123, DHCP, ativação de licença do Windows e o endereço reservado do roteador padrão da VPC. O tráfego para um servidor DNS personalizado é registrado.
  mirror-cross-vpc-gwlb: Uma arquitetura de Traffic Mirroring pode posicionar a origem do espelhamento e um endpoint do Gateway Load Balancer em uma VPC consumidora, enquanto o Gateway Load Balancer e os appliances de monitoramento são executados em uma VPC provedora.
cards:
  vpc-022:
    q: Uma conta com o GuardDuty habilitado precisa reter registros de rede do EC2 para uma auditoria. Ela deve configurar seu próprio VPC Flow Logs?
    a: Sim. O GuardDuty usa um fluxo independente de dados de tráfego e não o expõe como logs de fluxo retidos pelo cliente.
  vpc-024:
    q: Quais intervalos de agregação estão disponíveis para o VPC Flow Logs e o que acontece nas interfaces de instâncias Nitro?
    a: Dez minutos por padrão, ou um minuto quando selecionado. Interfaces de instâncias Nitro agregam em um minuto ou menos. Essa janela de captura não garante entrega nesse intervalo.
  vpc-054:
    q: Um appliance de segurança deve inspecionar o conteúdo completo dos pacotes de instâncias de produção. Flow logs ou Traffic Mirroring?
    a: Traffic Mirroring, enviando cópias para o appliance por meio de um NLB ou de um endpoint do Gateway Load Balancer para disponibilidade. Flow logs não armazenam payloads de pacotes.
  vpc-065:
    q: Um engenheiro pesquisa no VPC Flow Logs por chamadas de instância para 169.254.169.254 e para o servidor DNS fornecido pela Amazon e não encontra nenhuma. Por quê?
    a: Os flow logs **não registram** tráfego para metadados de instância, servidor DNS da Amazon, Amazon Time Sync, DHCP, ativação de licença do Windows nem para o endereço reservado do roteador padrão da VPC.
  vpc-159:
    q: Uma arquitetura do Amazon VPC Traffic Mirroring precisa enviar cópias de pacotes para appliances de monitoramento hospedados atrás de um Gateway Load Balancer em outra VPC. Qual destino de espelhamento é adequado?
    a: Um endpoint do Gateway Load Balancer na VPC consumidora da origem. O Gateway Load Balancer e os appliances de monitoramento podem residir na VPC provedora.
---
O VPC Flow Logs possui limites sobre qual tráfego registra e quando os registros aparecem. O Traffic Mirroring copia pacotes quando a inspeção precisa do conteúdo dos pacotes, enquanto o GuardDuty usa um fluxo separado de dados de tráfego.

### Como funciona

1. O intervalo de agregação de um fluxo é a janela de captura usada para combiná-lo em um registro. Não é um agendamento de publicação.
2. O intervalo máximo de agregação tem padrão de dez minutos e pode ser definido como um minuto. Em interfaces de instâncias Nitro, é de um minuto ou menos.
3. O processamento e a entrega levam tempo adicional após a captura, portanto o intervalo de agregação não prevê quando um registro chega.
4. O Flow Logs exclui o tráfego para o servidor DNS da Amazon, metadados de instância em `169.254.169.254`, Amazon Time Sync em `169.254.169.123`, DHCP, ativação de licença do Windows e o endereço reservado do roteador padrão da VPC. O tráfego para um servidor DNS personalizado é registrado.
5. O Traffic Mirroring copia pacotes de uma interface de rede elástica para outra interface de rede, um Network Load Balancer ou um endpoint do Gateway Load Balancer. O Flow Logs contém metadados, não o conteúdo dos pacotes.
6. Em uma arquitetura com Gateway Load Balancer entre VPCs, a origem do espelhamento e o endpoint podem ficar em uma VPC consumidora, enquanto o Gateway Load Balancer e os appliances de monitoramento ficam em uma VPC provedora.
7. O GuardDuty analisa seu próprio fluxo independente de dados de tráfego do EC2. Ele não expõe logs de fluxo retidos pelo cliente, portanto configure o VPC Flow Logs separadamente quando a retenção for necessária.

### Dicas para a prova

- Se a questão mencionar um intervalo de captura de um minuto, mas os registros chegarem mais tarde, pense em processamento e entrega adicionam tempo, porque o intervalo não é um agendamento de publicação.
- Se a questão mencionar inspecionar o conteúdo dos pacotes, pense em Traffic Mirroring, porque o Flow Logs contém apenas metadados.
- Se a questão mencionar que uma conta com GuardDuty precisa reter logs de fluxo, pense em configurar o VPC Flow Logs separadamente, porque o fluxo do GuardDuty é independente e não é exposto para retenção.
- Se o tráfego para um servidor DNS fornecido pela Amazon ou metadados de instância estiver ausente, pense em o Flow Logs o exclui, porque esses destinos não são registrados.
- Se um destino de espelhamento estiver atrás de um Gateway Load Balancer em outra VPC, pense em endpoint na VPC consumidora, porque o Gateway Load Balancer e os appliances podem ficar na VPC provedora.

### Para lembrar

- Dez minutos é o intervalo máximo de agregação padrão; um minuto pode ser selecionado.
- Interfaces de instâncias Nitro agregam em um minuto ou menos.
- O intervalo de agregação é uma janela de captura, não uma garantia de entrega.

> **Pegadinha:** Um intervalo de agregação de um minuto não significa que os registros chegam a cada minuto. O processamento e a entrega levam tempo adicional.
