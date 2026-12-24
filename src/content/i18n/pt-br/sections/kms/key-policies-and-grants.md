---
source: 6edf77ded2be
title: Políticas de chave e concessões
facts:
  one-policy: Toda chave do KMS deve ter uma política de chave; uma chave compartilhada por meio do AWS RAM também possui uma política de chave AWS_RAM criada e gerenciada pelo AWS RAM.
  policy-access: Uma política de chave é o documento de permissão de recurso que controla quem pode gerenciar ou usar sua chave do KMS.
  regional-policy: Uma política de chave se aplica à sua chave na respectiva Região, não a chaves em outras Regiões.
  iam-delegation: Políticas de permissão do IAM concedem acesso somente quando a política de chave habilita a delegação ao IAM.
  iam-deny: Uma negação do IAM se aplica mesmo quando a política de chave não habilita a delegação ao IAM.
  root-statement: A instrução padrão de entidade principal da conta usa o ARN raiz da conta e kms:* para habilitar a delegação ao IAM; ela não dá acesso à chave para todas as identidades do IAM.
  api-default: Criar uma chave de forma programática sem uma política de chave gera a instrução de delegação ao IAM da conta como sua política padrão.
  console-default: A política padrão do console adiciona os administradores de chave e usuários de chave selecionados à instrução de delegação da conta.
  user-use: Para chaves de criptografia simétricas, a instrução de usuário de chave do console concede as permissões Encrypt, Decrypt, ReEncrypt, GenerateDataKey e DescribeKey.
  cross-policies: O acesso entre contas baseado em políticas a uma chave exige uma permissão na política de chave da conta proprietária e uma permissão na política do IAM da conta chamadora.
  grant-purpose: "Uma concessão permite operações selecionadas em uma chave do KMS sem editar políticas, para exatamente um beneficiário: uma entidade principal do IAM ou uma entidade principal de serviço da AWS."
  grant-lifecycle: Retirar ou revogar uma concessão remove suas permissões; a retirada é executada por uma entidade principal autorizada especificada na concessão, enquanto a revogação é normalmente executada por um administrador de chave.
  grant-services: Serviços da AWS costumam criar concessões para usar chaves do KMS em uma tarefa e retirá-las quando a tarefa termina.
  grant-context: Restrições de contexto de criptografia podem limitar as permissões de concessão para chaves de criptografia simétricas.
  creator-no-auto-access: A entidade principal do IAM que cria uma chave do KMS não recebe permissões automáticas para gerenciar ou usar a chave.
  createkey-initial-policy: Uma entidade principal autorizada a chamar CreateKey pode definir a política de chave inicial durante a criação e conceder a si mesma permissões na chave.
  source-vpce: Uma política de chave do KMS pode usar aws:SourceVpce para restringir operações da chave a um endpoint da VPC de interface específico, embora solicitações de serviços integrados da AWS não passem por esse endpoint e possam falhar se não forem isentadas.
  caller-account: Uma condição kms:CallerAccount limita uma instrução de política do KMS a identidades da conta AWS especificada.
  tag-alias-authorization: O KMS oferece suporte ao controle de acesso baseado em atributos por meio de tags e aliases em chaves gerenciadas pelo cliente; portanto, permissões para alterar esses atributos podem alterar o acesso à chave.
  managed-service-scope: Uma chave do KMS gerenciada pela AWS pertence à conta do cliente, mas só pode ser usada por meio do serviço da AWS associado; aliases como aws/redshift identificam esse serviço.
