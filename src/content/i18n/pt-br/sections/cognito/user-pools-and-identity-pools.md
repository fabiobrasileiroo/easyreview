---
source: d6f50fef200b
title: Grupos de usuários e grupos de identidades
facts:
  purpose: O Amazon Cognito é uma plataforma de identidade para aplicações web e móveis; ele autentica e autoriza usuários a partir de seu diretório integrado, de um diretório corporativo ou de provedores de identidade para consumidores, como Google e Facebook.
  user-pools: Um grupo de usuários do Cognito é um diretório de usuários que autentica usuários para uma aplicação ou API e emite JSON web tokens (JWTs) que a aplicação pode verificar; ele também oferece suporte a login único (SSO) por meio de provedores de identidade SAML 2.0 e OIDC.
  identity-pools: Um grupo de identidades do Cognito fornece credenciais temporárias da AWS a usuários convidados ou usuários autenticados por meio de provedores configurados, incluindo grupos de usuários do Cognito, provedores sociais e provedores SAML e OIDC.
  policy-variable: As políticas de função de um grupo de identidades podem usar a variável de política ${cognito-identity.amazonaws.com:sub} para restringir o acesso a cada identidade, por exemplo, a um prefixo do S3 com o nome do ID da identidade.
  leading-keys: A chave de condição dynamodb:LeadingKeys corresponde à chave de partição dos itens solicitados, permitindo que uma política limite cada usuário aos itens cuja chave de partição seja igual ao seu próprio ID.
  app-client: Um cliente de aplicação de grupo de usuários do Amazon Cognito configura como uma aplicação interage com o grupo de usuários para autenticar usuários.
  local-user-mfa: Os grupos de usuários do Amazon Cognito podem tornar a autenticação multifator (MFA) opcional ou obrigatória para usuários locais; a autenticação de usuários federados é gerenciada pelo respectivo provedor de identidade.
  contact-verification: Os grupos de usuários do Amazon Cognito podem verificar um endereço de e-mail com um código ou link enviado por e-mail e um número de telefone com um código por SMS.
  managed-login: Os grupos de usuários do Amazon Cognito fornecem páginas de login gerenciado cujos logotipos, planos de fundo e estilos podem ser personalizados para uma aplicação.
  sync-data: O Amazon Cognito Sync, que sincroniza dados associados a identidades entre dispositivos, está fechado para novos clientes; a AWS direciona novas aplicações para o AWS AppSync ou o DynamoDB.
  sync-closed: O Amazon Cognito Sync está fechado para novos clientes; a AWS indica o AWS AppSync e o DynamoDB como alternativas.
  sync-push: A sincronização por push do Cognito Sync notifica os dispositivos inscritos quando um conjunto de dados é alterado.
  identity-id: Um grupo de identidades fornece um ID de identidade que o provedor de credenciais usa para obter credenciais temporárias da AWS.
  adaptive-risk: A autenticação adaptativa do Cognito pode exigir MFA para um nível de risco de login selecionado quando o grupo de usuários tiver um fator disponível.
  workforce-identity-center: O IAM Identity Center fornece acesso da força de trabalho a contas e aplicações da AWS.
cards:
  cognito-001:
    q: Para uma aplicação que usa grupos de usuários do Amazon Cognito com provedores de identidade sociais ou SAML 2.0, o que o grupo de usuários gerencia?
    a: Os grupos de usuários do Amazon Cognito autenticam os usuários da aplicação e oferecem suporte a provedores de identidade sociais e SAML 2.0.
  cognito-002:
    q: Qual é a diferença entre um grupo de usuários e um grupo de identidades do Amazon Cognito?
    a: |-
      - Grupo de usuários: um diretório de usuários que autentica os usuários na aplicação
      - Grupo de identidades: fornece a usuários autenticados ou convidados credenciais temporárias da AWS para acessar recursos da AWS
  cognito-003:
    q: Uma empresa deve usar o Amazon Cognito para dar aos seus funcionários acesso ao AWS Management Console?
    a: Não. O Cognito é para usuários de aplicações. O acesso de funcionários a contas da AWS é feito com o IAM Identity Center ou o IAM.
  cognito-004:
    q: Uma aplicação móvel precisa permitir que usuários autenticados ou convidados acessem recursos da AWS. Qual recurso do Amazon Cognito fornece suas credenciais da AWS?
    a: Um grupo de identidades do Amazon Cognito emite credenciais da AWS para usuários autenticados ou convidados.
  cognito-005:
    q: Um grupo de usuários do Amazon Cognito pode autenticar usuários por meio de provedores de identidade corporativos SAML 2.0 ou OIDC?
    a: Sim. O Amazon Cognito oferece suporte a diretórios de usuários integrados, bem como a login único por meio de provedores de identidade SAML 2.0, OIDC e sociais.
  cognito-006:
    q: O que um grupo de usuários do Amazon Cognito fornece ao back-end de uma aplicação autenticada para verificar a autenticação do usuário?
    a: JSON web tokens (JWTs). A aplicação ou a API verifica os tokens emitidos pelo grupo de usuários.
  cognito-007:
    q: Uma aplicação móvel já autentica usuários por meio de um provedor de identidade SAML. Qual componente do Amazon Cognito pode fornecer a esses usuários credenciais temporárias da AWS sem adicionar um grupo de usuários?
    a: Um grupo de identidades. Ele pode aceitar identidades autenticadas diretamente de provedores externos.
  cognito-008:
    q: Uma aplicação web usa o diretório de usuários local do Amazon Cognito e precisa de um segundo fator de autenticação. Qual recurso do grupo de usuários se aplica?
    a: Autenticação multifator (MFA). Os grupos de usuários podem torná-la opcional ou obrigatória para usuários locais.
  cognito-009:
    q: Como um grupo de usuários do Amazon Cognito pode confirmar que um usuário controla um endereço de e-mail ou número de telefone?
    a: Enviando um código ou link de verificação por e-mail, ou um código de verificação por SMS para um número de telefone.
  cognito-010:
    q: Uma equipe quer que o Amazon Cognito forneça as páginas de login da sua aplicação com a identidade visual da equipe. Qual recurso do grupo de usuários se aplica?
    a: Login gerenciado. Personalize os logotipos, planos de fundo e estilos das páginas.
  cognito-022:
    q: O que uma nova aplicação deve usar para sincronizar dados entre dispositivos ao considerar o Amazon Cognito Sync?
    a: Considere o AWS AppSync ou o DynamoDB. O Cognito Sync está fechado para novos clientes.
  cognito-026:
    q: Um ID de identidade do Amazon Cognito é uma credencial da AWS?
    a: Não. O provedor de credenciais usa o ID de identidade para obter credenciais temporárias da AWS.
  cognito-029:
    q: Como uma aplicação existente do Amazon Cognito Sync pode notificar outros dispositivos sobre um conjunto de dados alterado?
    a: Habilite a sincronização por push para que os dispositivos inscritos recebam notificações de atualização.
  cognito-030:
    q: Como um grupo de usuários do Amazon Cognito pode desafiar um login arriscado com outro fator?
    a: Configure a autenticação adaptativa para exigir MFA para o nível de risco e disponibilize um fator de MFA.
  cognito-031:
    q: Qual serviço da AWS gerencia de forma centralizada o acesso da força de trabalho a contas e aplicações da AWS?
    a: IAM Identity Center.
