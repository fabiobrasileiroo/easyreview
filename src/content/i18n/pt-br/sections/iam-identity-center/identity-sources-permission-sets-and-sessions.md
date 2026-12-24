---
source: 0d86dbc1945e
title: Fontes de identidade, conjuntos de permissões e sessões
facts:
  identity-source: A fonte de identidade de uma organização define onde usuários e grupos são gerenciados; uma fonte pode ser um diretório do Identity Center, Active Directory ou um provedor de identidade externo.
  default-directory: O diretório do Identity Center é a fonte de identidade padrão, a menos que outra seja selecionada.
  saml-sign-in: Um provedor de identidade externo usa SAML para autenticação no portal de acesso da AWS, e o Identity Center concede acesso usando suas políticas.
  scim-sync: O SCIM 2.0 sincroniza automaticamente informações de usuários e grupos de um provedor de identidade externo para o Identity Center.
  saml-not-provisioning: O SAML não pode consultar um provedor de identidade para obter usuários e grupos; eles precisam ser provisionados antes das atribuições.
  permission-set: Um conjunto de permissões é um modelo de políticas do IAM usado para atribuir acesso a contas da AWS para usuários ou grupos.
  role-provisioning: Atribuir um conjunto de permissões cria perfis do IAM controlados pelo Identity Center nas contas e anexa as políticas especificadas; modificar o conjunto atualiza os perfis e políticas correspondentes.
  policy-types: Conjuntos de permissões podem conter políticas gerenciadas pela AWS, gerenciadas pelo cliente e embutidas, além de um limite de permissões gerenciado pela AWS ou pelo cliente.
  boundary: Um limite de permissões define as permissões máximas que uma política baseada em identidade pode conceder a um perfil.
  role-selection: Um usuário pode ter vários conjuntos de permissões e escolher o perfil com menor privilégio necessário no portal de acesso.
  account-session: A duração da sessão do conjunto de permissões tem padrão de uma hora e pode ser definida para no máximo 12 horas.
  portal-session: A sessão do portal de acesso tem padrão de oito horas e pode ser configurada para até 90 dias.
  independent-session: Sessões existentes de perfis do IAM continuam pela duração configurada após o término da sessão de login original.
  apps: O Identity Center atribui acesso de logon único a aplicações configuradas para usuários ou grupos; por padrão, nenhum usuário é atribuído.
  saml-apps: O Identity Center fornece acesso de logon único a aplicações SAML 2.0.
  abac: O Identity Center pode passar atributos de usuário selecionados como tags de sessão que as políticas do IAM referenciam com aws:PrincipalTag para comparar com tags de recursos.
  enable-abac: Os atributos para controle de acesso devem estar habilitados para usar o controle de acesso baseado em atributos.
  attribute-mapping: O Identity Center mapeia uma chave de atributo para um valor da fonte de identidade e a passa como uma tag de sessão; a chave deve corresponder à chave usada na política.
  department-path: O caminho de atributo do provedor de identidade externo ${path:enterprise.department} é compatível com atributos para controle de acesso.
  mfa-modes: O Identity Center oferece suporte a solicitações de MFA sempre ativa e com reconhecimento de contexto; sempre ativa é o padrão para usuários com dispositivo registrado.
  context-aware: A MFA com reconhecimento de contexto solicita verificação quando o contexto de login muda depois que um usuário confia em um dispositivo.
  external-mfa: Um provedor de identidade externo gerencia as configurações de MFA em vez do Identity Center.
  instance-types: A instância da organização recomendada do IAM Identity Center é habilitada na conta de gerenciamento do Organizations e oferece suporte a todos os recursos, incluindo acesso a várias contas; uma instância da conta atende aplicações em uma conta e Região e pode ser habilitada em uma conta autônoma sem o Organizations.
  customer-policy-match: Uma política gerenciada pelo cliente referenciada por um conjunto de permissões do IAM Identity Center deve ser criada em cada conta de destino com o nome e o caminho especificados.
  customer-policy-content: O IAM Identity Center permite que políticas gerenciadas pelo cliente concedam permissões diferentes entre contas, embora a AWS recomende que sejam idênticas.
  revoke-role-sessions: O procedimento de revogação do IAM Identity Center usa uma negação de SCP para o usuário e remove atribuições de conjuntos de permissões para encerrar o acesso de perfil ativo e impedir novas sessões de perfil.
  revoke-portal-sessions: O IAM Identity Center pode excluir sessões ativas do portal de um usuário, e a AWS orienta os administradores a excluí-las antes de desabilitar o acesso do usuário no console.
  mfa-device-types: O IAM Identity Center oferece suporte a aplicações autenticadoras virtuais e autenticadores FIDO2, incluindo chaves de segurança de hardware e autenticadores integrados ao dispositivo.
  predefined-permission-set: Um conjunto de permissões predefinido do IAM Identity Center usa uma política gerenciada pela AWS selecionada entre as políticas de função de trabalho ou de permissão comum.
  mfa-device-enforcement: O IAM Identity Center pode exigir que usuários sem dispositivo de MFA se cadastrem durante o login, exigir um código de verificação por e-mail, bloquear o login ou permitir o login sem dispositivo registrado.
  sp-metadata: O IAM Identity Center fornece metadados SAML de provedor de serviços ao provedor de identidade externo.
  idp-metadata-certificate: Os metadados do provedor de identidade externo carregados no IAM Identity Center contêm um certificado público X.509 usado para confiar nas mensagens do provedor.
  scim-setup: Para configurar o SCIM, você habilita o provisionamento automático no IAM Identity Center e insere seu endpoint SCIM e token de acesso no provedor de identidade.
