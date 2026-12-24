---
source: 3cdb71b225fa
title: Pontos de acesso e CORS
facts:
  access-point: Um ponto de acesso do S3 é um endpoint nomeado com política e controles de rede próprios; sua política pode limitar leituras e gravações de objetos a um principal e prefixo de chave específicos.
  access-point-bucket: A política de um ponto de acesso atua em conjunto com a política do bucket subjacente.
  access-point-vpc: Um ponto de acesso pode ser restrito a requisições vindas de uma nuvem privada virtual (VPC).
  access-point-bpa: Cada ponto de acesso pode ter suas próprias configurações de Block Public Access.
  access-point-object: Pontos de acesso dão suporte a operações de objeto, não a operações de bucket, como criar configurações de replicação.
  cors-browser: O CORS permite que aplicações no navegador acessem recursos permitidos entre origens diferentes, mantendo as políticas de autorização existentes.
  cors-origin: Uma origem é a combinação de protocolo, host e porta; alterar qualquer um deles torna a requisição entre origens (cross-origin).
  cors-preflight: O navegador pode enviar uma requisição preflight OPTIONS para verificar se um método e cabeçalhos cross-origin são permitidos antes da requisição real.
  presign-purpose: URLs pré-assinadas concedem acesso por tempo limitado a uma operação de objeto usando as permissões da identidade assinante.
  presign-upload: Uma URL pré-assinada PUT permite um upload sem fornecer credenciais da AWS ao destinatário.
  presign-existing: Um upload pré-assinado substitui o objeto atual na chave especificada.
  presign-existing-versioning: O versionamento de bucket preserva as versões anteriores quando um upload substitui o objeto atual.
  presign-expiry: Uma URL pré-assinada expira quando suas credenciais assinantes expiram ou são revogadas, mesmo que o tempo de vida solicitado seja maior.
  presign-max: URLs pré-assinadas SigV4 criadas via CLI ou SDKs podem durar até 7 dias enquanto as credenciais assinantes permanecerem válidas.
  presign-bearer: "URLs pré-assinadas são tokens ao portador: qualquer pessoa com uma URL válida pode usar a operação permitida."
  vpc-definition: Uma VPC é uma rede virtual logicamente isolada na AWS.
  endpoint-definition: Um VPC endpoint oferece conectividade privada para serviços da AWS compatíveis.
  sigv4-definition: O AWS Signature Version 4 (SigV4) adiciona informações de autenticação às requisições de API da AWS.
  access-grants: O S3 Access Grants mapeia acesso somente leitura, somente gravação ou leitura e gravação a prefixos, buckets ou objetos do S3 para principais do IAM e diretamente para usuários e grupos de um diretório corporativo.
  ap-delegation: A AWS recomenda uma política de bucket que delegue o controle de acesso aos pontos de acesso, para que a política de cada ponto de acesso conceda acesso sem repeti-lo na política do bucket.
  ap-vpc-endpoint: Para usar um ponto de acesso a partir de uma VPC, a política do VPC endpoint do S3 deve permitir o ponto de acesso e seu bucket subjacente.
  source-vpc-policy: Uma política de bucket do S3 pode usar aws:SourceVpc para restringir o acesso a uma VPC específica.
  vpc-direct-access: Uma restrição de rede de um ponto de acesso do S3 aplica-se às requisições feitas por meio desse ponto de acesso.
  tag-public-policy: Uma política de bucket com condição de tag de objeto pode conceder acesso público de leitura aos objetos marcados, mesmo quando o upload não traz uma ACL pública.
  ap-cross-account: Um ponto de acesso do S3 entre contas só concede acesso quando o proprietário do bucket subjacente também permite a conta do ponto de acesso na política do bucket.
  ap-no-replication-dest: Um ponto de acesso do S3 não pode servir como destino para o S3 Replication.
  endpoint-console-deny: Uma política de bucket que nega requisições que não usam um aws:SourceVpce específico também bloqueia o acesso pelo console do S3, pois as requisições do console não usam esse endpoint.
  cors-rule-match: Uma regra CORS de bucket do S3 especifica as origens e métodos permitidos, além dos cabeçalhos de requisição permitidos para verificações preflight.
  cors-exposed-headers: O ExposeHeaders do CORS do S3 identifica os cabeçalhos de resposta que aplicações no navegador podem ler.
  cors-preflight-age: O MaxAgeSeconds do CORS do S3 define por quanto tempo o navegador pode armazenar em cache uma resposta preflight.
