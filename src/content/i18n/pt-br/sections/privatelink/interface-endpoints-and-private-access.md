---
source: 77f52ce98cd1
title: Endpoints de interface e acesso privado
facts:
  private-connectivity: O AWS PrivateLink conecta VPCs de forma privada a serviços compatíveis sem exigir um internet gateway ou dispositivo NAT para essa conexão.
  interface-eni: Um endpoint de interface cria uma interface de rede do endpoint com um endereço IP privado em cada sub-rede selecionada.
  security-group: Um endpoint de interface precisa de regras de grupo de segurança que permitam o tráfego esperado do cliente, e as ACLs de rede da sub-rede devem permitir o tráfego entre os clientes e as interfaces de rede do endpoint.
  private-dns: O DNS privado exige nomes de host DNS e resolução de DNS habilitados na VPC.
  private-dns-resolution: O DNS privado pode resolver o nome de endpoint público de um serviço da AWS para as interfaces de rede do endpoint.
  provider: Um provedor pode criar um serviço de endpoint com suporte de um Network Load Balancer que roteia solicitações para os destinos do serviço.
  provider-permissions: O provedor concede permissão a entidades principais da AWS para se conectarem ao seu serviço de endpoint.
  consumer-endpoint: O consumidor cria um endpoint de interface para conectar sub-redes selecionadas da VPC ao serviço de endpoint do provedor.
  acceptance: O consumidor do serviço inicia a conexão e o provedor aceita ou rejeita a solicitação de conexão.
  overlapping: Uma arquitetura do PrivateLink usando um Network Load Balancer pode conectar serviços em VPCs com blocos CIDR sobrepostos.
  transit-overlap: Um transit gateway não oferece suporte ao roteamento entre VPCs com blocos CIDR idênticos ou sobrepostos.
  on-premises: Os consumidores podem acessar serviços de endpoint a partir de suas VPCs ou do ambiente on-premises.
  policy: Uma política de endpoint controla quais entidades principais da AWS podem usar o endpoint para acessar um serviço.
  policy-layers: Uma política de endpoint não substitui políticas baseadas em identidade nem políticas baseadas em recurso.
  policy-support: Nem todos os serviços da AWS oferecem suporte a políticas de endpoint.
  default-policy: A política de endpoint padrão concede acesso total por meio do endpoint.
  gateway: Endpoints de gateway fornecem acesso ao S3 e ao DynamoDB usando tabelas de rotas selecionadas.
  gateway-not-privatelink: Endpoints de gateway não usam o AWS PrivateLink.
  gateway-cost: Não há cobrança adicional por endpoints de gateway.
  subnet: Um endpoint de interface pode usar uma sub-rede por Zona de Disponibilidade.
  availability: A AWS recomenda disponibilizar um serviço de endpoint em pelo menos duas Zonas de Disponibilidade para alta disponibilidade.
  ping: Endpoints de interface não respondem a ping.
  s3-on-premises: Endpoints de interface do S3 podem ser acessados do ambiente on-premises por Site-to-Site VPN ou Direct Connect.
  s3-gateway-on-premises: Endpoints de gateway do S3 não podem ser usados a partir do ambiente on-premises.
  s3-source-ip: Para solicitações ao S3 que passam por um endpoint da VPC, use aws:VpcSourceIp em vez de aws:SourceIp em uma política de identidade ou de bucket.
  availability-state: Depois que um provedor aceita uma solicitação de conexão de endpoint de interface, o consumidor pode usá-lo assim que o endpoint estiver Available.
  interface-cost: Endpoints de interface geram cobranças por hora por Zona de Disponibilidade e cobranças de processamento de dados.
  source-ip-scope: Combine aws:VpcSourceIp com aws:SourceVpc, aws:SourceVpce ou aws:SourceVpcArn, pois VPCs não relacionadas podem ter intervalos de IP sobrepostos.
  endpoint-azs: Para alta disponibilidade, a AWS recomenda pelo menos duas Zonas de Disponibilidade por endpoint de interface, com os recursos que o utilizam nessas zonas; os endpoints são cobrados por hora em cada zona mais por GB processado.
  endpoint-dns-names: Cada endpoint de interface recebe nomes DNS regionais e zonais. Eles resolvem para suas interfaces de rede e funcionam quando o DNS privado está desativado.
  udp-support: Desde outubro de 2024, o AWS PrivateLink oferece suporte a UDP sobre IPv4 e IPv6; antes disso, oferecia suporte apenas a TCP.
  endpoint-targets: Endpoints de interface conectam-se de forma privada a serviços da AWS, serviços de endpoint hospedados por outras contas da AWS e serviços de parceiros do AWS Marketplace.
  endpoint-ipv6: Um endpoint de interface pode usar endereços IPv4, IPv6 ou dual-stack quando tanto as sub-redes selecionadas quanto o serviço oferecem suporte a esse tipo de endereço. Endpoints somente IPv6 exigem sub-redes somente IPv6; endpoints dual-stack exigem sub-redes e um serviço compatíveis com ambos os protocolos.
