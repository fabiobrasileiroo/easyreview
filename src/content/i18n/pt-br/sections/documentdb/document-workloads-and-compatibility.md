---
source: f723f9248538
title: Cargas de trabalho de documentos e compatibilidade
facts:
  documents: Bancos de dados de documentos armazenam dados semiestruturados em documentos usando pares chave-valor aninhados.
  cluster-types: O Amazon DocumentDB oferece suporte a clusters baseados em instâncias e clusters elásticos.
  availability-zone: Zonas de Disponibilidade são locais distintos dentro de uma AWS Region, projetados para ficarem isolados de falhas em outras zonas.
  primary: Em um cluster baseado em instâncias, a instância primária lida com gravações e leituras.
  replicas: Um cluster baseado em instâncias pode ter até 15 réplicas de leitura, que também podem atuar como alvos de failover.
  storage: O volume do cluster mantém seis cópias dos dados distribuídas em três Zonas de Disponibilidade.
  eventual: As leituras em réplicas têm consistência eventual em relação à instância primária.
  endpoint: O endpoint do cluster se conecta à instância primária atual e oferece suporte a failover.
  reader: O endpoint de leitura balanceia conexões, não requisições, entre as réplicas.
  recommendation: A AWS recomenda usar o endpoint do cluster no modo replica set com uma preferência de leitura adequada.
  backup: Backups contínuos retêm dados de 1 a 35 dias para recuperação pontual (point-in-time recovery).
  encryption: A criptografia em repouso usa chaves do AWS KMS e cobre backups, snapshots e réplicas no cluster.
  mongodb-api: "O Amazon DocumentDB executa bancos de dados compatíveis com MongoDB: as aplicações podem manter o código, os drivers e as ferramentas usados com o MongoDB."
  mysql-aurora: Uma aplicação MySQL se encaixa em um mecanismo compatível com MySQL, como o Amazon Aurora MySQL, que funciona com o código, as ferramentas e as aplicações usados com bancos de dados MySQL.
  use-cases: A AWS lista perfis de usuário e gerenciamento de conteúdo entre os casos de uso de bancos de dados de documentos, porque os documentos podem conter atributos diferentes sem um esquema fixo.
  field-queries: Um banco de dados de documentos pode ser consultado por valores de campos, incluindo valores dentro de objetos aninhados, e índices podem acelerar essas leituras; já um banco de dados chave-valor retorna o valor inteiro correspondente a uma chave.
cards:
  documentdb-002:
    q: Um cluster do Amazon DocumentDB baseado em instâncias precisa de mais capacidade de leitura e de um alvo de failover. O que a equipe deve adicionar?
    a: Adicionar uma réplica de leitura. Ela pode atender leituras e atuar como alvo de failover.
  documentdb-003:
    q: Uma equipe precisa de uma conexão do Amazon DocumentDB que acompanhe a instância primária atual após um failover. Qual endpoint ela deve usar?
    a: O endpoint do cluster. Ele se conecta à instância primária atual e oferece suporte a failover.
  documentdb-004:
    q: Uma aplicação precisa distribuir leituras no Amazon DocumentDB enquanto deixa a instância primária livre para gravações. Qual abordagem de conexão ela deve considerar?
    a: Usar o endpoint do cluster no modo replica set com uma preferência de leitura adequada e réplicas.
  documentdb-005:
    q: Um endpoint de leitura do Amazon DocumentDB balanceia requisições individuais de leitura de maneira uniforme?
    a: Não. Ele balanceia conexões, não requisições individuais.
  documentdb-007:
    q: Qual consistência um cliente deve esperar ao ler de uma réplica do Amazon DocumentDB?
    a: Consistência eventual em relação à instância primária.
  documentdb-012:
    q: Uma aplicação usa tabelas MySQL e joins SQL, e a equipe quer um banco de dados gerenciado da AWS sem alterações de código. O Amazon DocumentDB é adequado?
    a: |-
      Não. O DocumentDB é compatível com **MongoDB**, não com MySQL.
      Use um mecanismo compatível com MySQL, como o Aurora MySQL.
  documentdb-013:
    q: Perfis de usuário são armazenados como JSON com atributos diferentes por usuário, e a equipe os pesquisa por vários campos aninhados. Amazon DocumentDB ou armazenamento chave-valor?
    a: DocumentDB. Ele pode consultar e indexar campos dentro dos documentos; um armazenamento chave-valor é indicado para buscas por chave.
diagrams:
  documentdb-instance-topology:
    title: Cluster baseado em instâncias
    nodes:
      client:
        label: Aplicação
      primary:
        label: Primária
      replica:
        label: Réplica
      volume:
        label: Volume do cluster
    steps:
      - A aplicação grava por meio da instância primária.
      - A instância primária grava no volume compartilhado do cluster.
      - As réplicas leem do volume compartilhado.
---
O Amazon DocumentDB é um banco de dados gerenciado para aplicações que usam MongoDB. Um documento armazena dados em pares chave-valor que podem ser aninhados. Clusters baseados em instâncias usam réplicas e endpoints para dar suporte a leituras e failover.

### Como funciona

1. Escolha um cluster baseado em instâncias ou um cluster elástico. Em um cluster baseado em instâncias, a instância primária lida com gravações e leituras. Uma réplica é uma instância adicional que atende leituras.
2. As instâncias usam um volume de cluster compartilhado, com seis cópias distribuídas em três Zonas de Disponibilidade. Uma Zona de Disponibilidade é um local isolado dentro de uma AWS Region.
3. Conecte-se pelo endpoint do cluster, um endereço de rede para a instância primária atual. No modo replica set, uma preferência de leitura pode direcionar leituras elegíveis para as réplicas.

### Dicas para a prova

- Se a questão mencionar aplicação MongoDB, pense em DocumentDB, pois ele mantém os drivers e ferramentas do MongoDB. Para MySQL, pense em Aurora MySQL ou RDS.
- Se a questão mencionar mais capacidade de leitura e um alvo de failover, pense em réplicas, pois as réplicas atendem leituras e podem ser promovidas.
- Se a questão mencionar que uma conexão deve acompanhar a instância primária após o failover, pense no endpoint do cluster, pois ele se conecta à instância primária atual.
- Se a questão mencionar consultas ad hoc em campos JSON aninhados, pense em DocumentDB, pois ele consulta por valores de campos e não apenas por chave.

### Para lembrar

- Um cluster baseado em instâncias oferece suporte a até 15 réplicas. Leituras em réplicas têm consistência eventual, portanto podem ficar atrás das gravações.
- O endpoint de leitura balanceia conexões, não requisições individuais.

> **Pegadinha:** O endpoint de leitura balanceia conexões, não requisições individuais de leitura.
