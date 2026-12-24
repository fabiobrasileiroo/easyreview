---
source: 25def39d65c8
title: Endereçamento IP e opções de NAT
facts:
  vpc-size: O bloco CIDR IPv4 de uma VPC deve ficar entre /16 (65.536 endereços) e /28 (16 endereços), e você pode associar mais blocos CIDR IPv4 após a criação.
  rfc1918: "A AWS recomenda blocos CIDR de VPC das faixas privadas da RFC 1918: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16."
  reserved: Uma sub-rede IPv4 padrão reserva seus quatro primeiros endereços e o último endereço, deixando 251 utilizáveis em uma /24 e 4.091 em uma /20. O endereço base da sub-rede mais dois permanece reservado mesmo quando o DNS usa o base primário da VPC mais dois. VPCs não oferecem suporte a broadcast. Faixas IPv4 Bring Your Own IP (BYOIP) permitem usar todos os endereços, incluindo o primeiro e o último.
  nat-compare: A AWS recomenda NAT gateways em vez de instâncias NAT pela disponibilidade, largura de banda de até 100 Gbps e ausência de manutenção; uma instância NAT exige failover por script e sua largura de banda depende do tipo de instância.
  nat-instance-features: Ao contrário de um NAT gateway, uma instância NAT pode ter grupos de segurança, ser personalizada para encaminhamento de porta e atuar também como servidor bastion.
  src-dst: Uma instância NAT deve estar com as verificações de origem/destino desabilitadas para poder encaminhar tráfego que ela não originou.
  regional-nat: Disponível desde novembro de 2025, um NAT gateway regional não precisa de sub-rede pública. O modo automático gerencia endereços IP e se expande entre Zonas de Disponibilidade conforme as cargas de trabalho; o modo manual deixa os endereços e a cobertura de AZ sob sua responsabilidade.
  regional-nat-route: Um NAT gateway regional usa um único ID de NAT entre Zonas de Disponibilidade, permitindo que sub-redes privadas em todas as zonas compartilhem a mesma entrada de rota.
  regional-nat-private: NAT gateways regionais não oferecem conectividade privada; para casos de uso de NAT privado, a AWS recomenda NAT gateways zonais.
  regional-nat-ips: Um NAT gateway regional suporta até 32 endereços IP por Zona de Disponibilidade, em comparação com 8 em um NAT gateway zonal, e cada endereço adiciona cerca de 55.000 conexões simultâneas por combinação de endereço IP de destino, porta e protocolo.
  ipam: O Amazon VPC IP Address Manager (IPAM) planeja, rastreia e monitora o uso de endereços. Ele agrupa endereços em domínios de roteamento e segurança, mantém um histórico de atribuições e pode fornecer CIDRs automaticamente às VPCs conforme regras de negócio.
  traffic-mirroring: O VPC Traffic Mirroring copia o tráfego de rede de uma interface de rede elástica e o envia para appliances fora de banda de segurança e monitoramento.
  ipv6-only-subnet: Uma sub-rede somente IPv6 possui um bloco CIDR IPv6 e nenhum bloco CIDR IPv4, em uma VPC que tenha um CIDR IPv6; seus recursos se comunicam via IPv6.
  subnet-size: Uma sub-rede IPv4 usa um CIDR de /28 a /16 dentro de um CIDR da VPC e não pode se sobrepor a outra sub-rede. Uma /28 padrão tem 11 endereços utilizáveis após as cinco reservas; o IPv4 BYOIP permite o uso de todos os endereços.
  ipv6-sizes: Uma VPC suporta CIDRs IPv6 de /44 a /60 em incrementos de quatro bits de prefixo, na criação ou posteriormente. Uma sub-rede IPv6 deve usar uma faixa de um CIDR IPv6 associado à VPC.
  nat64: Um NAT gateway traduz tráfego IPv6 para IPv4 com NAT64. Na sub-rede com as cargas de trabalho somente IPv6, habilite o DNS64 e direcione o tráfego para destinos sintetizados em 64:ff9b::/96 para o NAT gateway.
  default-vpc-components: A AWS cria inicialmente uma VPC padrão com 172.31.0.0/16 e sub-redes padrão /20, além de um grupo de segurança padrão e uma ACL de rede padrão. Você pode adicionar CIDRs IPv4 secundários, sub-redes, tabelas de rotas e grupos de segurança.
  dhcp-immutable: Um conjunto de opções DHCP não pode ser modificado; para alterar DNS, NTP ou outras opções, crie um novo conjunto e associe-o à VPC.
  ipam-share: Um pool do IPAM pode ser compartilhado com outras contas por meio do AWS RAM para que elas aloquem CIDRs para suas VPCs a partir dele; o compartilhamento exige a integração do IPAM com o AWS Organizations.
  nat-cost: NAT gateways são cobrados por horas provisionadas e por cada GB processado, com a adição das tarifas aplicáveis de transferência de dados. O uso por hora do NAT regional é contabilizado separadamente para cada Zona de Disponibilidade configurada.
  dhcp-options: Um conjunto de opções DHCP fornece configurações como servidores DNS, nomes de domínio, servidores de horário NTP e servidores de nomes NetBIOS aos clientes da VPC.
  dhcp-association: Um conjunto de opções DHCP pode atender a várias VPCs, mas cada VPC só pode usar um conjunto por vez ou nenhum; não escolher nenhum conjunto desabilita a resolução de nomes de domínio nessa VPC.
  subnet-auto-addresses: A atribuição automática de IPv4 público vem habilitada em sub-redes padrão e normalmente desabilitada em sub-redes não padrão; sub-redes não padrão criadas pelo assistente de execução do EC2 começam com ela habilitada. A atribuição automática de IPv6 é uma configuração separada, desabilitada por padrão, que pode ser alterada para atribuir endereços do CIDR IPv6 da sub-rede às novas interfaces de rede.
  secondary-subnets: O CIDR IPv4 de uma sub-rede pode vir do CIDR primário da VPC ou de um CIDR IPv4 secundário associado.
  public-ipv4: Um endereço IPv4 público atribuído automaticamente vem do pool da Amazon e retorna a esse pool quando desassociado. Use um endereço Elastic IP quando precisar de um endereço IPv4 público alocado de forma persistente à sua conta.
  public-ipv6-access: O endereçamento IPv6 público por si só não torna um recurso da VPC acessível pela internet. O roteamento da sub-rede, os grupos de segurança e as ACLs de rede controlam essa acessibilidade.
  private-nat-overlap: O NAT privado pode conectar cargas de trabalho em faixas de VPC sobrepostas traduzindo o tráfego para uma faixa de endereços roteável separada. O design da AWS roteia o tráfego traduzido pelo Transit Gateway até um balanceador de carga na faixa roteável da VPC de destino.
  dhcp-amazon-dns: Defina os servidores de nomes de domínio do conjunto de opções DHCP como AmazonProvidedDNS quando as instâncias da VPC precisarem usar o resolvedor DNS fornecido pela Amazon.
  subnet-cidr-advertisement: A AWS não anuncia faixas de endereços IPv4 de sub-redes para a internet, incluindo faixas fora do espaço IPv4 privado.
  vpc-ipv4-required: Toda VPC exige uma faixa de endereços IPv4, mesmo quando uma sub-rede é somente IPv6.
  ipv6-after-launch: Depois que os CIDRs IPv6 são associados a uma VPC e a uma sub-rede, um endereço IPv6 da sub-rede pode ser atribuído a uma instância EC2 compatível existente.
  ipv6-subnet-prefix: Um prefixo de sub-rede IPv6 pode variar de /44 a /64 em incrementos de quatro bits e deve caber dentro de um CIDR IPv6 associado à VPC.
