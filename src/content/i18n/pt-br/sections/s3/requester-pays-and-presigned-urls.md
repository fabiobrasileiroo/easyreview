---
source: d59dca7c7e1e
title: Requester Pays e URLs pré-assinadas
facts:
  rp-what: Em um bucket Requester Pays, o solicitante, e não o proprietário do bucket, paga pelas solicitações e pelos downloads de dados, enquanto o proprietário continua pagando pelo armazenamento.
  rp-use: O Requester Pays é adequado para compartilhar grandes conjuntos de dados, como dados de referência ou geoespaciais, sem pagar pelo acesso de terceiros.
  rp-auth: Buckets Requester Pays não permitem acesso anônimo; toda solicitação deve ser autenticada e incluir o cabeçalho x-amz-request-payer (ou o parâmetro RequestPayer) para aceitar as cobranças.
  rp-role: Quando o solicitante assume um perfil do IAM antes de chamar um bucket Requester Pays, a conta proprietária do perfil é cobrada.
  presign-what: Uma URL pré-assinada permite que um usuário faça upload ou download de um objeto específico do S3 por tempo limitado, sem credenciais da AWS nem alteração na política do bucket.
  presign-creator: Credenciais válidas da AWS, incluindo credenciais temporárias de perfil do IAM, podem assinar uma URL pré-assinada; o uso só tem sucesso quando o assinante tem permissão para a operação.
  presign-expiry: URLs pré-assinadas geradas pelo console duram de 1 minuto a 12 horas, e até 7 dias pela AWS CLI ou pelos SDKs; uma URL assinada com credenciais temporárias expira quando essas credenciais expiram.
  presign-restrict: Como URLs pré-assinadas são tokens ao portador, você pode restringi-las com condições de política como aws:SourceIp, aws:SourceVpce ou s3:signatureAge.
  presign-multipart: Um backend pode iniciar um upload multipart e retornar uma URL pré-assinada por parte, para que um navegador ou aplicação móvel envie as partes de um objeto grande diretamente ao S3 em paralelo, sem credenciais da AWS.
  presign-accelerate: Quando o S3 Transfer Acceleration está ativo no bucket, o backend pode gerar URLs pré-assinadas por parte que o utilizam.
  referer-spoof: A AWS recomenda não usar aws:Referer para bloquear partes não autorizadas, pois um navegador modificado pode enviar qualquer valor de Referer.
  workdocs-closed: O Amazon WorkDocs foi encerrado em 25 de abril de 2025.
