---
source: 89e1899bdac5
title: Conectividade para usuários remotos
facts:
  remote-user: O Client VPN fornece acesso remoto criptografado por TLS para usuários individuais, por meio de um cliente baseado em OpenVPN, à AWS e a recursos locais conectados.
  network-vpn: O Site-to-Site VPN conecta uma rede local à AWS usando IPsec, em vez de sessões individuais de usuários remotos.
  authentication: O Client VPN oferece suporte a Active Directory, autenticação mútua por certificado ou autenticação federada SAML; a autenticação mútua pode ser combinada com qualquer um dos métodos baseados em usuário.
  both-methods: Quando a autenticação mútua e a autenticação baseada em usuário são combinadas, ambos os métodos devem ter sucesso.
  server-certificate: Todo método de autenticação do Client VPN exige um certificado de servidor no ACM na Região do endpoint.
  authorization: As regras de autorização do Client VPN concedem acesso à rede para usuários ou grupos selecionados; sem uma concessão correspondente, o acesso é negado.
  authorization-order: As regras de autorização do Client VPN usam correspondência de prefixo mais longo, sendo a regra IPv4 para qualquer destino 0.0.0.0/0 processada por último; as regras concedem acesso e não podem negá-lo explicitamente.
  subnet: Para endpoints baseados em sub-rede, associe pelo menos uma sub-rede de destino; sub-redes adicionais devem estar na mesma VPC e em Zonas de Disponibilidade diferentes.
  redundancy: A AWS recomenda associar pelo menos duas sub-redes de destino em Zonas de Disponibilidade diferentes para redundância de endpoints baseados em sub-rede.
  subnet-capacity: Uma sub-rede de destino do Client VPN deve ser /27 ou maior e manter pelo menos 20 endereços IP disponíveis.
  ipv4-client-range: O CIDR IPv4 do cliente deve estar entre /22 e /12, não pode se sobrepor às redes de destino, à VPC nem às rotas do endpoint, e não pode ser alterado após a criação do endpoint.
  routing: A associação de sub-rede adiciona a rota local da VPC; redes de destino adicionais exigem rotas do endpoint e regras de autorização.
  route-consistency: Cada sub-rede associada deve ter um conjunto idêntico de rotas do Client VPN para evitar acesso intermitente ao destino.
  security-groups: Para acesso à VPC baseado em sub-rede, permita tráfego nos grupos de segurança dos recursos a partir do grupo de segurança aplicado à associação de sub-rede do Client VPN.
  full-tunnel: Por padrão, o split tunnel fica desabilitado e o tráfego do cliente é roteado pelo túnel VPN.
  split-tunnel: O split tunnel instala rotas da tabela de rotas do endpoint nos clientes e envia pela VPN apenas o tráfego correspondente a essas rotas.
  split-change: Alterar a tabela de rotas de um endpoint com split tunnel redefine todas as conexões dos clientes; adicionar 0.0.0.0/0 não é recomendado, pois pode interromper a conectividade.
  logging: O registro de logs de conexão do Client VPN pode enviar eventos de conexão para o CloudWatch Logs para solução de problemas.
  transport: O Client VPN oferece suporte a TCP ou UDP nas portas 443 ou 1194; o transporte padrão é UDP e a porta padrão é 443.
  udp-default: A criação de um endpoint do Client VPN define o protocolo de transporte padrão como UDP.
  tgw: O Client VPN pode ser anexado diretamente a um Transit Gateway para acesso a redes conectadas; associações de sub-rede e associações de Transit Gateway não podem ser misturadas em um mesmo endpoint.
  tgw-source: Endpoints do Client VPN associados a um Transit Gateway preservam os IPs de origem dos clientes sem tradução de endereço de rede de origem (SNAT); as VPCs de destino precisam de rotas de retorno para o CIDR do cliente.
  quickstart: O Client VPN Quickstart cria automaticamente uma concessão de autorização da VPC, associações de sub-rede de destino e rotas da VPC.
  hourly-charges: O AWS Client VPN cobra por hora cada associação de endpoint e cada conexão de cliente VPN; a transferência de dados pela internet e o registro de logs opcional adicionam cobranças separadas.
  internet-access: Na configuração de acesso à internet do Client VPN via sub-rede pública, os clientes precisam de uma rota do endpoint e autorização para 0.0.0.0/0, uma rota de sub-rede para um internet gateway anexado e acesso de saída no grupo de segurança.
  cloudwatch-metrics: O AWS Client VPN envia métricas de conexões ativas, falhas de autenticação e tráfego de entrada e saída para o Amazon CloudWatch.
  saml-provider: A autenticação SAML em um endpoint do AWS Client VPN usa um único provedor de identidade.
  directory-mfa: O AWS Client VPN oferece suporte a MFA baseado em diretório por meio do AWS Managed Microsoft AD ou do AD Connector; os usuários fornecem suas credenciais de diretório e um código MFA ao se conectar.
  subnet-interfaces: Associar uma sub-rede a um endpoint do AWS Client VPN cria interfaces de rede nessa sub-rede para transportar o tráfego dos clientes VPN para a VPC.
  client-route-conflicts: Rotas locais mais específicas podem desviar o tráfego do AWS Client VPN do seu túnel. O Client Route Enforcement detecta entradas conflitantes na tabela de roteamento principal do dispositivo e as altera para seguir as rotas do endpoint.
  saml-client-restriction: Um endpoint do AWS Client VPN que usa federação SAML não pode aceitar conexões de clientes OpenVPN de terceiros.
