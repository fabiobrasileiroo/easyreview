---
source: bf20902a353a
title: Mecanismos, réplicas e Multi-AZ
facts:
  same-region: Todos os nós e shards em um cluster do ElastiCache residem na mesma Região da AWS.
  manual-promotion: A promoção manual de réplica se aplica a grupos de replicação com modo de cluster desabilitado e exige desabilitar o failover automático Multi-AZ.
  no-replica-loss: Sem Multi-AZ ou réplicas, um nó primário do ElastiCache que falhar é substituído por um nó primário vazio, a menos que um snapshot seja restaurado.
  write-through: Com cache write-through, a aplicação atualiza o cache ao gravar no banco de dados.
  write-unused: O write-through pode preencher o espaço do cache com entradas que nunca são lidas.
  invalidation-race: Uma falha de cache simultânea pode repovoar uma entrada invalidada com um valor antigo lido de uma réplica de banco de dados com atraso.
  invalidation-failure: Uma falha na invalidação do cache após um commit no banco de dados pode deixar um valor antigo disponível para leitores.
  encryption: O ElastiCache for Redis OSS oferece suporte à criptografia em trânsito e à criptografia de dados em disco em repouso.
  service: O ElastiCache fornece caches em memória e armazenamentos de dados gerenciados usando Valkey, Redis OSS ou Memcached.
  serverless: O ElastiCache Serverless gerencia a capacidade do cache sem que os clientes precisem provisionar ou configurar nós de cache.
  shards: O Valkey e o Redis OSS com modo de cluster habilitado particionam os dados entre shards, cada um com um nó primário de leitura/gravação e réplicas somente leitura opcionais.
  memcached: O Memcached baseado em nós particiona os dados entre nós em vez de replicar dados entre eles.
  cache-aside: O código da aplicação implementa lazy loading verificando o cache primeiro e, quando um valor está ausente ou expirado, lendo o banco de dados e populando o cache.
  stale: Valores em cache carregados por lazy loading podem ficar desatualizados após alterações no banco de dados; atualizações write-through ou time to live podem resolver dados desatualizados.
  ttl: Um time to live define por quanto tempo um valor em cache permanece válido antes da expiração.
  multi-az: O Multi-AZ distribui réplicas entre Zonas de Disponibilidade e habilita failover automático, exigindo uma réplica em outra Zona.
  promotion: Em caso de falha do nó primário, o ElastiCache promove a réplica com o menor atraso de replicação e atualiza o DNS do endpoint primário.
  ha-default: O modo de cluster habilitado tem o Multi-AZ habilitado por padrão e exige failover automático.
  loss: Sem a durabilidade habilitada, o atraso assíncrono da réplica pode causar perda de dados quando um nó primário falha.
  endpoints: O modo de cluster desabilitado usa o endpoint primário para gravações e o endpoint de leitura para distribuir conexões entre as réplicas.
  configuration-endpoint: O modo de cluster habilitado usa seu endpoint de configuração com um cliente Valkey ou Redis OSS compatível com cluster.
  vertical: Mudar para um tipo de nó Valkey ou Redis OSS maior aumenta a capacidade de leitura e gravação por nó.
  autoscale: O ElastiCache Auto Scaling pode ajustar shards ou réplicas em configurações compatíveis de Valkey e Redis OSS com modo de cluster habilitado.
  autoscale-global: O ElastiCache Auto Scaling não é compatível com clusters do Global Datastore.
  snapshots: Valkey, Redis OSS e Memcached Serverless oferecem suporte a backups contendo dados e metadados do cache, armazenados como snapshots no Amazon S3; o Memcached baseado em nós não oferece suporte a backups.
  restore: A restauração de um backup do ElastiCache cria e popula um novo cache.
  auth: Tokens AUTH do Valkey e do Redis OSS baseados em nós exigem criptografia em trânsito.
  rbac: O controle de acesso baseado em função atribui permissões de acesso a comandos e chaves para usuários organizados em grupos de usuários.
  log-delivery: Versões compatíveis de Valkey e Redis OSS baseadas em nós podem entregar logs de lentidão e logs do mecanismo ao CloudWatch Logs ou Data Firehose; caches serverless não oferecem suporte a essa entrega de logs.
  subnets: Caches baseados em nós em uma VPC usam um grupo de sub-redes para posicionamento de sub-rede e IP; o Serverless recebe os IDs de sub-rede diretamente.
  durability-date: A AWS anunciou a durabilidade do ElastiCache para Valkey 9.0 e posterior em junho de 2026.
  durable-sync: Gravações síncronas duráveis são persistidas em pelo menos duas Zonas de Disponibilidade em um log transacional antes de confirmar ao cliente.
  durable-async: Gravações assíncronas duráveis confirmam antes da persistência no log e podem perder até 10 segundos de dados não confirmados em caso de falha.
  durable-scope: A durabilidade exige Valkey 9.0 ou posterior baseado em nós, com modo de cluster habilitado e Multi-AZ com pelo menos uma réplica por shard.
  durable-exclusions: A durabilidade não é compatível com ElastiCache Serverless nem com Global Datastores.
  iam-auth: O ElastiCache para Valkey ou Redis OSS versão 7 ou posterior pode autenticar conexões com identidades do IAM em vez de senhas.
  iam-token-expiry: Os tokens de autenticação do IAM do ElastiCache são válidos por 15 minutos.
  iam-connection-expiry: Uma conexão do ElastiCache autenticada pelo IAM é desconectada após 12 horas, a menos que seja renovada com um novo token.
  iam-transaction-reauth: Uma conexão do ElastiCache autenticada pelo IAM pode executar comandos de dados em blocos MULTI/EXEC, mas não pode reautenticar dentro deles.
  auth-password: O AUTH do Valkey e do Redis OSS pode exigir que os clientes forneçam uma senha antes de executar comandos.
  redis-aof-unsupported: O ElastiCache não oferece suporte aos parâmetros appendonly e appendfsync para Redis OSS 2.8.22 e posterior.
  rds-multi-az: Em uma implantação de instância de banco de dados RDS Multi-AZ, o RDS alterna automaticamente para uma instância em espera em outra Zona de Disponibilidade após uma interrupção qualificada.
  redis-online-down: Clusters compatíveis do ElastiCache Redis OSS podem reduzir a escala online enquanto atendem a requisições.
