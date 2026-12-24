---
source: 4fe4521116de
title: Backups e recuperação pontual
facts:
  backup-scope: Os backups do RDS e os snapshots manuais de banco de dados abrangem o armazenamento da instância de banco de dados, e não apenas um banco de dados selecionado.
  pitr-window: A recuperação pontual do RDS restaura uma instância de banco de dados para um horário disponível dentro do seu período de retenção de backups.
  restore-new: Com a recuperação pontual do RDS, a instância de banco de dados restaurada é nova e a origem permanece inalterada.
  retention-range: O período de retenção de backups de uma instância de banco de dados do RDS pode ser de 0 a 35 dias; 0 desativa os backups automáticos, mas não pode ser definido em uma instância com réplicas de leitura.
  retention-defaults: Para uma instância de banco de dados do RDS recém-criada, a retenção de backups padrão é de um dia pela API ou CLI e de sete dias pelo console.
  cluster-retention: O período de retenção de backups de um cluster de banco de dados Multi-AZ pode ser de 1 a 35 dias.
  retention-outage: Alterar a retenção de backups de uma instância de banco de dados do RDS entre 0 e um valor diferente de zero causa uma interrupção.
  manual-snapshots: Snapshots manuais e finais do RDS permanecem após a exclusão da instância de banco de dados, independentemente dos backups automáticos.
  retain-automated: A exclusão de uma instância de banco de dados do RDS exclui os backups automáticos, a menos que o usuário opte por retê-los pelo período de retenção.
  standby-replicates: A replicação Multi-AZ de uma instância de banco de dados do RDS copia as alterações do banco de dados de forma síncrona para a instância em espera.
  free-backup-storage: O RDS inclui armazenamento gratuito para backups de até 100% do armazenamento total de banco de dados provisionado na conta em cada Região, abrangendo snapshots de instância e de cluster de banco de dados.
  aurora-no-disable: Os backups automáticos do Aurora não podem ser desativados; o cluster mantém backups contínuos e incrementais durante o período de retenção (por padrão, 1 dia quando criado pela CLI ou API, e 7 dias pelo console).
  mysql-s3-import: O RDS para MySQL pode criar uma nova instância de banco de dados a partir de arquivos de backup enviados para o Amazon S3.
  snapshot-incremental: O primeiro snapshot de uma instância de banco de dados contém o banco de dados completo; os snapshots posteriores armazenam apenas os dados alterados desde o snapshot mais recente.
  snapshots-outlive-instance: Snapshots finais e manuais de banco de dados são mantidos após a exclusão da instância de banco de dados, independentemente do período de retenção de backups; os backups automáticos são excluídos com a instância, a menos que você opte por retê-los.
  cluster-pitr: A recuperação pontual de cluster de banco de dados do RDS (RestoreDBClusterToPointInTime) cria um novo cluster de banco de dados restaurado para um horário disponível dentro do seu período de retenção de backups.
  aws-backup-scheduled: O AWS Backup pode agendar backups periódicos de snapshots do RDS em um plano de backup.
  aws-backup-retention: A retenção de snapshots no AWS Backup pode exceder o máximo de 35 dias dos backups contínuos.
  backup-instance-engine: Em implantações Multi-AZ do SQL Server, o RDS realiza os backups automáticos a partir da instância primária.
  backup-standby-engines: Em instâncias de banco de dados RDS Multi-AZ que executam MariaDB, MySQL, Oracle ou PostgreSQL, os backups automáticos usam a instância em espera sem suspender o I/O da primária.
  daily-backup-window: O Amazon RDS executa backups automáticos diariamente em uma janela de backup preferencial. Se nenhuma janela for especificada na criação do banco de dados, o RDS atribui uma; um backup pode continuar após o término da janela até ser concluído.
  aurora-manual-retention: Um snapshot de cluster de banco de dados do Aurora pode preservar dados além do período de retenção de backups automáticos, não expira e pode ser restaurado para um novo cluster de banco de dados.
  aurora-retention-range: A retenção de backups automáticos de um cluster de banco de dados do Aurora pode ser definida de 1 a 35 dias.
