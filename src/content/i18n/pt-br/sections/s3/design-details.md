---
source: 62759b7570c5
title: Detalhes de design de armazenamento e sites
facts:
  ia-minimums: O Standard-IA e o One Zone-IA cobram cada objeto por no mínimo 128 KB e no mínimo 30 dias de armazenamento; excluir antes disso ainda cobra pelos 30 dias.
  it-small-objects: O Intelligent-Tiering mantém objetos menores que 128 KB no Frequent Access sem alternância automática de camadas nem taxas de monitoramento e automação.
  archive-metadata: "Cada objeto no Glacier Flexible Retrieval ou no Glacier Deep Archive adiciona 40 KB de metadados: 32 KB cobrados pela tarifa da classe de arquivamento e 8 KB pela tarifa do S3 Standard."
  glacier-vault-lock: Uma política do Amazon Glacier Vault Lock bloqueada não pode ser alterada nem excluída. Suas condições definem quais exclusões de arquivos são negadas, como negar a exclusão apenas enquanto o arquivo for mais recente que seu período de retenção.
  glacier-closed: O serviço autônomo original de cofres do Amazon Glacier não aceita mais novos clientes; a AWS recomenda usar as classes de armazenamento do S3 Glacier no Amazon S3.
  website-bucket-name: Para servir um site estático do S3 em um domínio personalizado por meio de um alias do Route 53, o nome do bucket deve corresponder exatamente ao nome do domínio, por exemplo, example.com.
  standard-retrieval-cost: A leitura de objetos no S3 One Zone-IA gera uma taxa de recuperação por GB; o S3 Standard não cobra taxa de recuperação por GB.
  standard-billing-minimums: O S3 Standard não tem tamanho mínimo faturável por objeto nem duração mínima de armazenamento.
  bucket-namespaces: Por padrão, os nomes de buckets de uso geral compartilham um namespace global e devem ser exclusivos em todas as contas de uma partição; em vez disso, um bucket pode ser criado no namespace regional da conta, uma parte reservada desse namespace onde apenas a conta proprietária pode criar buckets.
  vault-access-and-lock: Um cofre do Amazon Glacier pode usar uma política de acesso ao cofre alterável junto com uma política Vault Lock bloqueada, separando concessões de acesso rotineiras de restrições imutáveis de conformidade.
  glacier-archive-id: O Amazon Glacier atribui um ID de arquivo quando um arquivo é carregado; os clientes podem manter seus próprios metadados de arquivo.
  class-analysis-scope: O S3 Storage Class Analysis fornece recomendações apenas para mover objetos do Standard para o Standard-IA.
  gir-vs-ia: O S3 Glacier Instant Retrieval pode custar até 68% menos em armazenamento do que o Standard-IA para dados lidos cerca de uma vez por trimestre, e ambos retornam os dados em milissegundos.
  gir-vs-ia-access: O S3 Glacier Instant Retrieval tem um custo de acesso aos dados maior do que o S3 Standard-IA, portanto leituras frequentes reduzem sua economia de armazenamento.
  tiering-expedited-charge: No S3 Intelligent-Tiering, as recuperações Standard e Bulk das camadas de arquivamento são gratuitas, enquanto as recuperações Expedited são cobradas.
cards:
  s3-169:
    q: Milhões de objetos de 20 KB são movidos para o S3 Standard-IA para economizar dinheiro, mas a fatura aumenta. Por quê?
    a: O Standard-IA cobra cada objeto como tendo no mínimo 128 KB (e 30 dias), portanto objetos minúsculos custam mais lá do que no Standard.
  s3-170:
    q: Um bucket do Amazon S3 contém objetos de 50 KB no Intelligent-Tiering. Eles são movidos automaticamente entre camadas ou cobrados por taxas de monitoramento?
    a: Não. Eles permanecem no Frequent Access e não geram taxa de monitoramento e automação.
  s3-173:
    q: Uma equipe exclui objetos do S3 Standard-IA após 10 dias. Ela pagará apenas por 10 dias de armazenamento?
    a: Não. O S3 Standard-IA cobra no mínimo 30 dias de armazenamento por objeto, mesmo quando ele é excluído antes.
  s3-148:
    q: Questões de prova mais antigas perguntam como tornar arquivos em um cofre do Amazon Glacier imutáveis para conformidade. Qual era a resposta e o que um novo projeto deve usar?
    a: |-
      - Resposta antiga: uma política do **Glacier Vault Lock**, que não pode ser alterada depois de bloqueada.
      - Novos projetos: classes de armazenamento do S3 Glacier com **S3 Object Lock** (modo de conformidade), já que cofres autônomos do Glacier estão fechados para novos clientes.
  s3-160:
    q: Um site estático no S3 deve responder em example.com por meio do Route 53. O que deve ser verdade sobre o bucket?
    a: Seu nome deve ser exatamente example.com, com a hospedagem de site estático ativada, e o domínio deve estar registrado.
  s3-187:
    q: Uma carga de trabalho no Amazon S3 lê com frequência objetos que podem ser recriados. A tarifa menor de armazenamento do One Zone-IA por si só o torna mais barato que o Standard?
    a: Não. O One Zone-IA adiciona taxas de recuperação por GB; o Standard não cobra taxa de recuperação por GB. Inclua as leituras ao comparar os custos.
  s3-188:
    q: Uma carga de trabalho no Amazon S3 armazena objetos temporários minúsculos. Quais tamanhos mínimos e duração mínima de armazenamento se aplicam ao Standard?
    a: Nenhum. O S3 Standard não tem duração mínima de armazenamento nem tamanho mínimo faturável por objeto.
  s3-205:
    q: Todo nome de bucket de uso geral do Amazon S3 precisa competir com os nomes de bucket de todas as outras contas da AWS?
    a: |-
      Por padrão, sim, dentro da partição.
      Um bucket criado no namespace regional da conta usa uma parte reservada na qual apenas a conta proprietária pode criar buckets.
  s3-262:
    q: Um cofre existente do Amazon Glacier tem uma política bloqueada que nega a exclusão de arquivos antes de uma idade especificada. Bloquear essa política proíbe toda exclusão de arquivo para sempre?
    a: Não. A política permanece imutável, mas suas condições determinam quais exclusões ela nega. Uma regra de retenção baseada em idade não é uma proibição incondicional e permanente de exclusão.
  s3-263:
    q: Um cofre existente do Amazon Glacier precisa de controles de retenção imutáveis enquanto suas permissões de leitura mudam regularmente. Como as políticas devem ser divididas?
    a: Coloque as restrições de conformidade na política Vault Lock e as concessões de acesso rotineiras na política de acesso ao cofre alterável. Ambas podem ser aplicadas ao mesmo cofre.
  s3-416:
    q: Para qual movimentação entre classes de armazenamento o S3 Storage Class Analysis fornece recomendações?
    a: |-
      Apenas do S3 Standard para o S3 Standard-IA.
      Ele não diz nada sobre o One Zone-IA ou as classes Glacier.
  s3-417:
    q: Dados no S3 precisam de acesso em milissegundos. O que decide entre Standard-IA e Glacier Instant Retrieval?
    a: |-
      A frequência de leitura. Para cerca de uma leitura por trimestre, o Glacier Instant Retrieval custa menos para armazenar.
      Para leituras mais frequentes, seu custo de acesso mais alto pode tornar o Standard-IA mais barato.
  s3-419:
    q: O S3 Intelligent-Tiering não tem taxas de recuperação. Existe alguma exceção?
    a: Sim. Uma recuperação Expedited da sua camada de arquivamento é cobrada. As recuperações Standard e Bulk são gratuitas.
