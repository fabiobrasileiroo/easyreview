---
source: 241cf542ff37
title: Avaliação de políticas
facts:
  unsupported-resource-wildcard: Para uma ação do IAM que se aplica a todos os recursos de um serviço, o elemento Resource usa um curinga.
  policy-definition: Uma política baseada em identidade do IAM é um documento JSON com pelo menos uma instrução de permissão; quando uma entidade principal faz uma solicitação, a AWS avalia as políticas aplicáveis.
  implicit-deny: As solicitações começam implicitamente negadas, exceto para o usuário-raiz da conta.
  explicit-deny: Um Deny explícito aplicável prevalece sobre instruções Allow.
  same-account-union: Para acesso comum na mesma conta, permissões Allow de políticas de identidade e de recursos se combinam; limites específicos da entidade principal e regras específicas do serviço ainda se aplicam.
  trust-key-exceptions: Políticas de confiança de perfil e políticas de chave do KMS devem permitir explicitamente o acesso conforme suas respectivas regras de autorização.
  boundary-intersection: As permissões da política de identidade também devem ser permitidas por um limite de permissões anexado.
  org-limits: SCPs aplicáveis limitam entidades principais da conta e RCPs limitam recursos da conta; nenhuma delas concede acesso.
  managed-policy: Uma política de identidade gerenciada pelo cliente é uma política autônoma reutilizável entre usuários, grupos e perfis; alterar suas permissões altera a política aplicada a todas as identidades anexadas.
  inline-policy: Uma política de identidade em linha pertence a uma única identidade e é excluída junto com ela.
  effect-element: Effect seleciona Allow ou Deny para uma instrução de política.
  resource-element: Resource identifica os recursos aos quais as operações se aplicam, normalmente usando ARNs.
  principal-element: Políticas de recursos identificam um Principal; políticas de identidade subentendem a identidade à qual estão anexadas.
  condition-element: Condition testa o contexto da solicitação em relação aos valores especificados.
  s3-arn-scope: s3:ListBucket usa o ARN do bucket; permissões de objeto usam um ARN com uma chave de objeto ou curinga de objeto.
  arn-definition: Um Amazon Resource Name (ARN) identifica um recurso no formato arn:partition:service:region:account-id:resource; o componente de recurso é específico do serviço, e alguns recursos deixam os campos de Região ou conta vazios.
  date-window: DateGreaterThan e DateLessThan com aws:CurrentTime podem restringir o acesso a uma janela de tempo.
  region-deny: Um Deny usando aws:RequestedRegion restringe as Regiões de endpoint. Serviços globais como CloudFront, IAM, Route 53 e Support usam um único endpoint, portanto exceções com NotAction podem evitar que suas chamadas sejam bloqueadas por essa negação.
  ami-definition: Uma AMI fornece o software necessário para configurar e inicializar uma instância EC2.
  statement-elements: Uma instrução de política do IAM usa Effect, Action e Resource (ou suas formas com Not); Condition é opcional e Principal é usado em políticas baseadas em recursos.
  source-ip-caller: A chave de condição aws:SourceIp compara o endereço IP do chamador que faz a solicitação de API, não o IP do recurso, e funciona apenas para intervalos de IP públicos.
  trust-policy-only: A única política baseada em recursos que o próprio IAM oferece suporte é a política de confiança de perfil, que define quais entidades principais podem assumir o perfil.
  s3-arn-fields: ARNs de buckets do S3 deixam vazios os campos de Região e conta proprietária, como em arn:aws:s3:::example-bucket.
  conditional-allow-union: Instruções Allow se somam, portanto um Allow mais restrito ou condicional nunca limita um Allow mais amplo que já se aplica; um Deny explícito em qualquer política aplicável prevalece sobre ele.
  s3-list-account-buckets: ListAllMyBuckets do Amazon S3 enumera os buckets pertencentes ao solicitante autenticado, não os objetos dentro deles. Ele não aceita escopo em nível de recurso, portanto seu Resource no IAM deve ser *.
  string-condition-matching: No IAM, StringEquals exige correspondência exata com distinção entre maiúsculas e minúsculas; StringLike também diferencia maiúsculas e minúsculas, mas aceita * para vários caracteres e ? para um caractere.
  s3-putobject: A permissão s3:PutObject é necessária para adicionar um objeto a um bucket do S3.
  bucket-owner-root-policy: Uma política de bucket do S3 não pode impedir a entidade principal raiz da conta proprietária do bucket de obter, alterar ou excluir essa política de bucket.
  bucket-owner-policy-limits: Políticas de endpoint da VPC e políticas do AWS Organizations podem restringir a entidade principal raiz proprietária do bucket de gerenciar uma política de bucket do S3.
  condition-and: Vários operadores de condição em uma mesma condição de política do IAM devem todos corresponder.
  source-vpc: A chave aws:SourceVpc identifica a VPC anexada ao endpoint usado para uma solicitação e está presente apenas em solicitações feitas por meio de um endpoint da VPC.
  date-exclusive: DateGreaterThan e DateLessThan do IAM excluem seus carimbos de data e hora exatos de limite.
  inline-expiration: Uma política em linha do IAM pode usar DateGreaterThan com aws:CurrentTime para negar ações após uma data e hora especificadas.
  s3-get-list: Os padrões de ação do IAM s3:Get* e s3:List* não correspondem a s3:DeleteObject nem a s3:PutBucketPolicy.
  s3-prefix-wildcard: Um ARN de objeto do S3 com um curinga após um prefixo de chave corresponde às chaves que começam com esse prefixo.
  statement-combinations: O IAM avalia uma solicitação comparando sua entidade principal, ação, recurso e contexto de condição com os elementos de cada instrução de política.
  ec2-instance-arn: Um ARN de instância EC2 tem o formato arn:partition:ec2:region:account-id:instance/instance-id, identificando sua Região, conta e instância.
  rds-instance-arn: Um ARN de instância de banco de dados do RDS tem o formato arn:partition:rds:region:account-id:db:db-instance-name.
  s3-bucket-location-scope: A ação do IAM s3:GetBucketLocation aceita permissões com escopo em um recurso de bucket do S3.
  arn-wildcard-fields: "Nos elementos Resource e NotResource do IAM, curingas de ARN podem corresponder a caminhos e campos separados por dois-pontos: * corresponde a vários caracteres e ? corresponde a um caractere; curingas não podem substituir um tipo de recurso."
