---
source: 2cf09b48babd
title: Interfaces virtuais e resiliência
facts:
  dx-vifs: Uma interface virtual privada alcança uma VPC, uma interface virtual pública alcança serviços públicos da AWS e uma interface virtual de trânsito alcança gateways de trânsito por meio de um Direct Connect gateway.
  dx-backup: Uma VPN IPsec de backup configurada pode fornecer conectividade à VPC caso uma conexão do Direct Connect falhe.
  dx-routes: Para prefixos de destino idênticos em um gateway privado virtual, as rotas BGP do Direct Connect têm prioridade sobre as rotas de Site-to-Site VPN, sujeitas à integridade do endpoint.
  maximum-resiliency: A resiliência máxima usa conexões separadas terminadas em dispositivos distintos em mais de um local do Direct Connect, protegendo contra falhas de dispositivo, conexão e de todo o local.
  redundant-links: A AWS recomenda uma segunda conexão do Direct Connect para redundância; sem um link de backup do Direct Connect ou uma VPN IPsec configurada, uma falha na conexão descarta o tráfego da VPC.
  predictable-path: O Direct Connect evita a internet pública no caminho até os recursos da AWS, reduzindo a exposição a gargalos e aumentos inesperados de latência.
  vif-vlan: Cada interface virtual usa sua própria tag VLAN 802.1Q na conexão e sua própria sessão BGP, permitindo que várias redes compartilhem um único link físico.
  vif-propagation: Com a propagação de rotas ativada, as rotas aprendidas por um gateway privado virtual são adicionadas automaticamente às tabelas de rotas da VPC.
  one-location: Duas conexões em dispositivos separados em um único local sobrevivem à falha de um dispositivo, mas não à perda do local, um modelo descrito pela AWS para desenvolvimento, teste e outras cargas de trabalho não críticas.
  provider-diversity: A AWS recomenda roteadores, switches e cabeamento separados, mais de um provedor de telecomunicações e circuitos de última milha em caminhos fisicamente diferentes.
cards:
  direct-connect-002:
    q: Quais tipos de interface virtual do AWS Direct Connect alcançam uma VPC, serviços públicos da AWS e gateways de trânsito?
    a: Uma interface privada alcança uma VPC, uma interface pública alcança serviços públicos da AWS e uma interface de trânsito alcança gateways de trânsito por meio de um Direct Connect gateway.
  direct-connect-006:
    q: Uma empresa precisa de um caminho de backup para sua VPC caso o AWS Direct Connect falhe. O que ela pode usar?
    a: Configurar uma Site-to-Site VPN IPsec de backup.
  direct-connect-007:
    q: Um gateway privado virtual recebe o mesmo prefixo de destino do AWS Direct Connect e da Site-to-Site VPN usando BGP. Qual rota tem preferência?
    a: A rota do Direct Connect tem preferência para prefixos correspondentes.
  direct-connect-013:
    q: Cargas de trabalho críticas precisam que o Direct Connect sobreviva à falha de um dispositivo e à perda de um local inteiro. Qual modelo se aplica?
    a: "Resiliência máxima: conexões separadas em dispositivos distintos em pelo menos dois locais."
  direct-connect-019:
    q: Um link do AWS Direct Connect é o único caminho de um data center até uma VPC. O que o arquiteto deve adicionar para manter a conectividade se o link falhar?
    a: Uma segunda conexão do Direct Connect ou uma VPN IPsec de backup configurada. Sem um caminho de backup, o tráfego da VPC é descartado.
  direct-connect-020:
    q: Uma empresa precisa de um caminho de rede para a AWS com menor exposição a gargalos da internet pública e aumentos inesperados de latência. Qual serviço de conectividade se aplica?
    a: AWS Direct Connect. Seu caminho até os recursos da AWS contorna a internet pública.
  direct-connect-071:
    q: Duas conexões do Direct Connect terminam em dispositivos separados da AWS em um único local. Isso é suficiente para uma carga de trabalho crítica?
    a: |-
      Não. O local ainda é um ponto único de falha.
      Use conexões em pelo menos dois locais.
  direct-connect-072:
    q: Dois circuitos do Direct Connect vêm de locais diferentes, mas um único rompimento de fibra derruba ambos. O que faltou no projeto?
    a: "**Caminhos de última milha fisicamente diferentes** e, idealmente, mais de um provedor de telecomunicações."
  direct-connect-073:
    q: Como uma única conexão do Direct Connect mantém separado o tráfego de várias interfaces virtuais?
    a: Cada interface tem sua própria tag **802.1Q VLAN** e sua própria sessão BGP.
---
Os designs do AWS Direct Connect usam interfaces virtuais para alcançar diferentes destinos na AWS e caminhos de backup para manter a conectividade quando uma conexão falha.

### Como funciona

1. Escolha uma interface virtual conforme o destino: privada para uma virtual private cloud (VPC), pública para serviços públicos da AWS ou de trânsito para gateways de trânsito por meio de um Direct Connect gateway.
2. Forneça uma segunda conexão do Direct Connect ou configure uma VPN IPsec de backup para manter a conectividade da VPC caso a conexão principal falhe. Sem nenhum dos backups, a falha descarta o tráfego da VPC.
3. Para prefixos de destino correspondentes em um gateway privado virtual, as rotas aprendidas via Border Gateway Protocol (BGP) do Direct Connect têm prioridade sobre as rotas de Site-to-Site VPN, sujeitas à integridade do endpoint.
4. Ative a propagação de rotas para que as tabelas de rotas da VPC recebam as rotas aprendidas por um gateway privado virtual.
5. Para resiliência máxima, use conexões separadas em dispositivos distintos em mais de um local do Direct Connect. Isso protege contra falhas de dispositivo, conexão e de todo o local.
6. Verifique a parte que a AWS não controla: roteadores separados em sua instalação, mais de um provedor e caminhos físicos diferentes para os circuitos.

### Dicas para a prova

- Se a questão mencionar alcançar serviços públicos da AWS, pense em interface virtual pública, pois cada tipo de interface alcança um destino diferente.
- Se a questão mencionar fornecer um caminho de backup para uma VPC, pense em uma VPN IPsec configurada, pois ela pode fornecer conectividade caso o Direct Connect falhe.
- Se a questão mencionar que um único rompimento derrubou ambos os circuitos, pense em provedores e caminhos físicos diversos, pois duas portas não formam duas rotas até o prédio.
- Se a questão mencionar sobreviver à perda de um local do Direct Connect, pense em resiliência máxima, pois ela usa conexões separadas em vários locais.

### Para lembrar

- Interface privada: VPC. Interface pública: serviços públicos da AWS. Interface de trânsito: gateways de trânsito por meio de um Direct Connect gateway.
- Cada interface: uma tag VLAN e sua própria sessão BGP.
- A resiliência máxima usa mais de um local e dispositivos separados.
- Dois dispositivos em um local: desenvolvimento, teste e cargas de trabalho não críticas.
- Uma segunda conexão ou VPN configurada fornece um caminho de backup.
- Contornar a internet pública reduz a exposição a gargalos e aumentos inesperados de latência.

> **Pegadinha:** Uma VPN de backup não assume prioridade automaticamente sobre o Direct Connect. Em um gateway privado virtual, as rotas BGP do Direct Connect têm preferência para prefixos correspondentes, sujeitas à integridade do endpoint.