cards:
  vpc-036:
    q: Quantos endereços IPv4 utilizáveis tem uma sub-rede /24 padrão da Amazon VPC?
    a: 251. Cinco endereços são reservados em uma sub-rede padrão; intervalos BYOIP IPv4 permitem usar todos os endereços.
  vpc-037:
    q: Quais são o menor e o maior bloco CIDR IPv4 permitidos para uma VPC?
    a: De /28 (16 endereços) a /16 (65.536 endereços); mais blocos podem ser adicionados depois.
  vpc-038:
    q: Qual opção de NAT oferece suporte a grupos de segurança, encaminhamento de portas e atuação como bastion host?
    a: Uma instância NAT. Um NAT gateway não oferece suporte a nenhum deles, mas é gerenciado e altamente disponível.
  vpc-039:
    q: Uma nova instância NAT é iniciada normalmente, mas instâncias privadas ainda não conseguem acessar a internet por meio dela. Qual configuração da instância é mais comumente esquecida?
    a: As verificações de origem/destino devem ser desabilitadas na instância NAT.
  vpc-040:
    q: Uma Amazon VPC precisa de saída em produção com o mínimo de trabalho operacional. A equipe deve escolher um NAT gateway ou uma instância NAT, e por quê?
    a: Um NAT gateway. Um NAT gateway regional no modo automático simplifica a saída para a internet multi-AZ; NAT gateways zonais são outra opção quando implantados por AZ.
  vpc-041:
    q: Uma VPC abrange três Zonas de Disponibilidade e precisa de acesso de saída à internet altamente disponível a partir de sub-redes privadas com configuração mínima e sem sub-redes públicas. Qual opção de NAT se encaixa (a partir de 2025)?
    a: Um NAT gateway regional no modo automático. A AWS gerencia os endereços e a expansão de AZs; sub-redes privadas usam o mesmo ID de NAT entre as zonas.
  vpc-042:
    q: Um NAT gateway regional da Amazon VPC pode fornecer conectividade NAT privada?
    a: Não. A AWS recomenda NAT gateways zonais para casos de uso de NAT privado.
  vpc-043:
    q: Uma equipe de rede precisa planejar e rastrear alocações de CIDR em centenas de VPCs e contas para evitar sobreposições. Qual recurso se encaixa?
    a: Amazon VPC IP Address Manager (IPAM). Ele monitora o uso de endereços e aloca automaticamente CIDRs de VPC de acordo com regras de negócio.
  vpc-044:
    q: Uma equipe de segurança precisa enviar uma cópia dos pacotes de instâncias EC2 específicas para um appliance de detecção de intrusão. Qual recurso da VPC se encaixa?
    a: VPC Traffic Mirroring (os Flow Logs registram metadados, não o conteúdo dos pacotes).
  vpc-047:
    q: Uma VPC dual-stack ficou sem endereços IPv4 para novas instâncias, mas tem bastante espaço IPv6. O que permite continuar iniciando instâncias?
    a: Crie uma sub-rede somente IPv6 e inicie as instâncias nela, se as cargas de trabalho puderem se comunicar por IPv6.
  vpc-055:
    q: Quantos endereços IPv4 utilizáveis tem uma sub-rede /28 padrão da Amazon VPC?
    a: 11. Uma /28 contém 16 endereços, e cinco são reservados em uma sub-rede padrão. O BYOIP IPv4 é uma exceção.
  vpc-056:
    q: Instâncias somente IPv6 precisam acessar uma API somente IPv4 na internet. Quais recursos da VPC viabilizam isso?
    a: Um NAT gateway com NAT64, DNS64 habilitado na sub-rede da carga de trabalho e uma rota 64:ff9b::/96 para o gateway.
  vpc-057:
    q: Uma equipe precisa alterar os servidores DNS distribuídos em uma VPC. Ela pode editar o conjunto de opções DHCP atual?
    a: Não. Conjuntos de opções DHCP não podem ser modificados; crie um novo e associe-o à VPC.
  vpc-058:
    q: Qual CIDR IPv4 e tamanho de sub-rede padrão a AWS configura inicialmente para uma Amazon VPC padrão?
    a: 172.31.0.0/16 para a VPC e /20 para as sub-redes padrão. É possível adicionar mais CIDRs IPv4 e sub-redes não padrão.
  vpc-068:
    q: Uma equipe de rede quer que cada conta em uma AWS Organization aloque CIDRs de VPC sem sobreposição a partir de um plano central de endereços. Qual arquitetura se encaixa?
    a: "**VPC IPAM integrado ao AWS Organizations**, com pools do IPAM compartilhados pelo **AWS RAM**. As contas alocam CIDRs de VPC a partir do pool compartilhado."
  vpc-070:
    q: Uma aplicação na Amazon VPC exige descoberta por broadcast IPv4. Um endereço de broadcast da sub-rede fará isso funcionar?
    a: Não. VPCs não oferecem suporte a broadcast; o último endereço IPv4 de uma sub-rede padrão é reservado.
  vpc-071:
    q: Uma Amazon VPC tem uma sub-rede /20. Quantos endereços IPv4 os recursos podem usar normalmente?
    a: 4.091. Uma /20 contém 4.096 endereços, com cinco reservados em uma sub-rede padrão.
  vpc-075:
    q: Uma arquitetura da Amazon VPC usa um NAT gateway regional em três Zonas de Disponibilidade. Isso gera apenas uma cobrança horária de gateway?
    a: Não. O uso de NAT regional é cobrado por AZ-hora configurada, além do processamento por GB e das cobranças aplicáveis de transferência de dados.
  vpc-077:
    q: Uma Amazon VPC precisa distribuir configurações personalizadas de DNS e servidor de horário às instâncias. Qual configuração fornece isso?
    a: Um conjunto de opções DHCP. Ele pode especificar servidores DNS, nomes de domínio, servidores NTP e servidores de nomes NetBIOS.
  vpc-078:
    q: Uma Amazon VPC precisa de diferentes opções DHCP. Dois conjuntos de opções podem ser associados ao mesmo tempo?
    a: Não. Uma VPC usa no máximo um conjunto de opções DHCP. Não selecionar nenhum conjunto desabilita a resolução de nomes de domínio.
  vpc-079:
    q: Uma sub-rede padrão da Amazon VPC atribui automaticamente endereços IPv4 e IPv6 públicos?
    a: Não. A atribuição automática de IPv4 público começa habilitada em sub-redes padrão; a atribuição automática de IPv6 é separada e começa desabilitada.
  vpc-085:
    q: O CIDR IPv4 primário de uma Amazon VPC não tem espaço para outra sub-rede. Como a equipe pode adicionar capacidade de sub-rede?
    a: Associe um CIDR IPv4 secundário adequado e crie a sub-rede a partir desse intervalo.
  vpc-088:
    q: Uma aplicação do Amazon EC2 em uma VPC precisa de um endereço IPv4 público que permaneça alocado à sua conta AWS. Qual tipo de endereço se encaixa?
    a: Um endereço Elastic IP. Endereços IPv4 públicos atribuídos automaticamente retornam ao pool da Amazon quando desassociados.
  vpc-090:
    q: Uma Amazon VPC foi criada sem IPv6. Ela precisa ser substituída para adicionar sub-redes IPv6?
    a: Não. Associe um CIDR IPv6 à VPC existente e, em seguida, aloque intervalos de sub-rede a partir dele.
  vpc-104:
    q: Uma instância Amazon EC2 tem um endereço IPv6 público em uma VPC. Esse endereço por si só a torna acessível pela internet?
    a: Não. O roteamento da sub-rede, os grupos de segurança e as ACLs de rede também precisam permitir o tráfego.
  vpc-105:
    q: Duas Amazon VPCs contêm CIDRs de carga de trabalho sobrepostos. Como o NAT privado permite que uma carga de trabalho chame um serviço na outra VPC?
    a: Traduza a origem por meio de um NAT gateway privado em um intervalo roteável separado e, em seguida, roteie pelo Transit Gateway até um balanceador de carga no intervalo roteável da VPC de destino.
  vpc-157:
    q: Um conjunto de opções DHCP da Amazon VPC precisa direcionar as instâncias ao resolvedor DNS fornecido pela Amazon. Qual valor de servidor de nome de domínio ele deve usar?
    a: "`AmazonProvidedDNS` no conjunto de opções DHCP."
  vpc-160:
    q: Um NAT gateway da Amazon VPC atinge sua capacidade de conexões para um endereço IP, porta e protocolo de destino. Qual alteração de endereço aumenta a capacidade para esse destino?
    a: Adicione endereços IP ao gateway. Cada endereço contribui com cerca de 55.000 conexões simultâneas para essa combinação de destino.
  vpc-169:
    q: A AWS anuncia o CIDR IPv4 de uma sub-rede na internet se ela usar endereços roteáveis publicamente?
    a: Não. A AWS não anuncia intervalos de endereços IPv4 de sub-redes na internet.
  vpc-170:
    q: Uma Amazon VPC com sub-redes somente IPv6 ainda exige um CIDR IPv4?
    a: Sim. Uma VPC precisa ter um intervalo de endereços IPv4.
  vpc-172:
    q: Uma instância Amazon EC2 existente pode receber um endereço IPv6 depois que sua VPC e sub-rede receberem CIDRs IPv6?
    a: Sim; atribua um endereço do intervalo IPv6 da sub-rede à instância compatível.
  vpc-178:
    q: Quais comprimentos de prefixo de sub-rede IPv6 a Amazon VPC pode usar?
    a: De /44 a /64 em incrementos de quatro bits, dentro de um CIDR IPv6 associado à VPC.
