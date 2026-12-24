---
source: efd93ad58c63
title: Conectividade privada e criptografia
facts:
  dx-vpc: Uma VPC é uma rede virtual logicamente isolada na AWS.
  dx-no-default-encryption: O Direct Connect não criptografa o tráfego em trânsito por padrão.
  dx-vpn: Uma Site-to-Site VPN pode usar uma interface virtual pública do Direct Connect para alcançar seu endpoint público e estabelecer túneis IPsec até um virtual private gateway.
  dx-macsec-scope: O MACsec criptografa a conexão ponto a ponto entre o dispositivo de borda do cliente e o dispositivo do Direct Connect, e não todos os segmentos de rede de ponta a ponta.
  dx-macsec-support: O MACsec tem suporte em conexões dedicadas de 10, 100 e 400 Gbps em locais selecionados, mas não em conexões hospedadas.
  dx-modes: No MACsec, should_encrypt retorna para tráfego não criptografado se a negociação falhar; must_encrypt interrompe o tráfego se a criptografia não puder ser estabelecida.
  dx-mode-default: Novas conexões com MACsec habilitado usam should_encrypt por padrão.
  dx-bgp: O BGP troca informações de roteamento entre a AWS e endpoints remotos.
  dx-redundancy: A alta resiliência usa conexões Direct Connect separadas em múltiplos locais para proteger contra falhas de conectividade e de local.
  bgp-path-order: Em interfaces virtuais privadas e de trânsito, o Direct Connect seleciona rotas primeiro pelo prefixo mais longo, depois por comunidades BGP de preferência local, em seguida pelo tamanho do AS_PATH e, por fim, pelo MED; comunidades de preferência local são recomendadas para caminhos ativo/passivo.
  private-ip-vpn: A Private IP Site-to-Site VPN executa IPsec sobre o Direct Connect sem endereços IP públicos, criptografando o tráfego entre o ambiente local e a AWS.
  dx-vpn-consistency: Combinar Site-to-Site VPN com Direct Connect oferece menor latência e uma experiência de rede mais consistente do que uma conexão VPN pela internet.
  private-ip-path: Uma Private IP Site-to-Site VPN trafega por uma interface virtual de trânsito e um Direct Connect gateway, terminando em um transit gateway.
  macsec-keys: Para ativar o MACsec, você associa um par de chaves CKN/CAK a uma conexão dedicada ou a um LAG e configura o mesmo par no seu roteador.
  macsec-speed: O MACsec fornece confidencialidade, integridade e prova de origem para os quadros e, como o hardware faz a criptografia, opera na taxa de linha ou próximo dela, enquanto o IPsec geralmente entrega apenas uma fração da taxa de transferência do roteador.
cards:
  direct-connect-001:
    q: Uma empresa usa o AWS Direct Connect e exige criptografia em trânsito. Quais opções ela deve considerar?
    a: Usar uma VPN IPsec sobre o Direct Connect ou MACsec em uma conexão compatível. O MACsec protege o enlace ponto a ponto, não todos os segmentos da rede.
  direct-connect-003:
    q: Uma empresa deseja uma conexão criptografada para sua VPC via AWS Direct Connect usando um endpoint VPN público. O que ela deve configurar?
    a: Estabelecer túneis IPsec de Site-to-Site VPN sobre uma interface virtual pública do Direct Connect.
  direct-connect-004:
    q: Uma empresa precisa que seu enlace do AWS Direct Connect pare de transmitir tráfego se a negociação MACsec falhar. Qual modo ela deve usar?
    a: Usar must_encrypt. O modo padrão should_encrypt pode retornar para tráfego não criptografado.
  direct-connect-005:
    q: Uma conexão hospedada do AWS Direct Connect pode usar MACsec?
    a: Não. O MACsec não tem suporte em conexões hospedadas.
  direct-connect-008:
    q: Uma empresa habilita o MACsec em uma nova conexão do AWS Direct Connect e mantém o modo padrão. O que acontece se a negociação MACsec falhar?
    a: O tráfego continua fluindo sem criptografia, pois uma nova conexão MACsec inicia no modo should_encrypt.
  direct-connect-015:
    q: O AWS Direct Connect criptografa o tráfego em trânsito por padrão?
    a: Não. Adicione criptografia em trânsito, como uma VPN IPsec sobre a conexão ou MACsec em uma conexão compatível.
  direct-connect-016:
    q: Uma empresa regulada precisa de criptografia IPsec em seu enlace Direct Connect sem expor nenhum endereço IP público. Qual opção atende ao requisito?
    a: "**Private IP Site-to-Site VPN** sobre Direct Connect. Ela criptografa o tráfego sem endereços públicos de túnel."
  direct-connect-022:
    q: Uma empresa exige conectividade híbrida com criptografia IPsec, menor latência e experiência de rede mais consistente que VPNs pela internet. Qual arquitetura se encaixa?
    a: Executar AWS Site-to-Site VPN sobre AWS Direct Connect. O Direct Connect oferece transporte consistente e de baixa latência, enquanto o IPsec garante criptografia de ponta a ponta.
  direct-connect-074:
    q: Uma Private IP Site-to-Site VPN deve operar sobre o Direct Connect. Ela pode usar uma interface virtual privada e terminar em um virtual private gateway?
    a: Não. Ela usa uma **interface virtual de trânsito** com um Direct Connect gateway e termina em um **transit gateway**.
  direct-connect-075:
    q: Um enlace Direct Connect de 100 Gbps precisa ser criptografado próximo da velocidade total. Por que escolher MACsec em vez de túneis IPsec?
    a: |-
      O MACsec criptografa em hardware na **taxa de linha** ou próximo dela. O IPsec geralmente entrega apenas uma fração da taxa de transferência do roteador.
      O MACsec cobre apenas o enlace até o dispositivo da AWS.