cards:
  rds-007:
    q: Uma exclusão acidental de tabela é confirmada em uma instância de banco de dados RDS Multi-AZ. O failover é suficiente para recuperar os dados anteriores?
    a: Não. A exclusão é copiada para a instância em espera. Use a recuperação pontual para criar uma nova instância de banco de dados a partir de um horário disponível anterior à exclusão.
  rds-021:
    q: Quais são os padrões de retenção de backups automáticos para uma instância de banco de dados do RDS recém-criada?
    a: Um dia pela API ou CLI; sete dias pelo console. A retenção da instância de banco de dados pode ser de 0 a 35 dias, sendo que 0 desativa os backups automáticos. Uma instância com réplicas de leitura não pode usar 0.
  rds-023:
    q: Uma instância de banco de dados do RDS está prestes a ser excluída, mas uma equipe precisa de uma cópia de recuperação depois disso. Quais backups ela deve preservar?
    a: Crie ou mantenha um snapshot manual ou final. Eles permanecem após a exclusão da instância. Retenha explicitamente os backups automáticos se a janela de recuperação deles também for necessária.
  rds-061:
    q: Uma equipe precisa escolher um período de retenção de backups do RDS para recuperação pontual. O que determina a janela de recuperação disponível?
    a: O período de retenção de backups. A recuperação pontual restaura uma instância para um horário disponível dentro desse período.
  rds-068:
    q: É possível definir a retenção de backups de um cluster Aurora como 0 para desativar os backups automáticos?
    a: Não. Os backups automáticos do Aurora não podem ser desativados; apenas instâncias de banco de dados do RDS podem ter a retenção definida como 0.
  rds-069:
    q: Uma equipe precisa recuperar uma instância de banco de dados do RDS após uma alteração acidental. O que a recuperação pontual cria?
    a: Uma nova instância de banco de dados restaurada para um horário disponível dentro do período de retenção de backups. A origem permanece inalterada.
  rds-080:
    q: Uma equipe exclui uma instância de banco de dados do RDS sem optar por reter os backups automáticos. O que acontece com os backups automáticos e com os snapshots manuais de banco de dados?
    a: Os backups automáticos são **excluídos** com a instância. Os snapshots manuais e finais são **mantidos** até que você os exclua.
  rds-097:
    q: Uma instância de banco de dados do Amazon RDS hospeda vários bancos de dados. Um snapshot manual de banco de dados pode fazer backup de apenas um banco de dados selecionado?
    a: Não. Um snapshot de banco de dados abrange o armazenamento da instância de banco de dados, incluindo seus bancos de dados.
  rds-125:
    q: Como a recuperação pontual de cluster de banco de dados do Amazon RDS (RestoreDBClusterToPointInTime) restaura os dados?
    a: Ela cria um novo cluster de banco de dados restaurado para um horário disponível dentro do período de retenção de backups do cluster de origem, deixando o cluster de origem inalterado.
  rds-141:
    q: Como uma equipe pode agendar snapshots do Amazon RDS com o AWS Backup?
    a: Configure snapshots periódicos em um plano do AWS Backup.
  rds-142:
    q: O AWS Backup pode reter snapshots do Amazon RDS por mais tempo do que a janela de backup contínuo?
    a: Sim. A retenção de snapshots pode exceder o máximo de 35 dias dos backups contínuos.
  rds-158:
    q: De onde o Amazon RDS obtém os backups automáticos em instâncias de banco de dados Multi-AZ executando SQL Server, MariaDB, MySQL, Oracle ou PostgreSQL?
    a: Os backups do SQL Server vêm da instância primária. Os backups do MariaDB, MySQL, Oracle e PostgreSQL usam a instância em espera sem suspender o I/O da primária.
  rds-164:
    q: Uma aplicação com Amazon Aurora deve reter uma cópia de recuperação além do período de retenção de backups automáticos. O que a equipe deve criar?
    a: Um snapshot manual de cluster de banco de dados. Ele não expira e pode restaurar um novo cluster de banco de dados.
  rds-200:
    q: Qual é a maior retenção de backups automáticos de um cluster de banco de dados do Aurora?
    a: 35 dias. A menor é 1 dia.