cards:
  s3-139:
    q: Um instituto de pesquisa publica um conjunto de dados público de 300 TB no S3 e quer que quem faz o download, e não o instituto, pague pela transferência. Qual recurso se encaixa?
    a: |-
      **Requester Pays** no bucket.
      Quem faz o download deve se autenticar e aceitar as cobranças; o instituto paga apenas pelo armazenamento.
  s3-140:
    q: Usuários anônimos podem fazer download de um bucket S3 com Requester Pays?
    a: Não. Todas as solicitações devem ser autenticadas para que o S3 saiba quem cobrar.
  s3-141:
    q: Uma aplicação móvel precisa permitir que usuários enviem uma foto de perfil diretamente para um bucket privado do S3 sem fornecer credenciais da AWS. Qual mecanismo se encaixa?
    a: Uma URL pré-assinada para PUT, gerada pelo backend com expiração curta.
  s3-142:
    q: Uma URL pré-assinada do S3 foi gerada por um perfil de instância do EC2 com expiração de 7 dias, mas parou de funcionar após algumas horas. Por quê?
    a: Uma URL assinada com credenciais temporárias expira quando essas credenciais expiram, independentemente da expiração solicitada.
  s3-143:
    q: Qual é o maior prazo de expiração para uma URL pré-assinada do S3 criada com a AWS CLI ou o SDK usando chaves de um usuário do IAM?
    a: 7 dias (o console permite até 12 horas).
  s3-144:
    q: Uma empresa quer que URLs pré-assinadas do S3 funcionem apenas a partir de sua rede corporativa. Como fazer?
    a: Adicione uma condição `aws:SourceIp` (ou `aws:SourceVpce` para endpoints da VPC) à política do bucket ou à política do IAM do assinante.
  s3-189:
    q: Uma aplicação gera uma URL pré-assinada GET do Amazon S3 usando um perfil sem permissão de leitura de objetos. Gerar a URL prova que o download funcionará?
    a: Não. Credenciais válidas podem criar a URL, mas usá-la exige que o assinante tenha permissão para ler o objeto.
  s3-316:
    q: Um backend do Amazon S3 é executado com um perfil do IAM e precisa emitir URLs pré-assinadas de upload. Ele precisa de chaves de acesso de longo prazo de um usuário do IAM?
    a: Não. Assine com as credenciais temporárias do perfil do IAM. O perfil deve permitir o upload, e a URL não pode durar mais que essas credenciais.
  s3-395:
    q: Usuários distantes da Região do bucket enviam vídeos de vários gigabytes para o Amazon S3 pelo navegador. Os arquivos não devem passar pelos servidores da aplicação, e um erro de rede não deve reiniciar todo o arquivo. O que se encaixa?
    a: |-
      Um upload multipart com uma URL pré-assinada para cada parte, usando Transfer Acceleration.
      O backend inicia e conclui o upload, e o navegador envia as partes diretamente para o S3.
  s3-430:
    q: Uma política de bucket que verifica `aws:Referer` é uma proteção segura para objetos privados do Amazon S3?
    a: |-
      Não. Um cliente pode enviar qualquer valor de Referer.
      Mantenha os objetos privados e forneça URLs pré-assinadas.
  s3-431:
    q: O Amazon WorkDocs ainda é uma opção para compartilhar arquivos?
    a: |-
      Não. Ele foi encerrado em 25 de abril de 2025.
      Uma URL pré-assinada concede acesso temporário a um único objeto do Amazon S3.
---
Duas formas de compartilhar dados do S3 sem abrir o bucket: o Requester Pays transfere a cobrança para quem faz o download, e as URLs pré-assinadas dão a uma pessoa acesso temporário a um objeto.

### Como funciona

1. Requester Pays: o proprietário ativa o recurso no bucket; os solicitantes se autenticam e enviam `x-amz-request-payer` para aceitar as cobranças.
2. URL pré-assinada: um backend pode usar credenciais temporárias de perfil do IAM para assinar uma URL para um objeto, um método HTTP e uma expiração. Assinar com sucesso não prova acesso; o assinante precisa ter permissão quando a URL for usada.
3. Para um arquivo grande, o backend inicia um upload multipart e assina uma URL por parte. Ele pode assiná-las para Transfer Acceleration quando os usuários estiverem distantes.
4. Qualquer pessoa com a URL pode tentar executar a operação até ela expirar ou as credenciais de assinatura deixarem de ser válidas.

### Dicas para a prova

- Se a questão mencionar que terceiros devem pagar para baixar dados compartilhados, pense em Requester Pays.
- Se a questão mencionar acesso temporário a um objeto privado para usuários sem credenciais da AWS, pense em URLs pré-assinadas.
- Se a questão mencionar uploads grandes pelo navegador sem passar pelos servidores, pense em upload multipart com URLs pré-assinadas por parte, pois o arquivo vai direto para o S3.
- Se a questão mencionar conteúdo privado para muitos usuários via CDN, pense em URLs assinadas ou cookies assinados do CloudFront.

### Para lembrar

- Requester Pays: solicitante paga solicitações e transferência, proprietário paga armazenamento, sem acesso anônimo.
- URL pré-assinada: até 12 horas no console, 7 dias com CLI ou SDK, ou menos se assinada com credenciais temporárias.

> **Pegadinha:** Uma URL pré-assinada não pode conceder mais permissões do que quem a criou possui. Se o perfil assinante não tiver `s3:GetObject`, a URL retorna 403.
