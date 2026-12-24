---
source: 7b59bdfcebf2
title: Regras gerenciadas e baseadas em taxa
facts:
  core: O conjunto de regras principais do WAF AWSManagedRulesCommonRuleSet inclui proteções contra vulnerabilidades web comuns, incluindo padrões de requisição de cross-site scripting.
  sql: AWSManagedRulesSQLiRuleSet detecta padrões associados à injeção de SQL, em que requisições tentam injetar consultas não autorizadas ao banco de dados.
  ip-reputation: Os grupos de regras de reputação de IP do WAF inspecionam endereços IP de origem usando inteligência de ameaças ou listas de origens que ocultam identidade.
  bots: O Bot Control gerencia requisições de bots com proteção Common para bots que se identificam e proteção Targeted para bots mais sofisticados.
  rate-model: Uma regra baseada em taxa conta agrupamentos de requisições ao longo de uma janela de avaliação e aplica sua ação às requisições acima do limite configurado.
  aggregation: As regras baseadas em taxa agrupam por IP de origem por padrão, ou podem usar IPs encaminhados e chaves personalizadas, como cabeçalhos, cookies, métodos HTTP ou caminhos.
  scope: Uma instrução de redução de escopo restringe as requisições contadas e limitadas por taxa; Count all agrega todas as correspondências juntas e exige uma instrução de redução de escopo.
  managed-scope: Uma instrução de redução de escopo em um grupo de regras gerenciadas limita a avaliação às requisições que correspondem à instrução.
  approximate: A limitação de taxa do WAF é aproximada e pode reagir com atraso; ela não garante uma cota exata de requisições.
  testing: Teste e ajuste as proteções do WAF em homologação e depois no modo Count no tráfego de produção antes da imposição.
  rule-group-owners: Os grupos de regras do AWS WAF podem ser seus próprios, gerenciados pelo AWS Managed Rules, gerenciados por vendedores do AWS Marketplace ou pertencentes a serviços como Firewall Manager e Shield Advanced.
  group-default-action: Um grupo de regras do AWS WAF pode ser reutilizado em web ACLs e não tem uma ação padrão própria; as regras individuais especificam suas ações.
  rate-no-allow: Uma regra baseada em taxa pode aplicar Block, Count ou desafio às requisições acima do seu limite. Allow é a única ação que ela não pode usar.
  anti-ddos-group: AWSManagedRulesAntiDDoSRuleSet compara o tráfego com a linha de base habitual do recurso protegido. Durante um provável evento de DDoS, ele rotula as requisições e pode desafiar ou bloquear as suspeitas.
  anti-ddos-placement: "O grupo de regras Anti-DDoS funciona melhor quando inspeciona todo o tráfego que não é explicitamente permitido: posicione-o logo após as regras Allow e não limite o que ele vê. Ative-o durante o tráfego normal para que ele aprenda uma linha de base."
  user-agent-rules: O conjunto de regras principais bloqueia requisições sem cabeçalho User-Agent (NoUserAgent_HEADER) e aquelas com valores de bots mal-intencionados comuns.
  user-agent-match: Uma regra de correspondência de string pode comparar o cabeçalho User-Agent com um valor de sua escolha.
  attach-points: Uma web ACL pode ser anexada a uma distribuição do Amazon CloudFront, bem como a uma REST API do API Gateway.
  cloudfront-first: Com o AWS WAF em uma distribuição do CloudFront, as requisições podem ser bloqueadas antes de chegarem aos seus servidores.
