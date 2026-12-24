---
source: 895771d5266c
title: Identidades, perfis do IAM e perfis de instância
facts:
  role-trust: Uma política de confiança do perfil do IAM controla quem pode assumir o perfil do IAM.
  role-permissions: Uma política de permissões do perfil do IAM define suas ações e recursos permitidos. A AWS avalia as políticas aplicáveis quando o perfil do IAM faz uma solicitação, portanto editar permissões pode afetar sessões que já estão ativas.
  profile-limit: Um perfil de instância pode conter apenas um perfil do IAM; um perfil do IAM pode aparecer em vários perfis de instância.
  group-members: Grupos do IAM contêm usuários, e os usuários recebem permissões de políticas anexadas aos seus grupos.
  group-not-principal: Um grupo de usuários do IAM distribui permissões, mas não pode se autenticar, fazer login nem ser um Principal em uma política de recurso.
  group-no-nesting: Grupos do IAM não podem conter outros grupos.
  key-limit: Um usuário do IAM pode ter no máximo duas chaves de acesso.
  key-rotation: Para rotacionar sem interromper aplicações, crie uma segunda chave enquanto a primeira estiver ativa, atualize as aplicações, inspecione o uso da chave antiga, desative a chave antiga, teste e só então a exclua.
  mfa-purpose: A MFA exige um mecanismo de autenticação adicional além das credenciais de login.
  mfa-factors: Uma senha é algo que você sabe; uma chave de segurança é algo que você possui; uma biometria é algo que você é.
  mfa-separate: O usuário-raiz (root) e os usuários do IAM têm credenciais e configurações de MFA separadas.
  codeartifact-token-permissions: A obtenção do token de autorização do CodeArtifact exige tanto sts:GetServiceBearerToken quanto codeartifact:GetAuthorizationToken.
  cloudwatch-agent-role: O agente do CloudWatch no EC2 pode usar um perfil do IAM da instância com CloudWatchAgentServerPolicy para publicar dados.
  metadata-definition: Os metadados da instância fornecem informações para aplicações em uma instância EC2, incluindo credenciais temporárias de perfil do IAM.
  vpc-definition: Uma VPC é uma rede virtual logicamente isolada.
  user-quota: Uma conta da AWS pode ter no máximo 5.000 usuários do IAM, uma cota que não pode ser aumentada.
  attach-running: Um perfil do IAM pode ser anexado a uma instância EC2 em execução ou interrompida; uma instância com um perfil do IAM precisa tê-lo substituído para usar outro diferente.
  cli-instance-credentials: A AWS CLI em execução em uma instância EC2 pode obter credenciais temporárias dos metadados da instância para o perfil do IAM anexado a essa instância.
  role-session-duration: Uma sessão do AssumeRole dura uma hora por padrão e pode ser definida de 15 minutos até a duração máxima de sessão do perfil do IAM; o encadeamento de perfis do IAM (role chaining), que usa as credenciais de um perfil do IAM para assumir outro, limita a sessão a uma hora.
  cli-precedence: A AWS CLI verifica as fontes de credenciais em ordem de precedência, selecionando arquivos de credenciais compartilhadas antes das credenciais dos metadados do perfil de instância do EC2 quando ambos existem.
  sqs-queue-actions: Políticas do IAM podem conceder SQS SendMessage, ReceiveMessage e DeleteMessage em recursos de fila especificados.
  get-role-policy: IAM GetRole recupera informações do perfil do IAM; GetRolePolicy recupera uma política inline incorporada em um perfil do IAM.
  role-arn-pattern: Um ARN de perfil do IAM identifica sua conta e um curinga (wildcard) na sua parte de recurso pode corresponder a vários perfis do IAM.
  autoscaling-role-delete: Exclua todos os grupos do Auto Scaling dependentes antes de excluir seu perfil vinculado ao serviço.
  ec2-service-assumption: O Amazon EC2 é um service principal que pode assumir um perfil do IAM para código em execução no serviço.