cards:
  iam-137:
    q: Qual valor de Resource é usado para uma ação do IAM que não pode ter escopo definido para um recurso específico?
    a: Use o curinga *.
  iam-001:
    q: O que prevalece quando o IAM encontra tanto um Allow quanto um Deny explícito aplicável para uma solicitação?
    a: O Deny explícito prevalece. Caso contrário, os tipos de política aplicáveis devem conceder acesso dentro de seus limites; a ausência de um Allow é uma negação implícita.
  iam-002:
    q: Um usuário do IAM tem uma política de identidade que permite leituras no S3 em sua conta, e a política do bucket também permite esse usuário. Nenhuma política aplicável nega ou limita a leitura. Qual é o resultado?
    a: Permitido. Permissões Allow de identidade e de recurso na mesma conta se combinam, sujeitas aos limites e às regras de serviço relevantes.
  iam-003:
    q: Um perfil do IAM tem um Allow de identidade para uma ação, mas seu limite de permissões omite essa ação. Uma concessão em política de identidade pode autorizá-la?
    a: Não. As permissões de políticas de identidade são restritas à interseção com o limite de permissões e com as políticas organizacionais aplicáveis.
  iam-032:
    q: Uma equipe quer reutilizar uma mesma política do IAM em vários perfis. Ela deve criar políticas gerenciadas ou em linha?
    a: Uma política gerenciada. Uma política em linha pertence a apenas uma identidade e é excluída junto com ela.
  iam-033:
    q: Uma política do IAM permite s3:GetObject apenas em um ARN de bucket sem caminho de objeto. Esse recurso corresponde a objetos?
    a: Não. Ações de objeto exigem ARNs de objeto, como arn:aws:s3:::example-bucket/*; s3:ListBucket usa o ARN do bucket.
  iam-034:
    q: Uma permissão do IAM deve funcionar apenas dentro de uma janela de tempo aprovada. Quais condições expressam essa janela?
    a: DateGreaterThan e DateLessThan em aws:CurrentTime.
  iam-094:
    q: "Qual elemento de uma instrução de política baseada em identidade do IAM é opcional: Effect, Action, Resource ou Condition?"
    a: Condition. Effect, Action e Resource definem a instrução; Principal aparece em políticas baseadas em recurso.
  iam-101:
    q: Uma política permite ec2:RunInstances com a condição aws:SourceIp 34.50.31.0/24. O que isso limita?
    a: A origem da chamada de API. O chamador deve enviar a solicitação de um endereço nesse intervalo; isso não define nada sobre os endereços IP das instâncias iniciadas.
  iam-102:
    q: A qual política baseada em recurso o serviço IAM dá suporte?
    a: Apenas à política de confiança do perfil, que especifica as entidades principais que podem assumir o perfil.
  iam-113:
    q: Quando uma política do IAM define o escopo de acesso a um recurso da AWS, quais componentes seu ARN identifica?
    a: A partição, o serviço, a Região, a conta proprietária e o recurso. O formato é `arn:partition:service:region:account-id:resource`; alguns tipos de recurso deixam os campos de Região ou conta vazios.
  iam-118:
    q: Uma equipe edita uma política do IAM gerenciada pelo cliente compartilhada por vários perfis. Quais perfis recebem as permissões revisadas da política?
    a: Todos os perfis aos quais essa política gerenciada pelo cliente está anexada. Eles compartilham a mesma política independente.
  iam-120:
    q: Qual estrutura de documento define as permissões em uma política baseada em identidade do IAM?
    a: Um documento JSON com uma ou mais instruções de permissão. A AWS avalia as políticas aplicáveis para cada solicitação.
  iam-124:
    q: Um autor de IAM escreve o ARN de um bucket do Amazon S3. A Região e o ID da conta devem aparecer entre o serviço e o nome do bucket?
    a: "Não. Esses campos ficam vazios: `arn:aws:s3:::bucket-name`."
  iam-149:
    q: Um perfil já tem uma política Allow ampla. Se um administrador anexar uma segunda política Allow restrita a uma Região, o acesso fica limitado a essa Região?
    a: Não. Os Allows se combinam, portanto o Allow mais amplo continua permitindo outras Regiões. Use um Deny explícito com `aws:RequestedRegion` para restringir Regiões.
  iam-162:
    q: Uma política do IAM permite s3:ListAllMyBuckets, mas um usuário não consegue listar objetos em um bucket do Amazon S3. Qual permissão de listagem separada é necessária?
    a: Permitir s3:ListBucket no ARN do bucket. ListAllMyBuckets lista os buckets do solicitante; não concede listagem de objetos.
  iam-163:
    q: Uma política do IAM deve corresponder a nomes de projeto que começam com team-. Sua condição de string deve usar StringEquals ou StringLike?
    a: Use StringLike com team-*. StringEquals testa valores exatos, e ambos os operadores diferenciam maiúsculas de minúsculas.
  iam-138:
    q: Qual permissão do IAM é necessária para adicionar um objeto a um bucket do Amazon S3?
    a: s3:PutObject.
  iam-175:
    q: Um perfil do IAM tem um Allow para uma operação, mas outra política aplicável a nega explicitamente. O que o operador deve investigar para restaurar o acesso?
    a: Encontrar e corrigir o Deny explícito aplicável. Adicionar outro Allow não o substitui.
  iam-179:
    q: Como uma política do IAM pode limitar o escopo de s3:GetObject a chaves de objeto que começam com um prefixo escolhido?
    a: Use um ARN de objeto do S3 contendo o prefixo seguido de um curinga.
  iam-180:
    q: Quais partes de uma solicitação o IAM compara com uma instrução de política?
    a: A entidade principal, a ação, o recurso e o contexto de condição.
  iam-193:
    q: Como uma política do IAM deve identificar uma instância do Amazon EC2 em seu elemento Resource?
    a: Use arn:partition:ec2:region:account-id:instance/instance-id, preenchendo a Região, a conta e o ID da instância.
  iam-195:
    q: Uma política do IAM pode limitar o escopo de GetBucketLocation do Amazon S3 a um bucket específico?
    a: Sim. Use o ARN do bucket em Resource.
  iam-196:
    q: Qual escopo de Resource uma política do IAM precisa para ListAllMyBuckets do Amazon S3?
    a: 'Resource: "*". A ação não tem tipo de recurso suportado para definição de escopo no nível do recurso.'
  iam-202:
    q: Uma política do IAM deve corresponder a recursos com um prefixo de caminho comum em várias Regiões e contas. Como seu ARN em Resource pode expressar esse padrão?
    a: Use curingas nos campos de Região e conta e após o prefixo de caminho do recurso. Mantenha o tipo de recurso do serviço explícito; * corresponde a vários caracteres e ? corresponde a um.
---
A avaliação de políticas do IAM decide se uma solicitação tem permissão para executar uma ação em um recurso. Uma entidade principal é a identidade que faz a solicitação. Comece pela ação, pelo recurso e pelo contexto da solicitação e, em seguida, encontre todas as políticas aplicáveis.

### Como funciona

1. Leia cada instrução correspondente no documento de política JSON. `Effect` escolhe `Allow` ou `Deny`; `Action` nomeia operações com um prefixo de serviço, como `s3:GetObject`; `Resource` identifica seus alvos. Políticas de recursos também nomeiam um `Principal`; políticas de identidade subentendem a identidade à qual estão anexadas.
2. Avalie `Condition`, que compara os detalhes da solicitação com os valores da política. `StringEquals` compara valores exatos diferenciando maiúsculas e minúsculas; `StringLike` aceita os curingas `*` e `?` e também diferencia maiúsculas e minúsculas. Por exemplo, `DateGreaterThan` e `DateLessThan` em `aws:CurrentTime` delimitam uma janela de permissão.
3. Rejeite a solicitação se qualquer política aplicável a negar explicitamente. Caso contrário, procure uma permissão Allow, sujeita a limites de permissões, limites de sessão e políticas organizacionais. A ausência de permissão é uma negação implícita.
4. Para acesso comum na mesma conta, uma política de identidade ou de recursos pode conceder permissão. Verifique qual entidade principal a política de recursos nomeia. Políticas de confiança de perfil e políticas de chave do KMS têm seus próprios requisitos de permissão explícita.

| Política | Finalidade |
|---|---|
| Política de identidade | Concede ações a usuário, membro de grupo ou perfil |
| Política de recursos | Concede acesso a entidades principais nomeadas |
| Limite de permissões | Limita permissões da política de identidade |
| Política de sessão | Limita permissões de uma sessão temporária |
| Política de controle de serviços (SCP) | Limita entidades principais em contas afetadas |
| Política de controle de recursos (RCP) | Limita recursos em contas afetadas |

Um Amazon Resource Name (ARN) identifica um recurso com `arn:partition:service:region:account-id:resource`. Alguns recursos deixam os campos de Região ou conta vazios.

Em `Resource` e `NotResource`, curingas podem corresponder a campos de ARN e caminhos de recursos. Use `*` para vários caracteres e `?` para um caractere. Mantenha o tipo de recurso explícito.

Para correspondência de recursos, use o formato de ARN do serviço:

| Recurso | Padrão de ARN na partição padrão da AWS |
|---|---|
| Bucket do S3 | `arn:aws:s3:::bucket-name` |
| Instância EC2 | `arn:aws:ec2:region:account-id:instance/instance-id` |
| Instância de BD do RDS | `arn:aws:rds:region:account-id:db:db-instance-name` |

`s3:GetBucketLocation` pode usar um ARN de bucket. `s3:ListAllMyBuckets` exige `Resource: "*"` porque não tem escopo em nível de recurso.

### Dicas para a prova

- Se a questão mencionar restringir o acesso a objetos do S3 a um prefixo de chave, pense em um curinga após o prefixo no ARN do objeto, porque ele corresponde às chaves que começam com esse prefixo.
- Se a questão mencionar corresponder recursos entre Regiões e contas com um prefixo de caminho comum, pense em curingas de ARN nesses campos e após o prefixo de caminho, porque a correspondência de recursos oferece suporte a campos e caminhos.
- Se a questão mencionar uma política de recursos do IAM que lista várias entidades principais, ações e recursos, pense em cada combinação correspondente, porque a instrução se aplica a cada uma delas, sujeita a condições e outras regras de política.
- Se a questão mencionar uma política de bucket do S3 que bloqueia a entidade principal raiz proprietária, pense na recuperação de política pelo usuário-raiz, porque a entidade principal raiz pode gerenciar a política do bucket, a menos que uma política do Organizations ou de endpoint da VPC a bloqueie.
- Se a questão mencionar vários operadores de condição do IAM, pense em AND lógico. DateGreaterThan e DateLessThan excluem seus limites exatos; aws:SourceVpc se aplica a solicitações por meio de um endpoint da VPC.
- Se a questão mencionar acesso temporário por política em linha, pense em uma condição de data ou na remoção da política, porque políticas em linha não expiram sozinhas. Padrões de ação Get e List não concedem exclusão no S3 nem alterações de política.
- Se a questão mencionar uma ação do IAM que não pode ter escopo limitado a um ARN de recurso, pense em curinga em Resource, porque a ação se aplica a todos os recursos do serviço.
- Se a questão mencionar que várias identidades precisam da mesma política, pense em política gerenciada pelo cliente, porque ela é reutilizável e uma edição se aplica a todas as identidades anexadas. Políticas em linha pertencem a uma única identidade e são excluídas com ela.
- Se a questão mencionar que `s3:GetObject` está permitido, mas os objetos continuam inacessíveis, pense na correspondência de ARN de recurso, porque o ARN de um bucket difere do ARN de um objeto. `s3:ListBucket` tem como alvo o bucket; ações de objeto têm como alvo caminhos de objeto.
- Se a questão mencionar que um usuário consegue listar buckets do Amazon S3, mas não consegue navegar pelo conteúdo deles, pense em `s3:ListBucket` no ARN do bucket, porque `s3:ListAllMyBuckets` apenas enumera os buckets do solicitante.
- Se a questão mencionar restringir Regiões de endpoint, pense em uma negação explícita usando `aws:RequestedRegion`, porque ela testa o endpoint chamado. Isente as ações necessárias de serviços globais com `NotAction` para que a negação não bloqueie seu endpoint único.
- Se a questão mencionar que um Allow condicional foi adicionado para restringir um Allow amplo existente, pense em Deny explícito, porque um Allow separado não restringe outro Allow.

### Para lembrar

- `StringEquals` corresponde a valores exatos. `StringLike` aceita curingas. Ambos diferenciam maiúsculas e minúsculas.
- Uma negação explícita vence. O acesso inicial do usuário-raiz é a exceção à negação implícita, não um motivo para ignorar os controles aplicáveis.
- Limites de permissões, políticas de sessão, SCPs e RCPs não concedem permissões por si sós.
- ARNs de buckets do S3 deixam os campos de Região e conta vazios.
- Curingas de ARN podem corresponder a campos e caminhos, mas não podem substituir o tipo de recurso.

> **Pegadinha:** Um Allow em um limite de permissões não substitui uma política que concede acesso.
