---
source: cd23bdb13f7d
title: Caminhos do IAM, negações por Região e federação
facts:
  iam-paths: Caminhos (paths) opcionais do IAM organizam usuários, grupos, perfis do IAM e políticas gerenciadas pelo cliente em uma hierarquia semelhante a pastas e passam a fazer parte de seus ARNs.
  region-deny: Um Deny com aws:RequestedRegion pode restringir as Regiões de endpoint; NotAction isenta ações listadas de serviços globais dessa negação.
  notaction-no-grant: Uma instrução Deny com NotAction não concede as ações excluídas.
  home-role-limit: A variável aws:username não está disponível para solicitações de perfis do IAM, portanto esse exemplo de diretório inicial de usuário não funciona sem alterações para perfis.
  abac-session-tags: Provedores SAML e OIDC podem passar atributos de identidade como tags de sessão do STS.
  saml-flow: Um provedor de identidade SAML autentica o usuário e emite uma asserção; AssumeRoleWithSAML a troca por credenciais temporárias de perfil do IAM.
  saml-no-aws-keys: AssumeRoleWithSAML não exige credenciais da AWS para autenticar a chamada.
  oidc-flow: A federação OIDC troca um token de provedor de identidade por credenciais temporárias de perfil do IAM usando AssumeRoleWithWebIdentity.
  oidc-no-aws-keys: AssumeRoleWithWebIdentity não exige que o chamador possua credenciais de segurança da AWS.
  federation-broker: GetFederationToken oferece suporte a um broker personalizado que utiliza credenciais de longo prazo de um usuário do IAM.
  sessiontoken-user: GetSessionToken retorna credenciais baseadas nas permissões do usuário chamador e pode incluir informações de autenticação MFA.
  saml-console-entry: Para federação SAML no console, o navegador envia a asserção do provedor de identidade ao endpoint de login da AWS, que obtém credenciais temporárias de perfil e redireciona o navegador por meio de uma URL de login do console.
cards:
  iam-145:
    q: Como uma organização pode agrupar perfis do IAM por departamento ou carga de trabalho dentro de seus ARNs?
    a: Atribua um caminho (path) opcional do IAM ao criar os perfis. Os caminhos formam uma hierarquia dentro do ARN e podem ser referenciados em políticas.
  iam-035:
    q: Uma política de negação por Região bloqueia a administração do IAM por meio de seu endpoint global. O que o autor deve revisar?
    a: Use exceções com NotAction para as ações necessárias de serviços globais na negação com aws:RequestedRegion. Políticas separadas ainda precisam permitir essas ações.
  iam-058:
    q: Uma política do IAM para diretório inicial no S3 usa ${aws:username}. Um perfil do IAM federado pode usar essa política sem alterações?
    a: Não. aws:username não está disponível para solicitações de perfil. Use atributos de perfil ou de sessão adequados em uma política criada para essa entidade principal.
  iam-015:
    q: Qual operação do STS se adequa a uma asserção SAML, um token OIDC, um broker personalizado com usuário do IAM ou um usuário do IAM que precisa de credenciais com MFA?
    a: "SAML: AssumeRoleWithSAML. OIDC: AssumeRoleWithWebIdentity. Broker personalizado com usuário do IAM: GetFederationToken. Credenciais com MFA do usuário: GetSessionToken. As chamadas SAML e OIDC autenticam com evidências do provedor sem chaves de acesso da AWS."
  iam-122:
    q: Funcionários fazem login por meio de um provedor de identidade SAML corporativo e precisam acessar a AWS usando perfis. Como a federação fornece esse acesso?
    a: O provedor de identidade autentica o usuário e emite uma asserção SAML, que é trocada por credenciais temporárias de perfil do IAM.
---
Caminhos do IAM organizam identidades e políticas em uma hierarquia dentro de seus Amazon Resource Names (ARNs). Restrições de Região e configurações de federação atendem a necessidades de acesso distintas: limitar Regiões de endpoint e obter credenciais temporárias.

### Como funciona

1. Use um caminho opcional para organizar usuários, grupos, perfis do IAM e políticas gerenciadas pelo cliente. O caminho passa a fazer parte do ARN.
2. Restrinja Regiões de endpoint com uma negação usando `aws:RequestedRegion`. Use `NotAction` para excluir ações listadas de serviços globais dessa negação.
3. Para federação, um provedor de identidade SAML autentica o usuário e emite uma asserção. `AssumeRoleWithSAML` a troca por credenciais temporárias de perfil. Um token de provedor OpenID Connect (OIDC) é trocado por meio de `AssumeRoleWithWebIdentity`.
4. Para acesso SAML ao console, o navegador envia a asserção para o endpoint de login da AWS. O endpoint obtém credenciais temporárias de perfil e redireciona o navegador por uma URL de login do console.

| Necessidade | Operação do AWS STS |
|---|---|
| Asserção SAML | `AssumeRoleWithSAML` |
| Token OIDC | `AssumeRoleWithWebIdentity` |
| Broker personalizado com credenciais de longo prazo de usuário do IAM | `GetFederationToken` |
| Credenciais de usuário com informações de MFA | `GetSessionToken` |

### Dicas para a prova

- Se a questão mencionar agrupar perfis por departamento em seus ARNs, pense em caminhos do IAM, porque os caminhos formam uma hierarquia nesses ARNs.
- Se a questão mencionar que uma negação por Região bloqueia ações de serviços globais, pense em exceções com `NotAction`, porque as ações listadas são excluídas dessa negação.
- Se a questão mencionar um perfil federado usando uma política de diretório inicial no S3 feita para usuários do IAM, pense em `aws:username`, porque essa variável não está disponível em solicitações de perfil. Provedores SAML e OIDC podem passar atributos de identidade como tags de sessão.
- Se a questão mencionar que um usuário SAML precisa acessar o AWS Management Console, pense no endpoint de login da AWS, porque ele recebe a asserção e obtém credenciais temporárias de perfil.

### Para lembrar

- `AssumeRoleWithSAML` e `AssumeRoleWithWebIdentity` não exigem credenciais da AWS existentes para a chamada.
- `GetSessionToken` retorna credenciais baseadas nas permissões do usuário chamador e pode incluir informações de autenticação MFA.

> **Pegadinha:** Excluir uma ação de uma negação com `NotAction` não concede essa ação.
