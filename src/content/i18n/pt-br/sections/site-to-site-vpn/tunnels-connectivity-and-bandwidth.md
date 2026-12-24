---
source: 527831b82752
title: Túneis, conectividade e largura de banda
facts:
  vpc: Uma VPC é uma rede virtual isolada logicamente na AWS.
  target-gateways: Cada gateway privado virtual atende a uma única VPC; um Transit Gateway conecta múltiplas VPCs e redes on-premises.
  two-tunnels: Cada conexão Site-to-Site VPN possui dois túneis criptografados que transportam tráfego nas duas direções; a AWS normalmente prefere um para tráfego de saída e pode fazer failover para o outro.
  tunnel-zones: Cada túnel termina em uma Zona de Disponibilidade diferente.
  routing: Configure o dispositivo de gateway de cliente e as tabelas de rotas da VPC para direcionar o tráfego destinado à rede remota para o gateway da AWS.
  bandwidth: Por padrão, cada túnel padrão suporta até 1,25 Gbps. Cada Large Bandwidth Tunnel suporta até 5 Gbps.
  large-restrictions: Large Bandwidth Tunnels exigem um Transit Gateway ou Cloud WAN, ambos os túneis devem usar a mesma largura de banda e não há suporte para VPN acelerada.
  large-fixed-ip: Large Bandwidth Tunnels exigem um gateway de cliente com endereço IP fixo.
  private-ip-dx: O Private IP Site-to-Site VPN pode criptografar o tráfego do Direct Connect sem endereços IP públicos.
  dx-encryption: O Direct Connect não criptografa o tráfego em trânsito por padrão.
  route-propagation: Com um gateway privado virtual, habilite a propagação de rotas nas tabelas de rotas das sub-redes para que os prefixos estáticos da VPN ou as rotas BGP apareçam lá quando a conexão estiver ativa.
  tunnel-auth: Os endpoints de túnel do Site-to-Site VPN se autenticam com uma chave pré-compartilhada (padrão) ou com certificados.
  vpn-pricing: O AWS Site-to-Site VPN cobra por cada hora de conexão provisionada, com horas parciais faturadas como horas cheias, além das cobranças padrão de transferência de dados.
  certificate-no-ip: Uma Site-to-Site VPN pública que usa um certificado privado da AWS Private CA não exige um endereço IP de gateway de cliente.
  cgw-static-ip: Quando especificado, o endereço IP do gateway de cliente do Site-to-Site VPN deve ser estático.
  secure-connection: O Site-to-Site VPN conecta uma rede on-premises a VPCs usando IPsec.
  aws-tunnel-initiation: As ações de inicialização e detecção de par inativo (DPD) do Site-to-Site VPN podem ser configuradas para que a AWS inicie ou reinicie a negociação IKE.
  aws-initiation-ikev2: A inicialização de túnel do Site-to-Site VPN iniciada pela AWS suporta apenas IKEv2.
  static-remote-prefixes: Para AWS Site-to-Site VPN sem anúncios de rotas BGP, selecione roteamento estático e insira os prefixos IP da rede remota na conexão VPN.
  vpn-tunnel-state-metric: A métrica TunnelState do CloudWatch reporta 1 quando um túnel Site-to-Site VPN está ativo e 0 quando está inativo.
  vpn-tunnel-logs: Os logs de túnel do Site-to-Site VPN no CloudWatch Logs registram falhas de negociação IKE Fase 1 e IPsec Fase 2, tempos limite de detecção de par inativo (DPD) e eventos de sessão BGP.
  vpn-bgp-limits: Um gateway de cliente pode anunciar no máximo 100 rotas dinâmicas para uma VPN em um gateway privado virtual, ou 1.000 para uma VPN em um Transit Gateway.
  vpn-bgp-prefix-violation: A AWS encerra uma sessão BGP do Site-to-Site VPN quando o par excede seu limite de prefixos.
  vpn-tunnel-dimension: As métricas do Site-to-Site VPN no CloudWatch podem ser filtradas por VpnId para a conexão ou por TunnelIpAddress para um único túnel.
  vpn-encrypts-tunnel: A criptografia do Site-to-Site VPN cobre o túnel, o link criptografado entre a rede do cliente e a AWS; ela usa IPsec.
