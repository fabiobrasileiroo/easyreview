---
source: add0c33efdb2
title: Casos de uso e escolha de mecanismo
facts:
  leaderboard: Os sorted sets do Valkey e do Redis OSS mantêm elementos únicos e ordenados, transferindo o trabalho de rankings em tempo real, como as 10 melhores pontuações (top-10), da aplicação para o ElastiCache.
  pubsub: O Valkey e o Redis OSS no ElastiCache oferecem suporte a mensagens pub/sub, em que publicadores enviam para um canal e cada assinante desse canal recebe a mensagem.
  memcached: Escolha o ElastiCache for Memcached para o modelo mais simples, nós grandes multithread, escalabilidade horizontal (adição e remoção de nós) e cache de objetos.
  valkey-features: Ao contrário do Memcached, o Valkey e o Redis OSS no ElastiCache oferecem suporte a tipos de dados complexos, replicação para alta disponibilidade e pub/sub.
  cache-expensive-queries: Manter resultados de consultas custosas de banco de dados no Amazon ElastiCache permite que solicitações posteriores recuperem uma chave da memória com menor latência do que repetir a consulta, incluindo joins ou cálculos.
  geospatial: O Valkey e o Redis OSS no ElastiCache oferecem suporte a índices geoespaciais; o Memcached não.
  memcached-auto-discovery: Para clusters Memcached, o ElastiCache Auto Discovery permite que programas clientes encontrem cada nó e mantenham conexões com todos eles à medida que nós são adicionados ou removidos; esse recurso não está disponível para Valkey ou Redis OSS.
  memcached-replacement-empty: Um nó Memcached substituído automaticamente pelo ElastiCache inicia vazio.
  memcached-failure-replacement: O ElastiCache detecta e substitui automaticamente nós de cache com falha, que continuam falhando até que a substituição seja concluída.
  memcached-evictions: Para remoções (evictions) excessivas no Memcached, a AWS recomenda um tipo de nó maior ou mais nós.
  create-node-type: A operação CreateCacheCluster aceita o parâmetro CacheNodeType ao criar um cluster Memcached do ElastiCache.
  cache-cost: O cache em memória pode reduzir custos de banco de dados, pois um nó de cache pode atender a uma taxa de leitura que, de outra forma, exigiria várias réplicas de leitura do banco de dados.
  cache-code: Com lazy loading, a própria aplicação consulta o cache primeiro, lê o banco de dados em caso de falha de cache e grava o resultado no cache.
  transactions: As transações do Redis OSS executam um grupo de comandos como uma única operação isolada e atômica. O Memcached não possui transações.
  serverless-az: O ElastiCache Serverless executa Valkey, Memcached ou Redis OSS e replica dados automaticamente entre Zonas de Disponibilidade, com um SLA de disponibilidade de 99,99%.
  key-value-only: Valkey, Memcached e Redis OSS no ElastiCache são armazenamentos de chave-valor em memória, portanto uma aplicação lê um valor pela sua chave.
  valkey-origin: Valkey é um fork de código aberto do Redis OSS 7.2, iniciado em 2024 e mantido sob a Linux Foundation.
  valkey-upgrade: O Valkey foi projetado como um substituto direto (drop-in replacement) para o Redis OSS 7. O ElastiCache pode atualizar um cluster Redis OSS para Valkey, e o nome do endpoint permanece o mesmo.
  session-store: A AWS recomenda manter o estado de sessão em um armazenamento compartilhado acessível por todos os nós, como ElastiCache ou DynamoDB, para que qualquer nó possa atender a qualquer solicitação e a perda de um nó não cause perda de sessões.