cards:
  waf-002:
    q: Uma aplicação pública com ALB enfrenta injeção de SQL, cross-site scripting e enxurradas de requisições. Quais proteções do AWS WAF uma equipe deve combinar?
    a: Use o grupo de regras gerenciadas de banco de dados SQL, o conjunto de regras principais e uma regra baseada em taxa. Teste e ajuste em homologação e no modo Count antes da imposição.
  waf-006:
    q: Um endpoint de login recebe uma enxurrada distribuída com cada IP abaixo de um limite por IP. Como o AWS WAF pode limitar a taxa do tráfego de login combinado?
    a: Use uma regra baseada em taxa com agregação Count all e uma instrução de redução de escopo correspondente ao caminho de login. Sua ação de taxa se aplica ao grupo combinado de requisições correspondentes.
  waf-013:
    q: Quais proteções gerenciadas do AWS WAF são adequadas para IPs maliciosos conhecidos e requisições automatizadas de bots?
    a: Grupos de regras de reputação de IP para inteligência de IP de origem e Bot Control para requisições de bots. O Bot Control Common trata bots que se identificam; o Targeted adiciona detecção de bots sofisticados.
  waf-016:
    q: Uma API deve aceitar exatamente uma cota fixa de requisições sem atraso. Uma regra baseada em taxa do AWS WAF garante essa cota?
    a: Não. A limitação de taxa do WAF é aproximada e pode levar tempo para reagir às mudanças de tráfego.
  waf-019:
    q: Um grupo de regras gerenciadas do AWS WAF deve inspecionar apenas requisições para um caminho de login. O que a equipe deve adicionar?
    a: Adicione uma instrução de redução de escopo correspondente ao caminho de login. Apenas as requisições correspondentes são avaliadas pelo grupo.
  waf-028:
    q: Uma equipe quer proteção do AWS WAF mantida por fornecedor para um tipo específico de aplicação em vez de escrever regras. O que ela pode adicionar?
    a: Um grupo de regras gerenciadas, do AWS Managed Rules ou de um vendedor do AWS Marketplace.
  waf-040:
    q: Uma equipe reutiliza um grupo de regras do AWS WAF em várias web ACLs. Ela pode definir uma ação padrão de fallback dentro desse grupo?
    a: Não. Um grupo de regras não tem ação padrão; suas regras individuais têm ações.
  waf-048:
    q: Uma aplicação pública usa Amazon CloudFront na frente do API Gateway. Onde a web ACL do AWS WAF deve ficar para barrar requisições ruins o mais cedo possível?
    a: |-
      Na **distribuição do CloudFront**.
      Requisições ruins são então bloqueadas antes de chegarem à API. Uma web ACL na REST API atua mais tarde.
  waf-055:
    q: Um parceiro confiável envia mais requisições do que uma regra baseada em taxa do AWS WAF permite. Como o parceiro pode ficar isento?
    a: |-
      Coloque uma regra Allow para o conjunto de IPs do parceiro antes da regra baseada em taxa, ou exclua o parceiro com uma instrução de redução de escopo.
      A própria regra baseada em taxa não pode usar Allow.
  waf-049:
    q: Uma aplicação web recebe enxurradas de requisições de muitos endereços IP, cada um abaixo de qualquer limite razoável por IP. Qual proteção do AWS WAF se aplica?
    a: |-
      O grupo de regras gerenciadas Anti-DDoS.
      Ele reage a uma alteração em relação ao tráfego normal do recurso. Uma regra baseada em taxa que conta por IP deixa passar endereços que ficam abaixo do limite.
  waf-050:
    q: Onde o grupo de regras gerenciadas Anti-DDoS do AWS WAF vai em uma web ACL, e o que você não deve fazer com o tráfego dele?
    a: |-
      Após as regras que permitem (Allow) tráfego e antes de todas as outras regras.
      Não limite as requisições que ele vê. Ele precisa do tráfego completo para comparar com sua linha de base.
  waf-051:
    q: Como o AWS WAF pode bloquear requisições sem um cabeçalho User-Agent e requisições com um User-Agent específico?
    a: |-
      - Cabeçalho ausente: o conjunto de regras principais gerenciado pela AWS tem uma regra para isso.
      - Valor específico: sua própria regra de correspondência de string no cabeçalho `User-Agent`.