cards:
  iam-identity-center-001:
    q: Como os conjuntos de permissões do IAM Identity Center concedem acesso entre contas da AWS?
    a: Um conjunto de permissões é um modelo de política. Atribuí-lo a um usuário ou grupo cria um perfil do IAM em cada conta atribuída; alterações no conjunto atualizam os perfis e as políticas.
  iam-identity-center-002:
    q: Uma empresa deseja que os funcionários usem um provedor de identidade externo existente para fazer login no portal de acesso da AWS. Como o IAM Identity Center oferece suporte a isso?
    a: O provedor de identidade externo autentica os usuários por meio do SAML. O IAM Identity Center concede acesso usando suas políticas.
  iam-identity-center-003:
    q: Uma equipe precisa de acesso ao console e à CLI em várias contas da AWS usando identidades existentes. Qual configuração do IAM Identity Center deve ser usada?
    a: Conecte a fonte de identidade e atribua conjuntos de permissões a usuários ou grupos nas contas. O Identity Center cria os perfis da conta.
  iam-identity-center-004:
    q: Um provedor de identidade externo conecta usuários ao IAM Identity Center, mas os grupos devem ser sincronizados automaticamente. Quais protocolos atendem a cada finalidade?
    a: Use SAML para login e SCIM para sincronizar usuários e grupos. O SAML sozinho não consegue consultar o provedor para obtê-los.
  iam-identity-center-005:
    q: Uma empresa quer que as políticas de acesso do IAM Identity Center correspondam os departamentos dos funcionários às tags de recursos. O que ela deve configurar?
    a: Habilite atributos para controle de acesso, mapeie Department para o atributo de departamento preenchido e use aws:PrincipalTag em uma política de conjunto de permissões para comparar a tag de sessão com a tag do recurso.
  iam-identity-center-006:
    q: Uma empresa precisa atribuir permissões consistentes de contas da AWS a grupos em várias contas. O que o IAM Identity Center usa?
    a: Use conjuntos de permissões. Eles definem modelos de políticas do IAM, e as atribuições criam perfis do IAM com essas políticas nas contas de destino.
  iam-identity-center-007:
    q: Quem configura a MFA quando o IAM Identity Center usa um provedor de identidade externo?
    a: O provedor de identidade externo gerencia a MFA.
  iam-identity-center-008:
    q: Uma empresa deseja que usuários do IAM Identity Center acessem uma aplicação corporativa SAML com logon único. O que um administrador deve fazer?
    a: Configure a aplicação e atribua seus usuários ou grupos. Nenhum usuário é atribuído por padrão.
  iam-identity-center-009:
    q: Uma empresa deseja um único lugar para conceder aos usuários corporativos acesso a várias contas da AWS. Qual tipo de instância do IAM Identity Center é adequado?
    a: Uma instância da organização, habilitada na conta de gerenciamento do Organizations. Instâncias da conta não conseguem gerenciar o acesso a várias contas da AWS.
  iam-identity-center-011:
    q: O que deve ser verdadeiro sobre uma política gerenciada pelo cliente referenciada por um conjunto de permissões do IAM Identity Center?
    a: Crie a política gerenciada pelo cliente nessa conta com o nome e o caminho especificados no conjunto de permissões. O Identity Center não a cria.
  iam-identity-center-012:
    q: Um administrador quer limitar as permissões máximas que qualquer política dentro de um conjunto de permissões do IAM Identity Center pode conceder a um perfil. Qual recurso ele deve anexar ao conjunto de permissões?
    a: |-
      Um limite de permissões (gerenciado pela AWS ou gerenciado pelo cliente).
      Um conjunto de permissões pode conter políticas gerenciadas ou embutidas mais um limite de permissões que define as permissões máximas.
  iam-identity-center-013:
    q: Um usuário faz logout do portal de acesso do IAM Identity Center. Suas sessões ativas de perfis do IAM nas contas da AWS terminam imediatamente?
    a: Não. Sessões existentes de perfis do IAM continuam pela duração configurada após o término da sessão de login original.
  iam-identity-center-014:
    q: Uma conta autônoma da AWS precisa de atribuições de aplicações do IAM Identity Center sem ingressar no AWS Organizations. Qual tipo de instância é adequado?
    a: Uma instância da conta. Instâncias da organização fornecem acesso a contas da AWS em toda a organização.
  iam-identity-center-015:
    q: Uma implantação do IAM Identity Center precisa de MFA por meio de códigos gerados no celular ou chaves de segurança de hardware. Quais tipos de dispositivo são compatíveis?
    a: Aplicações autenticadoras virtuais e autenticadores FIDO2, incluindo chaves de segurança e autenticadores integrados.
  iam-identity-center-016:
    q: Um administrador cria um conjunto de permissões predefinido no IAM Identity Center para uma função de trabalho padrão. O que fornece suas permissões?
    a: Uma política gerenciada pela AWS selecionada entre as políticas de função de trabalho ou de permissão comum.
  iam-identity-center-017:
    q: Usuários do IAM Identity Center sem um dispositivo de MFA devem se cadastrar antes de entrar no portal de acesso da AWS. Qual opção de imposição de dispositivo de MFA atende a esse requisito?
    a: Exigir que os usuários registrem um dispositivo de MFA no login. Permitir o login sem registro é uma opção de política separada e menos restritiva.
  iam-identity-center-018:
    q: Quais metadados SAML o IAM Identity Center troca com um provedor de identidade externo?
    a: Forneça os metadados do provedor de serviços do Identity Center ao provedor e carregue os metadados do provedor, incluindo seu certificado público, no Identity Center.
  iam-identity-center-058:
    q: Um administrador ativa o provisionamento automático (SCIM) no IAM Identity Center. Quais dois valores devem ser inseridos no provedor de identidade externo?
    a: |-
      O endpoint SCIM e o token de acesso do IAM Identity Center.
      O provedor então envia seus usuários e grupos para o IAM Identity Center.
