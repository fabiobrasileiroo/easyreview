---
source: cc8c9c4fe4cb
title: Compartilhamento de recursos e convites
facts:
  ram-share: Um compartilhamento de recursos contém recursos próprios, entidades principais e uma permissão gerenciada para cada tipo de recurso.
  ram-org-enable: O compartilhamento na organização exige habilitar o compartilhamento pelo AWS RAM na conta de gerenciamento com todos os recursos do AWS Organizations habilitados; habilitar o acesso confiável apenas no Organizations não cria o perfil vinculado ao serviço necessário.
  ram-invitations: O compartilhamento com contas de uma organização normalmente não exige convite quando o compartilhamento na organização está habilitado; contas externas ou contas na organização sem compartilhamento habilitado recebem um convite.
  ram-ou: Uma unidade organizacional é um grupo de contas da AWS dentro de uma organização e pode conter outras unidades organizacionais.
  ram-permission: A permissão gerenciada define as permissões máximas entre contas, e os administradores da conta consumidora devem conceder acesso a perfis e usuários por meio de políticas baseadas em identidade.
  ram-visibility: O RAM pode direcionar para uma organização ou OU sem listar IDs de conta, e os recursos compartilhados aparecem no console e na API do serviço de origem para os consumidores.
  ram-subnets: O proprietário de uma VPC pode compartilhar sub-redes com contas de sua organização, exceto sub-redes da VPC padrão; os participantes gerenciam seus próprios recursos de aplicação.
  ram-subnet-isolation: Os participantes não podem visualizar, modificar ou excluir recursos de aplicação pertencentes a outros participantes ou ao proprietário da VPC.
  ram-subnet-owner: Somente o proprietário da VPC pode modificar a VPC e as sub-redes compartilhadas; os participantes não podem modificá-las.
  ram-vpc-subnet: Uma VPC é uma rede virtual isolada e uma sub-rede é um intervalo de endereços IP dentro dela.
  ram-transit: O AWS RAM pode compartilhar um transit gateway para anexos de VPC entre contas; os destinatários não podem gerenciar suas tabelas de rotas, propagações ou associações.
  ram-transit-purpose: Um transit gateway é um hub central para rotear tráfego entre VPCs, VPNs e conexões do Direct Connect.
  ram-resolver: Regras do Route 53 Resolver podem ser compartilhadas pelo AWS RAM; o destinatário pode associar uma regra compartilhada à sua VPC, mas não pode alterá-la ou excluí-la.
  ram-forwarding-purpose: Uma regra de encaminhamento do Route 53 Resolver encaminha consultas DNS de um domínio especificado para os resolvers configurados.
  ram-region: Um compartilhamento contém recursos Regionais na mesma Região do compartilhamento; recursos globais usam a Região inicial designada us-east-1.
  ram-expiry: Convites para os tipos de recursos listados, incluindo transit gateways e sub-redes, expiram após sete dias; convites para tipos de recursos fora dessa lista expiram após 12 horas.
  ram-membership: Por padrão, uma conta consumidora perde o acesso baseado na organização quando sai da organização.
  ram-re-share: Um recurso recebido por meio de um compartilhamento não pode ser compartilhado novamente pelo destinatário.
  shared-vpc-routing: O compartilhamento de sub-redes de VPC permite que aplicações interconectadas em contas da AWS separadas usem o roteamento já disponível em uma única VPC.
  participant-security-groups: Em uma VPC compartilhada, os participantes podem adicionar regras aos seus próprios grupos de segurança referenciando grupos de segurança pertencentes a outro participante ou ao proprietário da VPC.
cards:
  resource-access-manager-001:
    q: O AWS RAM pode compartilhar sub-redes de VPC entre contas?
    a: Sim. O proprietário da VPC compartilha sub-redes com contas da mesma organização; os participantes gerenciam seus próprios recursos de aplicação nessas sub-redes.
  resource-access-manager-002:
    q: Uma equipe precisa compartilhar uma sub-rede em sua organização sem convites. O que ela deve usar?
    a: Habilitar o compartilhamento com o Organizations pelo AWS RAM e criar um compartilhamento direcionado à organização ou a uma OU.
  resource-access-manager-003:
    q: Por que usar o AWS RAM em vez de apenas uma política baseada em recurso para compartilhamento entre contas?
    a: O RAM pode direcionar para uma organização ou OU sem listar IDs de conta, e os consumidores podem ver os recursos compartilhados no console e na API do serviço.
  resource-access-manager-004:
    q: Uma conta destinatária aceitou um compartilhamento do AWS RAM, mas um usuário ainda não tem acesso. O que o administrador deve verificar?
    a: Conceder ao usuário uma permissão baseada em identidade dentro do limite da permissão gerenciada do compartilhamento de recursos.
  resource-access-manager-006:
    q: Quem pode modificar uma sub-rede compartilhada pelo AWS RAM?
    a: Somente o proprietário da VPC; as contas participantes não podem modificar a sub-rede compartilhada.
  resource-access-manager-009:
    q: Uma conta de rede quer que outras contas anexem VPCs ao seu transit gateway. Qual serviço de compartilhamento ela pode usar?
    a: O AWS RAM pode compartilhar o transit gateway; os destinatários podem criar anexos de VPC, mas não podem gerenciar suas tabelas de rotas.
  resource-access-manager-012:
    q: Uma equipe de rede quer compartilhar uma sub-rede da VPC padrão com outra conta pelo AWS RAM. Essa sub-rede é elegível?
    a: Não. Sub-redes na VPC padrão não podem ser compartilhadas.
  resource-access-manager-013:
    q: Aplicações em contas da AWS separadas precisam de conectividade de rede próxima dentro do mesmo limite de confiança. Como o compartilhamento de sub-redes de VPC pelo AWS RAM pode ajudar?
    a: Coloque-as em sub-redes de VPC compartilhadas para que usem o roteamento dessa VPC, mantendo contas separadas.
  resource-access-manager-014:
    q: Duas contas executam aplicações em uma VPC compartilhada pelo AWS RAM. Como o grupo de segurança de um participante pode permitir tráfego dos recursos da outra conta?
    a: Referenciar o grupo de segurança do outro participante ou do proprietário da VPC em uma regra do seu próprio grupo de segurança.
