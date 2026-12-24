---
source: 4cb1e5995bbf
title: Hub de rede híbrida com Direct Connect e Transit Gateway
facts:
  tgw-hub: O Transit Gateway é um hub de trânsito de rede que interconecta VPCs e redes on-premises por meio de anexos.
  dxgw-tgw: Uma conexão do Direct Connect alcança as VPCs e VPNs anexadas a um transit gateway por meio de uma interface virtual de trânsito para um Direct Connect gateway associado ao transit gateway.
  dx-no-encryption: O Direct Connect não criptografa o tráfego em trânsito por padrão.
  vpn-backup: Uma Site-to-Site VPN pode atuar como caminho de backup que mantém a conectividade da VPC se a conexão do Direct Connect falhar.
  dx-preferred: Para prefixos de destino idênticos em um gateway privado virtual, as rotas BGP aprendidas via Direct Connect têm preferência sobre as rotas da Site-to-Site VPN, sujeito à integridade do endpoint.
  tgw-route-tables: Cada anexo do transit gateway é associado a uma tabela de rotas do transit gateway, e os anexos podem propagar suas rotas para tabelas de rotas, controlando quais redes podem se comunicar.
  tgw-ram: O AWS RAM pode compartilhar um transit gateway com outras contas ou com toda a organização para que suas VPCs possam se anexar a ele.
  resolver-endpoints: Um endpoint de entrada do Route 53 Resolver permite que servidores DNS on-premises encaminhem consultas para uma VPC, e um endpoint de saída com regras de encaminhamento envia consultas da VPC para resolvers na rede on-premises.
  dx-max-resiliency: A resiliência máxima do Direct Connect usa conexões separadas terminando em dispositivos distintos em mais de uma localização do Direct Connect.
  encrypt-dx: Para criptografar o tráfego no Direct Connect, execute sobre ele uma Private IP Site-to-Site VPN, que usa IPsec sem endereços IP públicos.
  peer-nontransitive: "O emparelhamento não é transitivo: duas VPCs emparelhadas com a mesma VPC não ganham conectividade entre si por meio dela."
  rules-ram: As regras de encaminhamento do Resolver podem ser compartilhadas com contas por meio do AWS Resource Access Manager (RAM).
  phz-scope: Uma zona hospedada privada fornece registros para as VPCs associadas por meio do VPC Resolver.
cards:
  reference-architectures-021:
    q: Uma empresa com 30 VPCs em várias contas e um data center quer um único ponto para rotear entre todos eles em vez de uma malha de conexões de emparelhamento. Qual serviço atende?
    a: "**AWS Transit Gateway**, um hub ao qual se conectam anexos de VPC, VPN e Direct Connect gateway. Compartilhe-o entre contas com o AWS RAM."
  reference-architectures-022:
    q: Como uma conexão do Direct Connect alcança várias VPCs anexadas a um transit gateway?
    a: Crie uma **interface virtual de trânsito** para um **Direct Connect gateway** e associe esse gateway ao transit gateway.
  reference-architectures-023:
    q: Uma empresa quer um backup de baixo custo para sua única conexão do Direct Connect. O que atende e qual caminho transporta o tráfego enquanto ambos estão ativos?
    a: Uma **Site-to-Site VPN** como backup. Para prefixos idênticos, as rotas do Direct Connect têm preferência enquanto a conexão estiver íntegra.
  reference-architectures-024:
    q: VPCs de produção e desenvolvimento compartilham um transit gateway, e ambas precisam acessar a VPC de serviços compartilhados, mas nunca podem se comunicar entre si. Como fazer isso?
    a: "Use **tabelas de rotas do transit gateway separadas**: associe cada VPC a uma tabela que tenha rotas para os serviços compartilhados e para o ambiente on-premises, mas não para o outro ambiente."
  reference-architectures-025:
    q: Servidores em um data center precisam resolver nomes em uma zona hospedada privada do Route 53, e instâncias EC2 precisam resolver nomes corporativos. Qual configuração do Route 53 Resolver atende?
    a: Um **endpoint de entrada** para consultas vindas do ambiente on-premises e um **endpoint de saída** com regras de encaminhamento para consultas ao DNS corporativo.
  reference-architectures-026:
    q: Uma equipe de segurança assume que o tráfego pelo Direct Connect é criptografado. Ele é?
    a: Não. Por padrão, o tráfego no Direct Connect **não é criptografado**. Uma **Private IP Site-to-Site VPN** sobre a conexão adiciona criptografia IPsec sem endereços IP públicos.
  reference-architectures-081:
    q: A única conexão Direct Connect de uma empresa é um ponto único de falha para workloads críticos. O que garante resiliência máxima para o caminho privado?
    a: Conexões separadas terminando em **dispositivos distintos** em **mais de uma localização do Direct Connect**.
  reference-architectures-082:
    q: A VPC A está emparelhada com a VPC B, e a VPC B com a VPC C. Instâncias na VPC A conseguem alcançar a VPC C passando pela VPC B?
    a: Não. O emparelhamento **não é transitivo**. Emparelhe A com C diretamente ou anexe as três a um **transit gateway**.
  reference-architectures-083:
    q: Uma empresa usa regras de encaminhamento do Route 53 Resolver para o DNS corporativo em várias contas da AWS. Como ela pode compartilhar as regras com essas contas?
    a: Compartilhe as regras de encaminhamento do Resolver por meio do AWS Resource Access Manager (AWS RAM).
