---
source: f5de05429828
title: Conexões, LAGs e gateways
facts:
  dedicated: Uma conexão dedicada do Direct Connect é uma conexão Ethernet física para um único cliente, solicitada à AWS, de 1, 10, 100 ou 400 Gbps.
  hosted: Uma conexão hospedada do Direct Connect é provisionada por um Direct Connect Partner em seu nome, com velocidades de 50 Mbps até 25 Gbps.
  lag: Um link aggregation group (LAG) usa LACP para combinar várias conexões do Direct Connect em um único local em uma conexão lógica com maior largura de banda.
  dxgw-global: Um Direct Connect gateway é um recurso disponível globalmente que permite que uma conexão do Direct Connect alcance VPCs em qualquer Região (exceto Regiões da China) por meio de virtual private gateways ou transit gateways.
  dxgw-no-transit: Um Direct Connect gateway não permite que suas associações de gateway enviem tráfego entre si, portanto não roteia tráfego VPC a VPC entre virtual private gateways anexados.
  connection-costs: A cobrança do Direct Connect combina o tempo de porta provisionada com os dados enviados para fora da AWS; a capacidade selecionada da conexão afeta o preço da porta, e uma porta provisionada ociosa ainda gera cobranças.
  partner-extension: Um Direct Connect Partner pode fornecer a extensão de rede de um escritório ou data center até um local do Direct Connect.
  macsec-link: O MACsec criptografa o link entre o roteador do cliente e a AWS em um local do Direct Connect compatível.
  private-ip-vpn: Uma Site-to-Site VPN de IP privado usa IPsec sobre o Direct Connect sem endereços IP públicos.
  lag-members: Os membros de um LAG são conexões dedicadas da mesma velocidade no mesmo dispositivo da AWS, no máximo quatro abaixo de 100 Gbps ou duas em 100 ou 400 Gbps, e todas trafegam dados ao mesmo tempo.
  lag-min: Um LAG possui um número mínimo de conexões operacionais, 0 por padrão; abaixo desse valor, todo o LAG fica inativo, protegendo os links restantes contra sobrecarga.
cards:
  direct-connect-026:
    q: Como uma empresa pode usar IPsec sobre o AWS Direct Connect sem endereços IP públicos?
    a: Use uma Site-to-Site VPN de IP privado sobre o Direct Connect.
  direct-connect-009:
    q: Uma empresa precisa de um link Direct Connect de 200 Mbps. Ela pode solicitar uma conexão dedicada da AWS nessa velocidade?
    a: Não. Conexões dedicadas são de 1, 10, 100 ou 400 Gbps; velocidades abaixo de 1 Gbps são fornecidas como conexões hospedadas por um Direct Connect Partner.
  direct-connect-010:
    q: Duas conexões Direct Connect de 10 Gbps no mesmo local devem atuar como um único link de 20 Gbps. Qual recurso atende a isso?
    a: Um link aggregation group (LAG).
  direct-connect-011:
    q: Um data center com uma conexão Direct Connect em us-east-1 precisa alcançar VPCs em us-east-1 e eu-west-1. O que as conecta?
    a: Um **Direct Connect gateway** (global) com os virtual private gateways ou transit gateways das VPCs associados.
  direct-connect-012:
    q: Duas VPCs em Regiões diferentes estão associadas ao mesmo Direct Connect gateway. Elas podem enviar tráfego entre si por meio dele?
    a: Não. Um Direct Connect gateway não roteia entre suas associações; use VPC peering ou transit gateway peering para tráfego VPC a VPC.
  direct-connect-017:
    q: Uma empresa deixa uma porta do AWS Direct Connect provisionada durante um mês sem tráfego. A cobrança da porta é interrompida?
    a: Não. O tempo de porta provisionada é cobrado mesmo quando ocioso. A transferência de dados de saída é uma cobrança separada.
  direct-connect-018:
    q: Uma empresa quer o AWS Direct Connect, mas seu data center fica fora de um local do Direct Connect. Quem pode estender a rede até esse local?
    a: Um Direct Connect Partner pode estender a rede da empresa até o local.
  direct-connect-021:
    q: Um link aggregation group (LAG) pode combinar conexões do AWS Direct Connect entre dois locais diferentes do Direct Connect?
    a: Não. Um LAG usa LACP para combinar múltiplas conexões do Direct Connect em um único local em uma única conexão lógica.
  direct-connect-067:
    q: Uma empresa cria um LAG do Direct Connect com quatro links e o considera altamente disponível. Qual falha ainda derruba tudo?
    a: |-
      A falha do dispositivo da AWS ou do local, pois todos os membros terminam no **mesmo dispositivo**.
      Um LAG adiciona largura de banda. Adicione conexões em outro local para obter resiliência.
  direct-connect-068:
    q: Um LAG do Direct Connect de quatro links perde três e o último link fica sobrecarregado. Qual configuração faz o tráfego sair do LAG antes?
    a: |-
      O **número mínimo de conexões operacionais**.
      Abaixo desse número, todo o LAG fica inativo, permitindo que o roteamento use outro caminho.