cards:
  site-to-site-vpn-001:
    q: Quais são as opções de túnel e largura de banda para o AWS Site-to-Site VPN?
    a: Cada conexão possui dois túneis criptografados. Por padrão, cada túnel padrão suporta até 1,25 Gbps. No Transit Gateway ou Cloud WAN, cada Large Bandwidth Tunnel suporta até 5 Gbps.
  site-to-site-vpn-004:
    q: Uma empresa precisa de tráfego criptografado no Direct Connect sem endereços IP públicos. Qual opção de VPN se aplica?
    a: Private IP Site-to-Site VPN sobre Direct Connect.
  site-to-site-vpn-009:
    q: Uma equipe presume que o Direct Connect criptografa o tráfego por padrão. O que ela deve saber antes de usar o Site-to-Site VPN?
    a: Por padrão, o tráfego do Direct Connect não é criptografado. O Private IP Site-to-Site VPN pode criptografá-lo sem endereços IP públicos.
  site-to-site-vpn-016:
    q: Uma conexão Site-to-Site VPN está ativa, mas as instâncias não conseguem alcançar hosts on-premises. A VPC usa um gateway privado virtual. O que costuma estar faltando?
    a: Propagação de rotas (ou rotas estáticas) nas tabelas de rotas das sub-redes apontando para o gateway privado virtual.
  site-to-site-vpn-019:
    q: Quanto custa uma conexão AWS Site-to-Site VPN enquanto está provisionada, mas ociosa?
    a: A cobrança por hora de conexão continua sendo aplicada; as cobranças de transferência de dados são adicionadas apenas para o tráfego enviado.
  site-to-site-vpn-021:
    q: Uma empresa precisa criptografar o tráfego entre sua rede on-premises e uma VPC na AWS. Qual opção de conexão se aplica?
    a: Use o AWS Site-to-Site VPN. Ele conecta as redes usando IPsec.
  site-to-site-vpn-022:
    q: Um projeto de Site-to-Site VPN exige que a AWS inicie a negociação do túnel e a reinicie após uma falha, em vez de aguardar o dispositivo on-premises. O que é necessário?
    a: Defina as opções de túnel para que a AWS inicie e reinicie a negociação IKE. Isso funciona apenas com IKEv2, portanto o dispositivo on-premises deve suportar IKEv2.
  site-to-site-vpn-023:
    q: Como o AWS Site-to-Site VPN posiciona os endpoints de seus dois túneis para garantir disponibilidade?
    a: Cada túnel termina em uma Zona de Disponibilidade diferente.
  site-to-site-vpn-024:
    q: Os dois túneis de um AWS Site-to-Site VPN são atribuídos a uma direção cada?
    a: Não. Ambos os túneis transportam tráfego em qualquer direção. A AWS normalmente prefere um para tráfego de saída e pode fazer failover para o outro.
  site-to-site-vpn-027:
    q: Um dispositivo de gateway de cliente do AWS Site-to-Site VPN não consegue anunciar rotas com BGP. Como a conexão VPN deve aprender os prefixos da rede remota?
    a: Selecione roteamento estático e insira os prefixos IP da rede remota na conexão VPN. Configure também as rotas do dispositivo e da VPC para o caminho do tráfego.
  site-to-site-vpn-028:
    q: Um túnel Site-to-Site VPN cai inesperadamente. Qual métrica do CloudWatch gera alerta sobre o status do túnel e onde o operador pode inspecionar detalhes de falhas de IKE, IPsec, DPD e BGP?
    a: Crie um alerta na métrica `TunnelState` do CloudWatch (`0` significa inativo, `1` significa ativo) e inspecione os logs de túnel da VPN no CloudWatch Logs para erros de IKE, IPsec, detecção de par inativo (DPD) e BGP.
  site-to-site-vpn-030:
    q: A sessão BGP de um túnel Site-to-Site VPN com roteamento dinâmico cai de Established para Idle depois que o roteador on-premises anuncia prefixos adicionais. Qual limite provavelmente foi excedido?
    a: "A cota de anúncio de rotas BGP: **100 rotas** em um gateway privado virtual ou **1.000 rotas** em um Transit Gateway. Sumarize as rotas para permanecer dentro do limite."
  site-to-site-vpn-047:
    q: Um túnel de uma conexão AWS Site-to-Site VPN cai enquanto o outro continua funcionando. Como o CloudWatch pode gerar um alarme para esse túnel?
    a: Crie um alarme em `TunnelState` com a dimensão `TunnelIpAddress` do túnel.
  site-to-site-vpn-048:
    q: O tráfego entre um escritório e uma VPC usa o AWS Site-to-Site VPN. Isso também fornece HTTPS para a aplicação do cliente até o servidor?
    a: |-
      Não. O IPsec protege apenas o tráfego dentro do túnel.
      Para TLS do cliente até o servidor, configure um certificado e HTTPS na aplicação ou em seu balanceador de carga.
