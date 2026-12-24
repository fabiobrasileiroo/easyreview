---
source: 2a711ab5b63b
title: Anexos, tabelas de rotas e compartilhamento
facts:
  hub: Um transit gateway é um roteador virtual regional que conecta VPCs e redes on-premises.
  vpc-subnet: Uma VPC é uma rede virtual, e uma sub-rede é um intervalo de endereços IP em uma Zona de Disponibilidade.
  cidr: A notação CIDR representa os endereços IP da VPC.
  attachments: Os anexos podem conectar VPCs, conexões VPN, gateways do Direct Connect, anexos Connect e transit gateways em peering.
  subnet-zones: Para um anexo de VPC, cada Zona de Disponibilidade habilitada usa uma sub-rede. Sem um anexo em sua zona, os recursos não conseguem alcançar o transit gateway.
  subnet-routes: As tabelas de rotas das sub-redes da VPC precisam de rotas para o transit gateway, e as tabelas de rotas das sub-redes de anexo precisam de rotas para os destinos dentro da VPC.
  associations: Cada anexo pode ser associado a uma tabela de rotas do transit gateway; uma tabela pode ser associada a vários anexos.
  propagation: Um anexo pode propagar rotas para uma ou mais tabelas de rotas do transit gateway; os anexos de VPC propagam blocos CIDR da VPC.
  static: As tabelas de rotas do transit gateway podem conter rotas estáticas, e uma rota estática tem prioridade sobre uma rota propagada com o mesmo destino.
  isolation: Tabelas de rotas adicionais do transit gateway podem isolar subconjuntos de anexos.
  blackhole: Uma rota blackhole descarta o tráfego correspondente à rota.
  overlap: O Transit Gateway não roteia entre VPCs com blocos CIDR sobrepostos; as rotas sobrepostas da nova VPC não são propagadas.
  ram: O AWS RAM pode compartilhar um transit gateway para anexos de VPC entre contas ou em uma organização.
  share-permissions: Um participante pode criar anexos de VPC, mas não pode modificar as tabelas de rotas, associações ou propagações do transit gateway compartilhado.
  share-vpn: Um anexo de Site-to-Site VPN deve ser criado na conta proprietária do transit gateway.
  appliance: O Appliance mode mantém um fluxo na mesma Zona de Disponibilidade do anexo de VPC do appliance durante toda a duração do fluxo.
  peering: O peering do AWS Transit Gateway conecta transit gateways dentro de uma Região ou entre Regiões, incluindo gateways em contas diferentes; o tráfego precisa de rotas estáticas apontando para o anexo de peering.
  multicast: O Transit Gateway pode rotear tráfego multicast entre sub-redes de VPCs anexadas, atuando como o roteador multicast para remetentes e destinatários.
  transit-flow-logs: O Transit Gateway Flow Logs captura informações sobre o tráfego IP que entra e sai de um transit gateway.
  accept-shared: Um anexo de VPC de outra conta para um transit gateway compartilhado aguarda até que o proprietário do transit gateway o aceite, a menos que Auto accept shared attachments esteja ativado.
cards:
  transit-gateway-011:
    q: Uma equipe de segurança precisa de registros de tráfego para fluxos IP que passam por um AWS Transit Gateway conectando VPCs. Qual recurso ela deve habilitar?
    a: O Transit Gateway Flow Logs captura informações de tráfego IP para o gateway.
  transit-gateway-001:
    q: Como as tabelas de rotas do Transit Gateway segmentam o tráfego?
    a: Associe cada anexo a no máximo uma tabela de rotas e propague suas rotas para uma ou mais tabelas. Tabelas separadas podem isolar grupos de anexos. Rotas nas sub-redes da VPC também são necessárias.
  transit-gateway-002:
    q: Dez contas precisam usar um único Transit Gateway para suas VPCs. Como compartilhá-lo?
    a: Compartilhe o gateway usando o AWS RAM. Os participantes podem criar anexos de VPC, mas o proprietário controla as tabelas de rotas do transit gateway.
  transit-gateway-003:
    q: Duas VPCs anexadas ao Transit Gateway têm blocos CIDR sobrepostos. O gateway consegue rotear entre elas?
    a: Não. Use intervalos de endereços sem sobreposição; as rotas sobrepostas do novo anexo não são propagadas.
  transit-gateway-004:
    q: Uma carga de trabalho da VPC não consegue alcançar o Transit Gateway a partir de uma Zona de Disponibilidade, apesar de haver uma rota na sub-rede. Qual configuração do anexo deve ser verificada?
    a: Habilite uma sub-rede de anexo nessa Zona de Disponibilidade. Recursos em zonas sem anexo não conseguem alcançar o gateway.
  transit-gateway-005:
    q: Um firewall stateful está em uma VPC de inspeção anexada ao Transit Gateway. O que mantém um fluxo na mesma Zona de Disponibilidade do anexo do appliance?
    a: Habilite o appliance mode no anexo da VPC.
  transit-gateway-006:
    q: Dois AWS Transit Gateways estão em contas e Regiões diferentes. Eles podem ser conectados e quais rotas são necessárias?
    a: Use um anexo de peering do transit gateway e rotas estáticas apontando para ele.
  transit-gateway-007:
    q: Um anexo do AWS Transit Gateway consegue alcançar outra VPC sem as rotas necessárias nas sub-redes da VPC?
    a: Não. Configure rotas em direção ao transit gateway e rotas das sub-redes de anexo para os destinos dentro da VPC.
  transit-gateway-008:
    q: O que acontece quando rotas estáticas e propagadas do Transit Gateway têm o mesmo destino?
    a: A rota estática tem prioridade.
  transit-gateway-009:
    q: Uma empresa conecta várias VPCs e uma rede on-premises e precisa de um hub escalável para roteamento. Qual serviço da AWS se encaixa?
    a: AWS Transit Gateway. É um roteador virtual regional que conecta VPCs e redes on-premises por meio de anexos.
  transit-gateway-037:
    q: Outra conta anexou sua VPC a um AWS Transit Gateway compartilhado, e o anexo permanece pendente. Quem faz o quê?
    a: |-
      O proprietário do transit gateway aceita o anexo.
      Ativar Auto accept shared attachments remove essa etapa para os próximos anexos.
