---
source: 2040919ed269
title: Índices e consistência de leitura
facts:
  query: Query exige igualdade na chave de partição e, opcionalmente, uma comparação na chave de ordenação, intervalo BETWEEN ou prefixo begins_with.
  pages: Query lê no máximo 1 MB antes da filtragem; um LastEvaluatedKey não nulo indica que o cliente precisa paginar.
  sort: Query ordena em ordem crescente pela chave de ordenação por padrão; ScanIndexForward=false inverte a ordem.
  scan: Scan lê todos os itens de uma tabela ou índice; seu filtro pós-leitura não reduz o consumo de capacidade de leitura.
  lsi: Um LSI mantém a chave de partição da tabela, altera a chave de ordenação, é criado com a tabela e oferece suporte a leituras com consistência eventual ou forte.
  gsi: Um GSI pode usar chaves diferentes, pode ser adicionado ou removido posteriormente e oferece suporte apenas a leituras com consistência eventual.
  projection: KEYS_ONLY projeta as chaves da tabela e do índice, INCLUDE adiciona atributos escolhidos e ALL projeta todos os atributos.
  fetch: Uma Query em LSI pode buscar atributos não projetados na tabela com custo extra de latência e capacidade de leitura.
  collection: Uma coleção de itens de LSI é limitada a 10 GB por chave de partição, incluindo a tabela base e as entradas de índice local.
  default: Leituras GetItem têm consistência eventual por padrão; leituras fortemente consistentes retornam o valor atualizado com sucesso mais recente.
  conditional: Uma gravação condicional só tem êxito se o item atual atender à condição, protegendo contra atualizações simultâneas conflitantes.
  lsi-limit: Uma tabela do DynamoDB pode ter no máximo cinco índices secundários locais, e essa cota não pode ser aumentada.
  sparse-index: O DynamoDB grava uma entrada de índice somente quando o item possui os atributos de chave do índice; assim, um índice esparso armazena apenas os itens que os contêm.
  consistent-read-param: GetItem, Query e Scan usam consistência eventual por padrão; ConsistentRead=true solicita leituras fortemente consistentes em tabelas e índices secundários locais, mas não em índices secundários globais.
  gsi-projected-only: Uma Query em índice secundário global retorna apenas atributos projetados no índice; ela não pode buscar outros atributos na tabela base.
  gsi-key-schema: Todo índice secundário global tem uma chave de partição e uma chave de ordenação opcional, e seu esquema de chaves pode diferir do da tabela.
  projection-cost: Um índice secundário global que projeta menos atributos custa menos para armazenar e menos para gravar.
  lsi-lifecycle: Índices secundários locais são criados com a tabela e excluídos quando a tabela é excluída.
  read-projection: Uma expressão de projeção seleciona quais atributos uma leitura do DynamoDB retorna, inclusive no Scan.
  scan-projection-cost: Uma projeção no Scan não reduz a capacidade cobrada pelos itens lidos.
  parallel-scan: Parallel Scan atribui segmentos da tabela a workers simultâneos e pode consumir capacidade de leitura substancial.
  scan-page-size: Reduzir o tamanho da página de um Scan pode diminuir a capacidade usada por cada solicitação e dar tempo a outras solicitações entre as páginas.
  expression-alias: Nomes de atributos de expressão são marcadores de posição para nomes de atributos em expressões do DynamoDB.
  update-expression: Uma expressão de atualização especifica alterações no item; uma expressão de condição determina se a atualização pode prosseguir.
  optimistic-version: O bloqueio otimista rejeita uma gravação quando a versão armazenada difere da versão lida pelo cliente.
  mrec-version-conflict: Tabelas globais MREC reconciliam gravações simultâneas usando o último gravador vence (last-writer-wins), portanto o bloqueio por versão não resolve conflitos entre Regiões de forma confiável.
  atomic-counter: UpdateItem pode incrementar ou decrementar um atributo numérico atomicamente sem condição, mas tentar novamente uma gravação incerta pode contabilizá-la duas vezes.
  transaction-write: TransactWriteItems agrupa ações de put, update, delete e verificação de condição entre itens e tabelas em uma única operação tudo-ou-nada.
  batch-read: BatchGetItem lê itens por chave de uma ou mais tabelas e pode processar leituras em paralelo.
  batch-efficiency: Operações em lote do DynamoDB combinam solicitações individuais, reduzindo viagens de ida e volta na rede enquanto o DynamoDB as processa em paralelo.
  batch-write-limits: BatchWriteItem pode retornar gravações não processadas e não oferece suporte a atualizações ou condições em gravações individuais.
  upsert: UpdateItem cria um item se sua chave não existir ou altera o item existente.
  index-capacity: Índices secundários locais usam a capacidade de leitura e gravação da tabela base; leituras em índices secundários globais usam a capacidade do índice.
  delete-table: DeleteTable remove uma tabela e todos os seus itens.
  query-filter-capacity: Uma Query do DynamoDB aplica seu filtro após ler os itens, portanto adicionar um filtro não reduz a capacidade de leitura consumida.
  mrsc-write-conflict: Em uma tabela global do DynamoDB usando multi-Region strong consistency (MRSC), uma gravação que se sobrepõe à atualização de um item em outra Região falha com ReplicatedWriteConflictException e pode ser repetida após a conclusão da atualização concorrente.
  gsi-quota: Uma tabela do DynamoDB pode ter até 20 índices secundários globais por padrão, uma cota que o AWS Support pode aumentar.
  gsi-preferred: A AWS descreve os índices secundários globais como frequentemente o tipo mais útil, embora os requisitos da aplicação decidam, e um índice secundário global não tem limite de tamanho.
