---
source: 5a2e60500329
title: Exportações de snapshots e comportamento de replicação
facts:
  aurora-snapshot-export: O Aurora pode exportar dados de snapshots automatizados ou manuais de clusters de banco de dados para o Amazon S3.
  aurora-export-no-restore: O Aurora não pode restaurar dados de snapshot exportados do S3 em um novo cluster de banco de dados.
  dms-ongoing: A replicação contínua do AWS DMS aplica alterações de um banco de dados de origem para um banco de dados de destino.
  pitr-window: A recuperação pontual do RDS restaura uma instância de banco de dados para um horário disponível dentro do seu período de retenção de backup.
  mysql-standby-snapshot: Para uma instância de banco de dados RDS for MySQL Multi-AZ, os snapshots usam a instância standby sem suspender I/O na primária.
cards:
  rds-132:
    q: Uma exportação de snapshot do Aurora para o Amazon S3 pode ser restaurada diretamente como um cluster de banco de dados?
    a: Não. O Aurora exporta dados de snapshot para análise, mas os dados exportados não podem restaurar um cluster de banco de dados.
  rds-135:
    q: A replicação contínua do AWS DMS substitui um backup histórico do RDS para recuperação pontual?
    a: Não. A replicação contínua aplica alterações da origem para o destino; use um backup para recuperação histórica.
  rds-146:
    q: Um snapshot de instância de banco de dados RDS for MySQL Multi-AZ suspende o I/O da primária?
    a: Não. O backup é tirado a partir da instância standby.
---
As exportações de snapshots do Aurora enviam dados de snapshot para o Amazon S3, enquanto a replicação contínua do AWS DMS aplica alterações da origem para um destino. Nenhum desses comportamentos equivale a restaurar uma instância de banco de dados do RDS para um ponto no tempo.

### Como funciona

1. O Aurora pode exportar dados de snapshots automatizados ou manuais de clusters de banco de dados para o Amazon S3. Os dados exportados não podem restaurar um novo cluster de banco de dados.
2. A replicação contínua do AWS DMS aplica alterações de um banco de dados de origem para um banco de dados de destino.
3. A recuperação pontual do RDS restaura uma instância de banco de dados para um horário disponível dentro do seu período de retenção de backup.
4. Para uma instância de banco de dados RDS for MySQL Multi-AZ, os snapshots usam a instância standby sem suspender I/O na primária.

### Dicas para a prova

- Se a questão mencionar restaurar um cluster de banco de dados do Aurora diretamente a partir de uma exportação de snapshot no S3, pense que não, porque os dados de snapshot exportados não podem restaurar um novo cluster.
- Se a questão mencionar que a replicação contínua do AWS DMS fornece recuperação histórica do RDS, pense que não, porque ela aplica alterações da origem para um destino; a recuperação pontual do RDS restaura dentro do período de retenção de backup.
- Se a questão mencionar se um snapshot de instância de banco de dados RDS for MySQL Multi-AZ suspende o I/O da primária, pense que não, porque o snapshot usa a instância standby.

### Para lembrar

- Exportações de snapshots do Aurora podem ser feitas a partir de snapshots automatizados ou manuais de clusters de banco de dados, mas os dados exportados não podem restaurar um novo cluster.
- A replicação contínua do AWS DMS aplica alterações da origem para um destino.
- A recuperação pontual do RDS é limitada a um horário disponível dentro do período de retenção de backup.
- Um snapshot de instância de banco de dados RDS for MySQL Multi-AZ usa a instância standby sem suspender o I/O da primária.

> **Pegadinha:** Não confunda uma exportação de snapshot do Aurora ou a replicação contínua do AWS DMS com a recuperação pontual do RDS. Dados exportados não podem restaurar um novo cluster, e o DMS aplica alterações a um destino.
