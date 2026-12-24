---
source: 2f91263d389e
title: Acesso público e propriedade de objetos
facts:
  bpa-purpose: O S3 Block Public Access substitui permissões públicas em políticas e ACLs quando uma configuração de bloqueio se aplica.
  bpa-scope: O Block Public Access pode ser gerenciado nos níveis de organização, conta, bucket e access point; o S3 usa a combinação aplicável mais restritiva.
  bpa-acls: BlockPublicAcls rejeita solicitações que definem ACLs públicas sem alterar ACLs existentes.
  bpa-ignore: IgnorePublicAcls desconsidera concessões de ACLs públicas sem impedir que essas ACLs sejam armazenadas.
  bpa-policy: BlockPublicPolicy rejeita novas políticas de bucket públicas sem alterar políticas existentes.
  ownership-default: "Bucket owner enforced é a configuração padrão de Object Ownership: as ACLs ficam desabilitadas e o proprietário do bucket possui todos os objetos."
  ownership-policy: Com as ACLs desabilitadas, as políticas determinam o acesso em vez das concessões de ACL.
  ownership-preferred: Bucket owner preferred transfere a propriedade de um novo upload entre contas para o proprietário do bucket quando o upload usa bucket-owner-full-control.
  ownership-writer: Com a propriedade Object writer, a conta que faz o upload possui o objeto e gerencia suas concessões de ACL. O acesso exige permissão desse proprietário do objeto, e uma negação explícita na política de bucket ainda se aplica.
  ownership-acl-error: Bucket owner enforced aceita uploads sem ACL ou com bucket-owner-full-control; outros uploads com ACL falham com AccessControlListNotSupported.
  transport-deny: Uma negação na política de bucket com aws:SecureTransport false rejeita solicitações inseguras de clientes.
  transport-service: Usar aws:PrincipalIsAWSService false em uma negação baseada em rede exclui entidades principais de serviço da AWS cujo contexto de rede pode ser mascarado.
  website-public: Os endpoints de site do S3 oferecem suporte apenas a conteúdo legível publicamente e não oferecem suporte a HTTPS.
  website-index: A hospedagem de site do S3 exige o upload de um documento de índice cujo nome de arquivo corresponda exatamente ao nome configurado, incluindo maiúsculas e minúsculas; o S3 o retorna para solicitações à raiz do site.
  website-https: O CloudFront pode fornecer HTTPS para um site estático hospedado no S3.
  access-analyzer-s3: O IAM Access Analyzer for S3 relata buckets de uso geral que permitem acesso ao público ou a outras contas AWS, e um bucket público pode ser bloqueado a partir dessa página com uma única ação.
  cross-account-policies: As políticas de bucket do S3 podem conceder acesso a identidades do IAM na conta proprietária ou em outras contas AWS.
  cross-account-both: Uma solicitação entre contas precisa que tanto a política baseada em recurso na conta do recurso quanto uma política baseada em identidade para o chamador em sua própria conta a permitam.
  website-server-side: A hospedagem de site do S3 serve páginas web estáticas e scripts do lado do cliente sem executar um servidor web para código da aplicação; ela não executa scripts do lado do servidor.
  bucket-public-policy: Uma política de bucket do S3 pode conceder leituras anônimas de objetos quando as configurações aplicáveis do Block Public Access permitirem acesso público.
  prefix-mfa-policy: Uma política de bucket do S3 pode negar operações em um prefixo de objeto selecionado quando aws:MultiFactorAuthAge estiver ausente, exigindo credenciais temporárias com MFA para esse prefixo.
  bucket-policy-statements: Uma política de bucket do S3 pode conter várias instruções, incluindo um Allow amplo de leitura e um Deny separado para um prefixo confidencial.
  acl-bucket-write: A permissão WRITE da ACL de bucket do S3 permite a criação de objetos; sobrescrever ou excluir objetos existentes também depende da propriedade do bucket ou do objeto.
  lambda-transform: O S3 Object Lambda usa o Lambda para transformar respostas GET, LIST ou HEAD.
  lambda-transform-access: Um Object Lambda Access Point usa um access point de suporte para acessar os dados originais.
  lambda-original: O Object Lambda pode filtrar ou mascarar dados retornados sem exigir alterações no original armazenado.
  lambda-availability: Desde 7 de novembro de 2025, o S3 Object Lambda está limitado a clientes existentes e soluções de parceiros selecionadas.
  website-error-document: Um documento de erro personalizado de site do S3 é opcional; quando configurado, faça upload de um arquivo HTML cujo nome corresponda exatamente ao nome do documento de erro configurado, incluindo maiúsculas e minúsculas.
  website-address: Um site de bucket do S3 usa um nome de host de site específico da Região que inclui o nome do bucket e difere do endpoint da API REST do S3.
  wildcard-principal: Um Principal curinga irrestrito em uma política de bucket do S3 inclui qualquer pessoa, inclusive chamadores anônimos.
  put-object-permission: Adicionar um objeto a um bucket de uso geral do S3 com PutObject exige a permissão s3:PutObject.
  get-object-permission: Ler o objeto atual de um bucket de uso geral do S3 com GetObject e sem ID de versão exige a permissão s3:GetObject.
  list-objects-permission: Listar objetos em um bucket de uso geral do S3 com ListObjectsV2 exige a permissão s3:ListBucket no bucket.
  identity-policy-attachment: Uma política baseada em identidade do S3 é anexada a um usuário, grupo ou perfil do IAM em uma conta AWS.
  require-full-control: Com a configuração Bucket owner preferred, a AWS recomenda uma política de bucket que exija a ACL predefinida bucket-owner-full-control em toda solicitação PUT.