cards:
  privatelink-001:
    q: O que é um endpoint de interface da VPC do AWS PrivateLink?
    a: Um endpoint que cria interfaces de rede com IP privado em sub-redes selecionadas para conectar-se a um serviço; seus grupos de segurança controlam o tráfego.
  privatelink-002:
    q: Duas VPCs têm intervalos de endereços sobrepostos e uma deve expor um serviço de forma privada para a outra. Qual padrão do AWS PrivateLink se aplica?
    a: Use um serviço de endpoint do provedor com suporte de um Network Load Balancer e um endpoint de interface do consumidor. O Transit Gateway não pode rotear entre VPCs sobrepostas.
  privatelink-003:
    q: Uma carga de trabalho não consegue se conectar ao seu endpoint de interface do AWS PrivateLink. Quais controles de rede devem ser verificados?
    a: Permita o tráfego esperado do cliente no grupo de segurança da interface de rede do endpoint e verifique se as ACLs de rede da sub-rede permitem o tráfego entre os clientes e as interfaces do endpoint.
  privatelink-004:
    q: O que deve estar habilitado em uma VPC para usar DNS privado em um endpoint de interface do AWS PrivateLink?
    a: Resolução de DNS e nomes de host DNS.
  privatelink-005:
    q: Uma política de endpoint do AWS PrivateLink substitui políticas de identidade do IAM ou políticas de recurso do serviço?
    a: Não. Ela é uma política adicional que controla o uso do endpoint.
  privatelink-006:
    q: Uma VPC precisa de um endpoint sem cobrança adicional para o Amazon S3 usando tabelas de rotas. Qual tipo de endpoint se aplica?
    a: Um endpoint de gateway. Ele não usa o AWS PrivateLink.
  privatelink-007:
    q: Quantas sub-redes um endpoint de interface do AWS PrivateLink pode selecionar por Zona de Disponibilidade?
    a: Uma sub-rede por Zona de Disponibilidade.
  privatelink-008:
    q: Uma aplicação em uma VPC precisa de acesso privado a um serviço compatível da AWS sem internet gateway ou dispositivo NAT. O que ela deve usar?
    a: Um endpoint de interface da VPC usando o AWS PrivateLink.
  privatelink-009:
    q: Uma aplicação on-premises precisa de acesso privado ao S3 via Direct Connect. Ela deve usar um endpoint de gateway do S3 ou um endpoint de interface do AWS PrivateLink?
    a: Use um endpoint de interface do S3. Um endpoint de gateway do S3 não pode ser usado a partir do ambiente on-premises.
  privatelink-010:
    q: Qual chave de condição uma política de bucket do S3 deve usar para o endereço privado de um cliente quando a solicitação passa por um endpoint da VPC?
    a: Use `aws:VpcSourceIp`, e não `aws:SourceIp`, junto com uma condição de VPC ou endpoint para evitar correspondência com intervalos sobrepostos.
  privatelink-012:
    q: Um endpoint de interface da VPC tem uma interface de rede em apenas uma Zona de Disponibilidade. Qual risco de disponibilidade isso cria e o que a AWS recomenda?
    a: O acesso depende dessa única zona. Use pelo menos duas Zonas de Disponibilidade e posicione os recursos clientes nelas.
  privatelink-013:
    q: O DNS privado está desativado em um endpoint de interface da VPC. Como os clientes alcançam o serviço pelo endpoint?
    a: Use os nomes DNS regionais ou zonais do endpoint, que resolvem para suas interfaces de rede.
  privatelink-014:
    q: Um provedor expõe um serviço baseado em UDP atrás de um Network Load Balancer. Os consumidores podem acessá-lo via AWS PrivateLink?
    a: Sim; desde outubro de 2024, o PrivateLink oferece suporte a UDP sobre IPv4 e IPv6. Antes disso, era apenas TCP.
  privatelink-015:
    q: Quais tipos de serviços um endpoint de interface da VPC pode alcançar de forma privada?
    a: Serviços da AWS, serviços de parceiros do AWS Marketplace e serviços de endpoint em outras contas da AWS.