cards:
  elasticache-043:
    q: Como o cache write-through mantém uma entrada do Amazon ElastiCache atualizada quando uma aplicação altera um registro do banco de dados?
    a: A aplicação atualiza o cache como parte da gravação. Entradas que nunca são lidas ainda podem consumir espaço.
  elasticache-044:
    q: O que pode acontecer se uma aplicação confirmar uma atualização no banco de dados, mas falhar ao invalidar sua entrada no Amazon ElastiCache?
    a: Os leitores podem receber o valor antigo em cache até que ele seja corrigido ou expire.
  elasticache-045:
    q: O que acontece quando um primário do Amazon ElastiCache sem réplicas falha e nenhum snapshot é restaurado?
    a: O primário substituto inicia vazio.
  elasticache-046:
    q: Um cluster do Amazon ElastiCache baseado em nós pode ter shards em diferentes Regiões da AWS?
    a: Não. Seus shards e nós residem em uma única Região.
  elasticache-047:
    q: O Amazon ElastiCache for Redis OSS pode proteger dados em cache em trânsito e dados armazenados em disco?
    a: Sim. Ele oferece suporte à criptografia em trânsito e em repouso.
  elasticache-001:
    q: Como uma implantação do ElastiCache Valkey ou Redis OSS baseada em nós sobrevive à falha de um nó primário ou de uma Zona de Disponibilidade?
    a: Use réplicas entre Zonas com failover automático Multi-AZ. O ElastiCache promove a réplica com menor atraso e atualiza o DNS do endpoint primário. Sem durabilidade, o atraso de replicação pode causar perda de dados.
  elasticache-003:
    q: Um banco de dados relacional repete leituras custosas para resultados inalterados. Como uma aplicação pode usar o ElastiCache para reduzir essas leituras?
    a: "Use lazy loading, também chamado de cache-aside: verifique o cache, consulte o banco de dados em uma falha de cache e armazene o resultado em cache. Planeje atualizações ou expiração para lidar com valores desatualizados."
  elasticache-004:
    q: Uma carga de trabalho do ElastiCache Valkey precisa de mais capacidade de gravação em múltiplas partições de dados. Ela deve adicionar apenas réplicas de leitura?
    a: Não. Use o modo de cluster habilitado e adicione shards para particionar os dados. As réplicas dentro de um shard atendem às leituras; um tipo de nó maior é outra opção de capacidade.
  elasticache-005:
    q: Todas as implantações do ElastiCache Memcached carecem de suporte a backup?
    a: Não. O Memcached serverless oferece suporte a snapshots. O Memcached baseado em nós não oferece suporte a backup e restauração por snapshot.
  elasticache-006:
    q: Quais endpoints de conexão uma aplicação deve usar para o ElastiCache Valkey ou Redis OSS baseado em nós?
    a: Com o modo de cluster desabilitado, use o endpoint primário para gravações e o de leitura para conexões de réplica. Com o modo de cluster habilitado, use o endpoint de configuração e um cliente com reconhecimento de cluster.
  elasticache-007:
    q: Uma equipe precisa restringir clientes do ElastiCache baseado em nós a comandos e chaves específicos. Qual recurso se adequa?
    a: Controle de acesso baseado em função (RBAC) com usuários e grupos de usuários. Um token AUTH compartilhado por si só não define essas permissões por usuário.
  elasticache-008:
    q: Um token AUTH do ElastiCache pode proteger uma conexão Valkey baseada em nós sem criptografia em trânsito?
    a: Não. O AUTH requer criptografia em trânsito.
  elasticache-009:
    q: Uma equipe deseja gravações confirmadas persistentes no ElastiCache Valkey baseado em nós. Qual modo de durabilidade se adequa?
    a: Durabilidade síncrona em um cluster Valkey 9.0 ou posterior compatível. Ela persiste as gravações em pelo menos duas Zonas antes da confirmação.
  elasticache-010:
    q: Uma aplicação com muitas leituras precisa reduzir as leituras no banco de dados com o Amazon ElastiCache. Como funciona o lazy loading?
    a: A aplicação verifica o cache primeiro. Em caso de falha de cache, ela lê o banco de dados e armazena o resultado no cache.
  elasticache-011:
    q: Uma equipe deseja um cache em memória sem provisionar ou configurar nós de cache. Qual opção do Amazon ElastiCache se adequa?
    a: O ElastiCache Serverless gerencia a capacidade do cache sem exigir que os clientes provisionem ou configurem nós.
  elasticache-012:
    q: Uma equipe deseja que o ElastiCache ajuste sua capacidade de cache automaticamente. Qual implantação ou recurso se adequa?
    a: O Serverless gerencia a capacidade automaticamente. Configurações compatíveis baseadas em nós com modo de cluster habilitado podem usar o ElastiCache Auto Scaling para shards ou réplicas.
  elasticache-025:
    q: Como as aplicações podem acessar um cache do ElastiCache for Valkey sem armazenar uma senha?
    a: Autenticação do IAM (Valkey ou Redis OSS 7 e posterior), com acesso concedido por políticas do IAM.
  elasticache-029:
    q: Uma equipe precisa de um cache em memória que replique dados entre Zonas de Disponibilidade com failover automático. Ela deve escolher o Amazon ElastiCache Memcached baseado em nós?
    a: |-
      Não. O Memcached baseado em nós particiona os dados entre os nós sem replicar entre eles.
      Escolha Valkey ou Redis OSS com Multi-AZ para replicação e failover automático.
  elasticache-030:
    q: Uma equipe deseja que os clientes se autentiquem no Amazon ElastiCache for Valkey ou Redis OSS usando identidades do IAM em vez de senhas. O que ela pode usar?
    a: Use a autenticação do IAM do ElastiCache para Valkey ou Redis OSS versão 7 ou posterior.
  elasticache-031:
    q: O que um cliente deve fornecer antes de executar comandos em um servidor Amazon ElastiCache Redis OSS protegido por AUTH?
    a: O token de autenticação ou a senha configurada.
  elasticache-036:
    q: Um primário do ElastiCache Redis OSS falha e uma réplica assume o controle, mas algumas gravações recentes estão ausentes. O que explica a perda quando a durabilidade está desabilitada?
    a: Atraso de replicação assíncrona. Uma réplica promovida pode estar sem gravações recentes do primário que falhou.
  elasticache-039:
    q: Uma aplicação usa um cache do ElastiCache e um banco de dados RDS. Habilitar o Multi-AZ no cache habilita o failover automático do banco de dados?
    a: Não. Habilite o RDS Multi-AZ separadamente.
  elasticache-040:
    q: Um cluster do ElastiCache Redis OSS compatível pode atender a solicitações enquanto reduz o tipo de nó?
    a: Sim. O escalonamento vertical online oferece suporte à redução com tempo de inatividade mínimo.
  elasticache-049:
    q: O que o código da aplicação deve fazer quando uma chave carregada por lazy loading no Amazon ElastiCache está ausente ou expirada, e como ele pode limitar valores desatualizados?
    a: Ler o banco de dados e preencher o cache. Use atualizações write-through ou um tempo de vida (TTL) para lidar com valores desatualizados.
  elasticache-050:
    q: Quais tipos de implantação do Amazon ElastiCache oferecem suporte a backups por snapshot e o que esses snapshots preservam?
    a: Valkey, Redis OSS e Memcached Serverless oferecem suporte a snapshots de dados e metadados do cache no Amazon S3. O Memcached baseado em nós não oferece.
