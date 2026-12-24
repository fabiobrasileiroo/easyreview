---
source: 0920c5f8451c
title: Zonas hospedadas privadas
facts:
  private-scope: Uma zona hospedada privada fornece registros para VPCs associadas por meio do VPC Resolver.
  dns-flags: Zonas hospedadas privadas exigem que enableDnsSupport e enableDnsHostnames sejam true.
  split: O DNS de visualização dividida (split-view DNS) usa zonas hospedadas públicas e privadas com o mesmo nome para fornecer registros diferentes a clientes internos e externos.
  specific: Para zonas hospedadas privadas sobrepostas, o VPC Resolver escolhe a zona correspondente mais específica.
  no-fallback: Quando uma zona privada corresponde, mas não tem o nome solicitado, o VPC Resolver retorna NXDOMAIN sem consultar o DNS público, a menos que o fallback de DNS público esteja habilitado para a zona; quando o nome existe sem o tipo de registro solicitado, ele retorna NODATA.
  public-fallback: Se nenhuma zona privada corresponder, o VPC Resolver executa a resolução pública normal.
  rule-priority: Uma regra de encaminhamento do Resolver associada para o mesmo domínio tem precedência sobre uma zona hospedada privada.
  vpc-dns-attributes: enableDnsSupport (padrão true) permite que uma VPC use o servidor DNS fornecido pela Amazon, e enableDnsHostnames (padrão false, exceto em uma VPC padrão) controla a atribuição de nomes de host DNS públicos; uma instância com um endereço IPv4 público recebe um nome de host DNS público somente quando ambos os atributos são true. Zonas hospedadas privadas também exigem ambos os atributos.
  resolver-address: O Route 53 Resolver em uma VPC responde em 169.254.169.253 (fd00:ec2::253 para IPv6) e no endereço base do bloco CIDR IPv4 primário da VPC mais dois.
  fallback-tier: "O fallback de DNS público para zonas hospedadas privadas é um recurso do nível ADVANCED de zona hospedada, que tem custo adicional. Escolher o nível não basta: o fallback só começa depois que você o ativa."
  fallback-exceptions: O fallback de DNS público se aplica apenas a nomes que não existem na zona privada. O ápice da zona sempre existe por causa de seus registros SOA e NS, e nomes que correspondem a um registro curinga também existem, portanto essas consultas nunca recorrem ao fallback.
  cross-account-association: Para associar uma zona hospedada privada a uma VPC de outra conta, o proprietário da zona primeiro autoriza a VPC e o proprietário da VPC em seguida faz a associação, usando a CLI, um SDK ou a API, e não o console.