cards:
  dynamodb-014:
    q: Uma Query em LSI do DynamoDB busca repetidamente atributos extras na tabela. Como a equipe pode reduzir essas leituras?
    a: Projete os atributos necessários com INCLUDE ou ALL. Isso troca armazenamento do índice por menos buscas na tabela base.
  dynamodb-054:
    q: Uma tabela do DynamoDB tem um índice secundário local, e uma chave de partição crescerá além de 10 GB entre a tabela base e as entradas do índice. Qual restrição de design se aplica?
    a: Uma coleção de itens de LSI é limitada a **10 GB** por chave de partição, incluindo a tabela base e as entradas de índice local.
  dynamodb-001:
    q: Como diferem as chaves, a criação e a consistência entre LSI e GSI do DynamoDB?
    a: Um LSI mantém a chave de partição da tabela, altera a chave de ordenação, deve existir na criação da tabela e oferece suporte a leituras fortemente consistentes. Um GSI pode alterar ambas as chaves, ser adicionado depois e oferece suporte apenas a leituras com consistência eventual.
  dynamodb-009:
    q: Uma nova tabela do DynamoDB precisa de uma chave de ordenação alternativa com leituras fortemente consistentes. Qual índice se adequa?
    a: Um LSI, definido na criação da tabela, com a mesma chave de partição.
  dynamodb-011:
    q: Uma tabela existente do DynamoDB precisa de leituras fortemente consistentes por meio de uma nova chave de ordenação alternativa. A equipe pode adicionar um LSI?
    a: Não. Crie uma tabela substituta com o LSI e migre os dados. Um LSI não pode ser adicionado depois.
  dynamodb-012:
    q: Uma aplicação do DynamoDB conhece a chave de partição de um ativo e precisa de revisões dentro de um intervalo de datas. Qual solicitação se adequa?
    a: Query com igualdade na chave de partição e BETWEEN na chave de ordenação de data. Use begins_with para um prefixo da chave de ordenação.
  dynamodb-013:
    q: Um Scan filtrado do DynamoDB retorna poucos itens, mas consome alta capacidade de leitura. Por quê?
    a: O filtro é executado após a leitura. Use uma chave de tabela ou índice adequada para Query quando o padrão de acesso permitir.
  dynamodb-016:
    q: Uma aplicação do DynamoDB precisa consultar os mesmos itens usando uma chave de partição diferente. Qual índice se adequa?
    a: Use um índice secundário global (GSI). Ele pode usar chaves diferentes, mas suas leituras têm consistência eventual.
  dynamodb-053:
    q: Somente pedidos com status aberto devem ser consultáveis de forma econômica em uma tabela grande do DynamoDB. Como um índice pode armazenar apenas esses itens?
    a: "Um **índice esparso**: defina o atributo de chave do índice (como OpenFlag) apenas nos pedidos abertos. O DynamoDB grava entradas de índice somente para itens que possuem os atributos de chave do índice."
  dynamodb-065:
    q: Uma Query do Amazon DynamoDB em um índice secundário global precisa de um atributo que não está projetado no índice. A consulta pode buscá-lo na tabela base?
    a: |-
      Não. Uma Query em GSI retorna apenas atributos projetados.
      Projete o atributo no índice ou leia o item na tabela.
  dynamodb-066:
    q: Uma equipe quer remover um índice secundário local do Amazon DynamoDB, mas manter a tabela. Isso é possível?
    a: |-
      Não. Um LSI é criado com a tabela e é excluído apenas com a tabela.
      Um índice secundário global pode ser adicionado ou removido depois.
  dynamodb-067:
    q: Um índice secundário global do Amazon DynamoDB atende a uma consulta que precisa apenas de três atributos. Por que projetar apenas esses atributos?
    a: |-
      Um índice menor custa menos para armazenar e menos para gravar.
      A consulta ainda obtém todos os atributos de que precisa no índice.
  dynamodb-094:
    q: O que uma expressão de projeção do DynamoDB altera ao fazer Scan em uma tabela?
    a: Ela seleciona os atributos retornados. O Scan ainda cobra pelos itens lidos.
  dynamodb-095:
    q: Um Scan de tabela do DynamoDB compete com leituras interativas. Como o cliente pode reduzir o impacto de cada solicitação de Scan?
    a: Use páginas de Scan menores e espace as solicitações. Cada página pode consumir menos capacidade.
  dynamodb-096:
    q: Como um cliente do DynamoDB pode detectar que outro gravador alterou um item após sua leitura?
    a: Use bloqueio otimista com uma condição de versão. Uma versão desatualizada faz a gravação falhar.
  dynamodb-097:
    q: Um contador atômico incondicional do DynamoDB pode ser repetido com segurança após uma gravação incerta quando contagens exatas importam?
    a: Não. Uma nova tentativa pode aplicar a alteração duas vezes.
  dynamodb-098:
    q: Por que tabelas globais MREC do DynamoDB podem comprometer o bloqueio baseado em versão entre Regiões?
    a: Gravações simultâneas usam reconciliação de último gravador vence (last-writer-wins) entre réplicas.
  dynamodb-104:
    q: Qual API do DynamoDB agrupa alterações condicionais em vários itens em uma gravação tudo-ou-nada?
    a: TransactWriteItems. Ela oferece suporte a put, update, delete e verificações de condição.
  dynamodb-107:
    q: Onde as leituras de índice secundário local do DynamoDB consomem capacidade?
    a: Da tabela base. Leituras de índice secundário global consomem capacidade do índice.
  dynamodb-122:
    q: Uma Query do Amazon DynamoDB filtra a maioria dos itens que lê. Isso reduz a cobrança de capacidade de leitura?
    a: Não. Filtros de Query são executados após a leitura e não reduzem a capacidade de leitura consumida.
  dynamodb-123:
    q: Qual consistência a Query do Amazon DynamoDB usa quando ConsistentRead é omitido, e uma Query em GSI pode solicitar consistência forte?
    a: Consistência eventual por padrão. ConsistentRead=true solicita leituras fortemente consistentes em tabelas e LSIs, mas GSIs oferecem suporte apenas a leituras com consistência eventual.
  dynamodb-154:
    q: Uma tabela do DynamoDB precisa de um novo padrão de consulta em uma chave de ordenação alternativa. Quando um índice secundário local é a escolha certa em vez de um global?
    a: |-
      Quando as consultas precisam de leituras fortemente consistentes e a tabela ainda será criada.
      Caso contrário, prefira um índice secundário global: ele pode ser adicionado a qualquer momento e não tem limite de 10 GB por valor de chave de partição.
