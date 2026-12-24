---
source: 59b5c7b26333
title: Regras stateful, de domínio e Suricata
facts:
  engine-order: O Network Firewall avalia primeiro as regras stateless e só envia os pacotes para a inspeção stateful quando a ação stateless os encaminha.
  stateless-actions: A ação stateless Pass permite o pacote e encerra a inspeção; Drop bloqueia o pacote; Forward to stateful rules o envia para a inspeção stateful.
  stateless-default: Pacotes que não correspondem a nenhuma regra stateless usam a ação padrão stateless configurada; pacotes completos e fragmentos UDP têm configurações padrão separadas.
  stateful-context: O mecanismo stateful inspeciona os pacotes no contexto do fluxo de tráfego e oferece suporte a regras compatíveis com Suricata para prevenção de intrusões.
  suricata-rules: Strings de regra compatíveis com Suricata definem condições de correspondência de tráfego e ações para o mecanismo stateful.
  domain-fields: Regras de domínio TLS_SNI correspondem ao hostname no handshake TLS; regras HTTP_HOST correspondem ao cabeçalho HTTP Host.
  domain-allow: Na ordem de ação padrão (default action order), uma lista de domínios Allow usando HTTP_HOST ou TLS_SNI bloqueia domínios não correspondentes para o protocolo selecionado; na ordem estrita (strict order), essa negação implícita não se aplica.
  domain-vs-payload: A filtragem de domínios baseada em HTTP Host ou TLS SNI não descriptografa payloads criptografados por si só; a inspeção TLS usa uma configuração de inspeção TLS separada.
  requested-host: As regras de domínio HTTP Host e TLS SNI do Network Firewall correspondem ao hostname solicitado pelo cliente.
  https-url-filter: A filtragem por categoria de URL do Network Firewall exige inspeção TLS para avaliar caminhos de URL HTTPS.
  rule-group-management: As políticas do AWS Network Firewall podem incluir grupos de regras reutilizáveis mantidos por você e grupos de regras gerenciados pela AWS.
  stateless-match-fields: As regras stateless do Network Firewall inspecionam os endereços IP de origem e destino, as portas de origem e destino e o protocolo de um pacote sem usar o contexto da conexão.
  stateless-priority: O Network Firewall processa grupos de regras stateless em ordem numérica crescente de prioridade na política e processa as regras dentro de cada grupo em ordem numérica crescente de prioridade da regra.
cards:
  network-firewall-003:
    q: O tráfego HTTP e HTTPS de saída de sub-redes privadas deve usar apenas domínios aprovados. Quais regras do AWS Network Firewall atendem a isso?
    a: Use regras stateful de lista de domínios com HTTP_HOST e TLS_SNI, roteie o tráfego pelos endpoints e encaminhe-o da inspeção stateless para a stateful. Considere o comportamento de Allow de domínio da ordem de regras escolhida.
  network-firewall-007:
    q: O AWS Network Firewall tem uma regra stateless Pass e uma regra stateful de negação de domínio. Por que o tráfego correspondente pode contornar o bloqueio de domínio?
    a: A ação stateless Pass encerra a inspeção. Use Forward to stateful rules para o tráfego que precisa chegar à regra stateful de domínio.
  network-firewall-011:
    q: Uma regra de domínio TLS_SNI do AWS Network Firewall descriptografa corpos de requisições HTTPS?
    a: Não. Ela corresponde ao hostname no handshake TLS. A descriptografia do payload exige uma configuração de inspeção TLS separada.
  network-firewall-014:
    q: A qual hostname as regras de domínio HTTP Host e TLS SNI do AWS Network Firewall correspondem?
    a: Ao hostname solicitado pelo cliente.
  network-firewall-016:
    q: Do que o AWS Network Firewall precisa para aplicar filtragem por categoria de URL a caminhos HTTPS?
    a: Inspeção TLS e uma regra de filtragem por categoria de URL.
  network-firewall-018:
    q: Uma equipe que está configurando uma política do AWS Network Firewall deseja usar suas próprias regras de tráfego e regras mantidas pela AWS. Quais recursos ela deve referenciar?
    a: Grupos de regras mantidos pelo cliente e grupos de regras gerenciados pela AWS (AWS managed rule groups). Um grupo de regras é um conjunto reutilizável de critérios de inspeção de tráfego.
  network-firewall-019:
    q: Uma regra do AWS Network Firewall deve corresponder ao protocolo, aos endereços IP e às portas de um pacote sem rastrear sua conexão. Qual tipo de regra se aplica?
    a: Uma regra stateless que corresponde ao protocolo além dos endereços e portas em ambos os lados da conexão.
  network-firewall-020:
    q: Duas regras stateless em um grupo de regras do AWS Network Firewall podem corresponder a um pacote. Como o firewall decide qual regra avaliar primeiro?
    a: A regra com a menor prioridade numérica é executada primeiro. Os grupos de regras stateless também são executados da menor para a maior prioridade na política.