diagrams:
  ram-cross-account-sharing:
    title: Compartilhamento de recursos entre contas
    nodes:
      owner:
        label: Conta proprietária
      consumer:
        label: Conta consumidora
    steps:
      - O proprietário cria um compartilhamento com recursos, entidades principais e permissões gerenciadas.
      - O consumidor aceita um convite quando necessário e concede acesso aos seus usuários dentro do limite da permissão.
---
Os compartilhamentos de recursos do AWS Resource Access Manager (AWS RAM) definem quem pode usar os recursos compartilhados e o que podem fazer.

Uma virtual private cloud (VPC) é uma rede virtual isolada. Uma sub-rede é um intervalo de endereços IP dentro dela.

### Como funciona

1. Para compartilhamento em toda a organização, habilite o compartilhamento pelo AWS RAM na conta de gerenciamento. O AWS Organizations deve estar com todos os recursos habilitados.
2. O proprietário cria um compartilhamento de recursos, adiciona os recursos próprios, seleciona uma permissão gerenciada para cada tipo de recurso e especifica as entidades principais: contas, uma organização, unidades organizacionais (OUs) ou perfis e usuários do IAM compatíveis. Uma OU é um grupo de contas em uma organização.
3. Quando o compartilhamento na organização está habilitado, as contas da organização normalmente recebem acesso sem convite. Contas externas, ou contas que compartilham sem integração com o Organizations, precisam aceitar um convite.
4. A permissão gerenciada define o máximo de ações entre contas. O administrador da conta consumidora concede aos seus usuários e perfis permissões para o recurso compartilhado.

### Dicas para a prova

- Se a questão mencionar compartilhar sub-redes entre contas em uma organização, pense em AWS RAM, pois o proprietário da VPC pode compartilhar sub-redes com essas contas.
- Se a questão mencionar que um destinatário aceitou um compartilhamento, mas um usuário não consegue usá-lo, pense em permissões baseadas em identidade na conta consumidora, pois a permissão gerenciada do compartilhamento é um teto.
- Se a questão mencionar compartilhar um transit gateway para anexos de VPC entre contas, pense em AWS RAM, pois os destinatários podem anexar VPCs, mas não podem gerenciar suas tabelas de rotas.
- Se a questão mencionar que um convite é para um transit gateway, pense em sete dias, pois a AWS o lista entre os tipos de recursos com esse prazo de convite.

### Para lembrar

- Sub-redes da VPC padrão não podem ser compartilhadas.
- Aplicações em sub-redes compartilhadas usam roteamento intra-VPC. Os participantes podem permitir tráfego com regras que referenciam grupos de segurança de outros participantes.

- Convites de sub-redes e transit gateways expiram após sete dias; tipos de recursos fora da lista de sete dias da AWS expiram após 12 horas.
- Recursos Regionais pertencem a um compartilhamento na mesma Região; recursos globais usam `us-east-1` para o compartilhamento.
- Por padrão, uma conta que sai da organização perde o acesso baseado na organização.
- Os participantes gerenciam seus próprios recursos de aplicação em sub-redes compartilhadas, não os pertencentes a outros participantes.
- Somente o proprietário da VPC pode modificar a VPC ou as sub-redes compartilhadas.
- O AWS RAM também pode compartilhar transit gateways e regras de encaminhamento do Route 53 Resolver entre contas. Um transit gateway conecta redes; uma regra de encaminhamento direciona consultas de nomes.

> **Pegadinha:** Um recurso compartilhado não é transferido para o consumidor, e um consumidor não pode compartilhá-lo adiante. O proprietário original mantém a propriedade.