---
Os grupos de regras gerenciadas do AWS WAF fornecem conjuntos mantidos de verificações de requisições. Regras baseadas em taxa controlam altos volumes de requisições. Use ambos quando uma aplicação enfrentar tentativas de exploração e também enxurradas.

### Como funciona

1. Escolha grupos de regras gerenciadas para a aplicação. Injeção de SQL significa adicionar instruções de consulta de banco de dados não autorizadas a uma requisição. Cross-site scripting significa enviar conteúdo de script destinado a ser executado no navegador de um usuário.
2. Para controle de volume, escolha uma chave de agregação, o valor da requisição usado para agrupar requisições em contadores. O padrão é o IP de origem. Chaves personalizadas podem usar cabeçalhos, cookies, métodos HTTP ou caminhos.
3. Adicione uma instrução de redução de escopo, um filtro que limita quais requisições são contadas. Para um limite combinado em um caminho de login, use agregação Count all com uma instrução de redução de escopo correspondente a esse caminho.
4. O WAF verifica ao longo da janela de avaliação e aplica a ação de taxa quando um agrupamento excede o limite.
5. Teste e ajuste em homologação e no modo Count antes da imposição. Trate o limite de taxa como proteção aproximada de disponibilidade, já que a detecção pode ter atraso em relação às mudanças de tráfego.

Uma instrução de redução de escopo também pode restringir um grupo de regras gerenciadas às requisições correspondentes. Um grupo de regras pode ser reutilizado em várias web ACLs. Suas regras definem suas próprias ações, e o grupo não tem ação padrão própria.

| Ameaça | Grupo de regras gerenciadas |
|---|---|
| Vulnerabilidades comuns, incluindo cross-site scripting | Conjunto de regras principais, `AWSManagedRulesCommonRuleSet` |
| Padrões de consulta SQL não autorizados | Grupo de banco de dados SQL, `AWSManagedRulesSQLiRuleSet` |
| Origens IP ameaçadoras ou que ocultam identidade | Grupos de reputação de IP |
| Requisições automatizadas de bots | Bot Control, proteção Common ou Targeted |

### Dicas para a prova

- Se a questão mencionar injeção de SQL e enxurradas de requisições, pense em regras gerenciadas de exploração mais uma regra baseada em taxa, pois corresponder conteúdo malicioso e contar volume de requisições resolvem problemas diferentes.
- Se a questão mencionar muitos IPs inundando um caminho de login abaixo do limite de cada IP, pense em Count all com uma instrução de redução de escopo de caminho, pois todo o tráfego de login correspondente compartilha o contador.
- Se a questão mencionar que um grupo de regras gerenciadas deve inspecionar apenas um caminho, pense em uma instrução de redução de escopo, pois o grupo avalia apenas as requisições correspondentes.
- Se a questão mencionar bots ocultando sua identidade, pense na proteção Targeted do Bot Control, pois ela adiciona detecção para bots que não se identificam.
- Se a questão mencionar uma enxurrada distribuída com poucas requisições por endereço IP, pense no grupo de regras gerenciadas Anti-DDoS, pois ele compara o tráfego com uma linha de base e não com um limite fixo.
- Se a questão mencionar bloquear requisições ruins o mais cedo possível, pense em uma web ACL no CloudFront, pois as requisições param antes de chegar à API.

### Para lembrar

- Count all exige uma instrução de redução de escopo. É uma escolha de agregação, separada da ação de regra Count.
- A limitação de taxa é aproximada e pode reagir com atraso.
- Proprietários de grupos de regras: você, AWS Managed Rules, vendedores do AWS Marketplace, Firewall Manager ou Shield Advanced.
- Grupos de regras são reutilizáveis e não têm ação padrão.
- Uma regra baseada em taxa não pode usar Allow.

> **Pegadinha:** Um contador por IP não impõe um limite único compartilhado para requisições de todos os IPs. Escolha a agregação de acordo com o agrupamento de tráfego exigido pela questão.
