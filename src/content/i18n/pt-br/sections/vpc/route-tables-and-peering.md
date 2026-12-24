---
source: 23fdf26b227d
title: Tabelas de rotas e peering
facts:
  route-pair: Cada rota da VPC especifica um intervalo de endereços de destino ou uma lista de prefixos e um alvo para o tráfego correspondente.
  route-association: Uma sub-rede usa uma tabela de rotas e utiliza por padrão a tabela principal quando não há associação explícita; várias sub-redes podem compartilhar uma tabela. Manter a tabela principal limitada ao roteamento local e associar explicitamente tabelas personalizadas às demais sub-redes reduz conectividade indesejada.
  route-prefix: O roteamento da VPC normalmente seleciona o destino correspondente mais específico, chamado de correspondência de prefixo mais longo (longest prefix match).
  route-defaults: A rota padrão 0.0.0.0/0 corresponde a todos os endereços IPv4; ::/0 corresponde a todos os endereços IPv6, e os dois protocolos têm rotas separadas.
  peer-setup: O peering exige aceitação da solicitação, rotas para o intervalo do par em ambos os lados e controles de segurança que permitam o tráfego.
  peer-overlap: O VPC peering não oferece suporte a blocos CIDR IPv4 ou IPv6 idênticos ou sobrepostos.
  peer-nontransitive: "O peering não é transitivo: duas VPCs em peering com a mesma VPC não ganham conectividade entre si por meio dela."
  peer-edge: Um par não pode usar o internet gateway, dispositivo NAT, VPN, conexão Direct Connect ou S3 gateway endpoint de outra VPC pela conexão de peering.
  tgw-overlap: O Transit Gateway também não consegue rotear entre VPCs anexadas com CIDRs idênticos ou sobrepostos; rotas de anexos sobrepostas não são propagadas.
  nat-public: Um NAT gateway público zonal usa uma sub-rede pública e um Elastic IP para saída à internet de instâncias privadas. Ele altera o endereço IPv4 de origem da instância para seu próprio endereço IPv4 privado; o internet gateway mapeia esse endereço para seu Elastic IP. O NAT reverte a tradução nas respostas.
  nat-private: Um NAT gateway privado oferece suporte à conectividade privada, não possui Elastic IP e não pode fornecer saída à internet por meio de um internet gateway.
  nat-zonal: Para saída à internet entre Zonas de Disponibilidade, use um NAT gateway regional no modo automático sem sub-redes públicas ou implante um NAT gateway zonal em cada AZ com rotas para o gateway local.
  nat-security: NAT gateways não podem ter grupos de segurança; ACLs de sub-rede e grupos de segurança das instâncias controlam seu tráfego.
  nat-bandwidth: Um NAT gateway zonal começa com 5 Gbps de largura de banda e escala automaticamente até 100 Gbps.
  ipv6-egress: Um egress-only internet gateway tem escalabilidade horizontal, é redundante e altamente disponível. Ele permite conexões IPv6 de saída e suas respostas, bloqueando conexões IPv6 de entrada não solicitadas.
  ipv6-route: Para usar um egress-only internet gateway, adicione uma rota como ::/0 apontando para ele.
  inter-region-peering: O VPC peering também funciona entre VPCs em Regiões diferentes; seus recursos se comunicam por endereços IP privados sem gateway ou VPN, e o tráfego entre Regiões é criptografado.
  local-route: Por padrão, toda tabela de rotas mantém uma rota local para cada CIDR da VPC, para que as sub-redes da VPC possam se comunicar; uma rota mais específica que a rota local precisa cobrir todo o CIDR de uma sub-rede e apontar para um endpoint do Gateway Load Balancer, uma interface de rede ou um NAT gateway.
  igw-nat: Para IPv4, um internet gateway traduz o endereço privado da instância para seu endereço IPv4 público; a instância enxerga seu endereço privado. O tráfego IPv6 na internet usa diretamente o endereço IPv6 público da instância, sem essa tradução de endereço IPv4.
  peer-accounts: O VPC peering pode conectar VPCs em diferentes contas da AWS, na mesma Região ou em Regiões diferentes.
  peer-sg-region: Para uma VPC em peering na mesma Região, uma regra de grupo de segurança pode referenciar seu grupo de segurança. Use o bloco CIDR da VPC par quando o par estiver em outra Região.
  peer-dns: A resolução DNS do peering vem desativada por padrão. Quando habilitada, o nome de host DNS IPv4 público de uma instância par é resolvido pela conexão de peering para o endereço IPv4 privado dessa instância.
  peering-backbone: O tráfego de VPC peering entre Regiões permanece no espaço de endereços IP privados, é criptografado e trafega pelo backbone global da AWS sem passar pela internet pública.
  middlebox-routing: Uma rota mais específica que a rota local, correspondendo a todo o CIDR de uma sub-rede, pode enviar tráfego entre sub-redes em uma VPC por meio de um middlebox, como um endpoint do Gateway Load Balancer, um endpoint do Network Firewall ou a interface de rede de um appliance.
  nat64-translation: O NAT64 permite que recursos somente IPv6 se comuniquem com recursos IPv4.
  peering-vpcs-only: Uma conexão de VPC peering conecta duas VPCs; uma rede on-premises não é um par de VPC.
  private-ipv6: A Amazon VPC oferece suporte a intervalos IPv6 privados além de endereços IPv6 públicos. A AWS não anuncia intervalos IPv6 privados na internet nem permite anunciá-los lá.
  nat-hybrid-ingress: O tráfego de Site-to-Site VPN e Direct Connect pode alcançar um NAT gateway por meio de um Transit Gateway, mas não por meio de um virtual private gateway ou VPC peering.
  nat-instance-egress: Para saída à internet por meio de uma instância NAT, coloque-a em uma sub-rede pública com um endereço IPv4 público ou Elastic IP e uma rota para o internet gateway, e então roteie o tráfego de internet da sub-rede privada para essa instância.
  deleted-nat-blackhole: Após a exclusão de um NAT gateway, suas rotas permanecem no estado blackhole até serem atualizadas ou excluídas.
