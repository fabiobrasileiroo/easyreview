---
source: dc99b814e55f
title: Federação SAML e OIDC
facts:
  adfs-saml: O Microsoft Active Directory Federation Services pode atuar como um provedor de identidade SAML 2.0 para federação na AWS.
  federation-purpose: A federação permite que identidades autenticadas externamente acessem a AWS por meio de perfis sem criar um usuário do IAM para cada identidade.
  oidc-flow: A federação OIDC troca um token do provedor de identidade por credenciais temporárias de perfil usando AssumeRoleWithWebIdentity.
  oidc-no-aws-keys: AssumeRoleWithWebIdentity não exige que o chamador possua credenciais de segurança da AWS.
  oidc-trust: Uma política de confiança de perfil OIDC do GitHub especifica o provedor do IAM e restringe aud a sts.amazonaws.com e sub a repositórios ou branches aprovados.
  oidc-sub-required: O IAM rejeita a criação ou atualização de uma política de confiança do GitHub se token.actions.githubusercontent.com:sub estiver ausente, nulo ou contiver apenas um curinga.
  cognito-credentials: Os identity pools do Cognito emitem credenciais temporárias da AWS para usuários autenticados ou convidados de aplicações, com acesso definido por perfis do IAM.
  saml-provider-config: Para federação SAML direta no IAM, faça upload dos metadados do provedor no IAM e crie um perfil com as permissões adequadas que confie nesse provedor.
  oidc-claims: Na confiança OIDC, aud identifica o público-alvo pretendido e sub identifica o sujeito representado pelo token.
  workforce-access: A AWS recomenda o IAM Identity Center para gerenciar de forma centralizada o acesso humano a múltiplas contas.
  identity-broker: Se um repositório de identidades não for compatível com SAML 2.0, uma aplicação de identity broker personalizada pode autenticar usuários, solicitar credenciais temporárias ao AWS STS e entregá-las aos usuários.
  saml-duration: AssumeRoleWithSAML usa por padrão uma sessão de uma hora; a duração solicitada começa em 15 minutos e é limitada pelo máximo do perfil e pelo limite de sessão da asserção.
  federated-prefix: Uma política baseada em identidade do S3 pode usar ${aws:userid}, que é resolvido para role-id:RoleSessionName para o principal do perfil federado, para restringir o acesso ao prefixo inicial desse principal.
  saml-console-flow: Para acesso ao console, o navegador envia a asserção SAML por POST para o endpoint de login da AWS, que chama AssumeRoleWithSAML para o usuário; quando a asserção mapeia vários perfis, o usuário escolhe um.
  federated-passwords: Quando um provedor de identidade externo ou o Active Directory é a origem de identidades, esse sistema define e aplica as regras de senha dos usuários, e não o IAM Identity Center.
cards:
  iam-134:
    q: Como o Microsoft Active Directory Federation Services pode fornecer acesso federado à AWS?
    a: Use o AD FS como um provedor de identidade SAML 2.0.
  iam-016:
    q: Um job do GitHub Actions precisa de acesso à AWS sem chaves de acesso armazenadas e apenas a partir de uma branch de repositório aprovada. O que a equipe deve configurar?
    a: Um provedor OIDC do IAM e confiança de perfil restrito por público-alvo (audience) e sujeito (subject) e, em seguida, AssumeRoleWithWebIdentity. Para o GitHub, use aud sts.amazonaws.com e sub para o repositório e a branch aprovados.
  iam-024:
    q: Um chamador do AWS STS AssumeRoleWithWebIdentity precisa ter credenciais de segurança da AWS existentes?
    a: Não. O chamador não precisa de credenciais de segurança da AWS.
  iam-054:
    q: Uma aplicação precisa de acesso limitado à AWS tanto para usuários autenticados quanto para convidados. Qual componente de federação fornece as credenciais?
    a: Um identity pool do Cognito. Ele emite credenciais temporárias da AWS regidas por perfis do IAM para identidades autenticadas e de convidados.
  iam-108:
    q: Um diretório LDAP local não oferece suporte a SAML, e os usuários ainda precisam obter acesso à AWS sem usuários do IAM. Qual padrão se aplica?
    a: Um identity broker personalizado que autentica os usuários no LDAP e solicita credenciais de curta duração ao AWS STS para eles.
  iam-238:
    q: Os funcionários fazem login na AWS por meio de um provedor de identidade externo. A equipe de segurança altera a política de senhas da conta do IAM para exigir senhas mais longas, e nada muda para eles. Por quê?
    a: |-
      O provedor de identidade define e aplica as regras de senha de seus usuários.
      A política de senhas da conta do IAM aplica-se apenas às senhas de usuários do IAM, portanto altere a regra no provedor de identidade.
