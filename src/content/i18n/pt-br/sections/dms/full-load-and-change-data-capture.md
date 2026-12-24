---
source: 092faf41de62
title: Carga completa e captura de dados de alterações
facts:
  oracle-standard-source: O AWS DMS oferece suporte ao Oracle Standard Edition como banco de dados de origem.
  dms-purpose: O AWS DMS migra dados entre armazenamentos de dados compatíveis e pode replicar alterações contínuas.
  dms-aws-endpoint: Pelo menos um endpoint deve estar em um serviço da AWS; o DMS não pode migrar entre dois bancos de dados on-premises.
  dms-modes: O DMS oferece suporte a tarefas apenas de carga completa, carga completa mais replicação contínua e apenas replicação contínua.
  dms-phases: Uma tarefa de carga completa mais CDC carrega os dados existentes, aplica as alterações em cache e, em seguida, aplica as alterações contínuas como transações.
  dms-per-table: Durante a carga completa, o DMS começa a capturar alterações de uma tabela quando a carga completa dessa tabela inicia e aplica as alterações em cache após a conclusão da carga.
  dms-log: O CDC lê alterações contínuas dos logs do banco de dados de origem usando métodos específicos do mecanismo; os requisitos de configuração da origem variam conforme o mecanismo.
  dms-latency: O CDC do DMS não é replicação em tempo real e não possui SLA de latência.
  dms-cutover: Depois que a replicação atinge o estado estável, as aplicações podem ser interrompidas enquanto as alterações restantes são aplicadas e reiniciadas apontando para o destino.
  dms-documentdb: O Amazon DocumentDB é um serviço de banco de dados gerenciado para bancos de dados compatíveis com MongoDB.
  dms-redshift: O Amazon Redshift é um serviço gerenciado de data warehouse para análise de dados.
  dms-redshift-workload: O Amazon Redshift foi projetado para consultas analíticas em grandes conjuntos de dados e omite alguns recursos voltados ao processamento transacional, incluindo manipulação eficiente de dados em linha única.
  dms-multiaz: Uma instância de replicação DMS Multi-AZ possui uma instância em espera síncrona em uma Zona de Disponibilidade diferente para disponibilidade e failover.
  dms-serverless: O DMS Serverless provisiona e escala automaticamente a capacidade de replicação e oferece alta disponibilidade integrada.
  dms-source-latency: CDCLatencySource mede o atraso entre a origem e a instância de replicação.
  dms-target-latency: Um valor alto de CDCLatencyTarget indica atraso na aplicação de eventos de alteração no destino.
  dms-freeable: FreeableMemory inclui memória em buffers e cache que pode ser liberada e não é o mesmo que memória livre real.
  dms-views: Views podem ser migradas com tarefas apenas de carga completa, mas não com tarefas que incluem CDC.
  cdc-stop-time: O AWS DMS pode interromper uma tarefa de replicação contínua em um horário de commit da origem ou horário do servidor da instância de replicação especificado.
  postgres-s3: O AWS DMS pode migrar dados do Amazon RDS for PostgreSQL para o Amazon S3.
  s3-csv-default: Por padrão, o AWS DMS grava arquivos de carga completa e captura de dados de alterações em um destino S3 no formato CSV.
cards:
  dms-021:
    q: O AWS DMS pode usar o Oracle Standard Edition como origem de migração?
    a: Sim. O Oracle Standard Edition é uma origem compatível.
  dms-001:
    q: Qual é a diferença entre Amazon DocumentDB, Amazon Redshift e AWS DMS?
    a: O DocumentDB executa bancos de dados compatíveis com MongoDB. O Redshift é um data warehouse para análises. O DMS migra dados e pode replicar alterações contínuas.
  dms-002:
    q: Uma equipe precisa migrar um banco de dados enquanto replica alterações contínuas para reduzir o tempo de inatividade no cutover. Qual tarefa do AWS DMS se aplica?
    a: Use uma tarefa de carga completa mais CDC para copiar os dados existentes e depois aplicar as alterações contínuas.
  dms-003:
    q: Um destino já contém a cópia inicial do banco de dados. Qual tarefa do AWS DMS migra as alterações subsequentes?
    a: Uma tarefa apenas de CDC replica alterações contínuas.
  dms-004:
    q: Uma equipe precisa de failover automático para uma instância de replicação provisionada do AWS DMS. O que deve configurar?
    a: Escolha Multi-AZ para provisionar uma instância em espera síncrona em uma Zona de Disponibilidade diferente.
  dms-005:
    q: Uma equipe não quer gerenciar a capacidade da instância de replicação do AWS DMS. Qual recurso deve considerar?
    a: O DMS Serverless provisiona e escala automaticamente a capacidade de replicação.
  dms-009:
    q: O CDC do AWS DMS garante replicação em tempo real com SLA de latência?
    a: Não. A latência do CDC varia e não possui SLA.
  dms-010:
    q: Qual tipo de tarefa do AWS DMS pode migrar views de banco de dados?
    a: Uma tarefa apenas de carga completa. Tarefas que incluem captura de dados de alterações não podem migrar views.
  dms-024:
    q: Como o AWS DMS pode migrar dados do Amazon RDS for PostgreSQL para arquivos CSV no Amazon S3?
    a: Use o PostgreSQL como origem e o S3 como destino. CSV é o formato de saída padrão no S3.