---
Os backups do RDS fornecem cópias anteriores de um banco de dados para recuperação após um erro nos dados. A recuperação pontual (PITR) combina backups e logs de transações, que registram alterações no banco de dados, para recuperar até um horário disponível dentro da janela de retenção. O guia de backups descreve backups de toda a instância de banco de dados.

### Como funciona

1. Defina a retenção de backups automáticos e a janela de backup diária preferencial. O RDS atribui uma janela se nenhuma for escolhida na criação. Um backup em execução pode terminar após o fim da janela. Um valor de retenção 0 desativa os backups automáticos para uma instância de banco de dados, mas não pode ser definido enquanto houver réplicas de leitura; alternar entre 0 e um valor diferente de zero causa uma interrupção.
2. Use a PITR para restaurar até um horário disponível antes do erro. O RDS restaura para uma nova instância de banco de dados ou um novo cluster de banco de dados (`RestoreDBClusterToPointInTime`) sem alterar a origem.
3. Preserve um snapshot manual ou final ao excluir uma instância se precisar de uma cópia de recuperação duradoura. Backups automáticos exigem a escolha explícita de retenção para permanecerem após a exclusão pelo respectivo período de retenção.
4. O Aurora mantém backups automáticos contínuos e incrementais que não podem ser desativados. Para retenção além dessa janela, crie um snapshot manual de cluster de banco de dados; ele não expira e restaura para um novo cluster.
5. Para instâncias de banco de dados Multi-AZ executando MariaDB, MySQL, Oracle ou PostgreSQL, os backups automáticos usam a instância em espera sem suspender o I/O da primária. Backups do SQL Server usam a instância primária.

### Dicas para a prova

- Se a questão mencionar manter uma cópia de recuperação do Aurora além da retenção de backups automáticos, pense em um snapshot manual de cluster de banco de dados, porque esses snapshots não expiram.
- Se a questão mencionar comparar backups automáticos para SQL Server e MySQL Multi-AZ, pense na instância primária para SQL Server e na instância em espera para MySQL, porque o RDS seleciona a origem do backup conforme o mecanismo.
- Se a questão mencionar se o AWS Backup pode reter snapshots do Amazon RDS por mais tempo que a janela de backup contínuo, pense que sim: a retenção de snapshots pode exceder o máximo de 35 dias dos backups contínuos, porque a retenção de snapshots no AWS Backup pode ultrapassar o limite de 35 dias para backups contínuos.
- Se a questão mencionar como uma equipe pode agendar snapshots do Amazon RDS com o AWS Backup, pense em configurar snapshots periódicos em um plano do AWS Backup, porque o AWS Backup pode agendar backups periódicos de snapshots do RDS em um plano de backup.
- Se a questão mencionar que uma exclusão acidental chegou à instância em espera Multi-AZ, pense em PITR para antes da exclusão, porque a replicação síncrona também copia alterações indesejadas.
- Se a questão mencionar recuperar uma instância de banco de dados excluída depois que seus backups automáticos desapareceram, pense em um snapshot manual ou final mantido, porque essas cópias independem da exclusão da instância.
- Se a questão mencionar restaurar sem sobrescrever a origem, pense em PITR, porque ela cria outra instância de banco de dados.

### Para lembrar

- Retenção da instância de banco de dados: 0 a 35 dias, exceto que uma instância com réplicas de leitura não pode usar 0. Retenção de cluster de banco de dados Multi-AZ: 1 a 35 dias.
- Padrões para nova instância de banco de dados: um dia via API/CLI, sete dias pelo console.
- Backups automáticos e snapshots manuais de banco de dados abrangem o armazenamento da instância de banco de dados, e não uma tabela ou banco de dados selecionado.

> **Pegadinha:** A disponibilidade Multi-AZ não fornece um estado anterior do banco de dados. Um erro confirmado é copiado para a instância em espera; restaure um backup anterior ao erro.