---
O DynamoDB armazena itens, ou registros, em tabelas. Cada item contém atributos, ou valores nomeados. Uma chave primária identifica um item; um índice secundário fornece outra chave para consultas. Atributos que não fazem parte da chave podem variar entre itens.

### Como funciona

1. Escolha uma chave de partição para agrupar itens. Uma chave primária simples usa apenas ela; uma chave primária composta adiciona uma chave de ordenação que ordena os itens dentro de um grupo. Cada chave completa deve ser única.
2. Use `Query` com um valor de chave de partição e, opcionalmente, uma comparação de chave de ordenação, intervalo `BETWEEN` ou prefixo `begins_with`. Os resultados vêm em ordem crescente, a menos que `ScanIndexForward=false` seja usado.
3. Escolha um índice secundário local (LSI) para outra chave de ordenação sob a mesma chave de partição. Escolha um índice secundário global (GSI) quando chaves diferentes e leituras com consistência eventual atenderem.
4. Escolha uma projeção do LSI: `KEYS_ONLY` copia as chaves da tabela e do índice, `INCLUDE` adiciona atributos selecionados e `ALL` copia todos os atributos. Uma Query em LSI pode buscar atributos não projetados na tabela com custo extra de latência e capacidade de leitura.
5. Para uma tabela global usando multi-Region strong consistency (MRSC), trate `ReplicatedWriteConflictException` quando outra Região estiver modificando o mesmo item. Tente novamente após a conclusão da atualização concorrente.