cards:
  s3-027:
    q: Que problema os pontos de acesso do S3 resolvem para equipes que compartilham um bucket?
    a: Eles fornecem endpoints nomeados com políticas de acesso e controles de rede distintos. Um ponto pode ser exclusivo de VPC e tem suas próprias configurações de Block Public Access; sua política atua em conjunto com a política do bucket.
  s3-028:
    q: Habilitar o CORS concede ao navegador acesso a um objeto privado do S3?
    a: Não. O CORS controla o comportamento cross-origin do navegador. As ACLs e políticas existentes continuam determinando a autorização.
  s3-067:
    q: Uma URL pré-assinada do S3 recebeu um tempo de vida longo, mas falha quando a sessão do perfil assinante expira. Por quê?
    a: Seu tempo de vida não pode exceder o das credenciais assinantes. A expiração ou revogação dessas credenciais encerra o acesso, mesmo que a expiração da URL seja posterior.
  s3-068:
    q: Uma aplicação S3 precisa permitir que um destinatário faça upload de um objeto sem receber credenciais da AWS. Qual recurso se encaixa?
    a: Uma URL pré-assinada PUT. Suas permissões são limitadas pelo assinante e sua validade pela URL e pelas credenciais assinantes; proteja-a como um token ao portador.
  s3-159:
    q: Milhares de usuários de um diretório corporativo precisam acessar seus próprios prefixos do S3, além do que as políticas de bucket escalam. Qual recurso do S3 se encaixa?
    a: O S3 Access Grants, que mapeia permissões em nível de prefixo para principais do IAM e para usuários e grupos de diretórios.
  s3-223:
    q: Como uma política de bucket pode restringir o acesso ao Amazon S3 a uma VPC específica?
    a: Use a condição aws:SourceVpc na política do bucket.
  s3-236:
    q: Um ponto de acesso do Amazon S3 exclusivo de VPC restringe automaticamente o acesso direto ao bucket?
    a: Não. Sua restrição de rede aplica-se às requisições feitas pelo ponto de acesso; restrinja o acesso direto ao bucket separadamente.
  s3-241:
    q: Um upload no Amazon S3 não tem ACL pública, mas o objeto se torna legível publicamente. Como uma política de bucket pode causar isso?
    a: Uma política de bucket com uma condição de tag de objeto pode conceder acesso público a objetos com uma tag correspondente.
  s3-245:
    q: Uma equipe cria um ponto de acesso do Amazon S3 em outra conta, mas as requisições por ele são negadas. O que está faltando?
    a: |-
      Permissão do proprietário do bucket.
      A política do bucket deve permitir que a conta proprietária do ponto de acesso acesse o bucket.
  s3-246:
    q: Um ponto de acesso do Amazon S3 pode ser usado como destino do S3 Replication?
    a: Não. Pontos de acesso do S3 não podem ser destinos do S3 Replication.
  s3-257:
    q: Duas equipes compartilham um bucket do Amazon S3, mas devem ler e gravar apenas seus próprios prefixos de objetos. Como os pontos de acesso podem separar suas permissões?
    a: Dê a cada equipe uma política de ponto de acesso restrita ao seu principal e prefixo de objeto. A política do bucket subjacente também deve permitir o acesso.
  s3-258:
    q: Um bucket do Amazon S3 fica inacessível pelo console depois que sua política nega requisições fora de um VPC endpoint. Por quê?
    a: As requisições do console não se originam desse VPC endpoint. Portanto, a negação com aws:SourceVpce bloqueia também o acesso pelo console.
  s3-332:
    q: Onde uma equipe deve configurar as origens e os métodos permitidos para acesso de navegador a um bucket do S3?
    a: Na configuração de CORS do bucket de recurso. As políticas de acesso ainda precisam permitir a requisição.
  s3-321:
    q: Quais configurações de CORS do S3 controlam o acesso do navegador a cabeçalhos de resposta e o cache de preflight?
    a: ExposeHeaders seleciona os cabeçalhos de resposta legíveis. MaxAgeSeconds controla o tempo de cache da resposta preflight.