cards:
  client-vpn-001:
    q: Funcionários remotos precisam de acesso criptografado de seus laptops a recursos privados na AWS. Qual serviço de VPN da AWS é adequado?
    a: Client VPN. Os usuários se conectam com um cliente baseado em OpenVPN. O Site-to-Site VPN conecta uma rede local à AWS.
  client-vpn-002:
    q: Um usuário do Client VPN autentica com sucesso, mas não consegue acessar um recurso na VPC por meio de um endpoint baseado em sub-rede. Quais controles a equipe deve verificar?
    a: Autorização de destino, rotas do endpoint e da rede e acesso no grupo de segurança do recurso a partir do grupo de segurança da associação do Client VPN. A autenticação por si só não concede acesso à rede.
  client-vpn-003:
    q: A autenticação SAML remove a exigência de um certificado de servidor no ACM em um endpoint do AWS Client VPN?
    a: Não. Todo método de autenticação exige um certificado de servidor no ACM na Região do endpoint.
  client-vpn-004:
    q: Um endpoint do AWS Client VPN combina autenticação mútua por certificado com Active Directory. Apenas um certificado de cliente válido consegue autenticar o usuário?
    a: Não. Tanto o método baseado em certificado quanto o método baseado em usuário devem ter sucesso.
  client-vpn-005:
    q: Usuários remotos devem enviar apenas o tráfego para destinos privados pelo AWS Client VPN. Qual modo é adequado?
    a: Split tunnel. Ele instala as rotas do endpoint no cliente e envia pelo túnel apenas o tráfego correspondente. Alterações na tabela de rotas redefinem os clientes conectados.
  client-vpn-006:
    q: Usuários remotos precisam de acesso a uma rede adicional por meio do AWS Client VPN. Quais controles de rede devem ser configurados?
    a: Adicionar uma rota do endpoint e uma regra de autorização para a rede de destino.
  client-vpn-007:
    q: Quais restrições de CIDR IPv4 do cliente se aplicam ao criar um endpoint do AWS Client VPN?
    a: Escolha de /22 a /12 sem sobreposição com a VPC, as redes de destino ou as rotas do endpoint. O intervalo IPv4 do cliente não pode ser alterado após a criação.
  client-vpn-008:
    q: Um único endpoint do AWS Client VPN pode usar tanto associações de sub-rede da VPC quanto uma associação direta ao Transit Gateway?
    a: Não. Escolha um tipo de associação. Um endpoint associado a um Transit Gateway preserva os IPs de origem dos clientes e exige rotas de retorno para o CIDR do cliente.
  client-vpn-009:
    q: Qual transporte de túnel, porta e modo de roteamento padrão um endpoint do AWS Client VPN utiliza?
    a: UDP, porta 443 e roteamento full-tunnel. TCP e porta 1194 são alternativas aceitas, e o split tunnel pode ser habilitado.
  client-vpn-010:
    q: Um endpoint do AWS Client VPN baseado em sub-rede apresenta acesso intermitente a uma rede de destino adicionada. Qual configuração de rota a equipe deve inspecionar?
    a: Garantir que todas as sub-redes associadas tenham o mesmo conjunto de rotas de destino do endpoint e confirmar a autorização para essa rede.
  client-vpn-012:
    q: Para acesso remoto com o AWS Client VPN, quais recursos geram cobranças por hora mesmo antes de considerar a transferência de dados?
    a: Cada associação de endpoint e cada conexão de cliente VPN. Orce separadamente a transferência de dados pela internet e o registro de logs habilitado.
  client-vpn-013:
    q: Usuários do AWS Client VPN conseguem alcançar sua VPC, mas precisam de acesso à internet por meio de uma sub-rede pública associada. Qual configuração de rede é necessária?
    a: Uma rota do endpoint e regra de autorização para `0.0.0.0/0`, uma rota da sub-rede para um internet gateway anexado e regras de grupo de segurança permitindo tráfego de saída.
  client-vpn-014:
    q: Uma equipe de segurança precisa acompanhar contagem de conexões, falhas de autenticação e volumes de tráfego de um endpoint do AWS Client VPN. Onde deve monitorá-los?
    a: Métricas do Amazon CloudWatch para o endpoint do Client VPN.
  client-vpn-015:
    q: Uma empresa quer que um único endpoint do AWS Client VPN autentique usuários por meio de dois provedores de identidade SAML separados. O endpoint oferece suporte a isso?
    a: Não. Um endpoint do Client VPN oferece suporte a apenas um provedor de identidade SAML.
  client-vpn-016:
    q: Um endpoint do AWS Client VPN deve autenticar usuários existentes do Active Directory com um segundo fator. Qual integração de diretório oferece suporte a isso?
    a: AWS Managed Microsoft AD ou AD Connector com MFA de diretório habilitado. Os usuários informam nome de usuário, senha e código MFA ao se conectar.
  client-vpn-017:
    q: Um endpoint do AWS Client VPN está associado a uma sub-rede da VPC. Como o tráfego dos clientes VPN conectados entra na VPC?
    a: Por meio de interfaces de rede do Client VPN criadas na sub-rede associada.
  client-vpn-018:
    q: Como você deve configurar sub-redes de destino para um endpoint do AWS Client VPN baseado em sub-rede a fim de oferecer redundância?
    a: Associe pelo menos duas sub-redes de destino na mesma VPC em Zonas de Disponibilidade diferentes.
  client-vpn-019:
    q: Um usuário pode se conectar a um endpoint do AWS Client VPN federado com SAML usando um cliente OpenVPN de terceiros?
    a: Não. A federação SAML possui uma restrição de compatibilidade de cliente; um cliente OpenVPN arbitrário não consegue se conectar a esse endpoint.