### Dicas para a prova

- Se a questão mencionar que uma tabela global MRSC rejeita uma gravação sobreposta entre Regiões, pense em `ReplicatedWriteConflictException`, pois outra Região está modificando o mesmo item; tente novamente após essa atualização terminar.

- Se a questão mencionar que várias alterações de itens devem ter êxito juntas, pense em TransactWriteItems, pois as ações de gravação são atômicas como um grupo.

- Se a questão mencionar retornar apenas atributos selecionados de um Scan, pense em expressão de projeção, pois ela altera a resposta, mas não a cobrança de capacidade de leitura.
- Se a questão mencionar acelerar um Scan grande, pense em segmentos paralelos, pois os workers leem simultaneamente e podem competir por capacidade de leitura.
- Se a questão mencionar detectar uma atualização de item desatualizada, pense em bloqueio otimista, pois a versão salva deve corresponder à versão do cliente.
- Se a questão mencionar tentar novamente uma atualização incerta de contador, pense em incrementos duplicados, pois um contador atômico não é idempotente.

- Se a questão mencionar chave de ordenação alternativa e leituras fortemente consistentes em uma nova tabela, pense em LSI, pois ele oferece suporte a leituras fortemente consistentes e deve existir na criação da tabela.
- Se a questão mencionar adicionar uma chave alternativa depois, pense em GSI, pois ele pode ser adicionado a uma tabela existente se leituras com consistência eventual forem suficientes.
- Se a questão mencionar uma chave de ativo conhecida e um intervalo de datas, pense em Query, pois uma condição de chave restringe as leituras, enquanto Scan lê todos os itens.
- Se a questão mencionar que apenas alguns itens precisam de uma entrada de índice, pense em índice esparso, pois o DynamoDB indexa itens que possuem os atributos de chave do índice.

### Para lembrar

- MRSC significa multi-Region strong consistency. Uma gravação de item sobreposta em outra Região pode falhar com `ReplicatedWriteConflictException`; o cliente deve tratá-la e tentar novamente.

- Query usa consistência eventual por padrão. Solicite leituras fortemente consistentes com `ConsistentRead=true` em uma tabela ou LSI; GSIs oferecem suporte apenas a leituras com consistência eventual.
- Um filtro de Query descarta itens após lê-los e não reduz a capacidade de leitura.

- Máximo por item: 400 KB, incluindo nomes e valores de atributos.
- Máximo de coleção de itens de LSI: 10 GB por chave de partição, incluindo a tabela e as entradas de índice local.
- Máximo por página de Query: 1 MB antes da filtragem. Continue com `LastEvaluatedKey`.
- GetItem usa consistência eventual por padrão. LSIs oferecem suporte a leituras fortemente consistentes; GSIs não.
- Uma Query em GSI retorna apenas atributos projetados; ela não pode buscar outros atributos na tabela.
- GSI: chave de partição mais chave de ordenação opcional, qualquer esquema. Menos atributos projetados custam menos para armazenar e gravar.
- Uma tabela pode ter no máximo cinco LSIs, uma cota fixa. LSIs são criados e excluídos com a tabela.
- Uma tabela pode ter 20 GSIs por padrão, e essa cota pode ser aumentada.

> **Pegadinha:** Um filtro não torna o Scan mais barato. A leitura acontece antes da filtragem.

> **Pegadinha:** Adicionar um LSI a uma tabela existente não é suportado. Crie uma tabela substituta e migre os dados quando esse padrão de acesso precisar de leituras fortemente consistentes.