diagrams:
  s3-object-lambda-response:
    title: Transformando uma resposta do Object Lambda
    nodes:
      function:
        label: Transformação do Lambda
      client:
        label: Aplicação
    steps:
      - Uma requisição pelo Object Lambda Access Point invoca o Lambda, com um ponto de acesso de suporte fornecendo acesso aos dados originais.
      - O Lambda transforma os dados retornados para a aplicação sem alterar o original armazenado.
---
Os pontos de acesso do S3 oferecem a um bucket compartilhado pontos de entrada nomeados separados e controles de permissão. O CORS, ou compartilhamento de recursos entre origens (cross-origin resource sharing), permite que o código no navegador use recursos permitidos de outra origem; uma origem combina protocolo, host e porta.

### Como funciona

1. Crie um ponto de acesso para cada política de acesso ou limite de rede privada necessário. Restrinja as permissões de objeto de cada equipe por principal e prefixo de chave. Para uma VPC, uma rede privada da AWS, restrinja o ponto a essa VPC. A política do ponto de acesso e a política do bucket atuam em conjunto, e pontos de acesso entre contas ainda exigem permissão do proprietário do bucket.
2. Para acesso via navegador, configure o CORS. Quando uma verificação preflight for necessária, o navegador envia `OPTIONS` antes da requisição real.
3. Autorize a requisição real de forma independente. Um VPC endpoint fornece conectividade privada aos serviços da AWS. Uma negação na política do bucket fora de um `aws:SourceVpce` específico bloqueia também o acesso pelo console, pois as requisições do console não usam esse endpoint.
4. Para compartilhamento temporário, emita uma URL pré-assinada para um objeto e operação específicos. Uma URL pré-assinada `PUT` permite que o destinatário faça upload sem credenciais da AWS, mas não dura mais que suas credenciais assinantes.

### Dicas para a prova

- Se a questão mencionar que uma requisição do navegador precisa de uma origem, método ou cabeçalho de requisição permitido, pense nas regras de CORS do bucket de recurso, porque o S3 faz a correspondência desses campos.
- Se a questão mencionar que o código do navegador não consegue ler um cabeçalho de resposta, pense em ExposeHeaders, porque ele seleciona os cabeçalhos disponíveis para a aplicação. MaxAgeSeconds controla o cache de preflight.
- Se a questão mencionar que um ponto de acesso do S3 é exclusivo de VPC, pense em restringir o acesso direto ao bucket separadamente, porque os controles de rede do ponto de acesso aplicam-se às requisições feitas por esse ponto de acesso.
- Se a questão mencionar restringir o acesso de um bucket do S3 a uma VPC, pense em uma política de bucket usando aws:SourceVpc, porque a restrição em um ponto de acesso sozinha aplica-se apenas a esse ponto de acesso.
- Se a questão mencionar que equipes diferentes precisam de políticas do S3 diferentes para um conjunto de dados compartilhado, pense em pontos de acesso, porque cada endpoint tem seus próprios controles de acesso.
- Se a questão mencionar que um objeto enviado sem ACL pública ainda é público, pense em uma política de bucket baseada em tags, porque uma política de bucket pode conceder acesso público por tag de objeto.
- Se a questão mencionar que um código de navegador autorizado não consegue ler o S3 a partir de outra origem, pense na configuração de CORS do S3, porque o acesso entre origens do navegador e a autorização do objeto são verificações separadas.
- Se a questão mencionar que uploads temporários no S3 precisam funcionar sem entregar credenciais, pense em uma URL pré-assinada PUT, porque ela delega uma operação permitida.

### Para lembrar

- Uma negação exclusiva de endpoint na política do bucket também bloqueia requisições vindas do console do S3.
- O CORS não concede permissões de objeto. Protocolo, host ou porta diferentes formam uma origem diferente.
- Pontos de acesso destinam-se a operações de objeto, não à administração do bucket.
- Pontos de acesso não podem ser destinos do S3 Replication.
- O Signature Version 4 (SigV4) assina requisições de API da AWS. URLs pré-assinadas SigV4 via CLI ou SDK duram até 7 dias apenas enquanto suas credenciais assinantes permanecerem válidas. Trate as URLs como tokens ao portador.
- Um upload pré-assinado para uma chave existente substitui seus dados atuais; o versionamento determina se as versões anteriores permanecem.

> **Pegadinha:** O CORS permite uma requisição cross-origin do navegador, mas não concede permissão para acessar o objeto.