diagrams:
  privatelink-service-flow:
    title: Acesso privado a serviços
    nodes:
      client:
        label: Consumidor
      endpoint:
        label: Endpoint de interface
      service:
        label: Serviço do provedor
    steps:
      - O consumidor envia uma solicitação para seu endpoint de interface.
      - O endpoint conecta-se de forma privada ao serviço de endpoint do provedor.
      - O Network Load Balancer roteia a solicitação para o serviço.
---
O AWS PrivateLink conecta uma virtual private cloud (VPC), uma rede virtual isolada, a serviços compatíveis de forma privada. Um endpoint de interface é um ponto de entrada privado na rede do consumidor, não uma conexão com toda a rede do provedor.

### Como funciona

1. Para um serviço personalizado, o provedor cria um serviço de endpoint com suporte de um Network Load Balancer, que roteia solicitações para os destinos do serviço, e concede permissão a entidades principais da AWS selecionadas.
2. O consumidor cria um endpoint de interface para o serviço. A AWS posiciona uma interface de rede com um endereço IP privado em cada sub-rede selecionada.
3. O consumidor inicia a conexão; o provedor a aceita ou rejeita. O endpoint precisa estar disponível antes do uso.
4. Os clientes usam o Domain Name System (DNS) para resolver o nome do serviço para um endereço e enviar solicitações ao endpoint. Seu grupo de segurança, um firewall virtual, deve permitir o tráfego. As listas de controle de acesso à rede (ACLs) da sub-rede também devem permitir o tráfego entre os clientes e as interfaces do endpoint. O DNS privado exige nomes de host DNS e resolução de DNS habilitados na VPC.

### Dicas para a prova

- Se a questão mencionar que duas VPCs têm blocos CIDR sobrepostos, isto é, intervalos de endereços IP, pense em um serviço de endpoint com Network Load Balancer e um endpoint de interface, porque o PrivateLink oferece suporte a esse arranjo, enquanto o Transit Gateway não consegue rotear entre VPCs sobrepostas.
- Se a questão mencionar acesso privado ao S3 por meio de uma tabela de rotas sem cobrança adicional pelo endpoint, pense em endpoint de gateway, porque ele roteia o tráfego do S3 sem o PrivateLink.
- Se a questão mencionar que uma política de endpoint permite uma solicitação, mas uma política de recurso a nega, pense que a solicitação continua sujeita à política de recurso, porque uma política de endpoint não substitui outras políticas.
- Se a questão mencionar que uma aplicação on-premises precisa alcançar o S3 via Direct Connect ou Site-to-Site VPN, pense em endpoint de interface do S3, porque um endpoint de gateway do S3 não atende clientes on-premises.
- Se a questão mencionar restringir uma solicitação de endpoint do S3 pelo IP privado do cliente, pense em `aws:VpcSourceIp` combinado com uma condição de VPC ou endpoint, porque `aws:SourceIp` não está disponível e intervalos privados podem se sobrepor.

### Para lembrar

- Escolha no máximo uma sub-rede por Zona de Disponibilidade para um endpoint de interface.
- A AWS recomenda pelo menos duas Zonas de Disponibilidade para um serviço de endpoint.
- A política de endpoint padrão concede acesso total por meio do endpoint; nem todos os serviços da AWS oferecem suporte a políticas de endpoint personalizadas.
- Consumidores podem acessar serviços de endpoint tanto do ambiente on-premises quanto de VPCs.
- Endpoints de interface geram cobranças por hora por Zona de Disponibilidade e cobranças de processamento de dados.
- Use pelo menos duas Zonas de Disponibilidade por endpoint; a cobrança é por hora de endpoint por zona mais por GB.
- Nomes DNS regionais e zonais do endpoint funcionam sem DNS privado.
- Suporte a UDP desde outubro de 2024 (apenas TCP antes disso).
- Destinos: serviços da AWS, serviços de endpoint de outras contas e serviços de parceiros do AWS Marketplace.
- Tipos de endereço do endpoint: IPv4, IPv6 ou dual-stack. Combine com o serviço e as sub-redes selecionadas; endpoints somente IPv6 exigem sub-redes somente IPv6.

> **Pegadinha:** Uma falha de ping não prova que um endpoint de interface está com defeito. Endpoints de interface não respondem a ping.
