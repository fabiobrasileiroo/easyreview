---
source: 2d472c1c183b
title: Network Access Analyzer e Reachability Analyzer
facts:
  naa-purpose: O Network Access Analyzer identifica acessos de rede não intencionais aos seus recursos comparando os caminhos de rede com os requisitos de acesso definidos nos Network Access Scopes.
  naa-use-cases: O Network Access Analyzer pode verificar o isolamento entre redes e identificar recursos expostos por meio de internet gateways.
  naa-scope: Cada Network Access Scope precisa de uma condição de correspondência e pode incluir correspondências adicionais ou exclusões. Um caminho gera uma descoberta quando alguma correspondência o seleciona e nenhuma exclusão o remove.
  naa-static: O Network Access Analyzer realiza uma análise estática da configuração de rede usando raciocínio automatizado, portanto nenhum pacote é enviado.
  naa-firewalls: O Network Access Analyzer pode reportar caminhos que passam por firewalls de rede, mas não avalia suas regras; portanto, um caminho reportado pode, na prática, estar bloqueado pelo firewall.
  ra-purpose: O Reachability Analyzer testa a conectividade entre uma origem e um destino em suas VPCs. Ele mostra o caminho salto a salto ou o componente bloqueador, como um grupo de segurança, uma network ACL ou uma tabela de rotas.
  ra-static: O Reachability Analyzer constrói um modelo da configuração de rede e verifica a acessibilidade. Ele não envia pacotes e não analisa o plano de dados.
  inspector-reach: O Inspector reporta caminhos TCP ou UDP expostos para instâncias EC2 a partir das bordas da VPC, incluindo internet gateways, conexões de peering e VPNs.
cards:
  vpc-118:
    q: Uma equipe de segurança precisa verificar a segmentação entre produção e desenvolvimento e identificar caminhos não intencionais a partir de um internet gateway. Qual recurso da VPC e quais configurações de escopo se aplicam?
    a: Network Access Analyzer. Defina condições de correspondência no Network Access Scope para os caminhos indesejados e exclua as exceções aprovadas; as descobertas correspondem a uma condição sem serem removidas por exclusões.
  vpc-119:
    q: Uma aplicação não consegue se conectar ao seu banco de dados RDS na porta 3306. Qual ferramenta mostra qual grupo de segurança, network ACL ou rota está bloqueando o caminho?
    a: Reachability Analyzer. Ele informa o componente bloqueador para um caminho inacessível.
  vpc-120:
    q: O VPC Reachability Analyzer envia pacotes de teste entre a origem e o destino?
    a: Não. Ele modela a configuração e não envia pacotes nem analisa o plano de dados.
  vpc-121:
    q: Uma equipe de segurança deseja encontrar caminhos de rede da AWS que expõem recursos por meio de um internet gateway. Qual ferramenta pode ajudar?
    a: Use o Network Access Analyzer para identificar acessos não intencionais comparando os caminhos de rede com os requisitos de acesso definidos.
  vpc-122:
    q: Uma equipe de segurança precisa de descobertas de segurança para instâncias EC2 com portas expostas acessíveis por meio de um internet gateway ou VPC peering. Qual capacidade de serviço ela deve habilitar?
    a: A verificação de acessibilidade de rede do Amazon Inspector. Ela identifica caminhos TCP e UDP expostos das bordas da VPC até as instâncias EC2.
---
Dois analisadores avaliam a configuração da VPC sem enviar tráfego. O Network Access Analyzer pergunta "que acesso existe que eu não pretendia permitir?". O Reachability Analyzer pergunta "A consegue alcançar B e, se não, por quê?".

### Como funciona

1. Network Access Analyzer: defina um Network Access Scope com condições de correspondência e de exclusão.
2. Execute a análise sobre a configuração de rede. Um caminho reportado por um firewall de rede não significa que suas regras permitam esse tráfego.
3. Revise as descobertas que mostram o caminho não intencional completo.
4. Reachability Analyzer: defina origem, destino, protocolo e porta e execute a análise de caminho.
5. Corrija o componente bloqueador indicado por ele.

### Dicas para a prova

- Se a questão mencionar verificar segmentação ou encontrar exposição não intencional à internet, pense em Network Access Analyzer.
- Se a questão mencionar diagnosticar por que dois recursos não conseguem se conectar, pense em Reachability Analyzer.
- Se a questão mencionar acessibilidade do EC2 pela internet como uma descoberta do Inspector, pense em acessibilidade de rede do Inspector (Inspector network reachability).

### Para lembrar

- Ambos fazem análise estática: nenhum pacote é enviado.
- Escopo = condições de correspondência menos exclusões.
- O Network Access Analyzer não avalia regras de firewall de rede.

> **Pegadinha:** Nenhuma das duas ferramentas testa tráfego ativo ou conteúdo. Use o VPC Flow Logs para ver o tráfego real.
