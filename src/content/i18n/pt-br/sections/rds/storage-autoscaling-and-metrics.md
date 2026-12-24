---
source: e3226d698b4c
title: Escalonamento automático de armazenamento e métricas
facts:
  storage-growth: O escalonamento automático de armazenamento do RDS aumenta automaticamente o armazenamento alocado até um limite máximo configurado.
  maximum-threshold: O limite máximo do escalonamento automático do RDS deve ser pelo menos 10% acima do armazenamento alocado atual; a AWS recomenda pelo menos 26% acima.
  storage-no-shrink: O escalonamento automático de armazenamento não pode reduzir o armazenamento alocado do RDS.
  bulk-risk: Grandes cargas de dados podem encher o armazenamento do RDS antes que outra modificação de escalonamento automático seja permitida.
  enable-online: Habilitar ou alterar as configurações de escalonamento automático de armazenamento do RDS não exige reinicialização nem tempo de inatividade.
  queue-metric: DiskQueueDepth conta as solicitações pendentes de leitura e gravação em disco aguardando acesso.
  latency-metrics: ReadLatency e WriteLatency medem o tempo médio por operação de I/O em disco em segundos.
  rate-metrics: ReadIOPS e WriteIOPS medem operações em disco por segundo; ReadThroughput e WriteThroughput medem bytes por segundo.
  space-metric: FreeStorageSpace mede o armazenamento disponível do RDS em bytes.
  connections-metric: DatabaseConnections conta as conexões de rede de clientes; não inclui todas as sessões internas do banco de dados.
  cpu-metric: CPUUtilization mede a porcentagem de CPU usada pela instância de banco de dados.
  lag-metric: ReplicaLag mede o atraso das réplicas de leitura compatíveis do RDS em segundos.
  manual-replicas: As réplicas de leitura de instâncias de banco de dados do RDS não escalam automaticamente sua quantidade conforme a demanda de leitura.
  enhanced-monitoring: O Enhanced Monitoring lê métricas do sistema operacional em tempo real a partir de um agente na instância de banco de dados, enquanto as métricas padrão do CloudWatch vêm do hipervisor, e as entrega ao CloudWatch Logs (grupo de logs RDSOSMetrics, 30 dias por padrão).
  em-process-list: A lista de processos do Enhanced Monitoring mostra processos filhos do RDS (como mysqld), processos do RDS e processos do sistema operacional, com a memória e a CPU usadas por cada um.
  database-insights: O CloudWatch Database Insights, baseado no Performance Insights, mostra a carga do banco de dados e a filtra por esperas, instruções SQL, hosts ou usuários, permitindo encontrar as consultas que sobrecarregam o banco.
  provisioned-iops-choice: O armazenamento Provisioned IOPS SSD do Amazon RDS é adequado para bancos de dados que precisam de latência de I/O consistentemente baixa e desempenho de I/O previsível.
  proactive-insights: O Performance Insights gera recomendações proativas para o RDS quando métricas monitoradas ultrapassam limites aprendidos; a retenção paga deve estar habilitada.
  guru-insights: O DevOps Guru for RDS fornece insights reativos baseados em anomalias e recomendações proativas baseadas em limites.
  guru-new-customers-blocked: O DevOps Guru deixou de aceitar novos clientes em 29 de outubro de 2026.
  guru-support-end: Clientes cadastrados antes de 29 de outubro de 2026 podem usar o DevOps Guru até o fim do suporte em 30 de setembro de 2027.