cards:
  elasticache-018:
    q: Um jogo móvel precisa de um ranking global em tempo real que seja atualizado a cada alteração de pontuação para milhões de jogadores. Qual serviço e estrutura de dados são adequados?
    a: "**ElastiCache for Valkey ou Redis OSS** com sorted sets."
  elasticache-019:
    q: Uma equipe precisa do cache de objetos multithread mais simples, escalando com a adição e remoção de nós, e não precisa de replicação. Qual mecanismo do ElastiCache é adequado?
    a: ElastiCache for Memcached.
  elasticache-020:
    q: Um cache deve sobreviver à falha de um nó com réplicas e failover automático. O ElastiCache for Memcached é o mecanismo certo?
    a: Não. O Memcached não possui replicação; use Valkey ou Redis OSS com réplicas e Multi-AZ.
  elasticache-021:
    q: Quais mecanismos do ElastiCache oferecem suporte a mensagens pub/sub?
    a: Valkey e Redis OSS (não o Memcached).
  elasticache-022:
    q: "A quais duas cargas de trabalho o ElastiCache ajuda: cargas intensivas em leitura, cargas intensivas em gravação, cargas intensivas em computação, ETL ou consultas JOIN complexas executadas no cache?"
    a: Cargas de trabalho intensivas em leitura e intensivas em computação. O cache armazena resultados de consultas ou cálculos custosos para que sejam executados uma única vez. Ele não executa JOINs nem ETL por conta própria.
  elasticache-023:
    q: Um cache à frente de um banco de dados relacional deve oferecer suporte a consultas geoespaciais. Qual mecanismo do ElastiCache é adequado?
    a: Valkey ou Redis OSS, que possuem índices geoespaciais. O Memcached não oferece suporte a eles.
  elasticache-024:
    q: Uma aplicação armazena sessões em um cluster ElastiCache Memcached que escala sua contagem de nós. Como os clientes acompanham os nós?
    a: Com o Memcached Auto Discovery, que permite aos clientes encontrar todos os nós e conectar-se a eles automaticamente. Ele existe apenas para o mecanismo Memcached.
  elasticache-032:
    q: O que acontece com os dados em cache quando o Amazon ElastiCache substitui automaticamente um nó Memcached?
    a: O nó substituto inicia vazio, portanto a aplicação deve repopular o cache.
  elasticache-034:
    q: O que o Amazon ElastiCache faz quando um nó Memcached falha?
    a: Ele detecta e substitui o nó com falha. O nó continua falhando até que a substituição seja concluída.
  elasticache-035:
    q: Como um cluster ElastiCache Memcached pode responder a remoções (evictions) excessivas?
    a: Usar um tipo de nó maior ou adicionar nós para aumentar a capacidade.
  elasticache-037:
    q: Um cluster ElastiCache Memcached apresenta remoções (evictions) excessivas. Quais alterações de capacidade o operador deve considerar?
    a: Escolher um tipo de nó maior ou adicionar mais nós para aumentar a capacidade do cache.
  elasticache-048:
    q: Por que uma aplicação pode reduzir a latência de leitura do banco de dados mantendo resultados de consultas reutilizáveis no Amazon ElastiCache?
    a: Solicitações posteriores leem o resultado armazenado na memória em vez de repetir a consulta no banco de dados.
  elasticache-063:
    q: Uma aplicação empacotada sobrecarrega seu banco de dados relacional com leituras repetidas, e seu código não pode ser alterado. O Amazon ElastiCache é a solução certa?
    a: |-
      Geralmente não. A aplicação precisa consultar o cache, carregá-lo em caso de falha de cache e atualizá-lo.
      Procure uma alteração do lado do banco de dados, como uma instância maior.
  elasticache-064:
    q: Um banco de dados é escalado verticalmente principalmente para responder repetidamente às mesmas consultas de produtos. Como o Amazon ElastiCache pode reduzir o custo?
    a: |-
      Ele serve os resultados repetidos diretamente da memória, portanto o banco de dados precisa de menos capacidade de leitura.
      Um único nó de cache pode substituir várias réplicas de leitura para esse tráfego.
  elasticache-065:
    q: Um cache deve atualizar várias chaves como um único grupo atômico. O Amazon ElastiCache for Memcached é adequado?
    a: |-
      Não. O Memcached não possui transações.
      Use Redis OSS ou Valkey.
  elasticache-066:
    q: Uma equipe quer um cache do ElastiCache que sobreviva à perda de uma Zona de Disponibilidade e não quer escolher réplicas ou tipos de nós. O que é adequado?
    a: |-
      ElastiCache Serverless.
      Ele replica os dados entre Zonas de Disponibilidade e gerencia a capacidade.
  elasticache-070:
    q: Uma aplicação precisa consultar itens por muitos atributos diferentes. O Amazon ElastiCache for Memcached pode substituir o banco de dados?
    a: |-
      Não. O Memcached é um cache de chave-valor que retorna um valor para sua chave.
      Mantenha o banco de dados para as consultas e faça cache dos seus resultados.
  elasticache-067:
    q: Os usuários de uma aplicação web são desconectados toda vez que uma instância é substituída. Como o Amazon ElastiCache pode ajudar?
    a: |-
      Mantenha o **estado de sessão** no ElastiCache, e não na instância.
      Assim, qualquer instância pode atender qualquer usuário. O DynamoDB também pode armazená-lo.
  elasticache-068:
    q: Uma equipe quer migrar um cluster ElastiCache Redis OSS 7 para Valkey. A aplicação precisa ser reescrita?
    a: |-
      Não. O Valkey é um fork do Redis OSS, projetado como um **substituto direto (drop-in replacement)** para a versão 7.
      O nome do endpoint permanece o mesmo após a atualização.