diagrams:
  hybrid-network-hub:
    title: Data center conectado a VPCs em várias contas por meio de um transit gateway
    nodes:
      router:
        label: Roteador do cliente
      dns:
        label: Servidores DNS
        sub: on-premises
        info: Encaminham consultas de nomes de zona privada da AWS para o endpoint de entrada do Resolver e respondem a consultas de nomes corporativos.
      dx1:
        sub: localização 1
        info: Privado, sem criptografia por padrão.
      dx2:
        sub: localização 2
        info: Uma conexão separada em um dispositivo distinto em uma segunda localização, para resiliência máxima.
      vpn:
        sub: caminho de backup
        info: IPsec pela internet. Rotas aprendidas via Direct Connect vencem enquanto ele estiver íntegro.
      dxgw:
        sub: VIF de trânsito
      ram:
        sub: compartilhar com contas
        info: Compartilha o transit gateway e as regras de encaminhamento do Resolver com as contas de workload.
      tgw:
        sub: tabelas de rotas
        info: Tabelas de rotas separadas mantêm produção e desenvolvimento isolados enquanto ambos alcançam serviços compartilhados e on-premises.
      prod:
        label: VPC de produção
        sub: anexo
      dev:
        label: VPC de desenvolvimento
        sub: anexo
      inbound:
        label: Endpoint de entrada
        sub: VPC compartilhada
        info: Recebe consultas de servidores DNS on-premises e responde usando o VPC Resolver.
      outbound:
        label: Endpoint de saída
        sub: regras de encaminhamento
        info: Envia consultas da VPC para domínios corporativos aos servidores DNS on-premises indicados em cada regra de encaminhamento.
      phz:
        label: Zona privada
    groups:
      - Data center corporativo
      - Localizações DX
      - Região
      - Conta de rede
      - Conta de produção
      - Conta de desenvolvimento
      - Conta de serviços compartilhados
    steps:
      - A conta de rede compartilha o transit gateway com as contas de workload por meio do AWS RAM, para que suas VPCs possam se anexar a ele.
      - Cada VPC se anexa ao transit gateway. Suas tabelas de rotas permitem que produção e desenvolvimento alcancem serviços compartilhados e o ambiente on-premises, mas não um ao outro.
      - "O data center alcança a AWS pelo Direct Connect: uma interface virtual de trânsito para um Direct Connect gateway associado ao transit gateway."
      - Uma segunda conexão em outra localização do Direct Connect remove o ponto único de falha no caminho privado.
      - Servidores DNS on-premises encaminham consultas de nomes de zona privada para o endpoint de entrada do Resolver, que responde a partir da zona hospedada privada.
      - Consultas da VPC para nomes corporativos correspondem a uma regra de encaminhamento, compartilhada com as contas via RAM, e saem pelo endpoint de saída até os servidores DNS on-premises.
      - Se o caminho do Direct Connect falhar, a Site-to-Site VPN para o transit gateway transporta o tráfego pela internet.
