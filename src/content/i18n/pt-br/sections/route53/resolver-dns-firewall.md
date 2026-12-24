---
source: c911e58afb2b
title: Resolver DNS Firewall
facts:
  firewall-scope: O DNS Firewall filtra consultas de nomes de domínio por meio do VPC Resolver, incluindo consultas de recursos da VPC e consultas on-premises que entram na VPC protegida pelos Resolver endpoints.
  firewall-not-packets: O DNS Firewall não resolve nomes de domínio em endereços IP bloqueados nem filtra outros protocolos de aplicação, como HTTPS.
  firewall-groups: Um grupo de regras é uma coleção reutilizável de regras de filtragem; associá-lo a uma VPC habilita a filtragem para essa VPC.
  firewall-no-match: Uma consulta que não corresponde a nenhuma regra nos grupos de regras associados é resolvida normalmente.
  firewall-lists: Regras fundamentais podem usar listas de domínios gerenciadas pelo usuário ou pela AWS e podem, opcionalmente, restringir uma regra a um tipo de consulta DNS.
  firewall-redirect: Por padrão, regras de lista de domínios inspecionam toda a cadeia de redirecionamento DNS; confiar em domínios redirecionados aplica-se apenas dentro dessa transação de consulta.
  firewall-allow: ALLOW interrompe a inspeção e permite a consulta; essa ação não está disponível para regras do DNS Firewall Advanced.
  firewall-block: BLOCK interrompe a inspeção e bloqueia o destino DNS pretendido, usando a resposta de bloqueio DNS configurada.
  firewall-alert: ALERT interrompe a inspeção, permite que a consulta seja resolvida e registra um alerta nos logs de consulta do VPC Resolver para testar uma regra antes de bloquear.
  firewall-walled-garden: Um design somente de permissão avalia domínios aprovados antes de uma regra que bloqueia os domínios restantes.
  firewall-share: O AWS RAM pode compartilhar grupos de regras entre contas; os destinatários podem associá-los às suas VPCs, mas não podem editar nem excluir o grupo compartilhado.
  firewall-fms: As políticas de DNS Firewall do Firewall Manager gerenciam associações de grupos de regras em toda uma organização AWS.
  firewall-sg-exclusion: Grupos de segurança não podem filtrar o tráfego para ou a partir do DNS fornecido pela Amazon.
  firewall-acl-exclusion: ACLs de rede não podem bloquear o tráfego para ou a partir do Route 53 VPC Resolver.
  firewall-advanced: O DNS Firewall Advanced detecta ameaças de tunelamento DNS e DGA, incluindo DGAs de dicionário, e oferece suporte às ações BLOCK ou ALERT.
cards:
  route53-055:
    q: Uma aplicação no EC2 deve ser impedida de resolver domínios maliciosos conhecidos por meio do VPC Resolver. Qual recurso do Route 53 se aplica quando grupos de segurança não conseguem filtrar esse tráfego do resolvedor?
    a: Associe um grupo de regras do Resolver DNS Firewall à VPC e bloqueie os domínios correspondentes. Grupos de segurança e ACLs de rede não conseguem bloquear o caminho do resolvedor fornecido pela Amazon.
  route53-060:
    q: Uma equipe adiciona apenas uma lista ALLOW de domínios aprovados ao Route 53 DNS Firewall e espera que todos os outros domínios sejam negados. O que mais é necessário?
    a: Uma regra posterior bloqueando os domínios restantes. Consultas que não correspondem a nenhuma regra são resolvidas normalmente.
  route53-062:
    q: Uma conta central de segurança deve reutilizar regras do Route 53 DNS Firewall entre contas de aplicação. Quais opções de compartilhamento e imposição se aplicam?
    a: Compartilhe grupos de regras com o AWS RAM para associações às VPCs destinatárias. Use políticas do Firewall Manager para gerenciar associações em toda a organização. Os destinatários não podem editar o grupo compartilhado.
  route53-063:
    q: O Route 53 DNS Firewall inspeciona payloads HTTPS ou bloqueia um endereço IP obtido por outro caminho?
    a: Não. Ele filtra consultas de nomes de domínio por meio do VPC Resolver, não payloads HTTPS nem endereços IP de destino resolvidos.
  route53-093:
    q: Uma equipe quer testar uma nova regra do Route 53 Resolver DNS Firewall em uma conta e ver as consultas correspondentes sem bloquear o tráfego. Qual ação de regra e qual log ela deve usar?
    a: Defina a ação da regra como ALERT e habilite o log de consultas do VPC Resolver. ALERT permite que consultas correspondentes sejam resolvidas enquanto registra alertas nos logs de consulta.