---
As escolhas do Direct Connect se resumem à velocidade, a quem provisiona o link e ao alcance da conexão.

### Como funciona

1. Solicite uma conexão dedicada à AWS (1, 10, 100 ou 400 Gbps) ou uma conexão hospedada a um Direct Connect Partner (50 Mbps a 25 Gbps). Um Partner pode estender a rede do escritório ou do data center até o local da conexão.
2. Agrupe várias conexões em um único local em um link aggregation group (LAG). Ele usa o Link Aggregation Control Protocol (LACP) para combiná-las em uma conexão lógica com maior largura de banda. Os membros têm a mesma velocidade, terminam no mesmo dispositivo da AWS e todos trafegam dados.
3. Use um Direct Connect gateway para alcançar VPCs por meio de virtual private gateways ou transit gateways em diferentes Regiões, exceto Regiões da China.

| Necessidade | Opção |
|---|---|
| Menos de 1 Gbps ou via Partner | Conexão hospedada |
| 1, 10, 100 ou 400 Gbps da AWS | Conexão dedicada |
| Mais largura de banda em um local | LAG |
| Um link para VPCs em várias Regiões | Direct Connect gateway |

Considere no orçamento o tempo de porta provisionada e a transferência de dados de saída da AWS. A capacidade da conexão afeta o preço da porta; manter uma porta provisionada gera cobranças mesmo sem tráfego.

### Dicas para a prova

- Se a questão mencionar criptografar o link do Direct Connect, pense em MACsec, pois ele protege o link até o local da AWS.
- Se a questão mencionar criptografar o tráfego sobre o Direct Connect sem endereços IP públicos, pense em Site-to-Site VPN de IP privado, pois ela usa IPsec sobre a conexão.

- Se a questão mencionar menos de 1 Gbps, pense em conexão hospedada, pois conexões dedicadas começam em 1 Gbps.
- Se a questão mencionar alcançar VPCs em várias Regiões usando uma conexão do Direct Connect, pense em Direct Connect gateway, pois ele é global e oferece suporte a associações de gateway entre Regiões, exceto Regiões da China.
- Se a questão mencionar sobreviver à perda de um dispositivo ou local, pense em conexões em outro local, pois todo membro de um LAG termina em um único dispositivo da AWS.
- Se a questão mencionar que VPCs anexadas precisam se comunicar entre si, pense na restrição de roteamento do Direct Connect gateway, pois ele não roteia entre suas associações de gateway.

### Para lembrar

- Dedicada: 1, 10, 100, 400 Gbps. Hospedada: 50 Mbps a 25 Gbps.
- LAG: mesmo local, mesmo dispositivo da AWS, mesma velocidade, LACP. Quatro links abaixo de 100 Gbps, dois em 100 ou 400 Gbps.
- Mínimo de links operacionais do LAG: 0 por padrão.
- O tempo de porta continua sendo cobrado enquanto uma conexão provisionada estiver ociosa.
- Direct Connect gateway: global, mas sem roteamento VPC a VPC.

> **Pegadinha:** Um Direct Connect gateway compartilhado não fornece roteamento VPC a VPC. Suas associações de gateway não podem enviar tráfego entre si por meio dele.