---
Erros de endereçamento de VPC são difíceis de corrigir depois, e as escolhas de NAT trocam trabalho operacional por flexibilidade.

### Como funciona

1. Escolha um CIDR de VPC entre /16 e /28, idealmente da RFC 1918 e sem sobreposição com redes às quais você vai se conectar.
2. Divida-o em sub-redes por AZ e camada; uma sub-rede IPv4 padrão reserva cinco endereços. Faixas IPv4 Bring Your Own IP (BYOIP) permitem usar todos os endereços.
3. Para saída de sub-redes privadas, use um NAT gateway regional (um para a VPC), NAT gateways zonais por AZ ou uma instância NAT com verificações de origem/destino desabilitadas.
4. Use o IPAM para planejar e rastrear CIDRs em várias VPCs, e o Traffic Mirroring quando appliances precisarem de cópias de pacotes.

| Atributo | NAT gateway regional | NAT gateway zonal | Instância NAT |
|---|---|---|---|
| Disponibilidade | Modo automático expande entre AZs; manual usa sua cobertura de AZ | Redundante na AZ; um por AZ | Seus scripts de failover |
| Precisa de sub-rede pública | Não | Sim (NAT público) | Sim |
| Capacidade | Até 32 endereços IP por AZ | Até 100 Gbps, até 8 endereços IP | Depende do tipo de instância |
| Manutenção | AWS | AWS | Você aplica patches |
| Grupos de segurança | Não | Não | Sim |
| Encaminhamento de porta, bastion | Não | Não | Sim |

