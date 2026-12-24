---
source: 80b5a3b50008
title: Armazenamento, réplicas e auto scaling
facts:
  cluster: Um cluster do Aurora tem uma instância gravadora usando um volume de cluster compartilhado.
  reader-limit: Um cluster do Aurora suporta até 15 instâncias leitoras que compartilham o volume do cluster da gravadora.
  storage: O Aurora armazena seis cópias dos dados do cluster em três Zonas de Disponibilidade, independentemente do número de instâncias de banco de dados.
  compute: Adicionar uma instância do Aurora conecta essa instância ao volume de cluster existente sem criar uma nova cópia dos dados das tabelas.
  growth: O armazenamento do cluster do Aurora cresce automaticamente conforme os dados aumentam; o tamanho máximo e o comportamento de redimensionamento dependem da versão do mecanismo.
  readers: As Aurora Replicas atendem leituras e podem ser promovidas quando a gravadora falha; posicionar instâncias em diferentes Zonas de Disponibilidade melhora a disponibilidade das instâncias.
  writer-endpoint: O endpoint de cluster acompanha a gravadora atual e oferece suporte à reconexão após um failover.
  reader-endpoint: O endpoint de leitor balanceia novas conexões entre as Aurora Replicas disponíveis, não consultas individuais dentro de uma conexão.
  no-reader: Sem Aurora Replicas, o endpoint de leitor se conecta à gravadora e pode aceitar gravações.
  autoscaling: O Aurora Auto Scaling usa rastreamento de destino para adicionar e remover instâncias leitoras dentro dos limites configurados; ele não escala a gravadora.
  aggregate: As médias de métricas do Aurora Auto Scaling incluem todas as leitoras, inclusive leitoras adicionadas manualmente e membros de endpoints personalizados, e excluem a gravadora.
  minimum-reader: Se um cluster do Aurora não tiver leitoras, as métricas de leitora não serão calculadas e os alarmes de escalonamento permanecerão inativos; é necessária pelo menos uma leitora para o Auto Scaling orientado por métricas.
  remove: O Aurora Auto Scaling remove apenas as leitoras que ele próprio criou.
  custom-endpoint: Um endpoint personalizado do Aurora aponta para um conjunto de instâncias de banco de dados escolhido por você e balanceia as conexões entre elas, por exemplo, para enviar consultas de relatórios a réplicas específicas.
  xtrabackup: Um banco de dados MySQL Community Edition 5.7, 8.0 ou 8.4 pode ser migrado fisicamente para o Aurora MySQL copiando arquivos do Percona XtraBackup para o Amazon S3 e restaurando a partir deles.
  no-replica-failover: Se um cluster do Aurora não tiver Aurora Replicas, uma falha recria a instância primária na mesma Zona de Disponibilidade, o que normalmente leva menos de 10 minutos; promover uma réplica é muito mais rápido.
  volume-max: Um volume de cluster do Aurora cresce automaticamente até 256 TiB nas versões de mecanismo compatíveis, e você paga apenas pelo espaço utilizado.
  backtrack: O Aurora MySQL Backtrack retrocede o mesmo cluster para um horário anterior em minutos sem restauração; ele deve ser habilitado na criação ou restauração do cluster, e a janela é de no máximo 72 horas.
  aurora-ml: O Aurora machine learning permite que consultas SQL no Aurora MySQL ou Aurora PostgreSQL chamem modelos do Amazon Bedrock, Amazon Comprehend ou SageMaker AI.
  migrate-via-replica: Para migrar do RDS for MySQL para o Aurora MySQL com pouco tempo de inatividade, crie uma réplica de leitura do Aurora da instância do RDS, aguarde o atraso da réplica chegar a 0, aponte os clientes para ela e promova-a.
  dynamic-resizing: Em versões compatíveis, um volume de cluster do Aurora encolhe automaticamente quando dados são removidos, como ao descartar ou truncar uma tabela, o que reduz os custos de armazenamento.
  restore-endpoint: A recuperação point-in-time cria um novo cluster de banco de dados do Aurora.
  cluster-endpoint: Cada cluster de banco de dados do Aurora tem seu próprio endpoint de cluster, que se conecta à instância de banco de dados primária atual do cluster.
  insert-latency: InsertLatency mede a duração média das operações de inserção no Aurora MySQL.
  all-instances-one-az: Se uma Zona de Disponibilidade falhar e contiver todas as instâncias de um cluster do Aurora, você mesmo deverá criar uma ou mais novas instâncias de banco de dados em outra zona; leitoras em outras zonas são promovidas automaticamente.
  export-not-restore: Uma exportação de snapshot do Aurora grava arquivos Parquet no Amazon S3, e esses dados não podem ser restaurados para um novo cluster de banco de dados.
  dns-ttl: A AWS recomenda que os clientes do Aurora armazenem em cache os dados de DNS das instâncias de banco de dados por menos de 30 segundos, pois endereços antigos podem causar falhas de conexão após um failover.