cards:
  kms-001:
    q: Uma política de permissão do IAM sozinha autoriza uma identidade a usar uma chave do AWS KMS?
    a: Somente se a política de chave habilitar a delegação ao IAM. A instrução padrão de entidade principal da conta habilita a delegação; ela não concede automaticamente o uso da chave a todas as identidades. Negações do IAM ainda se aplicam.
  kms-002:
    q: Um perfil de aplicação tem uma permissão do IAM para kms:Decrypt, mas uma chamada ao AWS KMS é negada. Quais configurações de autorização devem ser verificadas?
    a: Verifique se a política de chave habilita a delegação ao IAM e se há alguma negação explícita aplicada. Para acesso baseado em políticas a partir de outra conta, tanto a política de chave quanto a política do IAM do chamador devem permiti-lo.
  kms-016:
    q: Uma aplicação na conta B precisa descriptografar usando uma chave do KMS gerenciada pelo cliente na conta A por meio de políticas. Quais contas precisam de alterações de política?
    a: Permita o chamador externo na política de chave da conta A e delegue a operação de chave necessária por meio da política do IAM do chamador na conta B.
  kms-017:
    q: Um serviço da AWS precisa de acesso temporário a uma chave do AWS KMS para uma tarefa sem edições repetidas na política de chave. Qual mecanismo de permissão se aplica?
    a: Use uma concessão apenas com as operações necessárias, opcionalmente restringida por contexto de criptografia. Retire ou revogue-a quando o acesso não for mais necessário.
  kms-055:
    q: Um usuário do IAM cria uma chave do KMS com uma política de chave que não cita nem o usuário nem a conta, e não existe nenhuma concessão. Criar a chave permite que o usuário a gerencie ou use?
    a: |-
      Não. Criar uma chave do KMS não dá permissões automáticas ao criador.
      O chamador de `CreateKey` pode definir a política de chave inicial para conceder acesso a si mesmo, desde que a política evite bloqueio de acesso.
  kms-059:
    q: Uma política de chave do KMS restringe todas as ações da chave com aws:SourceVpce a um endpoint da VPC da aplicação, e operações criptografadas do EBS ou RDS começam a falhar. Por quê?
    a: |-
      Chamadas que um serviço integrado como o EBS faz ao KMS em seu nome podem falhar em uma condição de VPC ou endpoint da VPC, mesmo quando a solicitação original veio por esse endpoint.
      Escreva a condição de forma que ela não se aplique a essas chamadas de serviço ou use uma chave separada para criptografia integrada a serviços.
  kms-079:
    q: Uma instrução de política de chave do AWS KMS especifica todas as identidades como Principal, mas deve se aplicar apenas a chamadores de uma única conta AWS. Qual condição a restringe?
    a: "`kms:CallerAccount`, correspondendo ao ID da conta necessário. Ela restringe o escopo da instrução às identidades dessa conta."
  kms-080:
    q: Uma equipe do AWS KMS quer que as políticas selecionem chaves gerenciadas pelo cliente por tags ou aliases. Qual modelo de acesso se aplica e quais permissões administrativas se tornam sensíveis para a segurança?
    a: Controle de acesso baseado em atributos (ABAC). Restrinja o gerenciamento de tags e aliases, pois alterar esses atributos pode permitir ou negar o uso da chave.
  kms-077:
    q: Uma chave do KMS gerenciada pela AWS para o Amazon Redshift pode ser usada diretamente por uma aplicação não relacionada?
    a: Não. Uma chave gerenciada pela AWS só pode ser usada por meio do serviço da AWS associado.
diagrams:
  kms-cross-account-policy-access:
    title: Acesso entre contas por políticas exige permissão nos dois lados
    nodes:
      caller:
        label: Perfil chamador
        sub: IAM permite operação na chave
      key:
        label: Chave do KMS
        sub: política de chave permite chamador
    edges:
      caller>key: autorizar
    steps:
      - A política do IAM da conta chamadora e a política de chave da conta proprietária devem ambas autorizar o uso entre contas baseado em políticas.
---
O AWS KMS autoriza o gerenciamento de chaves e operações criptográficas, como criptografia e descriptografia, por meio de políticas de chave, políticas do IAM e concessões. Uma política de chave é o documento de permissão anexado a uma chave. Uma entidade principal é a identidade que faz a solicitação, como um usuário, perfil ou serviço da AWS.

### Como funciona