diagrams:
  elasticache-multi-az:
    title: Uma réplica em outra Zona de Disponibilidade pode se tornar primária
    nodes:
      app:
        label: Aplicação
      primary:
        label: Primário
      replica:
        label: Réplica de leitura
    groups:
      - Zona de Disponibilidade A
      - Zona de Disponibilidade B
    steps:
      - A aplicação envia gravações para o endpoint primário.
      - O primário replica para a réplica de leitura; o Multi-AZ pode promover uma réplica em caso de falha.
---
O ElastiCache mantém dados em memória para atender às leituras da aplicação sem consultar repetidamente um banco de dados subjacente. Escolha um mecanismo e um tipo de implantação antes de decidir como particionar dados, adicionar réplicas ou se recuperar de falhas.

### Como funciona

1. Escolha Serverless para deixar a AWS gerenciar a capacidade, ou caches baseados em nós quando precisar controlar nós e posicionamento. Caches baseados em nós usam um grupo de sub-redes, um conjunto de sub-redes VPC elegíveis; o Serverless recebe os IDs de sub-rede diretamente.
2. Implemente lazy loading, também chamado de cache-aside. Leia o cache primeiro. Em uma falha de cache, ou seja, quando o valor está ausente ou expirado, consulte o banco de dados e popule o cache. Resolva valores desatualizados com atualizações write-through ou um time to live (TTL), uma duração de expiração.
3. Para Valkey ou Redis OSS, divida os dados entre shards, partições com um nó primário para gravações e réplicas opcionais para leituras. Habilite o Multi-AZ para colocar uma réplica em outra Zona de Disponibilidade, um local de falha separado dentro de uma Região.
4. Em caso de falha do nó primário, o ElastiCache promove a réplica com o menor atraso, ou seja, a menor defasagem atrás do primário, e atualiza o endereço DNS do endpoint primário. A replicação não durável é assíncrona, portanto gravações recentes podem ser perdidas.
5. Configure autenticação, backups e logs operacionais para a implantação selecionada. Backups salvam snapshots de dados e metadados do cache no Amazon S3; eles são separados da durabilidade síncrona, que persiste gravações antes da confirmação. O AUTH exige criptografia em trânsito; o controle de acesso baseado em função (RBAC) usa usuários e grupos de usuários para restringir comandos e chaves.