Use conjuntos de opções DHCP para servidores DNS ou de horário personalizados. Um conjunto pode atender a várias VPCs; cada VPC pode ter um conjunto associado ou nenhum. Defina os servidores de nomes de domínio como `AmazonProvidedDNS` para usar o resolvedor fornecido pela Amazon. A atribuição automática de IPv4 público e a de IPv6 são configurações separadas da sub-rede. Sub-redes padrão começam com a atribuição automática de IPv4 público habilitada e a de IPv6 desabilitada.

Expanda a capacidade IPv4 com CIDRs secundários da VPC e crie sub-redes a partir de faixas primárias ou secundárias. CIDRs IPv6 podem ser adicionados após a criação da VPC; faixas de sub-rede devem vir de um bloco IPv6 da VPC. O IPAM pode atribuir CIDRs de VPC conforme regras de negócio.

A acessibilidade pública pela internet via IPv6 depende de rotas da sub-rede, grupos de segurança e ACLs de rede. Para cargas de trabalho somente IPv6 acessarem serviços IPv4, habilite o DNS64 na sub-rede da carga de trabalho e roteie `64:ff9b::/96` para um NAT gateway. O DNS64 fornece um destino IPv6 sintetizado; o NAT64 traduz o tráfego para IPv4.

O NAT privado pode conectar redes de cargas de trabalho sobrepostas quando você introduz CIDRs roteáveis separados, traduz a origem e roteia para um balanceador de carga pelo Transit Gateway.