diagrams:
  identity-center-account-access:
    title: Fazer login e acessar uma conta
    nodes:
      user:
        label: Usuário corporativo
      center:
        sub: Portal de acesso
      account:
        label: Conta da AWS
        sub: Perfil do IAM atribuído
    steps:
      - O usuário faz login no portal de acesso.
      - O Identity Center obtém uma sessão para o perfil atribuído da conta.
---
O IAM Identity Center oferece aos usuários corporativos acesso de logon único a contas e aplicações atribuídas da AWS. O logon único permite que os usuários façam login uma vez e acessem seus recursos atribuídos.

### Como funciona

1. Escolha uma fonte de identidade onde usuários e grupos são gerenciados. O padrão é o diretório do Identity Center.
2. Com um provedor externo, o Security Assertion Markup Language (SAML) cuida do login. Provisione usuários e grupos antes de atribuir o acesso, manualmente ou automaticamente com o System for Cross-domain Identity Management (SCIM).
3. Atribua um conjunto de permissões, um modelo de políticas do IAM, a um usuário ou grupo em cada conta necessária. O Identity Center cria os perfis da conta e os atualiza quando o conjunto muda. Um limite de permissões define as permissões máximas que uma política baseada em identidade pode conceder a um perfil.
4. Os usuários fazem login no portal de acesso e escolhem um perfil de conta ou aplicação atribuído. Para controle de acesso baseado em atributos (ABAC), habilite os atributos para controle de acesso, selecione atributos de usuário e escreva uma política comparando tags de sessão, atributos anexados a uma sessão, com tags de recursos.