cards:
  iam-011:
    q: A política de confiança de um perfil do IAM concede à sessão resultante permissão para ler dados da aplicação?
    a: Não. Ela controla quem pode assumir o perfil do IAM. A política de permissões do perfil do IAM define suas permissões de recurso.
  iam-025:
    q: Quantos perfis do IAM um perfil de instância pode conter e um perfil do IAM pode aparecer em mais de um perfil de instância?
    a: Um perfil de instância pode conter um perfil do IAM; um perfil do IAM pode aparecer em vários perfis de instância.
  iam-027:
    q: Uma aplicação ainda usa uma chave de acesso de usuário do IAM. Como a equipe pode rotacionar a chave sem interromper o acesso?
    a: Crie a segunda chave, atualize as aplicações, inspecione o uso da chave antiga, desative a chave antiga, teste a nova chave e exclua a antiga após confirmar a migração.
  iam-028:
    q: Um grupo do IAM pode conter outro grupo ou ser nomeado como Principal em uma política de bucket do S3?
    a: Não. Grupos distribuem permissões aos seus usuários membros. Eles não podem se autenticar nem fazer login, portanto não podem ser principals em uma política de recurso.
  iam-030:
    q: Por que ativar a MFA no usuário-raiz (root) da AWS não ativa a MFA para todos os usuários do IAM?
    a: O usuário-raiz (root) e os usuários do IAM têm configurações de MFA separadas. Cada identidade precisa do seu próprio fator de autenticação adicional.
  iam-031:
    q: Na MFA da AWS, o que distingue uma senha de uma chave de segurança ou biometria?
    a: Uma senha é um fator de conhecimento; uma chave de segurança é um fator de posse; uma biometria é um fator de inerência. A MFA combina fatores.
  iam-109:
    q: Uma aplicação tem 2 milhões de clientes que precisam de acesso à AWS. Cada um deve receber um usuário do IAM?
    a: Não. Uma conta permite no máximo 5.000 usuários do IAM; use federação ou o Amazon Cognito para identidades de clientes.
  iam-112:
    q: Uma aplicação em uma instância EC2 em execução agora precisa de acesso ao S3, e a instância não tem nenhum perfil do IAM. Ela precisa ser reiniciada com uma nova instância?
    a: Não. **Anexe um perfil do IAM** (por meio de um perfil de instância) à instância em execução. Um perfil do IAM existente seria substituído, não empilhado.
  iam-121:
    q: Um script usa a AWS CLI no Amazon EC2 e precisa de permissões da AWS sem armazenar chaves de acesso de longo prazo. Como ele pode obter credenciais?
    a: Use o perfil do IAM anexado à instância. A AWS CLI pode obter suas credenciais temporárias nos metadados da instância.
  iam-146:
    q: Uma instância EC2 tem um perfil do IAM anexado, mas um comando da AWS CLI nessa instância usa uma chave antiga de usuário do IAM. Por quê?
    a: A AWS CLI verifica arquivos de credenciais compartilhadas antes dos metadados do perfil de instância do EC2. Remova ou sobrescreva as credenciais de maior prioridade para que ela use o perfil do IAM da instância.
  iam-158:
    q: Uma aplicação usa uma sessão ativa de perfil do IAM quando um administrador altera a política de permissões do perfil do IAM. A sessão precisa expirar antes que suas solicitações possam ser afetadas?
    a: Não. A AWS avalia as políticas aplicáveis nas solicitações, portanto alterações de permissão podem afetar uma sessão ativa de perfil do IAM.
  iam-200:
    q: Para um perfil do IAM anexado ao Amazon EC2, quem assume o perfil do IAM e onde a AWS CLI na instância pode obter suas credenciais?
    a: O serviço Amazon EC2 assume o perfil do IAM. A AWS CLI obtém credenciais temporárias do perfil do IAM nos metadados da instância.
diagrams:
  iam-ec2-credentials:
    title: Aplicações EC2 usam credenciais temporárias de perfil do IAM
    nodes:
      role:
        label: Perfil do IAM no perfil
        info: A confiança controla a assunção; as permissões controlam o acesso aos recursos.
      app:
        label: Aplicação EC2
        info: Um provedor do SDK obtém e atualiza credenciais nos metadados da instância.
      data:
        label: Bucket do S3
        info: As solicitações usam credenciais temporárias do perfil do IAM.
    edges:
      role>app: credenciais
      app>data: solicitação assinada
    steps:
      - O perfil de instância expõe as credenciais do perfil do IAM por meio dos metadados do EC2.
      - A aplicação usa as credenciais para ações permitidas pelo perfil do IAM.