diagrams:
  vpn-two-tunnels:
    title: Dois túneis VPN
    nodes:
      customer:
        label: Dispositivo do cliente
      tunnel1:
        label: Túnel 1
      tunnel2:
        label: Túnel 2
      aws:
        label: Transit Gateway
    steps:
      - Configure o primeiro túnel criptografado.
      - O primeiro túnel alcança o gateway da AWS.
      - Configure o segundo túnel criptografado para redundância.
      - O segundo túnel alcança o gateway da AWS em outra Zona de Disponibilidade.
---
As conexões Site-to-Site VPN usam dois túneis criptografados para disponibilidade. Uma virtual private cloud (VPC) é uma rede virtual isolada na AWS.

### Como funciona

1. Selecione um endpoint da AWS: um gateway privado virtual para uma VPC ou um Transit Gateway para múltiplas VPCs e redes on-premises.
2. Configure o dispositivo de gateway de cliente. A conexão possui dois túneis que terminam em Zonas de Disponibilidade diferentes. Ambos os túneis transportam tráfego nas duas direções; a AWS normalmente prefere um para tráfego de saída e pode fazer failover para o outro.
3. Configure o dispositivo de gateway de cliente e as tabelas de rotas da VPC para o caminho do tráfego. Quando o dispositivo não suportar anúncios de rotas Border Gateway Protocol (BGP), selecione roteamento estático e insira os prefixos da rede remota na conexão VPN.
4. Com Internet Key Exchange versão 2 (IKEv2), a AWS pode iniciar a inicialização do túnel. Configure a ação de tempo limite de detecção de par inativo (DPD) caso a AWS deva reiniciar a negociação depois que um par parar de responder.
5. Monitore a integridade do túnel com a métrica `TunnelState` do CloudWatch (`1` ativo, `0` inativo) e os logs de túnel da VPN no CloudWatch Logs. Esses logs registram falhas de negociação IKE Fase 1 e IPsec Fase 2, tempos limite de DPD e eventos de sessão BGP. A AWS encerra uma sessão BGP quando o par excede seu limite de prefixos: 100 rotas para um gateway privado virtual ou 1.000 para um Transit Gateway.

### Dicas para a prova

- Se a questão mencionar que a AWS deve ativar o túnel VPN, pense em inicialização iniciada pela AWS com IKEv2, pois essa opção de inicialização exige IKEv2.
- Se a questão mencionar que um gateway de cliente de Site-to-Site VPN pública usa um certificado privado, pense que o endereço IP é opcional, pois essa configuração de certificado não exige um.
- Se a questão mencionar criptografar o tráfego do Direct Connect sem endereços públicos, pense em Private IP Site-to-Site VPN, pois ela criptografa o tráfego sobre o Direct Connect.
- Se a questão mencionar que uma VPN está ativa, mas as instâncias da VPC não conseguem alcançar a rede remota, pense em tabelas de rotas das sub-redes, pois a propagação de rotas pode adicionar rotas de VPN para um gateway privado virtual.
- Se a questão perguntar sobre largura de banda do túnel, pense em túneis padrão ou Large Bandwidth Tunnels, pois seus limites por túnel diferem.
- Se a questão mencionar que um túnel Site-to-Site VPN cai, pense em `TunnelState` e nos logs de túnel da VPN no CloudWatch Logs, pois eles reportam o status do túnel, falhas de negociação, tempos limite de DPD e eventos de sessão BGP.

### Para lembrar

- Cada túnel é bidirecional; o par não é dividido em caminhos apenas de envio e apenas de recebimento.
- As ações de inicialização e de tempo limite de DPD controlam a inicialização e o reinício do túnel.
- Por padrão, cada túnel padrão suporta até 1,25 Gbps. Cada Large Bandwidth Tunnel suporta até 5 Gbps.
- Ambos os túneis devem usar a mesma configuração de largura de banda. Large Bandwidth Tunnels exigem Transit Gateway ou Cloud WAN e um endereço IP fixo no gateway de cliente.
- Large Bandwidth Tunnels não suportam VPN acelerada.
- Por padrão, o tráfego do Direct Connect não é criptografado.
- Precificação: por hora de conexão (horas parciais são arredondadas para cima) mais transferência de dados.
- `TunnelState`: `1` = ativo, `0` = inativo. Limite de rotas BGP: 100 (gateway privado virtual) ou 1.000 (Transit Gateway).
- Dimensão `TunnelIpAddress`: métricas de um único túnel.

> **Pegadinha:** Um gateway privado virtual não pode usar Large Bandwidth Tunnels. Use o Transit Gateway ou o Cloud WAN para essa opção.