cards:
  vpc-011:
    q: Uma sub-rede de VPC não tem associação explícita a uma tabela de rotas. Qual tabela direciona seu tráfego?
    a: A tabela de rotas principal. Cada sub-rede usa exatamente uma tabela de rotas.
  vpc-012:
    q: Uma tabela de rotas da VPC tem uma rota padrão para a internet e uma rota mais específica para uma rede em peering. Qual rota trata os endereços do peer?
    a: A rota mais específica para o peer. O roteamento da VPC usa correspondência de prefixo mais longo (longest prefix match).
  vpc-013:
    q: A VPC A faz peering com B e C. B pode alcançar C passando por A sem outra conexão?
    a: Não. O VPC peering não é transitivo; B e C precisam de sua própria conexão direta ou de outro design de roteamento adequado.
  vpc-014:
    q: Duas VPCs usam intervalos de endereços sobrepostos. Substituir o peering pelo Transit Gateway resolve o roteamento?
    a: Não. Nem o peering nem o Transit Gateway suportam roteamento entre CIDRs de VPC sobrepostos.
  vpc-015:
    q: Instâncias do Amazon VPC em várias AZs compartilham um NAT gateway zonal. Como a equipe deve remover a dependência da AZ compartilhada para saída para a internet?
    a: Use um NAT gateway regional no modo automático ou crie um NAT gateway zonal em cada AZ e roteie cada sub-rede privada para o gateway local.
  vpc-016:
    q: Qual rota do Amazon VPC envia tráfego IPv6 geral da internet por um egress-only internet gateway?
    a: Adicione uma rota IPv6 padrão, ::/0, apontando para o egress-only internet gateway.
  vpc-017:
    q: Quais controles protegem um NAT gateway zonal e como sua largura de banda escala?
    a: Use ACLs de sub-rede e grupos de segurança das instâncias; o gateway em si não pode ter um grupo de segurança. Sua largura de banda escala automaticamente de 5 Gbps a 100 Gbps.
  vpc-048:
    q: Instâncias EC2 em VPCs em Ohio e N. Virginia precisam trocar dados de forma privada. Qual é a configuração mais simples?
    a: Uma conexão de VPC peering inter-Region, além de rotas para o CIDR do peer em cada tabela de rotas.
  vpc-059:
    q: O tráfego entre duas sub-redes de uma VPC deve passar por um appliance de firewall. Como as tabelas de rotas podem forçar isso?
    a: Adicione uma rota mais específica que a rota local, correspondendo ao CIDR da sub-rede de destino e apontando para a interface de rede do appliance ou para um endpoint do Gateway Load Balancer.
  vpc-060:
    q: Uma instância EC2 com endereço IPv4 público enxerga esse endereço público em sua própria interface de rede?
    a: Não. O sistema operacional enxerga apenas o endereço privado; o internet gateway faz a tradução para o endereço IPv4 público.
  vpc-066:
    q: Uma Amazon VPC pode usar o internet gateway ou dispositivo NAT de uma VPC em peering para acesso à internet?
    a: Não. Um peer não pode usar o internet gateway ou dispositivo NAT de outra VPC pela conexão de peering.
  vpc-067:
    q: Instâncias em VPCs em peering se comunicam pelo hostname DNS público, e o tráfego resolve para endereços IP públicos. Como fazer os hostnames resolverem para IPs privados?
    a: Ative **DNS resolution for the peering connection** (desativado por padrão). Os hostnames DNS IPv4 públicos passam a resolver para endereços IPv4 privados.
  vpc-091:
    q: Um internet gateway do Amazon VPC traduz um endereço IPv6 público da mesma forma que traduz o endereço IPv4 privado de uma instância?
    a: Não. O IPv6 usa diretamente o endereço IPv6 público atribuído; o IPv4 usa tradução de endereços no internet gateway.
  vpc-094:
    q: Quais propriedades de disponibilidade um egress-only internet gateway do Amazon VPC possui?
    a: Ele é escalado horizontalmente, redundante e altamente disponível.
  vpc-106:
    q: O tráfego em uma conexão de VPC peering inter-Region do Amazon VPC passa pela internet pública?
    a: Não. Ele permanece no espaço de IP privado, é criptografado e trafega no backbone global da AWS.
  vpc-107:
    q: Quais rotas existem por padrão para os blocos CIDR do Amazon VPC?
    a: Uma rota local para cada CIDR da VPC existe em cada tabela de rotas por padrão, para que as sub-redes possam se comunicar entre si.
  vpc-111:
    q: O NAT64 do Amazon VPC fornece saída nativa IPv6 para IPv6 para a internet?
    a: Não. O NAT64 traduz tráfego IPv6 para destinos IPv4. Para acesso à internet IPv6 somente de saída, use um egress-only internet gateway.
  vpc-117:
    q: Uma rede on-premises pode ser um endpoint de uma conexão de VPC peering do Amazon VPC?
    a: Não. O VPC peering conecta duas VPCs.
  vpc-138:
    q: Uma Amazon VPC precisa usar intervalos IPv6 anunciados publicamente quando suas cargas de trabalho IPv6 exigem apenas conectividade privada?
    a: Não. Use intervalos IPv6 privados, que a AWS não anuncia e não permite que sejam anunciados na internet.
  vpc-141:
    q: Clientes on-premises conectados por AWS Site-to-Site VPN devem alcançar um NAT gateway do Amazon VPC. Qual conexão de trânsito suporta esse caminho?
    a: Um transit gateway. Um virtual private gateway e o VPC peering não fornecem esse caminho de entrada para o NAT gateway.
  vpc-142:
    q: Como a tabela de rotas principal de uma Amazon VPC deve reduzir a conectividade acidental para sub-redes sem associação explícita a uma tabela de rotas?
    a: Mantenha a tabela principal limitada ao roteamento local e associe explicitamente tabelas de rotas personalizadas às sub-redes que precisarem de caminhos adicionais.
  vpc-155:
    q: Uma Amazon VPC precisa usar uma instância NAT para acesso à internet de uma sub-rede privada. Onde a instância NAT deve ser executada e como o tráfego deve alcançá-la?
    a: Coloque-a em uma sub-rede pública com um endereço IPv4 público ou Elastic IP e uma rota para o internet gateway. Envie o tráfego de internet da sub-rede privada para a instância NAT.
  vpc-179:
    q: Por que uma rota do Amazon VPC exibe blackhole após a exclusão de seu NAT gateway?
    a: A rota permanece até ser atualizada ou excluída.