diagrams:
  dms-replication-flow:
    title: Replicação do DMS
    nodes:
      source:
        label: Banco de dados de origem
      target:
        label: Banco de dados de destino
    steps:
      - O DMS lê os dados de origem e captura alterações.
      - O DMS carrega o destino e aplica as alterações capturadas.
---
O AWS Database Migration Service (DMS) move dados entre armazenamentos de dados compatíveis e pode manter um destino atualizado enquanto a origem sofre alterações. Pense na carga completa como a cópia inicial e na captura de dados de alterações (CDC) como o fluxo de alterações posteriores.

### Como funciona

1. Migre entre armazenamentos de dados compatíveis, com pelo menos um endpoint em um serviço da AWS.
2. Escolha uma instância de replicação do DMS ou o DMS Serverless, que provisiona e escala a capacidade automaticamente. O Multi-AZ fornece à instância provisionada uma instância em espera síncrona em outra Zona de Disponibilidade.
3. Escolha o tipo de tarefa. A carga completa mais CDC copia os dados existentes enquanto armazena em cache as alterações de cada tabela assim que sua carga começa, aplica essas alterações e continua a replicação a partir dos logs da origem. Configure a origem para CDC conforme exigido pelo seu mecanismo.
4. Depois que a replicação atingir um estado estável, interrompa a aplicação, aguarde as alterações restantes chegarem ao destino e reinicie a aplicação apontando para o destino.

| Tarefa | Uso |
| --- | --- |
| Apenas carga completa | Copiar dados existentes, incluindo views quando necessário. |
| Carga completa mais CDC | Copiar dados existentes e continuar aplicando alterações. |
| Apenas CDC | Replicar alterações quando o destino já possui os dados iniciais. |

### Dicas para a prova

- Se a questão mencionar interromper a replicação em um horário selecionado, pense em um horário de parada do CDC, pois o DMS oferece suporte ao horário de commit da origem e ao horário do servidor da instância de replicação. Uma carga completa copia os dados existentes da origem.
- Se a questão mencionar migrar dados do PostgreSQL para o S3, pense no AWS DMS com destino S3, pois ele oferece suporte a essa origem e destino e usa CSV por padrão.
- Se a questão mencionar migrar do Oracle Standard Edition, pense em um endpoint de origem Oracle do AWS DMS, pois essa edição é compatível.
- Se a questão mencionar reduzir o tempo de inatividade no cutover da migração, pense em carga completa mais CDC, pois as alterações contínuas são aplicadas após a cópia inicial.
- Se a questão mencionar failover automático de uma instância DMS provisionada, pense em Multi-AZ, pois ele mantém uma instância em espera síncrona.
- Se a questão mencionar que o destino já possui os dados iniciais, pense em apenas CDC, pois a tarefa replica alterações contínuas.
- Se a questão mencionar que a capacidade de replicação deve escalar sem gerenciamento de instâncias, pense no DMS Serverless.
- Se a questão mencionar um banco de dados compatível com MongoDB, pense no Amazon DocumentDB. Se mencionar um data warehouse para grandes consultas analíticas, pense no Amazon Redshift. O Redshift omite alguns recursos voltados a pequenas transações, como manipulação eficiente de dados em linha única. O DMS move dados em vez de servir como o banco de dados de destino.

### Para lembrar

- O CDC não é em tempo real e não possui SLA de latência.
- Use uma tarefa apenas de carga completa para migrar views.

> **Pegadinha:** O CDC não é em tempo real e não possui SLA de latência. Use uma tarefa apenas de carga completa quando a migração precisar incluir views.