---
As decisões de design no S3 dependem do tamanho dos objetos, dos controles de arquivamento e da nomenclatura de sites. Verifique esses detalhes antes de escolher uma classe de armazenamento ou configurar um domínio personalizado.

### Como funciona

1. O Standard não tem duração mínima de armazenamento nem tamanho mínimo faturável por objeto. O One Zone-IA adiciona taxas de recuperação por GB, enquanto a recuperação no Standard não tem taxa por GB. Para objetos pequenos no Standard-IA ou no One Zone-IA, considere o tamanho mínimo faturável por objeto e a duração mínima de armazenamento.
2. Para o S3 Intelligent-Tiering, objetos menores que 128 KB permanecem no Frequent Access sem alternância automática de camadas nem taxa de monitoramento e automação.
3. Para o Glacier Flexible Retrieval ou o Deep Archive, inclua os metadados cobrados por cada objeto arquivado.
4. Para um cofre autônomo existente do Amazon Glacier, separe as concessões de acesso rotineiras em uma política de acesso ao cofre alterável das restrições de conformidade em uma política Vault Lock. Depois de bloqueada, a política não pode ser alterada nem excluída; suas condições determinam quais exclusões ela nega. Uma regra de retenção baseada em idade não proíbe a exclusão para sempre. O serviço autônomo está fechado para novos clientes; a AWS recomenda as classes de armazenamento do S3 Glacier.
5. Para um site estático no S3 usando um alias do Route 53, faça o nome do bucket corresponder ao domínio personalizado, como `example.com`.

### Dicas para a prova

- Se a questão mencionar que muitos objetos pequenos custam mais no Standard-IA, pense em tamanho mínimo faturável, pois cada objeto é cobrado por no mínimo 128 KB.
- Se a questão mencionar que um objeto de 50 KB no Intelligent-Tiering é lido raramente, pense no Frequent Access, pois objetos abaixo de 128 KB não são movidos automaticamente entre camadas.
- Se a questão mencionar que milhões de objetos minúsculos vão para o Deep Archive, pense em metadados por objeto, pois cada objeto adiciona 40 KB de metadados faturados.
- Se a questão mencionar que um cofre existente do Glacier precisa de controles imutáveis de conformidade, pense em Vault Lock, pois sua política bloqueada não pode ser alterada nem excluída.
- Se a questão mencionar que um site no S3 deve responder em `example.com` por meio de um alias do Route 53, pense em um bucket chamado `example.com`, pois os nomes devem corresponder.

### Para lembrar

- O Glacier autônomo atribui um ID de arquivo; os clientes podem manter seus próprios metadados para esse arquivo.

- Uma política bloqueada é imutável; a exclusão de arquivos ainda depende de suas condições de retenção.
- O Standard não tem tamanho mínimo faturável nem duração mínima de armazenamento, e não cobra taxa de recuperação por GB. O One Zone-IA tem taxas de recuperação por GB.
- Objetos no Intelligent-Tiering abaixo de 128 KB não geram taxa de monitoramento e automação.
- O Standard-IA e o One Zone-IA cobram cada objeto por no mínimo 128 KB e 30 dias, mesmo se excluído antes.
- Cada objeto no Glacier Deep Archive ou Flexible Retrieval adiciona 40 KB de metadados: 8 KB pela tarifa do S3 Standard e 32 KB pela tarifa de arquivamento.
- Nomes de bucket: namespace global por partição por padrão, ou o namespace regional da conta reservado para uma única conta.
- Storage Class Analysis: apenas de Standard para Standard-IA.

> **Pegadinha:** Um objeto pequeno no Intelligent-Tiering não passa para o Infrequent Access só porque é lido raramente. Objetos abaixo de 128 KB permanecem no Frequent Access.
