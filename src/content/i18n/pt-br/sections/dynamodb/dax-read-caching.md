---
source: 3bed7eaa4ed7
title: Cache de leitura do DAX
facts:
  dax: O DAX atende a leituras eventualmente consistentes repetidas a partir da memória com tempos de resposta em microssegundos; os tempos de resposta de tabelas do DynamoDB são normalmente de milissegundos de um dígito.
  item: O cache de itens armazena resultados de GetItem e BatchGetItem por chave primária com um TTL padrão de cinco minutos.
  query: O cache de consultas do DAX armazena conjuntos de resultados de Query e Scan pelos valores dos parâmetros da solicitação, separadamente do cache de itens por chave primária.
  freshness: Gravações em itens ou tabelas não invalidam os resultados de consultas em cache; novos resultados de consulta são lidos após a expiração do TTL do resultado em cache.
  write: Gravações padrão pelo DAX chegam ao DynamoDB antes de atualizar o cache de itens e retornar sucesso; gravações diretas na tabela não atualizam esse cache.
  strong: O DAX encaminha leituras fortemente consistentes e TransactGetItems para o DynamoDB sem armazenar seus resultados em cache.
  vpc: O DAX é executado em uma VPC e grupos de segurança controlam o acesso ao cluster.
  table-ttl: O TTL da tabela do DynamoDB expira itens armazenados para exclusão em segundo plano, em vez de expirar cópias em cache.
  dax-not-ideal: O DAX não é adequado para aplicações que precisam de leituras fortemente consistentes ou que têm uso intenso de gravação.
  dax-nodes: Um cluster do DAX tem um nó primário e até 10 réplicas de leitura; se o primário falhar, o DAX promove uma réplica de leitura.
  dax-three-azs: A AWS recomenda pelo menos três nós do DAX em diferentes Zonas de Disponibilidade para produção; três nós são necessários para um cluster tolerante a falhas.
  dax-read-scaling: A taxa de transferência de leitura do DAX pode crescer adicionando réplicas de leitura; usar um tipo de nó maior exige um novo cluster.
  dax-cache-propagation: Uma falha de cache de leitura eventual busca o item no DynamoDB e preenche o cache primário; o DAX sincroniza as réplicas de leitura com esse primário.
  dax-read-capacity: Descarregar leituras repetidas para o DAX pode reduzir a capacidade de leitura necessária do DynamoDB e diminuir custos em cargas de trabalho com muitas leituras.
cards:
  dynamodb-037:
    q: Uma aplicação atualiza um item do DynamoDB pelo DAX, mas uma operação Query idêntica ainda retorna um resultado antigo. Por quê?
    a: O cache de consultas é separado. Gravações de itens não invalidam resultados de Query ou Scan; a consulta em cache precisa expirar.
  dynamodb-039:
    q: Uma aplicação do DynamoDB com uso intenso de gravação precisa de latência em microssegundos para leituras fortemente consistentes. A equipe deve adicionar o DAX?
    a: Não. O DAX não é adequado para cargas de trabalho com uso intenso de gravação ou aplicações que exigem leituras fortemente consistentes.
  dynamodb-038:
    q: Uma aplicação do DynamoDB exige que toda leitura seja fortemente consistente. O DAX atenderá a essas leituras a partir da memória?
    a: Não. O DAX encaminha leituras fortemente consistentes e TransactGetItems para o DynamoDB sem armazenar os resultados em cache.
  dynamodb-040:
    q: Uma aplicação grava diretamente no DynamoDB enquanto lê pelo DAX. Por que um item em cache pode permanecer desatualizado?
    a: Gravações diretas ignoram a atualização do cache de itens. Gravações padrão pelo DAX atualizam esse cache após o sucesso no DynamoDB.
  dynamodb-047:
    q: Uma aplicação no DynamoDB precisa de um cache para agregações de placar computadas, e não de itens ou consultas individuais. DAX ou ElastiCache?
    a: ElastiCache. O DAX armazena em cache resultados de itens e consultas do DynamoDB; valores computados pela lógica da aplicação pertencem a um cache de uso geral.
  dynamodb-055:
    q: Como um cluster do DAX em produção deve ser dimensionado para tolerância a falhas?
    a: Pelo menos **três nós em diferentes AZs**. Um cluster tem um nó primário e até 10 réplicas de leitura, e o DAX promove uma réplica se o primário falhar.
  dynamodb-111:
    q: Uma aplicação do Amazon DynamoDB tem mais leituras simultâneas no DAX. Como seu cluster do DAX pode ganhar taxa de transferência de leitura?
    a: Adicionando réplicas de leitura. Um tipo de nó maior é outra opção, mas exige a criação de um novo cluster.
  dynamodb-114:
    q: Por que o DAX pode reduzir os custos de capacidade de leitura do DynamoDB para uma aplicação que lê repetidamente as mesmas chaves?
    a: Leituras em cache descarregam as leituras da tabela, reduzindo a capacidade de leitura necessária pela tabela. A economia depende da carga de trabalho.
  dynamodb-115:
    q: Uma falha de cache no DAX do Amazon DynamoDB tem o mesmo benefício de latência em microssegundos que um acerto de cache?
    a: Não. Um miss precisa ler o DynamoDB; leituras em cache em microssegundos evitam esse acesso à tabela. Os tempos de resposta do DynamoDB são normalmente de milissegundos de um dígito.