| Fonte de identidade | Onde as identidades são gerenciadas |
| --- | --- |
| Diretório do Identity Center | No Identity Center |
| Active Directory | Diretório local ou gerenciado pela AWS |
| Provedor de identidade externo | No provedor externo |

### Dicas para a prova

- Se a questão mencionar conectar um provedor de identidade SAML externo, pense em trocar metadados, pois cada lado precisa da configuração do outro e o Identity Center confia no certificado do provedor.

- Se a questão mencionar que falta uma política gerenciada pelo cliente do IAM Identity Center em uma conta de destino, pense em criá-la com o nome e o caminho especificados, pois o Identity Center não a cria.
- Se a questão mencionar revogar um usuário ativo do IAM Identity Center, pense em negar sessões ativas de perfil, remover atribuições e excluir sessões do portal, pois apenas desabilitar o usuário não encerra todo o acesso ativo.
- Se a questão mencionar que usuários corporativos precisam de acesso a muitas contas, pense em conjuntos de permissões e atribuições de grupo, pois o Identity Center cria perfis nas contas atribuídas.
- Se a questão mencionar sincronizar usuários de um provedor externo, pense em SCIM, pois o login via SAML não consulta o provedor para obter usuários e grupos.
- Se a questão mencionar que o departamento deve corresponder a uma tag de recurso, pense em atributos para controle de acesso e `aws:PrincipalTag`, pois o Identity Center passa atributos selecionados como tags de sessão. Habilite o recurso e mapeie a chave Department para o atributo `${path:enterprise.department}` preenchido de um provedor externo.
- Se a questão mencionar que a equipe precisa de uma aplicação corporativa SAML, pense em atribuição de aplicação, pois nenhum usuário é atribuído por padrão.
- Se a questão mencionar que a autenticação multifator (MFA) deve solicitar verificação quando o contexto de login mudar, pense em MFA com reconhecimento de contexto, pois um dispositivo confiável é verificado em relação ao contexto de login. Com um provedor externo, configure a MFA nesse provedor.

### Para lembrar

- Para usuários sem dispositivo de MFA, a política de imposição pode exigir cadastro, exigir código por e-mail, bloquear acesso ou permitir login.

- Uma conta autônoma pode habilitar uma instância da conta para acesso a aplicações sem o Organizations.
- Conjuntos de permissões predefinidos usam uma única política gerenciada pela AWS.
- Dispositivos de MFA compatíveis incluem aplicações autenticadoras virtuais e chaves de segurança FIDO2 ou autenticadores integrados.

- Uma fonte de identidade por organização. O diretório do Identity Center é o padrão.
- Conjuntos de permissões podem usar políticas gerenciadas pela AWS, gerenciadas pelo cliente ou embutidas e uma política gerenciada como limite de permissões.
- Sessões de conta têm padrão de uma hora e podem durar até 12 horas. Sessões do portal têm padrão de oito horas e podem durar até 90 dias.
- A MFA sempre ativa é o padrão para usuários com um dispositivo de MFA registrado.

> **Pegadinha:** Fazer logout do portal não encerra imediatamente uma sessão existente de perfil de conta. Ela continua até que sua duração configurada expire.