diagrams:
  network-firewall-engine-order:
    title: Decisões stateless controlam o acesso à inspeção stateful
    nodes:
      packet:
        label: Pacote
      stateless:
        label: Mecanismo stateless
      destination:
        label: Destino
      stateful:
        label: Mecanismo stateful
      blocked:
        label: Bloqueado
    edges:
      packet>stateless: inspecionar
      stateless>destination: Pass
      stateless>blocked: Drop
      stateless>stateful: Forward
      stateful>destination: permitir
---
O AWS Network Firewall primeiro verifica os pacotes de forma independente e depois pode inspecioná-los como parte de uma conexão. Stateless significa que cada pacote é avaliado isoladamente. Stateful significa que a inspeção usa o fluxo de tráfego. Suricata é a linguagem de regras compatível com o mecanismo stateful de prevenção de intrusões.

### Como funciona

1. Adicione grupos de regras mantidos pelo cliente ou gerenciados pela AWS à política do firewall. Avalie os grupos stateless e suas regras da menor para a maior prioridade numérica. As regras stateless verificam endereços IP de origem e destino, portas de origem e destino e protocolo. Sua ação permite, descarta ou encaminha o pacote para a inspeção stateful. Se nenhuma corresponder, aplique a ação padrão stateless configurada.
2. Encaminhe o tráfego que precisa de inspeção de domínio ou Suricata para o mecanismo stateful. A ação stateless Pass ignora esse mecanismo.
3. Escolha listas de domínios para correspondência de hostname ou strings de regra Suricata para condições explícitas de tráfego. HTTP_HOST lê o cabeçalho HTTP Host; TLS_SNI lê o Server Name Indication, o hostname enviado em um handshake TLS.

| Ação stateless | Resultado |
|---|---|
| Pass | Permite o pacote e encerra a inspeção |
| Drop | Bloqueia o pacote e encerra a inspeção |
| Forward to stateful rules | Envia o pacote para inspeção de fluxo |

### Dicas para a prova

- Se a questão mencionar filtrar caminhos de URL HTTPS, pense em inspeção TLS e regras de categoria de URL, pois URLs criptografadas não podem ser avaliadas sem inspeção TLS.
- Se a questão mencionar corresponder ao hostname solicitado por um cliente, pense em regras de domínio HTTP Host ou TLS SNI, pois esses campos identificam o hostname solicitado.
- Se a questão mencionar que uma negação stateful está sendo contornada por uma permissão stateless, pense em alterar Pass para Forward to stateful rules, pois Pass encerra a inspeção.

### Para lembrar

- Prioridades numéricas stateless menores são executadas primeiro, tanto entre grupos quanto dentro de um grupo.
- Os grupos de regras são reutilizáveis e podem ser mantidos por você ou pela AWS.
- O tráfego stateless sem correspondência usa os padrões configurados; pacotes completos e fragmentos UDP têm configurações separadas.
- A inspeção de hostname via TLS SNI não descriptografa payloads HTTPS por si só.

> **Pegadinha:** Uma regra stateful não consegue inspecionar um pacote já permitido pela ação stateless Pass. O pacote precisa ser encaminhado para o mecanismo stateful.