---
Questões híbridas descrevem um data center que precisa alcançar muitas VPCs de forma confiável e privada. A resposta comum é um hub: um transit gateway ao qual todas as VPCs se conectam, Direct Connect como caminho principal a partir do data center, uma VPN como backup e endpoints do Route 53 Resolver para resolução de nomes nos dois sentidos.

### Como funciona

1. Uma interface virtual de trânsito conecta o enlace do Direct Connect a um Direct Connect gateway, que é associado ao transit gateway.
2. Uma Site-to-Site VPN para o mesmo transit gateway fornece um caminho de backup; as rotas do Direct Connect vencem enquanto ele estiver íntegro.
3. VPCs de várias contas se anexam ao transit gateway, compartilhado via AWS RAM.
4. Tabelas de rotas do transit gateway definem quais anexos alcançam quais, por exemplo mantendo produção e desenvolvimento isolados.
5. Uma segunda conexão do Direct Connect em outra localização elimina o ponto único de falha no caminho privado.
6. Endpoints de entrada e saída do Resolver em uma VPC de serviços compartilhados conectam o DNS da VPC ao DNS corporativo. O AWS RAM compartilha as regras de encaminhamento com as contas de workload.

| Necessidade | Escolha |
|---|---|
| Muitas VPCs e on-premises em um domínio de roteamento | Hub com Transit Gateway |
| Caminho privado principal do data center | Direct Connect com VIF de trânsito e Direct Connect gateway |
| Caminho de backup barato | Site-to-Site VPN para o transit gateway |
| Isolar ambientes em um hub compartilhado | Tabelas de rotas do transit gateway separadas |
| DNS nos dois sentidos | Endpoints de entrada e saída do Resolver |
| Mesmas regras de encaminhamento em várias contas | Compartilhar regras do Resolver via AWS RAM |
| Resiliência máxima para o caminho privado | Conexões separadas em mais de uma localização do Direct Connect |
| Criptografar tráfego no Direct Connect | Private IP Site-to-Site VPN sobre a conexão |

### Dicas para a prova

- Se a questão mencionar muitas VPCs, várias contas e ambiente on-premises, pense em Transit Gateway compartilhado com AWS RAM, porque o emparelhamento não escala e não é transitivo.
- Se a questão mencionar Direct Connect até VPCs atrás de um transit gateway, pense em VIF de trânsito e Direct Connect gateway.
- Se a questão mencionar backup para Direct Connect a baixo custo, pense em Site-to-Site VPN.
- Se a questão mencionar que o Direct Connect precisa ser criptografado, pense em uma Private IP Site-to-Site VPN sobre ele, porque o Direct Connect não é criptografado por padrão.
- Se a questão mencionar servidores on-premises resolvendo nomes de zona hospedada privada, pense em um endpoint de entrada do Resolver.
- Se a questão mencionar instâncias EC2 resolvendo nomes corporativos, pense em um endpoint de saída com regras de encaminhamento.

### Para lembrar

- As rotas do Direct Connect têm preferência sobre as rotas de VPN para o mesmo prefixo.
- Resiliência máxima: conexões separadas que terminam em dispositivos diferentes, em duas ou mais localizações.
- São as tabelas de rotas, e não o transit gateway em si, que isolam os ambientes.
- O emparelhamento de VPCs não é transitivo.

> **Pegadinha:** Um backup de VPN protege contra a perda do enlace do Direct Connect, mas uma única conexão em uma única localização continua sendo um ponto único de falha para o caminho principal. Questões de resiliência exigem conexões em mais de uma localização.