diagrams:
  route53-dns-firewall-evaluation:
    title: O VPC Resolver envia consultas DNS aos grupos de regras associados
    nodes:
      client:
        label: Carga de trabalho
      action:
        label: Ação da regra
        sub: allow, alert ou block
    steps:
      - Enviar uma consulta de nome por meio do VPC Resolver.
      - Avaliar grupos e regras associados a partir da menor prioridade numérica.
      - Aplicar a primeira ação correspondente; se nenhuma corresponder, resolver normalmente.
---
O Route 53 Resolver DNS Firewall controla quais nomes de domínio os clientes podem resolver por meio do VPC Resolver, o serviço DNS usado por uma nuvem privada virtual (VPC). O DNS traduz nomes em registros, como endereços. O DNS Firewall filtra essas consultas; ele não inspeciona payloads HTTPS nem transforma nomes de domínio em IPs de destino bloqueados.

### Como funciona

1. Crie uma lista de domínios, uma coleção de nomes para correspondência, ou selecione uma lista gerenciada pela AWS. Regras fundamentais também podem selecionar um tipo de consulta. O DNS Firewall Advanced detecta tunelamento DNS, que transporta dados via DNS, e ameaças DGA, que geram nomes de domínio para uso malicioso.
2. Adicione regras a um grupo de regras, uma coleção reutilizável de regras, e associe o grupo a uma VPC. A filtragem também cobre consultas on-premises que entram nessa VPC protegida pelos Resolver endpoints.
3. Escolha uma ação para cada regra. `ALLOW` permite a consulta e interrompe a inspeção; `BLOCK` interrompe a inspeção e retorna a resposta de bloqueio configurada. Consultas sem correspondência são resolvidas normalmente.

Para uma política somente de permissão, permita os domínios aprovados antes de uma regra que bloqueia o restante. Ações · Exemplos de política

Por padrão, regras de lista de domínios inspecionam todos os nomes em uma cadeia de redirecionamento DNS, em que um nome aponta para outro. Uma configuração que confia em nomes redirecionados aplica-se apenas a essa consulta; uma consulta direta ao destino é avaliada de forma independente.

### Dicas para a prova

- Se a questão mencionar bloquear consultas de domínios maliciosos pelo DNS fornecido pela Amazon, pense em DNS Firewall, porque grupos de segurança e ACLs de rede não conseguem bloquear esse caminho do resolvedor.
- Se a questão mencionar que uma lista de permissão deve negar todo o restante, pense em uma regra posterior genérica de bloqueio, porque consultas sem correspondência são resolvidas normalmente.
- Se a questão mencionar implantar controles DNS comuns entre contas, pense em compartilhamento com RAM ou políticas do Firewall Manager, porque grupos de regras podem ser reutilizados entre VPCs. Compartilhamento · Políticas da organização

### Para lembrar

- Consultas que não correspondem a nenhuma regra são resolvidas normalmente.
- Regras avançadas oferecem suporte a `BLOCK` e `ALERT`, não a `ALLOW`.

> **Pegadinha:** Uma regra de permissão correspondente interrompe a inspeção, portanto uma regra de bloqueio posterior não inspeciona essa consulta.

> **Pegadinha:** Bloquear um nome DNS não inspeciona nem nega todo o tráfego para seu destino. Filtragem DNS e controles de tráfego de aplicação resolvem problemas diferentes.