diagrams:
  client-vpn-subnet-path:
    title: Caminho de acesso remoto baseado em sub-rede
    nodes:
      client:
        label: Cliente remoto
      app:
        label: Recurso na VPC
    steps:
      - Autenticação TLS
      - Acesso autorizado e roteado
---
O AWS Client VPN oferece aos usuários individuais acesso criptografado a partir de seus dispositivos para a AWS e para recursos locais conectados. Ele usa um cliente baseado em OpenVPN e Transport Layer Security (TLS), o protocolo que criptografa a conexão. O Site-to-Site VPN conecta redes por meio do IPsec, um conjunto de protocolos de criptografia de rede.

### Como funciona

1. Crie um endpoint, o ponto de conexão para as sessões dos usuários, com um certificado de servidor no ACM na Região do endpoint. Escolha a autenticação de usuário via Active Directory ou SAML, um padrão de federação de identidade, ou a autenticação mútua por certificado, que verifica o certificado do cliente. Uma configuração combinada exige que ambas as verificações tenham sucesso.
2. Para uma configuração IPv4, escolha um CIDR de cliente sem sobreposição, o intervalo de endereços atribuído aos clientes conectados. Ele deve ser de `/22` a `/12` e não pode ser alterado após a criação.
3. Escolha uma associação de rede. Um endpoint baseado em sub-rede cria interfaces de rede do Client VPN em cada sub-rede associada para transportar o tráfego dos clientes para dentro da VPC. Um endpoint associado a um Transit Gateway conecta-se diretamente ao hub de rede; um único endpoint não pode misturar os dois tipos de associação.
4. Adicione rotas de destino e concessões de autorização. A autenticação identifica quem se conectou; a autorização decide quais redes de destino esse usuário pode acessar. As regras concedem acesso, usam o prefixo de rede correspondente mais específico e processam `0.0.0.0/0`, qualquer destino IPv4, por último.
5. Para acesso baseado em sub-rede, permita o tráfego no grupo de segurança (firewall virtual) do recurso de destino a partir do grupo de segurança da associação do Client VPN. Mantenha as mesmas rotas de destino em todas as associações de sub-rede.
6. Escolha o roteamento de tráfego. O túnel completo (full tunnel) é o padrão. O split tunnel envia pela VPN apenas o tráfego correspondente às rotas do endpoint. Os logs de conexão no CloudWatch Logs ajudam a diagnosticar falhas de acesso.