cards:
  route53-020:
    q: Uma equipe precisa de registros DNS disponíveis para recursos em VPCs selecionadas. Qual recurso do Route 53 se adequa?
    a: Uma zona hospedada privada associada a essas VPCs fornece registros por meio do VPC Resolver.
  route53-029:
    q: Uma empresa precisa que o mesmo nome de domínio retorne registros DNS diferentes para clientes internos e externos. Qual design do Route 53 se adequa?
    a: Use DNS de visualização dividida (split-view DNS) com zonas hospedadas públicas e privadas que tenham o mesmo nome.
  route53-044:
    q: Uma equipe precisa que um único nome de host de uma aplicação forneça endereços diferentes a clientes internos e externos por meio do Route 53. O que ela deve usar?
    a: "DNS de visualização dividida (split-view DNS): zonas hospedadas públicas e privadas com o mesmo nome, com a zona privada associada às VPCs."
  route53-045:
    q: Quais atributos de DNS da VPC devem estar habilitados para zonas hospedadas privadas do Route 53?
    a: Defina enableDnsSupport e enableDnsHostnames como true.
  route53-070:
    q: Instâncias em uma nova VPC personalizada não conseguem resolver nomes em uma zona hospedada privada associada a essa VPC. Quais configurações da VPC devem ser verificadas?
    a: enableDnsSupport e enableDnsHostnames devem ambos ser true. Em uma VPC não padrão, os nomes de host DNS começam desabilitados.
  route53-071:
    q: Como recursos em uma VPC associada resolvem nomes em uma zona hospedada privada do Route 53?
    a: O VPC Resolver responde usando registros da zona hospedada privada associada.
  route53-077:
    q: Uma instância EC2 tem um endereço IPv4 público, mas nenhum nome de host DNS público. Quais configurações da VPC usadas com o Amazon Route 53 Resolver devem ser verificadas?
    a: Defina tanto enableDnsSupport quanto enableDnsHostnames como true. Um endereço IPv4 público por si só não habilita um nome de host DNS público.
  route53-117:
    q: Uma zona hospedada privada do Route 53 substitui alguns nomes de um domínio público, e a equipe copia todos os outros registros públicos para ela. O que elimina as cópias?
    a: |-
      **Fallback de DNS público na zona hospedada privada**, que exige o nível ADVANCED.
      Nomes ausentes na zona privada passam então a receber a resposta pública.
  route53-127:
    q: Uma VPC na conta B deve resolver nomes de uma zona hospedada privada do Route 53 na conta A. Qual conta faz o quê?
    a: |-
      A conta A autoriza a VPC; em seguida, a conta B a associa à zona.
      Ambas as etapas usam a CLI, um SDK ou a API, não o console.
---
Uma zona hospedada privada é uma coleção de registros DNS disponíveis por meio de VPCs associadas. Ela oferece suporte a nomes internos e ao DNS de visualização dividida (split-view DNS), no qual o mesmo domínio tem registros internos e externos diferentes.

### Como funciona

1. Associe a zona privada às VPCs que precisam de seus registros. Defina enableDnsSupport e enableDnsHostnames como true.
2. O VPC Resolver verifica se há uma zona privada correspondente. Quando várias zonas privadas correspondem, ele escolhe o nome mais específico.
3. Ele procura o nome e o tipo de registro solicitados. Um nome ausente retorna NXDOMAIN, a resposta DNS que indica que o domínio não existe, sem tentar o DNS público, a menos que a zona tenha o fallback de DNS público habilitado. Um nome existente sem esse tipo de registro retorna NODATA.
4. Se nenhuma zona privada corresponder, ele usa a resolução de DNS público normal. Uma regra de encaminhamento associada para o mesmo domínio tem precedência sobre a zona privada.

Para nomes de host DNS públicos em instâncias EC2 com endereços IPv4 públicos, ambos os atributos de DNS da VPC também devem ser true.

### Dicas para a prova

- Se a questão mencionar que um nome público falha apenas dentro de uma VPC com uma zona privada correspondente, pense em um registro privado ausente, pois o Resolver não recorre ao DNS público a menos que o fallback de DNS público esteja habilitado na zona.
- Se a questão mencionar que um nome de host precisa de respostas internas e externas separadas, pense em DNS de visualização dividida (split-view DNS), pois zonas públicas e privadas podem compartilhar o nome.
- Se a questão mencionar manter respostas públicas para nomes que uma zona privada não possui, pense em fallback de DNS público no nível ADVANCED, pois ele substitui registros copiados.
- Se a questão mencionar uma zona hospedada privada e uma VPC em contas diferentes, pense em autorizar e depois associar, pois cada proprietário precisa concordar.

### Para lembrar

- Ambos os atributos de DNS da VPC devem ser true para zonas privadas e para a atribuição de nome de host DNS público.
- A zona privada correspondente mais específica vence.
- Uma regra de encaminhamento para o mesmo domínio vence uma zona privada.
- Fallback de DNS público: nível ADVANCED, desativado por padrão, nunca para o ápice da zona ou nomes que correspondam a um curinga.

> **Pegadinha:** Criar um registro público não corrige um registro ausente em uma zona privada correspondente.