cards:
  s3-017:
    q: Como um administrador do S3 pode bloquear o acesso público mesmo quando permissões no nível do bucket o concedem?
    a: Habilite o Block Public Access no nível da conta ou imponha-o por meio de uma política da organização. Aplicam-se as configurações mais restritivas dentre organização, conta, bucket e access point.
  s3-018:
    q: Qual é a configuração padrão de S3 Object Ownership para um novo bucket?
    a: Bucket owner enforced. As ACLs ficam desabilitadas, o proprietário do bucket possui todos os objetos e as políticas controlam o acesso.
  s3-062:
    q: Um cliente S3 consegue fazer upload sem ACL, mas falha com AccessControlListNotSupported ao enviar uma ACL personalizada. Qual configuração explica isso?
    a: A propriedade de objeto Bucket owner enforced. Ela aceita uploads sem ACLs ou com bucket-owner-full-control e rejeita outras ACLs.
  s3-063:
    q: Um requisito de segurança do S3 exige rejeitar transporte de rede não criptografado de clientes. Qual condição de política se aplica?
    a: Uma negação explícita quando aws:SecureTransport for false. Exclua entidades principais de serviço da AWS com aws:PrincipalIsAWSService false quando o contexto de rede serviço a serviço puder ser mascarado.
  s3-064:
    q: Um site estático do S3 precisa aceitar HTTPS em seu endpoint de site. Esse endpoint é suficiente?
    a: Não. Os endpoints de site do S3 oferecem suporte a HTTP e conteúdo legível publicamente. Use o CloudFront para entrega por HTTPS.
  s3-158:
    q: Uma equipe de segurança quer uma lista de buckets S3 públicos ou compartilhados com outras contas AWS, revisada pelo console do S3. Qual recurso se aplica?
    a: IAM Access Analyzer for S3. Ele lista buckets com acesso público ou entre contas e pode bloquear o acesso público de um bucket em uma única etapa.
  s3-231:
    q: No modelo padrão de acesso entre contas a buckets do Amazon S3, quais contas devem conceder permissão?
    a: O proprietário do bucket concede acesso em sua política de bucket, e a conta chamadora concede permissão à sua identidade.
  s3-239:
    q: A hospedagem de site estático do Amazon S3 pode executar scripts de aplicação do lado do servidor?
    a: Não. Use um serviço de computação separado para lógica do lado do servidor.
  s3-251:
    q: Um bucket do Amazon S3 usa a propriedade Object writer, e outra conta fez upload de um objeto. O proprietário do bucket pode ignorar as concessões do proprietário do objeto ou impedir o acesso?
    a: O acesso ao objeto ainda precisa da permissão do proprietário do objeto. O proprietário do bucket pode impedir o acesso com uma negação explícita na política do bucket, mesmo para um objeto que não possui.
  s3-252:
    q: Um site estático do Amazon S3 deve permitir leituras anônimas de objetos por meio de uma política de bucket. O que deve ser considerado além da instrução Allow?
    a: As configurações aplicáveis do Block Public Access devem permitir acesso público. Apenas remover um bloqueio não cria a concessão de leitura.
  s3-253:
    q: Um bucket do Amazon S3 precisa de acesso protegido por MFA para um prefixo confidencial enquanto outros prefixos seguem regras diferentes. Qual controle se aplica?
    a: Uma negação na política de bucket com escopo de prefixo quando aws:MultiFactorAuthAge estiver ausente. Obtenha credenciais temporárias pelo AWS STS com MFA para as solicitações protegidas.
  s3-255:
    q: Um bucket do Amazon S3 precisa de uma concessão de leitura para um público e de uma condição mais rigorosa para um prefixo confidencial. Cada regra precisa usar uma política de bucket separada?
    a: Não. Combine as regras como instruções na política de bucket. Um Deny explícito correspondente prevalece sobre um Allow.
  s3-069:
    q: Um cliente existente do S3 Object Lambda precisa de uma resposta GET mascarada sem editar o objeto de origem. Qual mecanismo se aplica?
    a: Um Object Lambda Access Point invoca o Lambda para transformar a resposta por meio de um access point de suporte. Desde novembro de 2025, a disponibilidade é limitada a clientes existentes e soluções de parceiros selecionadas.
  s3-337:
    q: Uma aplicação usa o Amazon S3 para armazenar arquivos. Quais ações do IAM autorizam o upload, a leitura do objeto atual e a listagem de objetos em um bucket de uso geral?
    a: s3:PutObject, s3:GetObject e s3:ListBucket, respectivamente. ListObjectsV2 usa a permissão no nível do bucket s3:ListBucket.
  s3-338:
    q: Um site do Amazon S3 precisa de leituras públicas por meio de uma política de bucket. Qual entidade principal, ação e recursos a concessão de leitura deve abordar?
    a: Um Principal curinga, s3:GetObject e os recursos de objeto pretendidos. As configurações aplicáveis do Block Public Access também devem permitir a concessão pública.
  s3-339:
    q: Por que uma política de bucket do Amazon S3 pode conceder leituras anônimas enquanto uma política de identidade do IAM não pode ser anexada a visitantes anônimos do site?
    a: A política de bucket é anexada ao recurso do S3 e pode conceder acesso público. Uma política de identidade é anexada a uma identidade do IAM.
  s3-341:
    q: Um Principal curinga irrestrito em um Allow de política de bucket do Amazon S3 exclui solicitações não autenticadas?
    a: Não. Ele inclui chamadores anônimos, bem como identidades autenticadas.
  s3-349:
    q: Uma política de bucket do Amazon S3 pode conceder acesso a identidades do IAM em sua própria conta e também em outra conta AWS?
    a: Sim. Políticas de bucket oferecem suporte a ambos. Um chamador entre contas também precisa de autorização de sua própria conta.
  s3-432:
    q: Um bucket do S3 mantém as ACLs ativadas e recebe uploads de outras contas. Como seu proprietário garante que possuirá cada novo objeto?
    a: |-
      Defina Bucket owner preferred e adicione uma política de bucket que rejeite uploads sem `bucket-owner-full-control`.
      Com as ACLs desabilitadas, o proprietário possui todos os objetos sem precisar dessa política.