diagrams:
  vpc-direct-peering:
    title: Peering precisa de rotas em ambos os lados
    nodes:
      a:
        sub: rota para B via peering
      b:
        sub: rota para A via peering
    edges:
      a>b: tráfego privado
    steps:
      - Adicione uma rota para o intervalo de destino do par no lado solicitante.
      - Adicione uma rota de retorno no lado aceitante e permita o tráfego nos controles de rede.
---
Uma tabela de rotas da VPC define para onde o tráfego vai. Cada rota associa um intervalo de endereços de destino a um alvo, como um gateway ou uma conexão de peering. O peering fornece um caminho privado direto entre duas VPCs quando seus intervalos de endereços não se sobrepõem.

### Como funciona

1. Identifique a tabela de rotas da sub-rede. Ela usa a tabela principal, a menos que você associe outra explicitamente.
2. Combine o destino usando a rota mais específica. Um bloco CIDR é um intervalo de endereços escrito com um comprimento de prefixo; um prefixo correspondente mais longo é mais específico.
3. Para peering, solicite e aceite a conexão, adicione rotas para os intervalos do par em ambos os lados e permita o tráfego nos controles de segurança.
4. Para saída à internet de IPv4 privado, roteie para um NAT gateway público zonal. Ele substitui os endereços de origem da instância pelo seu próprio endereço IPv4 privado; o internet gateway mapeia esse endereço para o Elastic IP do gateway. As respostas revertem a tradução. Um NAT gateway público zonal precisa de uma sub-rede pública.
5. Para saída à internet multi-AZ, escolha NAT regional no modo automático ou use NAT gateways zonais com um gateway local por AZ. Uma Zona de Disponibilidade (AZ) é um local separado dentro de uma Região. Para IPv6 somente de saída, roteie para um egress-only internet gateway.

