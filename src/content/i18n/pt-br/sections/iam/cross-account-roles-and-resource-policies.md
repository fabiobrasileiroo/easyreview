---
source: b6cbc87140f3
title: Funções entre contas e políticas de recursos
facts:
  cross-both-allow: O acesso a recursos entre contas exige um Allow na política de identidade do chamador e na política de recursos.
  cross-limits: A AWS avalia cada lado de uma solicitação entre contas separadamente com seus limites de política aplicáveis; ambas as avaliações devem permitir o acesso.
  role-caller-allow: Um chamador de AssumeRole entre contas precisa da permissão sts:AssumeRole no ARN da função de destino.
  role-trust-allow: A política de confiança da função de destino deve confiar no chamador ou na conta dele para AssumeRole entre contas; ela também pode exigir MFA antes de permitir que o chamador assuma a função.
  trust-account-delegation: Nomear uma entidade principal de conta da AWS delega autoridade a essa conta; isso não autoriza diretamente todas as identidades da conta.
  role-credentials: O STS retorna credenciais temporárias para a sessão da função assumida.
  role-replaces-permissions: Usar uma função assumida significa usar as permissões dela, em vez de somar às permissões originais do chamador.
  resource-preserves-permissions: Uma concessão entre contas baseada em recursos permite que a entidade principal original mantenha suas permissões ao acessar o recurso compartilhado.
  resource-support: O compartilhamento direto exige suporte a políticas de recursos; uma função pode fornecer acesso a serviços que não têm esse suporte.
  partition-limit: Funções entre contas e políticas de recursos delegam acesso apenas dentro da mesma partição da AWS.
  principal-wildcards: Um ARN de Principal não pode usar um curinga para corresponder apenas a parte de um nome ou ARN de entidade principal.
  s3-principal-org: Uma política de bucket do S3 pode usar Principal * com aws:PrincipalOrgID para restringir a concessão a entidades principais em uma organização especificada.
  no-instance-principal: O elemento Principal aceita contas da AWS, usuários do IAM, perfis do IAM, sessões de função, entidades principais federadas e serviços da AWS. Uma instância do EC2 não está nessa lista; nomeie a função que a instância utiliza.
cards:
  iam-008:
    q: Um perfil do IAM na conta A lê um objeto do S3 na conta B usando suas credenciais originais. Quais políticas devem permitir a ação?
    a: A política de identidade da função em A e a política de recurso do bucket em B. Limites de política aplicáveis e negações explícitas ainda podem bloquear a solicitação.
  iam-009:
    q: Uma equipe copia objetos do S3 entre contas e quer continuar usando as permissões da entidade principal original. Qual padrão de acesso se aplica?
    a: Uma política de bucket baseada em recursos que concede acesso à entidade principal original, junto com sua política de identidade. Assumir uma função usa as permissões da função; isso não mescla as permissões originais nessa sessão.
  iam-010:
    q: Uma entidade principal do IAM não consegue assumir uma função em outra conta da AWS. Quais duas permissões a equipe deve verificar primeiro?
    a: A política de identidade do chamador deve permitir sts:AssumeRole no ARN da função de destino, e a política de confiança da função de destino deve confiar no chamador ou na conta dele.
  iam-042:
    q: Confiar em uma conta da AWS na política de confiança de um perfil do IAM autoriza automaticamente todas as identidades dessa conta?
    a: Não. Isso delega autoridade a essa conta, que deve conceder ao chamador a permissão sts:AssumeRole.
  iam-043:
    q: Um serviço não tem suporte a políticas baseadas em recursos. Como uma entidade principal em outra conta da AWS pode acessá-lo?
    a: Assumindo uma função na conta do recurso cujas permissões cubram as ações necessárias.
  iam-198:
    q: Como um perfil do IAM pode exigir MFA antes de conceder uma sessão temporária entre contas do AWS STS?
    a: Exigindo MFA na política de confiança da função. O AssumeRole então retorna credenciais temporárias para a sessão da função.
  iam-234:
    q: Uma aplicação em uma instância do EC2 precisa de acesso por meio de uma política baseada em recursos. O que o elemento `Principal` deve nomear?
    a: |-
      O perfil do IAM anexada à instância.
      Um ID de instância não é uma entidade principal válida. A aplicação assina suas solicitações com as credenciais temporárias da função.