1. Comece pela política de chave. Toda chave do KMS tem uma, e ela controla essa chave na própria Região; o AWS RAM adiciona sua própria política `AWS_RAM` às chaves que compartilha.
2. Para acesso baseado no IAM, permita a delegação ao IAM na política de chave e conceda a operação necessária ao chamador no IAM. A instrução padrão de entidade principal da conta usa o ARN raiz da conta, um identificador de recurso da AWS e `kms:*` para habilitar essa delegação. Ela não concede acesso a todas as identidades.
3. A política padrão do console adiciona os administradores de chave e usuários de chave selecionados à instrução de delegação da conta.
4. Para acesso baseado em políticas a partir de outra conta, permita o acesso na política de chave da conta proprietária e na política do IAM da conta chamadora. Uma negação do IAM ainda pode bloquear o acesso mesmo quando a delegação ao IAM não está habilitada.
5. Para acesso específico a uma tarefa, crie uma concessão, um conjunto removível de operações permitidas em uma chave. Seu beneficiário é a identidade que recebe a permissão. Limite uma concessão de chave simétrica com contexto de criptografia, dados chave-valor não secretos vinculados ao texto cifrado. Retire ou revogue a concessão para remover suas permissões.

| Mecanismo de acesso | Onde fica | O que faz |
| --- | --- | --- |
| Política de chave | Em uma chave do KMS | Define acesso à chave e pode habilitar delegação ao IAM |
| Política do IAM | Em uma identidade | Concede permissões delegadas ou nega acesso explicitamente |
| Concessão | Em uma chave para um beneficiário | Permite operações selecionadas até ser retirada ou revogada |

A criação programática sem política fornecida gera a instrução de delegação da conta. O criador não recebe permissões automáticas, a menos que a política inicial passada para `CreateKey` as conceda.

A chave de condição `aws:SourceVpce` restringe solicitações a um endpoint da VPC de interface específico. Solicitações de serviços integrados da AWS podem falhar se não forem isentadas.

Cada concessão tem exatamente um beneficiário, seja uma entidade principal do IAM ou uma entidade principal de serviço da AWS. Tanto a retirada quanto a revogação removem a concessão e suas permissões. A retirada é executada por uma entidade principal autorizada especificada na concessão; a revogação é normalmente executada por um administrador de chave.

Use `kms:CallerAccount` para limitar uma instrução de política a identidades de uma conta específica. O controle de acesso baseado em atributos (ABAC) pode selecionar chaves gerenciadas pelo cliente por meio de tags e aliases. Restrinja quem pode alterar esses atributos, pois mudanças podem alterar o acesso à chave.

### Dicas para a prova

- Se a questão mencionar que o IAM permite descriptografar mas o KMS nega, pense em delegação na política de chave e negações explícitas, pois uma permissão do IAM precisa da autorização da política de chave para delegar.
- Se a questão mencionar que outra conta precisa usar uma chave, pense na política de chave da conta proprietária e na política do IAM da conta chamadora, pois nenhuma das políticas sozinha conclui o acesso entre contas baseado em políticas.
- Se a questão mencionar que um serviço precisa de acesso para uma tarefa, pense em uma concessão, pois o serviço pode usar e retirar essa permissão sem editar políticas.
- Se a questão mencionar que serviços integrados da AWS falham após adicionar `aws:SourceVpce`, pense em isenções de entidade principal de serviço, pois serviços da AWS não chamam o KMS pelo seu endpoint da VPC.

### Para lembrar

- Exatamente uma política de chave por chave; seu escopo é Regional.
- A instrução de entidade principal da conta habilita a delegação ao IAM.
- Concessões permitem operações e podem ser retiradas ou revogadas.

> **Pegadinha:** A instrução padrão de entidade principal da conta habilita a delegação ao IAM; ela não dá a todas as identidades do IAM acesso à chave.
> **Pegadinha:** O criador de uma chave do KMS não recebe permissões automáticas na chave. Exigir `aws:SourceVpce` sem isentar serviços integrados da AWS bloqueia esses serviços de chamar o KMS.