| Caminho | Alvo ou requisito |
|---|---|
| Todos os destinos IPv4 | Rota `0.0.0.0/0` |
| Todos os destinos IPv6 | Rota `::/0`; rotas IPv4 não cobrem IPv6 |
| Par privado direto | Peering aceito, intervalos sem sobreposição, rotas dos dois lados |
| Saída à internet IPv4 privado | NAT gateway público e depois internet gateway |
| Conectividade privada por meio de tradução de endereços | NAT gateway privado; sem Elastic IP nem saída para a internet |
| Acesso à internet IPv6 somente de saída | Egress-only internet gateway |

Mantenha a tabela de rotas principal limitada ao roteamento local e associe tabelas explicitamente para caminhos adicionais.

Intervalos IPv6 privados estão disponíveis quando as cargas de trabalho precisam de conectividade privada; a AWS não anuncia esses intervalos na internet. Para acesso de entrada a um NAT gateway a partir de Site-to-Site VPN ou Direct Connect, use um Transit Gateway em vez de um virtual private gateway ou VPC peering.

Para uma instância NAT, use uma sub-rede pública com um endereço IPv4 público ou Elastic IP e uma rota para o internet gateway. Direcione o tráfego de internet da sub-rede privada para a instância NAT.

### Dicas para a prova

- Se a questão mencionar que uma rota aponta para um NAT gateway excluído, pense em blackhole, porque a rota permanece até ser atualizada ou excluída.
- Se a questão mencionar conectar uma rede on-premises como um par de VPC, pense em outra conexão híbrida, porque o VPC peering conecta duas VPCs.
- Se a questão mencionar que uma carga de trabalho somente IPv6 precisa alcançar um destino IPv4, pense em NAT64, porque ele traduz o tráfego para IPv4.
- Se a questão mencionar que o peering está ativo mas a comunicação falha, pense em rotas e controles de segurança em ambos os lados, porque a aceitação por si só não os configura.
- Se a questão mencionar que B e C devem se comunicar através do par compartilhado A, pense em peering não transitivo, porque uma conexão de peering é apenas uma relação direta.
- Se a questão mencionar que o acesso à internet via NAT zonal deve sobreviver à queda de outra AZ, pense em um NAT gateway local por AZ, porque compartilhar um cria uma dependência de AZ.
- Se a questão mencionar que clientes IPv6 precisam de acesso de saída sem acesso de entrada não solicitado, pense em `::/0` para um egress-only internet gateway, porque ele permite conexões iniciadas e suas respostas.

### Para lembrar

- NAT regional no modo automático cobre várias AZs sem sub-redes públicas; NAT zonal por AZ é uma alternativa.
- Intervalos IPv6 privados não podem ser anunciados na internet a partir da AWS.
- Cada sub-rede usa uma tabela de rotas; várias sub-redes podem compartilhá-la.
- O tráfego IPv6 na internet usa endereços IPv6 públicos diretamente; o IPv4 usa tradução no internet gateway.
- Um egress-only internet gateway é redundante, altamente disponível e tem escalabilidade horizontal.
- A largura de banda do NAT zonal escala automaticamente de 5 Gbps a 100 Gbps. NAT gateways não têm grupos de segurança.
- O peering não compartilha internet gateway, NAT, VPN, Direct Connect ou S3 gateway endpoint de um par.
- O tráfego de peering entre Regiões é criptografado e permanece no backbone da AWS.
- Uma rota de CIDR de sub-rede mais específica que a rota local pode enviar tráfego leste-oeste através de um middlebox.

> **Pegadinha:** O Transit Gateway não resolve intervalos de endereços VPC sobrepostos. Ele também não consegue rotear entre VPCs cujos CIDRs se sobrepõem.