---
O S3 separa as proteções de acesso público da propriedade de objetos. O Block Public Access limita concessões públicas; o Object Ownership define quem é o proprietário dos objetos enviados e se as listas de controle de acesso (ACLs) controlam o acesso.

### Como funciona

1. Aplique o Block Public Access no nível da conta ou por meio de uma política da organização para ter uma linha de base compartilhada. Desativar um bloqueio não concede acesso por si só. O S3 o combina com as configurações do bucket e do access point usando o resultado mais restritivo.
2. Mantenha Bucket owner enforced para acesso baseado em políticas. Isso torna o proprietário do bucket dono de todos os objetos e desabilita a autorização por ACL.
3. Para um fluxo legado com ACL, diferencie Bucket owner preferred de Object writer. Preferred exige `bucket-owner-full-control` em um novo upload entre contas para transferir a propriedade. Object writer deixa as concessões com a conta que faz o upload; uma negação na política de bucket ainda se aplica aos objetos dela.
4. Negue solicitações inseguras de clientes com `aws:SecureTransport: false`. Quando apropriado, exclua entidades principais de serviço da AWS usando `aws:PrincipalIsAWSService: false` para que o contexto de rede mascarado do serviço não bloqueie a entrega.
5. Trate endpoints de site separadamente dos endpoints REST: eles servem conteúdo de site legível publicamente via HTTP, incluindo o documento de índice configurado. Use o CloudFront quando a entrega por HTTPS for necessária.