cards:
  rds-001:
    q: Uma instância de banco de dados do RDS está lenta enquanto solicitações de disco se acumulam. Quais métricas do CloudWatch distinguem trabalho em fila do tempo de atendimento e da taxa do armazenamento?
    a: Compare DiskQueueDepth com ReadLatency e WriteLatency, ReadIOPS e WriteIOPS, e ReadThroughput e WriteThroughput. Elas medem solicitações em fila, duração da operação, taxa de operações e taxa de bytes.
  rds-010:
    q: Uma instância de banco de dados do RDS fica repetidamente com pouco espaço em disco. Qual recurso pode aumentar seu armazenamento alocado?
    a: Habilite o escalonamento automático de armazenamento com um limite máximo pelo menos 10% acima do armazenamento alocado. Ele aumenta o armazenamento até esse limite e não pode reduzi-lo.
  rds-012:
    q: Quais métricas do CloudWatch para o RDS mostram pressão de CPU, espaço livre em disco, quantidade de conexões de clientes e atraso de réplicas compatíveis?
    a: CPUUtilization, FreeStorageSpace, DatabaseConnections e ReplicaLag, respectivamente. FreeStorageSpace é medida em bytes e ReplicaLag em segundos.
  rds-026:
    q: Uma grande importação de dados no RDS enche o disco mesmo com o escalonamento automático de armazenamento habilitado. O escalonamento automático garante que a importação será concluída?
    a: Não. Uma carga grande pode superar o ritmo das modificações de armazenamento permitidas. Aloque armazenamento suficiente antes da carga e verifique o limite máximo.
  rds-062:
    q: Uma equipe de RDS precisa ver quanta CPU e memória cada processo do banco de dados usa em tempo real. As métricas padrão do CloudWatch não são suficientes. O que ela deve ativar?
    a: O Enhanced Monitoring. Seu agente na instância de banco de dados envia métricas do sistema operacional e uma lista de processos (processos filhos do RDS, processos do RDS e processos do SO) para o CloudWatch Logs.
  rds-064:
    q: Qual recurso do RDS mostra quais instruções SQL causam a maior carga no banco de dados?
    a: O CloudWatch Database Insights (baseado no Performance Insights), que filtra a carga do banco de dados por esperas, instruções SQL, hosts ou usuários.
  rds-084:
    q: Um banco de dados de produção no Amazon RDS precisa de I/O de disco previsível e latência consistentemente baixa. Qual tipo de armazenamento se aplica?
    a: Armazenamento Provisioned IOPS SSD. Escolha-o para requisitos exigentes de I/O de banco de dados.
  rds-127:
    q: O Amazon RDS precisa de recomendações proativas de desempenho e insights baseados em anomalias. Quais recursos fornecem isso?
    a: O Performance Insights com retenção paga fornece recomendações proativas. O DevOps Guru for RDS adiciona insights baseados em anomalias, mas está fechado para novos clientes desde 29 de outubro de 2026 e seu suporte termina em 30 de setembro de 2027.
---
O escalonamento automático de armazenamento do RDS aumenta automaticamente o espaço em disco alocado de uma instância de banco de dados até um teto configurado. As métricas do CloudWatch mostram separadamente filas de disco, tempos de operação, uso de CPU e conexões.

### Como funciona

1. Habilite o escalonamento automático e defina um limite máximo de armazenamento. Ele deve ser pelo menos 10% acima da alocação atual; a AWS recomenda 26% ou mais. Alterar essa configuração não exige tempo de inatividade.
2. Monitore o espaço restante e a I/O, ou seja, leituras e gravações em disco. Uma carga grande ainda pode encher o armazenamento antes que outra modificação seja permitida. O escalonamento automático nunca reduz o armazenamento alocado.
3. Use o Enhanced Monitoring para ver em tempo real o uso de CPU e memória por processos do banco de dados e do sistema operacional. Use o CloudWatch Database Insights para examinar a carga do banco de dados por esperas, instruções SQL, hosts ou usuários.
4. Para um banco de dados que exige desempenho de I/O previsível e latência consistentemente baixa, escolha o armazenamento Provisioned IOPS SSD. O escalonamento automático de armazenamento trata o crescimento da capacidade separadamente.

### Dicas para a prova

- Se a questão mencionar crescimento imprevisível de disco, pense em escalonamento automático de armazenamento com um máximo adequado, pois o RDS pode aumentar automaticamente o armazenamento alocado até esse limite.
- Se a questão mencionar filas de disco crescentes e consultas lentas, pense em métricas de fila, latência, IOPS e taxa de transferência em conjunto, pois elas descrevem diferentes partes da atividade de disco. IOPS significa operações por segundo; taxa de transferência significa bytes transferidos por segundo.
- Se a questão mencionar uso de CPU e memória por processo, pense em Enhanced Monitoring, pois sua lista de processos informa ambos.
- Se a questão mencionar identificar instruções SQL por trás da carga do banco de dados, pense em CloudWatch Database Insights, pois ele pode filtrar a carga por instrução SQL.

### Para lembrar

| Métrica | Significado |
|---|---|
| `DiskQueueDepth` | Solicitações de leitura/gravação aguardando acesso ao disco |
| `ReadLatency`, `WriteLatency` | Segundos médios por operação de disco |
| `ReadIOPS`, `WriteIOPS` | Operações de disco por segundo |
| `ReadThroughput`, `WriteThroughput` | Bytes lidos ou gravados por segundo |
| `FreeStorageSpace` | Armazenamento disponível em bytes |
| `CPUUtilization` | Uso de CPU em porcentagem |
| `DatabaseConnections` | Conexões de rede de clientes, excluindo algumas sessões internas |
| `ReplicaLag` | Atraso de réplicas compatíveis em segundos |

> **Pegadinha:** O escalonamento automático de armazenamento não garante que uma importação grande evite disco cheio. O armazenamento pode encher antes que outra modificação seja permitida, e o crescimento para no teto configurado.