diagrams:
  transit-gateway-routing:
    title: Tráfego entre VPCs anexadas
    nodes:
      source:
        label: Sub-rede de origem
      dest:
        label: Sub-rede de destino
    steps:
      - A rota da sub-rede de origem envia o tráfego remoto para o transit gateway.
      - A tabela de rotas associada ao anexo de origem seleciona o anexo de destino.
---
O AWS Transit Gateway é um roteador virtual regional que conecta virtual private clouds (VPCs), que são redes isoladas da AWS, e redes on-premises. Pense nele como um hub cujos anexos conectam redes e cujas tabelas de rotas escolhem os caminhos.

### Como funciona

1. Anexe VPCs, conexões VPN ou gateways do Direct Connect. Para uma VPC, selecione uma sub-rede de anexo, um intervalo de endereços IP, em cada Zona de Disponibilidade que precise de acesso ao gateway.
2. Associe cada anexo a uma tabela de rotas do transit gateway. Essa tabela seleciona o anexo de destino para o tráfego que entra pelo anexo associado.
3. Propague rotas, ou seja, instale rotas aprendidas de um anexo, em uma ou mais tabelas, ou adicione rotas estáticas criadas por você. Tabelas separadas podem isolar grupos de anexos.
4. Adicione rotas nas tabelas das sub-redes da VPC em direção ao gateway e garanta que as tabelas das sub-redes de anexo alcancem as sub-redes de destino. Configure também as rotas de retorno.
5. Para conectar contas, o proprietário compartilha o gateway pelo AWS Resource Access Manager (RAM); os participantes criam anexos de VPC e o proprietário gerencia as tabelas de rotas do gateway.

### Dicas para a prova

- Se a questão mencionar registrar tráfego IP por um transit gateway, pense em Transit Gateway Flow Logs, pois ele captura informações sobre o tráfego que entra e sai do gateway.
- Se a questão mencionar que os intervalos de endereços das VPCs anexadas se sobrepõem, pense em renumeração, pois o Transit Gateway não roteia entre blocos CIDR de VPC sobrepostos, que é a notação usada para intervalos de endereços IP.
- Se a questão mencionar que um firewall stateful deve manter um fluxo em uma Zona de Disponibilidade, pense em appliance mode, pois ele mantém o fluxo na mesma zona do anexo do appliance.
- Se a questão mencionar que um participante precisa alterar a tabela de rotas do gateway compartilhado, pense no proprietário do gateway, pois os participantes não podem alterar suas tabelas nem associações.
- Se a questão mencionar conectar transit gateways em peering, pense em rotas estáticas, pois os anexos de peering exigem essas rotas.

### Para lembrar

- O peering do transit gateway pode cruzar contas e Regiões; ele exige rotas estáticas para o anexo de peering.

- Um anexo se associa a no máximo uma tabela de rotas do gateway, mas pode propagar para uma ou mais tabelas.
- Uma rota estática tem prioridade sobre uma rota propagada com o mesmo destino. Uma rota blackhole descarta o tráfego correspondente.
- Um anexo de Site-to-Site VPN deve ser criado na conta do proprietário do gateway.

> **Pegadinha:** Um anexo por si só não estabelece o fluxo de tráfego. Configure as tabelas de rotas da VPC e do transit gateway e o caminho de retorno.
