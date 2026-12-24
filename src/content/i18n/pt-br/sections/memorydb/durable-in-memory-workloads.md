---
source: 600ef4b59994
title: Cargas de trabalho duráveis em memória
facts:
  memorydb-purpose: O MemoryDB é um banco de dados em memória durável, compatível com Valkey e Redis OSS, que pode atuar como banco de dados primário.
  memorydb-log: Gravações bem-sucedidas são armazenadas de forma durável em um log transacional distribuído Multi-AZ antes de o nó primário responder ao cliente.
  memorydb-consistency: Leituras no primário têm consistência forte mesmo após failovers do primário; leituras em réplicas têm consistência eventual.
  memorydb-replication: Cada shard possui um nó primário de leitura e gravação e réplicas opcionais somente leitura que replicam de forma assíncrona usando logs transacionais.
  memorydb-failover: Se um primário falhar, pode ocorrer failover para uma réplica, que se torna o novo primário do seu shard.
  memorydb-single-node: Se o primário de um shard sem réplicas falhar, o MemoryDB para de aceitar gravações até que o primário seja substituído e sincronizado a partir do log transacional.
  memorydb-multiaz: Um cluster do MemoryDB é regional; posicionar os nós primário e de réplica em várias Zonas de Disponibilidade melhora a tolerância a falhas.
  memorydb-multiregion: O MemoryDB Multi-Region oferece suporte a leituras e gravações locais ativo-ativo em várias Regiões e replica de forma assíncrona entre elas.
  memorydb-conflict: O MemoryDB Multi-Region usa tipos de dados replicados sem conflitos para reconciliar gravações simultâneas com consistência eventual.
  memorydb-snapshot: Snapshots pontuais do MemoryDB contêm metadados e dados do cluster, são armazenados no S3 e podem restaurar um novo cluster.
  cache-comparison: O ElastiCache é comumente usado como cache, e o ElastiCache for Valkey baseado em nós também pode atuar como repositório de dados durável quando a durabilidade está habilitada.
  memorydb-shard: O padrão é uma réplica por shard do MemoryDB e o máximo são cinco réplicas.
  memorydb-release: O MemoryDB adicionou suporte ao Valkey em outubro de 2024 e lançou o Multi-Region em dezembro de 2024.
cards:
  memorydb-001:
    q: Uma carga de trabalho precisa de um banco de dados primário compatível com Valkey e com gravações locais em várias Regiões da AWS. Qual serviço se aplica?
    a: MemoryDB Multi-Region. Ele oferece suporte a leituras e gravações regionais ativo-ativo com replicação assíncrona.
  memorydb-002:
    q: Qual banco de dados em memória gerenciado pela AWS pode atuar como banco de dados primário durável para aplicações Redis OSS ou Valkey?
    a: Amazon MemoryDB. Ele armazena dados em memória e usa um log transacional Multi-AZ.
  memorydb-003:
    q: Uma aplicação do MemoryDB precisa ler as gravações bem-sucedidas mais recentes após um failover do primário. Qual nó ela deve ler?
    a: O primário. Leituras no primário têm consistência forte em failovers; leituras em réplicas têm consistência eventual.
  memorydb-004:
    q: Como um shard do MemoryDB pode se recuperar de uma falha no nó primário?
    a: Uma réplica pode ser promovida a primário. Posicione os nós primário e de réplica em diferentes Zonas de Disponibilidade para tolerância a falhas.
  memorydb-005:
    q: Uma gravação no MemoryDB Multi-Region aparece imediatamente em todas as Regiões?
    a: Não. A replicação entre Regiões é assíncrona e gravações simultâneas são reconciliadas com consistência eventual.
  memorydb-006:
    q: Como um cluster do MemoryDB pode ser restaurado para um ponto anterior?
    a: Crie um novo cluster a partir de um snapshot. Os snapshots contêm dados e metadados do cluster.
  memorydb-007:
    q: Como o Amazon MemoryDB mantém as gravações bem-sucedidas duráveis se um primário falhar?
    a: Ele armazena as gravações bem-sucedidas em um log transacional distribuído Multi-AZ antes de responder. Uma réplica pode se tornar o novo primário.
  memorydb-008:
    q: Um shard do MemoryDB não tem réplicas e seu primário falha. Ele consegue aceitar gravações imediatamente?
    a: Não. As gravações param até que o primário seja substituído e sincronizado a partir do log transacional.
diagrams:
  memorydb-replication:
    title: Replicação de shard do MemoryDB
    nodes:
      primary:
        label: Nó primário
      log:
        label: Log Multi-AZ
      replica:
        label: Réplica de leitura
    steps:
      - O primário armazena gravações bem-sucedidas no log transacional Multi-AZ antes de responder.
      - Réplicas de leitura replicam de forma assíncrona usando logs transacionais e podem ser promovidas em caso de falha do primário.
---
O Amazon MemoryDB é um banco de dados em memória durável compatível com Valkey e Redis OSS. Ele pode atuar como banco de dados primário, em vez de apenas um cache à frente de outro banco.

### Como funciona

1. Um cluster divide seus dados em shards, ou partições. Cada shard tem um nó primário que aceita gravações e réplicas opcionais somente leitura.
2. Antes de retornar sucesso em uma gravação, o primário a armazena em um log transacional, um registro de alterações distribuído entre Zonas de Disponibilidade. As réplicas usam o log para se atualizar de forma assíncrona, o que significa que podem ficar atrás do primário.
3. Se um primário falhar, uma réplica pode se tornar o novo primário. Posicione o primário e as réplicas em diferentes Zonas de Disponibilidade para tolerância a falhas.
4. Para acesso ativo-ativo, em que as aplicações leem e gravam localmente em várias Regiões, o MemoryDB Multi-Region replica alterações de forma assíncrona entre Regiões. Um tipo de dado replicado sem conflitos reconcilia alterações simultâneas.

### Dicas para a prova

- Se a questão mencionar um banco de dados primário durável compatível com Valkey, pense em MemoryDB, pois ele armazena dados em memória e grava em um log Multi-AZ.
- Se a questão mencionar ler as gravações bem-sucedidas mais recentes após failover, pense em nó primário, pois leituras no primário mantêm consistência forte enquanto leituras em réplicas têm consistência eventual.
- Se a questão mencionar gravações locais em várias Regiões, pense em MemoryDB Multi-Region, pois ele oferece acesso ativo-ativo com replicação assíncrona.
- Se a questão mencionar restaurar um ponto anterior, pense em snapshot, pois um novo cluster pode ser criado a partir dele.

### Para lembrar

- Um shard tem um primário. O padrão é uma réplica e o máximo são cinco.
- Sem uma réplica, um primário com falha precisa ser substituído e sincronizado antes que as gravações sejam retomadas.
- Um cluster é regional; Multi-Region é uma configuração ativo-ativo separada.
- O suporte ao Valkey chegou em outubro de 2024; o MemoryDB Multi-Region foi lançado em dezembro de 2024.
- Snapshots contêm dados e metadados do cluster e são armazenados no S3.

> **Pegadinha:** O ElastiCache é comumente um cache, mas o ElastiCache for Valkey baseado em nós também pode ser um repositório de dados durável quando a durabilidade está habilitada. Não escolha o MemoryDB apenas porque há requisito de durabilidade.
