---
source: 81bcce8edd7b
title: Limites de permissões e políticas de sessão
facts:
  boundary-ceiling: Um limite de permissões é uma política gerenciada que restringe o que as políticas de identidade podem conceder a um usuário ou perfil do IAM.
  boundary-no-grant: Um limite de permissões não concede nada por si só.
  boundary-overlap: Uma concessão de identidade deve coincidir com o Allow do limite; um Deny explícito em qualquer um dos dois bloqueia o acesso.
  session-scope: Políticas de sessão passadas para sessões de perfil ou de usuário federado limitam as concessões de políticas de identidade para aquela sessão.
  role-session-overlap: As políticas de sessão do AssumeRole não podem adicionar permissões às políticas de identidade do perfil.
  federated-overlap: Uma sessão GetFederationToken recebe a interseção das políticas do usuário do IAM e das políticas de sessão passadas. Uma política baseada em recurso que especifica a sessão do usuário federado pode conceder acesso que as políticas de sessão não limitam.
  resource-exception: Concessões diretas na mesma conta para entidades principais de usuário ou sessão têm regras de negação implícita diferentes das concessões para ARNs de perfil.
  require-boundary: A criação delegada de perfis pode exigir que iam:PermissionsBoundary seja igual ao ARN de uma política aprovada.
  protect-boundary: Administradores delegados do IAM não devem editar políticas de limite nem remover limites de si mesmos ou de usuários gerenciados; a delegação também deve proteger as identidades de administrador.
  no-service-linked-boundary: Não é possível definir um limite de permissões em um perfil vinculado a serviço.
  delegated-user-boundary: Um administrador delegado de usuários do IAM pode ser limitado a criar usuários com um limite aprovado e definir os limites de usuários existentes apenas para essa política; o delegado também precisa de suas próprias permissões restritas.
  boundary-entities: A AWS oferece suporte a limites de permissões para usuários do IAM e perfis do IAM, as entidades do IAM; um grupo de usuários não é uma delas.
  scp-account-cap: Uma política de controle de serviços define as permissões máximas disponíveis para os usuários e perfis do IAM das contas-membro em uma organização, e não concede nada.
  boundary-removal-actions: Remover o limite de permissões de um perfil pode ampliar suas permissões, porque tudo o que suas políticas de permissões concedem passa a valer. A operação de API é DeleteRolePermissionsBoundary.
  boundary-not-inherited: Um limite restringe apenas a identidade na qual é definido. Um administrador delegado pode criar um usuário com acesso que o administrador não tem, a menos que uma condição force um limite em cada nova identidade.
cards:
  iam-004:
    q: Uma equipe quer limitar o máximo de permissões que políticas de identidade podem conceder a um perfil do IAM. Qual recurso do IAM ela deve usar?
    a: Um limite de permissões. O limite restringe as concessões de identidade para um usuário ou perfil e não concede nada por si só. Um perfil vinculado a serviço não pode ter um limite.
  iam-007:
    q: O que faz uma política de sessão do AWS STS passada para AssumeRole?
    a: Ela limita as concessões de políticas de identidade dessa sessão à interseção com as permissões do perfil. Ela não pode adicionar permissões à política de identidade do perfil.
  iam-023:
    q: Um líder de equipe precisa criar perfis do IAM sem ultrapassar um teto de privilégios aprovado. Como um administrador deve delegar esse trabalho?
    a: Exija o ARN da política iam:PermissionsBoundary aprovada durante a criação do perfil. Impeça a remoção do limite ou edições de política, inclusive pelo delegado, e proteja as identidades de administrador contra alterações delegadas.
  iam-037:
    q: O limite de um usuário do IAM permite acesso ao S3, mas nenhuma política de identidade ou de recurso o concede. O usuário pode ler objetos do S3?
    a: Não. Um limite restringe concessões e não cria nenhuma.
  iam-170:
    q: Um delegado do IAM deve criar usuários apenas sob um limite de permissões aprovado. O que a delegação deve impor além de anexar esse limite aos novos usuários?
    a: Exigir o limite aprovado na criação e nas atualizações de limite, e restringir as próprias permissões do delegado. Proteger a política de limite contra edições e remoção.
  iam-203:
    q: Todos os usuários do IAM em um grupo de usuários do IAM devem permanecer dentro de um teto de permissões. Um administrador pode anexar um limite de permissões ao grupo?
    a: |-
      Não. Um limite vai em um usuário ou perfil do IAM, nunca em um grupo.
      Defina-o em cada membro ou no perfil que os membros assumem. Um teto para contas-membro inteiras é uma SCP.
  iam-240:
    q: Um administrador delegado do IAM com um limite de permissões cria um perfil. O novo perfil acessa serviços fora do limite do administrador. Por quê, e o que fecha essa brecha?
    a: |-
      Um limite não é herdado pelas identidades que seu titular cria.
      Permita `iam:CreateRole` apenas quando `iam:PermissionsBoundary` for igual à política aprovada, para que cada novo perfil carregue o limite.
---
Os limites de permissões permitem que um administrador delegue o gerenciamento do IAM enquanto restringe o que as políticas de identidade podem conceder. Uma política de sessão aplica uma restrição adicional a uma sessão temporária. Pense em cada uma como um filtro sobre uma concessão.

### Como funciona

1. Anexe uma política gerenciada como o limite de um usuário ou perfil do IAM. Um Allow de política de identidade também precisa ser permitido por esse limite.
2. Ao solicitar uma sessão de perfil ou de usuário federado, passe uma política de sessão para restringir suas permissões de política de identidade. Para `AssumeRole`, ela faz interseção com as permissões do perfil; para `GetFederationToken`, ela faz interseção com as políticas do usuário chamador.
3. Ao delegar a criação de perfis, exija que `iam:PermissionsBoundary` seja igual ao ARN da política aprovada. Para criação delegada de usuários, também exija o limite aprovado ao criar usuários ou alterar seus limites. Restrinja as próprias permissões do delegado, impeça edições ou remoção das proteções de limite e exclua identidades de administrador protegidas das alterações delegadas.
4. Inspecione concessões de recurso separadamente. Uma política que especifica diretamente um usuário ou sessão tem regras de negação implícita diferentes de uma que especifica um ARN de perfil.

### Dicas para a prova

- Se a questão mencionar que desenvolvedores precisam criar perfis dentro de um teto central de permissões, pense em limite obrigatório mais proteção contra remoção e modificação, porque um teto editável pode ser contornado.
- Se a questão mencionar que uma sessão de perfil deve ter menos permissões, pense em política de sessão, porque ela restringe as concessões de política de identidade daquela sessão.
- Se a questão mencionar limitar todos em um grupo de usuários, pense em um limite em cada usuário ou no perfil que eles assumem, porque um grupo não pode ter um.
- Se a questão mencionar limitar todos os usuários e perfis em contas-membro inteiras, pense em política de controle de serviços, porque ela define o teto para essas contas sem editar cada identidade.

### Para lembrar

- Um limite pode ser aplicado a um usuário ou perfil, mas não a um grupo de usuários ou a um perfil vinculado a serviço. Ele não concede acesso.
- Políticas de sessão não podem adicionar permissões às políticas de identidade do perfil.
- Negações explícitas continuam valendo para concessões diretas de política de recurso.
- A delegação tem três partes: exigir o limite na criação, negar sua remoção e proteger a política de limite contra edições.

> **Pegadinha:** Um limite não concede permissões. Uma política de identidade também deve permitir a ação.