---
O ElastiCache é mais do que um cache de banco de dados. O Valkey e o Redis OSS adicionam estruturas de dados, replicação e pub/sub; o Memcached permanece como um cache de objetos simples e multithread.

### Como funciona

1. Escolha o mecanismo pelos recursos necessários. Armazene em cache resultados reutilizáveis de consultas ao banco de dados para atender leituras posteriores em memória com menor latência do que repetir a consulta.
2. Valkey ou Redis OSS: tipos ricos (sorted sets, hashes), réplicas, Multi-AZ, pub/sub.
3. Memcached: objetos simples de chave-valor, várias threads por nó, escalabilidade com adição de nós.

| Necessidade | Mecanismo |
|---|---|
| Rankings, contadores, tipos de dados ricos | Valkey ou Redis OSS |
| Réplicas, failover Multi-AZ, backups | Valkey ou Redis OSS |
| Mensagens pub/sub | Valkey ou Redis OSS |
| Transações em várias chaves | Valkey ou Redis OSS |
| Cache de objetos multithread mais simples | Memcached |

### Dicas para a prova

- Se a questão mencionar criar um cluster Memcached com um tipo de nó específico, pense em CreateCacheCluster com CacheNodeType, pois a solicitação define o tipo de nó.
- Se a questão mencionar que as remoções (evictions) do Memcached excedem o limite escolhido, pense em nós maiores ou mais nós, pois ambos aumentam a capacidade do cache.
- Se a questão mencionar que um nó Memcached falhou, pense em substituição automática, pois o ElastiCache detecta e substitui nós com falha.
- Se a questão mencionar que um nó ElastiCache Memcached foi substituído, pense em um nó substituto vazio, pois os dados em cache não são restaurados nele.
- Se a questão mencionar nenhuma alteração na aplicação, descarte um cache à frente do banco de dados, pois a aplicação precisa lê-lo e preenchê-lo.
- Se a questão mencionar muitas leituras repetidas e menor custo, pense em ElastiCache, pois o banco de dados passa a precisar de menos capacidade de leitura.
- Se a questão mencionar leaderboard ou ranking em tempo real, pense em ElastiCache com sorted sets.
- Se a questão mencionar que usuários perdem a sessão quando uma instância é encerrada, pense em um armazenamento de sessão compartilhado, como ElastiCache ou DynamoDB, pois qualquer instância poderá atender qualquer usuário.
- Se a questão mencionar alta disponibilidade, replicação ou persistência para um cache, pense em Valkey ou Redis OSS.
- Se a questão mencionar cache simples de objetos em nós grandes multi-core, pense em Memcached.

### Para lembrar

- Reutilizar resultados de consultas em cache evita trabalho no banco de dados e reduz a latência de leitura.
- Sorted sets para rankings (leaderboards); pub/sub no Valkey e no Redis OSS.
- Memcached: sem replicação, sem pub/sub, tipos simples.
- O Valkey é um fork do Redis OSS e um substituto direto (drop-in replacement) para a versão 7.

> **Pegadinha:** "Em memória" não define a escolha. Qualquer necessidade de réplicas, failover ou tipos de dados ricos descarta o Memcached.
