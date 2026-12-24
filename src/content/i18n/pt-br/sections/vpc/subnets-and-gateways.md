---
source: 10ee9e65f886
title: Sub-redes e gateways
facts:
  vpc: O Amazon VPC inicia recursos da AWS em uma rede virtual logicamente isolada definida por você, muito semelhante à rede de um data center tradicional.
  subnet: Uma sub-rede é um intervalo de endereços IP em uma VPC e deve residir em uma única Zona de Disponibilidade.
  route-tables: As tabelas de rotas determinam para onde o tráfego de rede de uma sub-rede ou gateway é direcionado.
  public-private: Uma sub-rede pública roteia diretamente para um internet gateway. Uma sub-rede privada não, portanto os recursos nela exigem um dispositivo NAT para acesso à internet.
  private-recommended: A AWS recomenda sub-redes privadas para proteger os recursos da AWS.
  igw: Um internet gateway escala horizontalmente e é redundante e altamente disponível em toda a VPC. O acesso à internet também exige endereços públicos, uma rota de sub-rede adequada e controles de segurança que permitam o tráfego.
  nat: Um NAT gateway permite que instâncias em uma sub-rede privada se conectem a serviços fora da VPC, enquanto serviços externos não podem iniciar conexões com elas; um NAT gateway público zonal fica em uma sub-rede pública com um endereço Elastic IP.
  endpoints: Um VPC endpoint conecta uma VPC a serviços da AWS de forma privada, sem um internet gateway ou dispositivo NAT.
  vpc-region: Uma VPC pertence a uma Região e pode ter sub-redes em cada uma de suas Zonas de Disponibilidade; cada sub-rede permanece em uma Zona de Disponibilidade.
  default-vpc: A AWS fornece inicialmente uma VPC padrão em cada Região com sub-redes padrão públicas, um internet gateway e resolução de DNS habilitada.
  vpc-quotas: A cota padrão é de 5 VPCs por Região e pode ser aumentada para centenas. A cota separada de CIDR IPv4 é de 5 blocos por VPC, ajustável até 50. Uma VPC pode ter apenas um internet gateway anexado por vez.
  igw-route: Uma sub-rede é pública se sua tabela de rotas direcionar um intervalo de endereços públicos, incluindo 0.0.0.0/0 ou ::/0, para o internet gateway.
  gateway-services: Gateway endpoints fornecem conectividade com o S3 e o DynamoDB sem um internet gateway ou NAT, não usam o PrivateLink e não têm cobrança adicional de endpoint.
  gateway-routes: Um gateway endpoint adiciona uma rota de lista de prefixos de serviço às tabelas de rotas associadas. Os clientes alcançam o endpoint público do serviço por essa rota; portanto, o endpoint usa associações de tabela de rotas em vez de interfaces de rede colocadas em cada sub-rede.
  gateway-region: As listas de prefixos de gateway são específicas da Região, portanto a rota do endpoint se aplica ao serviço nessa Região e não a outra Região.
  egress-only-ipv6: Um egress-only internet gateway permite conexões IPv6 de saída de uma VPC enquanto impede conexões iniciadas pela internet.
  peer-private-path: O VPC peering conecta duas VPCs por endereços IP privados sem um gateway ou conexão VPN.
  vpc-pricing: Usar uma VPC não tem cobrança adicional, mas alguns componentes da VPC, como NAT gateways, geram cobranças.
  carrier-gateway: Um carrier gateway está disponível apenas para uma VPC que contenha uma sub-rede em uma AWS Wavelength Zone.