diagrams:
  dynamodb-dax-miss:
    title: Uma leitura eventual pelo DAX
    nodes:
      app:
        label: Cliente DAX
      cache:
        label: Cache DAX
      table:
        label: Tabela do DynamoDB
    steps:
      - O cliente solicita um item ao DAX; um acerto de cache pode retorná-lo diretamente.
      - Em uma falha de cache, o DAX lê do DynamoDB e armazena o resultado em cache.
---
O DynamoDB Accelerator (DAX) armazena em memória os dados do DynamoDB lidos com frequência. Um cache é uma cópia temporária de dados. O DAX ajuda em leituras repetidas quando a aplicação tolera consistência eventual, o que significa que gravações recentes podem ainda não aparecer.

### Como funciona

1. Integre o cliente do DAX para a linguagem da aplicação com pequenas alterações de código. Conecte-se pelo endpoint do cluster para que o cliente descubra os nós conforme as réplicas mudam. O DAX é executado em uma VPC, uma rede virtual privada, com acesso controlado por grupos de segurança.
2. Para uma leitura eventual, verifica o cache. Um acerto (hit) evita uma leitura na tabela e pode retornar em microssegundos. Uma ausência (miss) lê do DynamoDB, cujos tempos de resposta são normalmente de milissegundos de um dígito, e depois preenche o cache primário e sincroniza as réplicas.
3. Armazena leituras individuais por chave primária no cache de itens, que tem um tempo de vida (TTL) padrão de cinco minutos. Armazena resultados de Query ou Scan pelos valores dos parâmetros da solicitação no cache de consultas separado. Gravações não invalidam resultados de consultas em cache; esses resultados são lidos novamente após a expiração do TTL do cache de consultas.
4. Gravações padrão pelo DAX chegam primeiro ao DynamoDB e depois atualizam o cache de itens antes de retornar sucesso. Gravações diretas na tabela ignoram essa atualização do cache.
5. Encaminha leituras fortemente consistentes, que exigem o valor bem-sucedido mais recente, e leituras transacionais `TransactGetItems` para o DynamoDB sem armazenar seus resultados em cache.

| Leitura | Comportamento |
| --- | --- |
| GetItem ou BatchGetItem eventual | Cache de itens por chave primária |
| Query ou Scan eventual | Cache de consultas separado |
| Leitura forte ou TransactGetItems | Encaminhada sem cache |

### Dicas para a prova

- Se a questão mencionar que leituras eventuais repetidas precisam de latência em microssegundos, pense em DAX, porque acertos de cache evitam leituras na tabela.
- Se a questão mencionar que uma consulta continua desatualizada após a atualização de um item, pense no TTL do cache de consultas, porque gravações não invalidam resultados de consultas em cache.
- Se a questão mencionar que uma gravação direta na tabela deixa um item desatualizado no DAX, pense em desvio do cache de itens, porque gravações diretas não atualizam esse cache.
- Se a questão mencionar que toda leitura exige o valor mais recente, pense em leituras fortemente consistentes no DynamoDB, porque o DAX encaminha essas solicitações.

### Para lembrar

- Adicione réplicas de leitura para aumentar a taxa de transferência de leitura; um tipo de nó maior exige um novo cluster.
- Atender a leituras repetidas pelo DAX pode reduzir a necessidade e os custos de capacidade de leitura da tabela.

- Um cluster de produção precisa de pelo menos três nós em diferentes Zonas de Disponibilidade para tolerância a falhas.
- Um cluster tem um nó primário e até 10 réplicas de leitura; uma réplica é promovida se o primário falhar.

> **Pegadinha:** O DAX não atende a leituras fortemente consistentes a partir de seu cache. Ele as encaminha para o DynamoDB.
