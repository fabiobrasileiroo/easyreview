---
source: b86c00ca7cda
title: Versionamento e marcadores de exclusão
facts:
  versions: O S3 Versioning preserva versões separadas dos objetos para recuperação em caso de sobrescritas ou exclusões acidentais.
  versioning-default: Os buckets começam sem versionamento.
  new-version: Uma gravação em um bucket com versionamento habilitado cria uma versão com um ID de versão exclusivo.
  delete-marker: Um DELETE sem ID de versão em um bucket com versionamento habilitado adiciona um marcador de exclusão como a versão atual.
  recover-marker: Excluir permanentemente o marcador de exclusão atual pelo seu ID de versão expõe a versão anterior.
  permanent-delete: Um DELETE com ID de versão remove permanentemente essa versão quando autorizado.
  version-cost: Cada versão armazenada é um objeto completo e gera cobranças normais de armazenamento.
  object-key: Uma chave de objeto é o nome usado para identificar um objeto em um bucket.
  current-noncurrent: A versão atual é retornada por padrão; uma versão anterior torna-se não atual quando uma versão mais nova se torna a atual.
  strong-consistency: O S3 oferece consistência forte de leitura após gravação para gravações e exclusões de objetos.
  object-lock-versioning: O S3 Object Lock exige versionamento e protege versões individuais de objetos.
  object-lock-default-duration: O período de retenção padrão de um bucket do S3 é expresso em dias ou anos.
  object-lock-retain-date: A retenção fixa de uma versão individual de objeto do S3 pode especificar uma data limite de retenção.
  object-lock-new-versions: Um período de retenção ou retenção legal do S3 Object Lock não impede novas versões nem marcadores de exclusão para a mesma chave.
  object-lock-compliance: O modo de conformidade do S3 Object Lock impede que todos os usuários, incluindo o root, excluam uma versão protegida durante o período de retenção.
  object-lock-governance: O modo de governança do S3 Object Lock pode ser ignorado com a permissão de bypass e o cabeçalho de solicitação correspondente.
  object-lock-legal-hold: Uma retenção legal do S3 Object Lock permanece ativa até ser removida.
  expected-bucket-owner: Uma solicitação ao S3 pode especificar o ID da conta do proprietário esperado do bucket e falha se não corresponder.
  bucket-versioning-scope: O S3 Versioning aplica-se a todos os objetos de um bucket, não a um prefixo selecionado.
  object-list-delete: Após a exclusão bem-sucedida de um objeto do S3, uma listagem de objetos subsequente reflete essa exclusão.
  bucket-list-delete: Um bucket do S3 excluído recentemente ainda pode aparecer temporariamente em uma listagem de buckets.
  legal-hold-status: A operação GetObjectLegalHold do S3 retorna o status atual de retenção legal de um objeto.
  console-old-versions: O console do S3 exibe e baixa versões anteriores de um objeto; versões mais antigas que as 300 mais recentes exigem a AWS CLI ou a URL do objeto.
  enable-wait: Após habilitar o S3 Versioning pela primeira vez em um bucket, a AWS recomenda aguardar 15 minutos antes de enviar solicitações PUT ou DELETE, pois solicitações GET podem retornar 404 NoSuchKey para novos objetos até lá.
cards:
  s3-298:
    q: Um objeto do Amazon S3 foi excluído sem um ID de versão em um bucket com versionamento habilitado. Como um operador deve expor a versão anterior?
    a: Exclua permanentemente o marcador de exclusão atual pelo seu ID de versão. Isso expõe a versão anterior do objeto.
  s3-293:
    q: Uma versão protegida pelo Amazon S3 Object Lock pode impedir uma nova versão ou marcador de exclusão para a mesma chave?
    a: Não. O Object Lock protege a versão selecionada; novas versões e marcadores de exclusão ainda podem ser criados.
  s3-294:
    q: Como diferem a retenção em modo de conformidade, a retenção em modo de governança e a retenção legal do S3 Object Lock?
    a: O modo de conformidade bloqueia a exclusão até mesmo pelo root. O modo de governança permite bypass autorizado. A retenção legal dura até ser removida.
  s3-004:
    q: O que acontece quando um objeto do S3 é excluído sem um ID de versão em um bucket com versionamento habilitado?
    a: O S3 adiciona um marcador de exclusão. As versões anteriores permanecem; excluir o marcador atual pelo seu ID de versão expõe a versão anterior. Uma exclusão com ID de versão específico remove permanentemente essa versão.
  s3-035:
    q: Uma aplicação do S3 sobrescreveu um arquivo de configuração em um bucket com versionamento habilitado. O que permite a recuperação?
    a: Recuperar uma versão anterior do objeto pelo seu ID de versão. O versionamento mantém versões separadas em vez de substituir os dados anteriores.
  s3-036:
    q: Um objeto do S3 desapareceu após uma exclusão sem ID de versão em um bucket com versionamento habilitado. Como um operador pode restaurar as leituras normais?
    a: Exclua o marcador de exclusão atual pelo seu ID de versão. Isso expõe a versão anterior do objeto.
  s3-291:
    q: Qual consistência o S3 oferece após uma gravação ou exclusão bem-sucedida de objeto?
    a: Consistência forte de leitura após gravação.
  s3-319:
    q: O S3 Versioning pode ser habilitado para apenas um prefixo em um bucket?
    a: Não. O versionamento se aplica a todo o bucket.
  s3-320:
    q: Como diferem as listagens de objetos e as listagens de buckets do S3 após uma exclusão?
    a: Uma listagem de objetos reflete a exclusão bem-sucedida de um objeto. Um bucket excluído ainda pode aparecer temporariamente em uma listagem de buckets.
  s3-331:
    q: O que a operação GetObjectLegalHold do S3 retorna?
    a: O status atual de retenção legal, não o conteúdo do objeto.
  s3-410:
    q: O S3 Versioning acabou de ser habilitado em um bucket pela primeira vez e alguns novos objetos retornam 404 NoSuchKey. O que a AWS recomenda?
    a: Aguarde 15 minutos após habilitá-lo antes de gravar ou excluir objetos. A alteração precisa de tempo para se propagar pelo S3.
  s3-411:
    q: Um usuário precisa recuperar o texto de um objeto do S3 como estava na semana passada, sem alterar a versão atual. Qual é a forma mais simples?
    a: Abra o objeto no console do S3, selecione Versões e baixe a versão anterior.