Os custos de NAT incluem horas provisionadas, GB processados e transferência de dados aplicável. As cobranças por hora do NAT regional incidem por AZ configurada. Para um endereço que permaneça alocado à conta, escolha um Elastic IP em vez de um endereço IPv4 público atribuído automaticamente.

VPCs padrão podem ser estendidas com CIDRs e sub-redes adicionais.

### Dicas para a prova

- Se a questão mencionar escolher um tamanho de sub-rede IPv6, pense em /44 a /64 em incrementos de quatro bits, porque a faixa da sub-rede deve caber em um CIDR IPv6 associado à VPC.
- Se a questão mencionar adicionar IPv6 a uma instância existente, pense em atribuir um endereço após associar CIDRs IPv6 à VPC e à sub-rede, porque o endereço vem da faixa da sub-rede.
- Se a questão mencionar uma VPC contendo sub-redes somente IPv6, pense que a VPC ainda precisa de IPv4, porque uma VPC exige uma faixa IPv4.
- Se a questão mencionar uma sub-rede que usa espaço IPv4 roteável publicamente, pense em nenhum anúncio de CIDR da sub-rede, porque a AWS não anuncia faixas de sub-rede para a internet.
- Se a questão mencionar contar endereços IPv4 utilizáveis em uma sub-rede padrão, subtraia cinco, porque a AWS os reserva; IPv4 BYOIP é uma exceção.
- Se a questão mencionar menor sobrecarga operacional para acesso de saída à internet a partir de sub-redes privadas entre AZs, pense em um NAT gateway regional (respostas mais antigas: um NAT gateway por AZ).
- Se a questão mencionar NAT com grupos de segurança, encaminhamento de porta ou um bastion na mesma máquina, pense em instância NAT.

### Para lembrar

- Um conjunto de opções DHCP pode atender a várias VPCs; cada VPC usa no máximo um conjunto.
- A capacidade de conexões do NAT é por endereço IP e combinação de IP de destino, porta e protocolo; mais endereços no gateway aumentam essa capacidade.
- CIDR da VPC de /16 a /28; adicione mais blocos depois.
- Sub-redes IPv4 padrão reservam os quatro primeiros endereços e o último. O IPv4 BYOIP permite todos os endereços. Uma /20 padrão tem 4.091 endereços utilizáveis.
- NAT gateway regional desde novembro de 2025: sem sub-rede pública, um ID de NAT entre AZs; zonal para NAT privado. O modo automático gerencia endereços e expansão entre AZs; o modo manual deixa ambos com você.
- Instância NAT: desabilite as verificações de origem/destino.

> **Pegadinha:** O emparelhamento de VPC e o Transit Gateway não podem rotear diretamente entre CIDRs sobrepostos. Um design de NAT privado pode traduzir a origem para uma faixa roteável separada e alcançar um balanceador de carga de destino pelo Transit Gateway.