---
O Amazon Cognito gerencia a identidade dos usuários dos suas aplicações web e móveis: cadastro, login, logins sociais e corporativos e acesso a recursos da AWS a partir da aplicação.

### Como funciona

1. Um **grupo de usuários** armazena usuários e realiza o login deles, ou federa o login para provedores Google, Facebook, SAML ou OIDC. Um **cliente de aplicação** configura como uma aplicação autentica usuários nesse grupo de usuários.
2. A aplicação ou a API verifica os JSON web tokens (JWTs) do grupo de usuários. O login gerenciado fornece páginas de login que podem usar a identidade visual da aplicação. Os grupos de usuários podem verificar endereços de e-mail ou números de telefone e adicionar autenticação multifator (MFA) para usuários locais.
3. Um **grupo de identidades** fornece credenciais temporárias da AWS, para que a aplicação possa acessar recursos da AWS diretamente. Configure provedores confiáveis, como um grupo de usuários, um provedor social ou um provedor SAML ou OIDC; um grupo de usuários não é obrigatório.

Um ID de identidade identifica um usuário de um grupo de identidades. O provedor de credenciais o utiliza para obter credenciais temporárias.

Para clientes existentes, o Cognito Sync pode sincronizar dados associados a identidades e notificar dispositivos inscritos quando um conjunto de dados é alterado. Ele está fechado para novos clientes; a AWS lista o AppSync e o DynamoDB como alternativas.

### Dicas para a prova

- Se a questão mencionar que funcionários precisam de acesso a contas e aplicações da AWS, pense no IAM Identity Center, pois ele gerencia o acesso da força de trabalho.
- Se a questão mencionar que uma identidade existente precisa ter dados sincronizados entre dispositivos, pense no Cognito Sync, pois ele armazena conjuntos de dados associados a identidades e pode notificar dispositivos inscritos.
- Se a questão mencionar para desafiar logins arriscados, pense na autenticação adaptativa com um fator de MFA disponível, pois as respostas a riscos podem exigir MFA.
- Se a questão mencionar para adicionar um segundo fator para usuários locais da aplicação, pense na MFA do grupo de usuários, pois ela pode ser opcional ou obrigatória.
- Se a questão mencionar que uma aplicação já possui um provedor SAML, mas precisa de credenciais da AWS, pense em um grupo de identidades, pois ele pode aceitar identidades externas diretamente.
- Se a questão mencionar páginas de login com identidade visual própria sem precisar criá-las, pense no login gerenciado, pois o Cognito fornece páginas personalizáveis.
- Se a questão mencionar cadastro e login para uma aplicação web ou móvel, pense nos grupos de usuários do Amazon Cognito.
- Se a questão mencionar configurar uma aplicação para autenticar em um grupo de usuários do Cognito, pense no cliente de aplicação do grupo de usuários, pois os clientes de aplicação definem as configurações de autenticação da aplicação.
- Se a questão mencionar que usuários da aplicação precisam de acesso temporário a recursos da AWS, pense nos grupos de identidades do Cognito.

### Para lembrar

- Grupos de usuários autenticam; grupos de identidades entregam credenciais da AWS.
- Aplicações e APIs verificam os JWTs emitidos pelos grupos de usuários.
- A verificação de e-mail usa um código ou link; a verificação de telefone usa um código por SMS.
- A MFA do grupo de usuários se aplica a usuários locais; a autenticação federada permanece com o provedor de identidade.

> **Pegadinha:** O Cognito é para clientes do sua aplicação, não para a sua força de trabalho no console da AWS.
