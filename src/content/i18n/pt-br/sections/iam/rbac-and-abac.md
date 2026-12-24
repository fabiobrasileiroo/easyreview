---
source: 417bcb114862
title: RBAC e ABAC
facts:
  terminate-resource-tag: Uma política do IAM pode usar uma tag de recurso da instância para restringir a ação ec2:TerminateInstances.
  rbac-definition: O controle de acesso baseado em função (RBAC) define permissões por função de trabalho e anexa as políticas correspondentes às identidades.
  abac-definition: O controle de acesso baseado em atributos (ABAC) pode autorizar operações suportadas quando as tags da entidade principal e do recurso correspondem.
  abac-keys: Use aws:PrincipalTag/tag-key e a chave de condição de tag de recurso suportada para comparar atributos da entidade principal e do recurso.
  abac-service-support: O ABAC exige que o serviço e a ação selecionados suportem as condições de tag relevantes.
  abac-session-tags: Provedores SAML e OIDC podem passar atributos de identidade como tags de sessão do STS.
  home-policy-variable: Uma política de diretório inicial de usuário do IAM pode usar ${aws:username} em ARNs de objetos do S3 e condições s3:prefix em s3:ListBucket.
  permission-set-definition: Um conjunto de permissões (permission set) é uma coleção de políticas do IAM usada para atribuir acesso a contas no IAM Identity Center.
  tag-guard: Uma política pode limitar os valores de tag que uma solicitação pode definir com a chave de condição aws:RequestTag e as chaves de tag que pode usar com aws:TagKeys.
  untag-deny: O tutorial de ABAC da AWS nega a ação de remover tags nas chaves de tag usadas para controle de acesso, pois remover essas tags poderia remover permissões.
  assume-role-by-tag: Uma política de identidade pode permitir sts:AssumeRole apenas em perfis cujas tags sejam iguais às do chamador, comparando iam:ResourceTag/key com aws:PrincipalTag/key.
  policy-tags-metadata: Tags em uma política gerenciada pelo cliente descrevem a própria política, como seu departamento ou ambiente.
  session-tag-override: Uma tag de sessão passada em AssumeRole substitui uma tag do perfil que tenha a mesma chave para aquela sessão.
  tag-session-control: Um chamador precisa ter permissão para sts:TagSession antes de poder passar tags de sessão, e condições nessa ação podem limitar as chaves e os valores de tag passados.
cards:
  iam-133:
    q: Como uma política do IAM pode permitir o encerramento no EC2 apenas para instâncias com uma tag específica?
    a: Use uma condição de tag de recurso em ec2:TerminateInstances.
  iam-021:
    q: Como RBAC e ABAC diferem ao projetar permissões do IAM?
    a: O RBAC atribui permissões por função de trabalho. O ABAC compara atributos, como tags de entidade principal e de recurso, para operações suportadas. Atributos do provedor podem se tornar tags de sessão.
  iam-057:
    q: Uma equipe de IAM quer que membros de um projeto acessem novos recursos sem adicionar cada ARN de recurso a uma política de função. Qual padrão se aplica?
    a: ABAC com tags de projeto correspondentes na entidade principal e no recurso, onde o serviço e a ação suportam essas condições.
  iam-227:
    q: Uma política do IAM permite que equipes gerenciem apenas instâncias EC2 cuja tag de equipe corresponda à sua. Um usuário altera a tag da instância de outra equipe e obtém acesso a ela. O que está faltando?
    a: |-
      Controle sobre as próprias tags.
      Permita aplicar tags apenas com o valor correspondente usando `aws:RequestTag`, limite as chaves com `aws:TagKeys` e negue a remoção das tags de acesso.
  iam-242:
    q: Uma única política do IAM deve permitir que cada engenheiro assuma apenas os perfis do seu próprio projeto, sem uma lista de ARNs de perfis. Como?
    a: |-
      Adicione tags aos perfis e aos engenheiros e permita `sts:AssumeRole` quando `iam:ResourceTag/project` for igual a `${aws:PrincipalTag/project}`.
      Um novo perfil com a tag correta passa a ser coberto imediatamente.
  iam-243:
    q: Em um design ABAC do IAM, um perfil tem a tag `team=blue`. Um usuário que a assume obtém acesso aos recursos da equipe red. Como isso é possível e o que evita isso?
    a: |-
      O usuário passou a tag de sessão `team=red`, e uma tag de sessão prevalece sobre a tag do perfil com a mesma chave.
      Limite `sts:TagSession` e os valores de tag que ela aceita.
  iam-244:
    q: Um administrador aplica a tag `env=dev` a uma política do IAM gerenciada pelo cliente e espera que suas instruções alcancem apenas recursos dev. Isso funciona?
    a: |-
      Não. A tag apenas descreve a política.
      Para limitar os recursos, adicione uma condição de tag de recurso à instrução.
---
O controle de acesso baseado em função (RBAC) atribui permissões por função de trabalho. O controle de acesso baseado em atributos (ABAC) usa atributos, representados como tags chave-valor na AWS. Uma tag como `project=payments` pode conectar o acesso de uma identidade aos recursos que ela deve usar.

### Como funciona

1. Com RBAC, anexe as políticas de cada função de trabalho às identidades relevantes. Com ABAC, defina uma comparação entre atributos da entidade principal e atributos do recurso.
2. Para operações suportadas, compare `aws:PrincipalTag/project` com `aws:ResourceTag/project`, ou a chave de tag de recurso suportada pelo serviço. Verifique o suporte para o serviço e a ação selecionados.
3. Um provedor SAML ou OIDC pode passar atributos de identidade como tags de sessão.
4. Proteja as tags que decidem o acesso. Limite quem pode defini-las ou removê-las.

### Dicas para a prova

- Se a questão mencionar permitir encerramento apenas para instâncias EC2 com tag, pense em uma condição de tag de recurso, porque o encerramento do EC2 suporta essa restrição.
- Se a questão mencionar que os recursos do projeto crescem com frequência, pense em correspondência de tags ABAC, porque recursos correspondentes podem ser cobertos sem listar cada novo ARN.
- Se a questão mencionar que cada usuário do IAM recebe um caminho inicial no S3, pense em uma variável de política como `${aws:username}` no ARN do objeto além de `s3:prefix` em `s3:ListBucket`, porque a listagem e o acesso a objetos usam escopos de recurso diferentes.
- Se a questão mencionar que usuários podem assumir apenas os perfis de seu projeto, pense em `iam:ResourceTag` comparado com `aws:PrincipalTag` em `sts:AssumeRole`, porque uma única política cobre todos os perfis com tag.

### Para lembrar

- Uma função de trabalho no RBAC não é a mesma coisa que um perfil do IAM.
- Atributos do provedor podem se tornar tags de sessão temporárias.
- Uma tag de sessão prevalece sobre uma tag do perfil com a mesma chave; portanto, controle `sts:TagSession` bem como as tags no perfil.

> **Pegadinha:** O ABAC funciona apenas onde o serviço e a ação suportam as condições de tag que você usa.