---
As identidades do IAM determinam quem faz uma solicitação. Um perfil do IAM fornece permissões por meio de uma sessão temporária, período durante o qual as credenciais temporárias são válidas. Um perfil de instância conecta um perfil do IAM a uma instância EC2 para que suas aplicações possam usar essas credenciais.

### Como funciona

1. Defina a política de confiança do perfil do IAM para identificar quem pode assumi-lo. Anexe uma política de permissões para as ações e os recursos de que a aplicação precisa. As políticas aplicáveis são avaliadas nas solicitações, portanto alterações nas permissões podem afetar sessões que já estão ativas.
2. Anexe um perfil do IAM a uma instância EC2 em execução ou interrompida. Um perfil de instância pode conter um perfil do IAM.
3. O serviço Amazon EC2 assume o perfil do IAM. As aplicações e a AWS CLI podem obter as credenciais temporárias do perfil do IAM anexado nos metadados da instância EC2, informações disponíveis para o software em execução na instância.
4. Para acesso humano, grupos do IAM distribuem políticas aos seus usuários membros. A autenticação multifator (MFA) adiciona um fator independente: uma senha é algo que se sabe, uma chave de segurança é algo que se possui e uma biometria é algo inerente à pessoa.
5. Se uma aplicação ainda usa uma chave de acesso de usuário, crie a substituta enquanto a chave antiga estiver ativa. Atualize todos os consumidores, inspecione o uso, desative a chave antiga, teste e só então a exclua após confirmar a transição.

### Dicas para a prova

- Se a questão mencionar conceder acesso SQS a uma aplicação, pense em SendMessage, ReceiveMessage e DeleteMessage nos ARNs das filas necessárias. ARNs de perfil do IAM incluem o ID da conta e podem usar um curinga (wildcard) no recurso.
- Se a questão mencionar inspecionar um perfil do IAM, pense em GetRole para detalhes do perfil do IAM e GetRolePolicy para sua política inline. Exclua os grupos do Auto Scaling dependentes antes de excluir seu perfil vinculado ao serviço.
- Se a questão mencionar que o EC2 precisa de acesso à AWS sem chaves incorporadas, pense em um perfil do IAM anexado, pois a aplicação pode obter credenciais temporárias dos metadados da instância.
- Se a questão mencionar que assumir o perfil do IAM funciona, mas uma leitura falha, pense na política de permissões do perfil do IAM, pois a política de confiança autoriza apenas a assunção.
- Se a questão mencionar que a AWS CLI no EC2 ignora o perfil do IAM anexado à instância, pense em credenciais compartilhadas ou variáveis de ambiente, pois a ordem de precedência da CLI as verifica antes dos metadados da instância.
### Para lembrar

- Um perfil de instância contém um perfil do IAM. Um perfil do IAM pode estar em vários perfis de instância.
- Um usuário pode ter no máximo duas chaves de acesso, permitindo sobreposição entre a chave antiga e a substituta.
- Políticas de grupo contribuem para as permissões dos usuários. Grupos não podem fazer login, ser aninhados nem ser nomeados como principals, as identidades autenticadas nas solicitações.
- O usuário-raiz (root) e os usuários do IAM têm configurações de MFA separadas.
- Um token do CodeArtifact exige `sts:GetServiceBearerToken` e `codeartifact:GetAuthorizationToken`. Um agente do CloudWatch no EC2 pode usar um perfil do IAM da instância com `CloudWatchAgentServerPolicy`.
- AssumeRole: uma hora por padrão, de 15 minutos até o máximo do perfil do IAM. Encadeamento de perfis do IAM (role chaining): no máximo uma hora.

> **Pegadinha:** Ativar a MFA no usuário-raiz (root) não configura a MFA para os usuários do IAM da conta.