cards:
  vpc-026:
    q: O que é uma sub-rede do Amazon VPC e quantas Zonas de Disponibilidade uma única sub-rede pode abranger?
    a: Um intervalo de endereços IP na VPC. Ela fica em exatamente uma Zona de Disponibilidade.
  vpc-027:
    q: O que torna uma sub-rede da VPC pública em vez de privada?
    a: Uma sub-rede pública roteia para um internet gateway; uma sub-rede privada não.
  vpc-028:
    q: Instâncias em uma sub-rede privada precisam baixar patches da internet, mas não devem aceitar conexões de entrada. O que a empresa deve adicionar?
    a: Um NAT gateway em uma sub-rede pública, com uma rota da sub-rede privada para ele.
  vpc-029:
    q: Qual componente da VPC permite comunicação bidirecional entre uma VPC e a internet?
    a: Um internet gateway.
  vpc-030:
    q: Como instâncias em uma sub-rede privada podem acessar o Amazon S3 sem passar pela internet?
    a: Por meio de um VPC endpoint, que se conecta aos serviços da AWS de forma privada, sem um internet gateway ou NAT.
  vpc-031:
    q: Um NAT gateway permite que pessoas na internet se conectem a instâncias em uma sub-rede privada?
    a: Não. Ele permite apenas conexões de saída; serviços externos não podem iniciar conexões por meio dele.
  vpc-032:
    q: Qual componente da VPC direciona o tráfego de uma sub-rede para um gateway ou outra rede?
    a: Uma tabela de rotas.
  vpc-035:
    q: Uma única Amazon VPC pode abranger várias Regiões da AWS ou várias Zonas de Disponibilidade?
    a: Apenas várias Zonas de Disponibilidade. Uma VPC fica em uma Região e pode ter sub-redes em cada uma de suas AZs; cada sub-rede fica em uma AZ.
  vpc-005:
    q: Como um gateway endpoint da VPC fornece acesso privado ao S3 ou ao DynamoDB?
    a: Ele adiciona uma rota de lista de prefixos de serviço gerenciada pela AWS às tabelas de rotas associadas. Não é necessário um internet gateway nem NAT, e não há cobrança adicional de endpoint. A lista de prefixos de serviço é específica da Região.
  vpc-109:
    q: Por que a AWS recomenda posicionar a maioria dos recursos em sub-redes privadas em vez de sub-redes públicas dentro de uma Amazon VPC?
    a: Para proteger os recursos da AWS contra exposição direta à internet. Sub-redes privadas não roteiam diretamente para um internet gateway.
  vpc-110:
    q: Como duas Amazon VPCs podem se comunicar por endereços IP privados sem uma conexão VPN?
    a: Use uma conexão de VPC peering.
  vpc-167:
    q: Criar uma Amazon VPC significa que todos os componentes usados nela são gratuitos?
    a: Não. A VPC em si não tem cobrança adicional, mas componentes como NAT gateways podem gerar cobranças.
---
O Amazon VPC é sua própria rede isolada na AWS. Dentro dela, sub-redes dividem o intervalo de endereços por Zona de Disponibilidade, tabelas de rotas direcionam o tráfego e gateways conectam a VPC à internet ou aos serviços da AWS.

### Como funciona

1. Crie uma VPC com um intervalo de endereços IP em uma Região.
2. Adicione sub-redes, cada uma em uma Zona de Disponibilidade. Use pelo menos duas AZs para alta disponibilidade.
3. Anexe um internet gateway e roteie as sub-redes públicas para ele.
4. Mantenha a maioria dos recursos em sub-redes privadas; forneça a eles acesso de saída à internet por meio de um NAT gateway.
5. Acesse serviços da AWS de forma privada com VPC endpoints e conecte duas VPCs por endereços IP privados com peering.

| Componente | Finalidade |
|---|---|
| Sub-rede | Intervalo IP em uma AZ, pública ou privada |
| Tabela de rotas | Para onde vai o tráfego de uma sub-rede |
| Internet gateway | Acesso bidirecional à internet para sub-redes públicas |
| NAT gateway | Acesso à internet somente de saída para sub-redes privadas |
| VPC endpoint | Acesso privado a serviços da AWS |
| Peering | Conecta duas VPCs por endereços IP privados |

O internet gateway escala horizontalmente em toda a VPC e é redundante e altamente disponível.

### Dicas para a prova

- Se a questão mencionar conectar uma sub-rede de Wavelength Zone à rede da operadora, pense em carrier gateway, pois ele está disponível para VPCs com uma sub-rede de Wavelength Zone.
- Se a questão mencionar que uma VPC é gratuita e por isso seu NAT gateway também deve ser gratuito, pense em cobranças separadas por componente, pois NAT gateways geram cobranças.
- Se a questão mencionar conectar duas VPCs por endereços IP privados sem VPN, pense em VPC peering, pois ele conecta as VPCs diretamente.
- Se a questão mencionar acesso IPv6 de saída à internet sem conexões iniciadas de entrada, pense em um egress-only internet gateway, pois ele bloqueia conexões iniciadas pela internet.
- Se a questão mencionar servidores web acessíveis pela internet, pense em sub-rede pública com um internet gateway, endereços públicos e regras de segurança permitidas, pois apenas um gateway não libera o tráfego.
- Se a questão mencionar que bancos de dados não devem ser acessíveis pela internet, pense em sub-rede privada.
- Se a questão mencionar que instâncias privadas precisam apenas de acesso de saída à internet, pense em NAT gateway.

### Para lembrar

- Internet gateways escalam horizontalmente e são altamente disponíveis em toda a VPC.
- Uma sub-rede fica em exatamente uma AZ.
- A AWS recomenda sub-redes privadas para proteger recursos.

> **Pegadinha:** Apenas um internet gateway não torna uma instância acessível. A sub-rede precisa de uma rota para ele, a instância precisa de um endereço IPv4 público ou IPv6 público e os controles de segurança devem permitir o tráfego.