| Necessidade de escala | Mecanismo |
|---|---|
| Mais capacidade por nó | Mudar para um tipo de nó Valkey ou Redis OSS maior |
| Mais partições e capacidade de gravação | Adicionar shards com o modo de cluster habilitado |
| Mais capacidade de leitura em réplicas | Adicionar réplicas de leitura |
| Ajuste automático de shard ou réplica | ElastiCache Auto Scaling em configurações compatíveis com modo de cluster habilitado |
| Capacidade sem gerenciar nós | Serverless |
| Crescimento do Memcached em nós | Particionar dados entre mais nós; esses nós não replicam entre si |

### Dicas para a prova

- Se a questão mencionar que uma falha de cache lê uma réplica de banco de dados com atraso, pense em repovoamento desatualizado, pois o valor antigo pode retornar após a invalidação.
- Se a questão mencionar que o write-through armazena dados que ninguém lê, pense em desperdício de espaço no cache, pois as gravações populam entradas antes das leituras.
- Se a questão mencionar que um nó primário sem réplicas falha, pense em substituição por um nó vazio a menos que um snapshot seja restaurado, pois nenhuma réplica pode fornecer os dados.
- Se a questão mencionar distribuir um único cluster entre Regiões, pense em clusters regionais separados, pois seus nós e shards compartilham uma Região.
- Se a questão mencionar que o cache deve ser atualizado junto com as gravações no banco de dados, pense em write-through, pois a aplicação atualiza ambos os armazenamentos.
- Se a questão mencionar que a invalidação falha após um commit no banco de dados, pense em entradas de cache desatualizadas, pois os leitores ainda podem receber o valor antigo.
- Se a questão mencionar proteger o tráfego de cache do Redis OSS e os dados em disco, pense em criptografia em trânsito e em repouso, pois o ElastiCache oferece suporte a ambas.
- Se a questão mencionar promover manualmente uma réplica, pense em modo de cluster desabilitado com failover automático desabilitado, pois o modo de cluster habilitado exige failover automático.
- Se a questão mencionar reduzir o tamanho do nó Redis OSS enquanto atende requisições, pense em escala vertical online, pois clusters compatíveis continuam atendendo requisições.
- Se a questão mencionar proteger tanto o cache quanto o banco de dados contra falha de Zona, pense em configurações separadas de ElastiCache Multi-AZ e RDS Multi-AZ, pois cada um protege seu próprio serviço.
- Se a questão mencionar habilitar persistência append-only no Redis OSS 2.8.22 ou posterior no ElastiCache, pense em parâmetros não suportados, pois appendonly e appendfsync não estão disponíveis.
- Se a questão mencionar proteger comandos em um servidor Redis OSS com AUTH, pense em uma senha de cliente, pois o AUTH pode exigir uma antes que comandos sejam executados.
- Se a questão mencionar renovar uma conexão do ElastiCache autenticada pelo IAM durante uma transação, pense em reautenticar fora do bloco MULTI/EXEC, pois a reautenticação não é suportada dentro dele.
- Se a questão mencionar que leituras repetidas ao banco de dados dominam a carga, pense em cache-aside, pois acertos de cache evitam essas consultas ao banco de dados.
- Se a questão mencionar sobreviver a uma falha de Zona de Disponibilidade, pense em réplicas Multi-AZ, pois uma réplica em outra Zona pode se tornar primária.
- Se a questão mencionar distribuir a carga de gravação entre partições de dados, pense em shards, pois adicionar réplicas de leitura não cria partições graváveis adicionais.
- Se a questão mencionar analisar comandos lentos de cache centralmente, pense em entrega de slow log para CloudWatch Logs ou Data Firehose em versões baseadas em nós compatíveis, pois caches serverless não oferecem suporte a essa entrega de logs.