diagrams:
  iam-federation-exchange:
    title: Evidência do provedor se torna credenciais de perfil da AWS
    nodes:
      provider:
        label: Provedor de identidade
        info: O provedor autentica a identidade e emite uma asserção SAML ou um token OIDC.
      sts:
        info: AssumeRoleWithSAML ou AssumeRoleWithWebIdentity verifica a confiança do perfil.
      resource:
        label: Bucket S3
        info: As requisições usam credenciais temporárias do perfil e ficam sujeitas às permissões do perfil.
    edges:
      provider>sts: evidência
      sts>resource: credenciais de perfil
    steps:
      - Troque a evidência do provedor por meio da operação correspondente do STS.
      - A aplicação usa as credenciais de perfil retornadas para acessar os recursos permitidos da AWS.
  iam-saml-console-entry:
    title: Login SAML no console
    nodes:
      browser:
        label: Navegador
        sub: Asserção do IdP
      signin:
        label: Login da AWS
        sub: Solicita credenciais do STS
      console:
        label: Console da AWS
    steps:
      - O navegador envia a asserção SAML do provedor de identidade por POST para o login da AWS.
      - O login da AWS obtém credenciais temporárias de perfil e redireciona o navegador para o console.
---
A federação permite que identidades autenticadas externamente acessem a AWS por meio de perfis sem criar um usuário do IAM para cada identidade. A confiança do OpenID Connect (OIDC) pode verificar reivindicações (claims) do token, como o público-alvo (audience) e o sujeito (subject).

### Como funciona

1. Configure o provedor e uma política de confiança do perfil. Para federação SAML direta no IAM, faça upload dos metadados do provedor no IAM e crie o perfil confiável com suas permissões.
2. Para acesso ao console, o navegador envia a asserção SAML por POST para o endpoint de login da AWS, que chama `AssumeRoleWithSAML` para o usuário.
3. Troque um token do provedor OIDC por credenciais temporárias de perfil por meio de `AssumeRoleWithWebIdentity`. O chamador não precisa de credenciais de segurança da AWS.
4. Restrinja a confiança OIDC ao provedor e às claims apropriadas, que são os campos do token. `aud` é o público-alvo pretendido; `sub` é o sujeito. Para o GitHub Actions, restrinja `aud` a `sts.amazonaws.com` e `sub` aos repositórios ou branches aprovados.
5. Para usuários de aplicações, incluindo convidados, um identity pool do Cognito pode fornecer credenciais controladas por perfis do IAM. Se um repositório de identidades não oferecer suporte a SAML, um identity broker personalizado pode autenticar usuários e solicitar credenciais temporárias ao AWS STS.

### Dicas para a prova

- Se a questão mencionar que uma sessão federada precisa de seu próprio prefixo inicial no S3, pense na variável de política aws:userid, porque ela restringe o caminho do recurso à identidade dessa sessão.
- Se a questão mencionar federar um login do Active Directory Federation Services na AWS, pense em federação SAML, porque o AD FS pode atuar como provedor de identidade.
- Se a questão mencionar que um CI externo precisa de acesso sem chaves da AWS armazenadas, pense em federação de perfil OIDC, porque o token dele pode ser trocado por credenciais temporárias.
- Se a questão mencionar que identidades autenticadas externamente precisam de acesso à AWS sem usuários individuais do IAM, pense em federação, porque os perfis permitem que essas identidades acessem a AWS.
- Se a questão mencionar que usuários web ou móveis incluem convidados que precisam de acesso limitado à AWS, pense em identity pool do Cognito, porque ele fornece credenciais temporárias da AWS controladas por perfis.

### Para lembrar

- Para acesso gerenciado centralmente da força de trabalho a múltiplas contas, considere o IAM Identity Center.
- O IAM rejeita políticas de confiança do GitHub em que `token.actions.githubusercontent.com:sub` esteja ausente, nulo ou seja apenas um curinga.
- Usuários federados não têm senha do IAM: defina as regras de senha no provedor de identidade.

> **Pegadinha:** Um provedor OIDC compartilhado por si só não restringe o acesso ao seu repositório. Restrinja o público-alvo (audience) e o sujeito (subject).