cards:
  aurora-001:
    q: O que separa a durabilidade do armazenamento do Aurora da disponibilidade das instâncias de banco de dados?
    a: O Aurora armazena seis cópias dos dados em três Zonas de Disponibilidade, independentemente da quantidade de instâncias. Uma gravadora e até 15 leitoras compartilham esse volume; leitoras em outras zonas oferecem destinos de promoção.
  aurora-009:
    q: Uma aplicação do Aurora envia todas as leituras por uma única conexão persistente ao endpoint de leitor. Por que uma leitora permanece ocupada?
    a: O endpoint balanceia conexões, não consultas individuais. Uma conexão persistente permanece na leitora selecionada.
  aurora-010:
    q: Uma gravadora do Aurora falha e a aplicação precisa se reconectar sem selecionar o hostname de uma instância. Qual endpoint se aplica?
    a: O endpoint de cluster. Ele acompanha a gravadora atual, enquanto o Aurora pode promover uma leitora para assumir.
  aurora-011:
    q: Um cluster do Aurora precisa lidar com mais tráfego de leitura e fornecer um destino de failover. O que a equipe deve adicionar?
    a: Adicionar uma Aurora Replica. As leitoras atendem ao tráfego de leitura e podem ser promovidas se a gravadora falhar.
  aurora-012:
    q: Um cluster do Aurora tem demanda de leitura variável. Como ajustar a capacidade de leitura automaticamente?
    a: Usar o Aurora Auto Scaling para adicionar ou remover instâncias leitoras dentro dos limites configurados. Ele não escala a gravadora.
  aurora-037:
    q: Consultas analíticas devem ir apenas para duas réplicas grandes do Aurora, enquanto a aplicação usa as outras. Qual recurso do Aurora se encaixa?
    a: Um **endpoint personalizado** que inclua apenas essas duas réplicas.
  aurora-038:
    q: Como um cluster do Aurora pode melhorar a disponibilidade das instâncias de banco de dados entre Zonas de Disponibilidade?
    a: Posicione as Aurora Replicas em diferentes Zonas de Disponibilidade. Uma leitora pode ser promovida se a gravadora falhar.
  aurora-039:
    q: A gravadora de um cluster do Aurora de instância única falha. O que o Aurora faz e quanto tempo isso pode levar?
    a: Ele recria a instância primária na mesma AZ, normalmente em até 10 minutos. Adicione uma Aurora Replica em outra AZ para que o failover se torne uma promoção rápida.
  aurora-042:
    q: Uma aplicação do Aurora precisa de escalabilidade de leitura sem copiar os dados das tabelas para cada instância de banco de dados. Como as réplicas usam o armazenamento?
    a: As leitoras do Aurora compartilham o volume do cluster com a gravadora. Adicionar uma instância não cria uma nova cópia dos dados das tabelas.
  aurora-043:
    q: Uma carga de trabalho do Aurora precisa distribuir conexões de leitura entre réplicas. Qual endpoint ela deve usar?
    a: Usar o endpoint de leitor. Ele balanceia novas conexões entre as Aurora Replicas disponíveis.
  aurora-045:
    q: Um banco de dados de produção RDS for MySQL precisa migrar para o Aurora MySQL com tempo de inatividade mínimo. Qual caminho a AWS recomenda?
    a: Criar uma réplica de leitura do Aurora da instância do RDS; quando o atraso da réplica atingir 0, direcione os clientes e promova a réplica.
  aurora-051:
    q: Uma equipe descarta tabelas grandes em um cluster do Amazon Aurora. Ela continua pagando pelo armazenamento que essas tabelas usavam?
    a: Não, em versões compatíveis. O Aurora reduz o volume do cluster automaticamente quando dados são removidos, diminuindo os custos de armazenamento.
  aurora-087:
    q: Um cluster do Aurora tem uma gravadora e uma leitora na mesma Zona de Disponibilidade, e essa zona falha. O Aurora se recupera sozinho?
    a: |-
      Não. Crie uma ou mais novas instâncias de banco de dados em outra zona. Os dados continuam seguros, pois o volume do cluster abrange várias zonas.
      Uma leitora em outra zona teria sido promovida automaticamente.
  aurora-089:
    q: Clientes de um cluster do Aurora continuam se conectando a uma instância antiga após um failover. Qual configuração do cliente deve ser verificada?
    a: O tempo de cache de DNS. A AWS recomenda um TTL inferior a 30 segundos.