| Opção de autenticação | O que é verificado |
|---|---|
| Active Directory | Identidade do usuário via diretório |
| Federação SAML | Identidade do usuário via provedor externo |
| Autenticação mútua | Certificado do cliente |

Para endpoints baseados em sub-rede, use sub-redes na mesma VPC e em diferentes Zonas de Disponibilidade, locais isolados que oferecem tolerância a falhas. A AWS recomenda pelo menos duas para redundância. Cada sub-rede deve ser `/27` ou maior e manter pelo menos 20 endereços livres.

A conexão direta ao Transit Gateway preserva os IPs de origem dos clientes. Source network address translation (SNAT) significa substituir o endereço de origem de um pacote; essa associação não aplica SNAT. Portanto, as VPCs de destino precisam de rotas de retorno para o CIDR do cliente passando pelo Transit Gateway.

### Dicas para a prova

- Se a questão mencionar usuários remotos individuais em laptops, pense em Client VPN, pois ele cria sessões de cliente em vez de uma conexão IPsec rede a rede.
- Se a questão mencionar que os usuários se conectam, mas os recursos permanecem inacessíveis, pense em autorização, rotas e grupos de segurança, pois o login bem-sucedido por si só não abre o caminho de rede.
- Se a questão pedir para manter o tráfego comum de internet fora da VPN, pense em split tunnel com rotas para destinos privados, pois apenas as rotas correspondentes usam o túnel.
- Se a questão pedir acesso remoto direto a redes em um Transit Gateway, pense em Client VPN associado ao Transit Gateway, pois ele pode ser anexado diretamente sem uma VPC intermediária.

### Para lembrar

- A autenticação por diretório pode usar MFA habilitado para AWS Managed Microsoft AD ou AD Connector; os usuários fornecem suas credenciais e o código MFA ao se conectar.

- As métricas do CloudWatch informam conexões, falhas de autenticação e volumes de tráfego.
- Cada endpoint oferece suporte a um provedor de identidade SAML.

- O acesso à internet por meio de uma sub-rede pública de destino exige uma rota padrão e autorização no endpoint, além de uma rota da sub-rede para um internet gateway e acesso de saída no grupo de segurança.
- As associações de endpoint e as conexões de cliente são cobradas por hora; transferência de dados e registro de logs opcional podem gerar cobranças adicionais.

- Transporte e porta padrão: UDP e 443. TCP e porta 1194 também são aceitos.
- O split tunnel é desabilitado por padrão. Atualizar as rotas do endpoint redefine todas as conexões dos clientes.
- CIDR IPv4 do cliente: `/22` a `/12`, fixo após a criação e sem sobreposição.
- Sub-rede de destino: `/27` ou maior, com pelo menos 20 endereços disponíveis.
- A autorização padrão exige concessões explícitas. O Client VPN Quickstart cria automaticamente uma concessão da VPC, rotas e associações.

> **Pegadinha:** O login por SAML ou diretório ainda exige um certificado de servidor. A autorização e o roteamento de rede são separados da autenticação.