diagrams:
  s3-delete-marker-recovery:
    title: Recuperação de uma exclusão comum com versionamento
    nodes:
      saved:
        label: Versão salva
      hidden:
        label: Marcador de exclusão
      visible:
        label: Versão visível
    steps:
      - Um DELETE sem ID de versão adiciona um marcador de exclusão e oculta o objeto salvo.
      - Excluir o marcador atual pelo seu ID de versão expõe a versão anterior.
---
O S3 Versioning mantém cópias anteriores quando um objeto é sobrescrito ou excluído. Uma chave de objeto é o nome dele dentro de um bucket; um ID de versão seleciona uma cópia salva desse nome.

### Como funciona

1. Habilite o versionamento no bucket. Objetos existentes mantêm um ID de versão `null`; gravações posteriores criam versões com IDs exclusivos.
2. Sobrescreva uma chave para criar uma nova versão atual. A cópia anterior torna-se não atual, o que significa que não é mais a cópia retornada por uma leitura comum.
3. Exclua sem um ID de versão para adicionar um marcador de exclusão, uma versão atual que oculta o objeto. Exclua esse marcador pelo seu ID de versão para expor a versão anterior.
4. Use um ID de versão para direcionar a exclusão permanente de uma versão.

Suspender o versionamento preserva as versões armazenadas, mas altera novas gravações: elas usam o ID de versão `null` e substituem uma versão null existente da mesma chave. Versões anteriores não null permanecem. Depois de habilitado, o versionamento pode ser suspenso, mas não pode voltar a um estado sem versionamento.

### Dicas para a prova

- Se a questão mencionar que uma sobrescrita no S3 ocorre após a suspensão do versionamento, pense na substituição da versão null, porque novas gravações não recebem mais IDs de versão distintos.
- Se a questão mencionar inspecionar uma retenção legal, pense em GetObjectLegalHold, porque ela retorna o status da retenção.
- Se a questão mencionar versionar apenas um prefixo, pense em um bucket separado, porque o versionamento se aplica a todo o bucket.
- Se a questão mencionar que um objeto foi excluído, pense em uma listagem atual de objetos, porque listagens de objetos refletem exclusões bem-sucedidas. Um bucket excluído ainda pode aparecer temporariamente em uma listagem de buckets.
- Se a questão mencionar verificar o proprietário do bucket do S3 de destino, pense no parâmetro de proprietário esperado do bucket, porque o S3 rejeita incompatibilidade de conta.
- Se a questão mencionar proteger versões de objetos do S3 contra exclusão, pense em Object Lock, porque ele protege versões em um bucket com versionamento habilitado.
- Se a questão mencionar que um bucket com Object Lock aceita um marcador de exclusão, pense na proteção de versão, porque um marcador não exclui a versão protegida.
- Se a questão mencionar impedir até mesmo que o root exclua uma versão retida, pense no modo de conformidade, porque o modo de governança permite bypass autorizado.
- Se a questão mencionar que a retenção deve durar até ser explicitamente removida, pense em retenção legal, porque ela não tem expiração automática.
- Se a questão mencionar ler um objeto do S3 após uma gravação ou exclusão bem-sucedida, pense em consistência forte, porque leituras posteriores refletem essa operação.
- Se a questão mencionar verificar a conta do bucket antes de uma solicitação, pense em proprietário esperado do bucket, porque o S3 rejeita uma incompatibilidade.
- Se a questão mencionar que um arquivo do S3 sobrescrito precisa ser recuperado, pense em versionamento e recuperação da versão anterior, porque cada gravação mantém uma cópia separada.
- Se a questão mencionar que um objeto do S3 desapareceu após uma exclusão comum, pense na remoção do marcador de exclusão, porque as versões anteriores permanecem.

### Para lembrar

- Gravações com versionamento suspenso substituem a versão null da mesma chave; versões anteriores não null permanecem.
- A retenção padrão de um bucket usa dias ou anos. A retenção fixa de uma versão pode usar uma data limite de retenção.
- O versionamento começa desabilitado.
- Cada versão gera cobranças de armazenamento para um objeto completo.
- Primeira habilitação do S3 Versioning: aguarde 15 minutos antes de gravar.

> **Pegadinha:** Excluir permanentemente uma versão específica é diferente de inserir um marcador de exclusão.