diagrams:
  direct-connect-vpn-flow:
    title: VPN IPsec sobre Direct Connect
    nodes:
      customer:
        label: Roteador do cliente
      vpn:
        label: Endpoint VPN
    steps:
      - O cliente se conecta a um local do Direct Connect.
      - Uma interface virtual pública alcança o endpoint VPN para os túneis IPsec.
---
O tráfego pelo Direct Connect não é criptografado em trânsito por padrão.

### Como funciona

1. Se a criptografia for necessária, use túneis da Site-to-Site VPN (enlaces criptografados com IPsec) sobre uma interface virtual pública, ou MACsec (criptografia em nível de enlace) em uma conexão compatível. O IPsec criptografa entre os endpoints VPN; o MACsec criptografa o enlace entre o dispositivo do cliente e o dispositivo do Direct Connect.
2. Para criptografar o tráfego sem endereços IP públicos, use Private IP Site-to-Site VPN sobre Direct Connect. Isso requer uma interface virtual de trânsito, um Direct Connect gateway e um transit gateway. Para interfaces virtuais privadas ativa e passiva, use comunidades BGP (Border Gateway Protocol) de preferência local para influenciar a seleção de rotas.

### Dicas para a prova

- Se a questão mencionar que o tráfego deve permanecer criptografado quando a negociação MACsec falhar, pense em `must_encrypt`, pois `should_encrypt` pode retornar para texto simples.
- Se a questão mencionar IPsec sem endereços IP públicos, pense em Private IP Site-to-Site VPN sobre Direct Connect, pois ela criptografa o tráfego sem endereços públicos de túnel.
- Se a questão pedir preferência por uma interface privada como ativa e outra como passiva, pense em comunidades BGP de preferência local, pois a AWS as recomenda para caminhos ativo e passivo.
- Se a questão pedir conectividade híbrida criptografada com menor latência e desempenho mais consistente que VPN pela internet, pense em Site-to-Site VPN sobre Direct Connect, pois o Direct Connect evita a variabilidade da internet pública.

### Para lembrar

- O tráfego pelo Direct Connect não é criptografado por padrão.
- O MACsec oferece suporte a conexões dedicadas de 10, 100 e 400 Gbps em locais selecionados, não a conexões hospedadas.
- Novas conexões com MACsec habilitado usam `should_encrypt` por padrão.
- O MACsec usa um par de chaves CKN/CAK na conexão ou LAG e no seu roteador.
- O MACsec opera na taxa de linha ou próximo dela. O IPsec geralmente oferece menor taxa de transferência, mas cobre o caminho entre os endpoints VPN.

> **Pegadinha:** O MACsec não fornece criptografia de ponta a ponta entre múltiplos segmentos de rede. Use IPsec quando for necessária proteção entre os endpoints VPN.