diagrams:
  aurora-shared-storage:
    title: Instâncias compartilham o armazenamento enquanto endpoints selecionam conexões
    nodes:
      write-endpoint:
        label: Endpoint de cluster
        sub: conexões de leitura/gravação
      read-endpoint:
        label: Endpoint de leitor
        sub: conexões somente leitura
      writer:
        label: Gravadora
        sub: uma instância gravadora
      readers:
        label: Leitoras
        sub: até 15 instâncias
      volume:
        label: Volume compartilhado
        sub: 6 cópias em 3 AZs
    steps:
      - O endpoint de cluster seleciona a gravadora.
      - O endpoint de leitor balanceia novas conexões entre as leitoras disponíveis.
      - A gravadora modifica os dados no volume compartilhado.
      - As leitoras usam o mesmo volume sem criar outra cópia completa das tabelas.
---
Um cluster do Aurora separa as instâncias de banco de dados de um volume de armazenamento compartilhado. A gravadora processa alterações; as instâncias leitoras atendem às cargas somente leitura e podem assumir caso a gravadora falhe. Cópias de armazenamento protegem os dados, enquanto leitoras em outras Zonas de Disponibilidade fornecem capacidade de computação substituta.

### Como funciona

1. Armazene seis cópias dos dados em três Zonas de Disponibilidade. Essa replicação de armazenamento existe mesmo com apenas uma instância de banco de dados. O armazenamento cresce com os dados, sujeito aos limites da versão do mecanismo.
2. Adicione até 15 Aurora Replicas, ou seja, instâncias somente leitura que compartilham o mesmo volume. Adicionar uma leitora não copia novamente todos os dados das tabelas.
3. Envie conexões de leitura/gravação para o endpoint de cluster, o endereço que acompanha a gravadora. Envie conexões somente leitura para o endpoint de leitor, que balanceia conexões entre leitoras. Ele não redistribui consultas dentro de uma conexão.
4. Para contagens automáticas de leitoras, use o rastreamento de destino do Aurora Auto Scaling e configure os limites de leitoras. A média inclui todas as leitoras e exclui a gravadora. Pelo menos uma leitora deve existir para que essas métricas acionem o escalonamento.
5. O Auto Scaling remove apenas as leitoras que ele criou, embora leitoras adicionadas manualmente contribuam para suas métricas.

### Dicas para a prova

- Se a questão mencionar medir a duração de inserções no Aurora MySQL, pense em `InsertLatency`, pois ela mede a duração média das operações de inserção.
- Se a questão mencionar armazenamento durável, mas apenas uma instância de banco de dados, pense em adicionar uma leitora em outra zona, pois cópias de armazenamento sozinhas não são computação reserva.
- Se a questão mencionar ajustar automaticamente a quantidade de leitoras, pense no Aurora Auto Scaling, pois ele usa rastreamento de destino dentro dos limites configurados.
- Se a questão mencionar que uma única sessão de leitura sobrecarrega uma leitora, pense em balanceamento de conexões, pois o endpoint de leitor não balanceia cada consulta.

### Para lembrar

- Seis cópias dos dados em três zonas; uma gravadora e até 15 leitoras.
- O Aurora é compatível com MySQL e PostgreSQL; o RDS gerencia patches de sistema operacional e do mecanismo.
- O volume do cluster encolhe quando dados são removidos, em versões compatíveis.
- Snapshots exportados: Parquet no Amazon S3, apenas para análise.
- Cache de DNS do cliente para o Aurora: menos de 30 segundos.

> **Pegadinha:** Leitoras criadas manualmente afetam as métricas do Auto Scaling, mas não são removidas por suas ações de redução (scale-in). Sem leitoras, o endpoint de leitor chega até a gravadora e pode aceitar gravações.