diagrams:
  iam-cross-account-role:
    title: Assunção de função entre contas
    nodes:
      caller:
        label: Chamador
        sub: Allow de identidade
        info: O chamador precisa de sts:AssumeRole na função de destino.
      sts:
        sub: verifica assunção
        info: O STS avalia a permissão do chamador e a confiança de destino antes de emitir credenciais temporárias.
      role:
        label: Função de destino
        sub: confiança + permissões
        info: A confiança controla a assunção; as permissões definem o acesso aos recursos.
      bucket:
        label: Bucket do S3
        sub: recurso em B
        info: A solicitação usa as permissões da sessão da função assumida.
    groups:
      - Conta A
      - Conta B
    edges:
      caller>sts: AssumeRole
      sts>role: verificação de confiança
      caller>bucket: credenciais da função
    steps:
      - A Conta A autoriza o chamador a invocar AssumeRole na função de destino.
      - A política de confiança de destino em B permite a assunção e o STS emite credenciais.
      - O chamador acessa o bucket com as credenciais temporárias da função.
---
O acesso entre contas permite que uma identidade em uma conta da AWS use recursos em outra. Uma função altera as credenciais usadas para o trabalho. Uma política de recursos compartilha um recurso com a entidade principal original.

### Como funciona

1. Para acesso direto a recursos, conceda ao chamador um Allow de identidade e adicione um Allow de recurso na conta proprietária. A AWS avalia ambos os lados com seus limites aplicáveis.
2. Para acesso por função, permita `sts:AssumeRole` no ARN da função de destino na política de identidade do chamador. Na conta de destino, crie uma política de confiança que confie no chamador ou na conta dele.
   A política de confiança também pode exigir MFA antes que o STS emita as credenciais temporárias da função.
3. O STS verifica a solicitação de assunção e retorna credenciais temporárias da função. As solicitações subsequentes usam as permissões da sessão da função, sem combinar as permissões originais do chamador.
4. Use as credenciais originais com uma política de recursos quando manter essas permissões for importante. Se o serviço não tiver suporte a políticas de recursos, use uma função com as permissões necessárias para o trabalho.

### Dicas para a prova

- Se a questão mencionar conceder acesso a um bucket do S3 para uma organização, pense em Principal * com aws:PrincipalOrgID, pois a condição restringe a concessão a essa organização.
- Se a questão mencionar que a assunção de função entre contas falha, pense na permissão do chamador e na confiança de destino, pois ambas devem autorizar a solicitação.
- Se a questão mencionar copiar entre contas do S3 mantendo o acesso original, pense em política de bucket para a entidade principal original, pois uma concessão de recurso não troca identidades.
- Se a questão mencionar que o serviço não tem política de recursos, pense em função entre contas, pois suas permissões podem autorizar o trabalho na conta de destino.

### Para lembrar

- Confiar em uma conta delega aos administradores dela; eles devem autorizar os chamadores.
- Ambos os lados do acesso a recursos entre contas devem permitir a solicitação.
- A delegação funciona dentro de uma partição da AWS, o ambiente separado da AWS que contém um conjunto de Regiões.
- Um ARN de `Principal` não pode corresponder a parte de um nome com um curinga.
- Um `Principal` nomeia uma conta, usuário, função, sessão ou serviço, nunca um ID de instância do EC2.

> **Pegadinha:** Assumir uma função não torna a cópia impossível por si só. A entidade principal selecionada deve ter as permissões para todas as operações necessárias de origem e destino. Suas concessões originais não são adicionadas automaticamente.