### Para lembrar

- Tokens do IAM do ElastiCache duram 15 minutos; uma conexão autenticada é desconectada após 12 horas, a menos que seja renovada.
- Com o modo de cluster desabilitado, use o endpoint primário para gravações e o endpoint de leitura para conexões às réplicas. Com o modo de cluster habilitado, use o endpoint de configuração e um cliente compatível com cluster.
- O modo de cluster habilitado usa Multi-AZ por padrão e exige failover automático.
- Valkey, Redis OSS e Memcached Serverless oferecem suporte a snapshots de dados e metadados no Amazon S3. O Memcached baseado em nós não. Uma restauração cria um novo cache.
- Junho de 2026: a AWS introduziu durabilidade opcional para Valkey 9.0 e posterior. Ela exige modo de cluster habilitado baseado em nós, Multi-AZ e uma réplica por shard.
- A durabilidade síncrona registra gravações em pelo menos duas Zonas antes de confirmá-las. A durabilidade assíncrona pode perder até 10 segundos de gravações não confirmadas.
- A durabilidade não está disponível para clusters Serverless e Global Datastore.

> **Pegadinha:** Uma réplica de leitura, um snapshot e um log transacional de durabilidade resolvem problemas de falha diferentes. O Multi-AZ sozinho em um cluster não durável não garante a preservação de todas as gravações confirmadas.