6. Combine instruções na política de bucket para diferentes entidades principais, recursos e condições. Uma concessão de leitura anônima depende das configurações de acesso público. Para um prefixo confidencial, exija credenciais temporárias com MFA usando `aws:MultiFactorAuthAge`.

| Object Ownership | Quem é o dono de um objeto enviado? | ACLs |
|---|---|---|
| Bucket owner enforced | Dono do bucket | Desabilitadas; padrão |
| Bucket owner preferred | Dono do bucket em novos uploads entre contas com `bucket-owner-full-control` | Habilitadas |
| Object writer | Conta do upload | Habilitadas |

Use o nome de host de site do bucket correspondente à sua Região. Faça upload do arquivo de índice obrigatório com o nome exato configurado. Um arquivo HTML de erro personalizado é opcional; o nome também deve corresponder exatamente, incluindo maiúsculas e minúsculas. Mantenha o código de aplicação do lado do servidor em um serviço de computação e páginas estáticas ou scripts do lado do cliente no S3.

Para chamadas de API, diferencie permissões de objeto da listagem de bucket: `PutObject` usa `s3:PutObject`, um `GetObject` do objeto atual usa `s3:GetObject` e `ListObjectsV2` usa `s3:ListBucket`. Uma concessão de leitura anônima usa uma política de bucket com um principal curinga e os recursos de objeto pretendidos; políticas de identidade são anexadas a identidades do IAM.

### Dicas para a prova

- Se a questão mencionar que uma política de bucket pública também concede acesso a uma conta externa confiável, pense em RestrictPublicBuckets, porque essa configuração também pode bloquear a concessão entre contas.
- Se a questão mencionar adicionar lógica do lado do servidor a um site estático do S3, pense em um serviço de computação separado, porque o S3 não executa scripts do lado do servidor.
- Se a questão mencionar que uma conta externa não consegue acessar um bucket do S3, pense em verificar as permissões tanto do bucket quanto da identidade, porque ambas as contas precisam conceder acesso nesse modelo.
- Se a questão mencionar que um bucket do S3 deve permanecer privado mesmo após uma concessão pública, pense em Block Public Access, porque suas configurações aplicáveis prevalecem sobre permissões públicas.
- Se a questão mencionar que uploads entre contas no S3 devem pertencer ao proprietário do bucket sem gerenciamento de ACLs, pense em Bucket owner enforced, porque ele desabilita ACLs e entrega todos os objetos a esse proprietário.
- Se a questão mencionar que um site do S3 precisa de HTTPS, pense no CloudFront, porque o endpoint de site em si oferece suporte apenas a HTTP.

### Para lembrar

- Os nomes dos documentos de índice e de erro do site diferenciam maiúsculas de minúsculas. O índice é obrigatório; o documento de erro personalizado é opcional.
- `BlockPublicAcls` rejeita novas ACLs públicas; `IgnorePublicAcls` ignora suas concessões.
- `BlockPublicPolicy` rejeita novas políticas públicas; `RestrictPublicBuckets` também bloqueia outras concessões entre contas quando uma política de bucket é pública.
- Bucket owner enforced aceita upload sem ACL ou com `bucket-owner-full-control`; outras ACLs de upload falham com `AccessControlListNotSupported`.

> **Pegadinha:** Desativar o Block Public Access não concede leituras anônimas. Uma política de bucket também precisa permiti-las.
