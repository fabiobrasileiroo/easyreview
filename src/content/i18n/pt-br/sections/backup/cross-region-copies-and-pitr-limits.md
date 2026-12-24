---
source: e07796e9d60b
title: Cópias entre Regiões e limites de PITR
facts:
  regional-copy: O AWS Backup pode copiar backups compatíveis para outras Regiões sob demanda ou por meio de ações de cópia do plano de backup.
  regional-support: O suporte a cópias entre Regiões e entre contas depende do tipo de recurso e da Região.
  regional-incremental: A primeira cópia para uma nova Região é completa; cópias posteriores geralmente são incrementais se o serviço suportar backups incrementais.
  ebs-copy-key: Para EBS, alterar a chave de criptografia do cofre de destino causa uma cópia completa; cópias subsequentes para o mesmo cofre e chave permanecem incrementais.
  copy-encryption: Cópias entre Regiões e entre contas de recursos totalmente gerenciados pelo AWS Backup usam a chave do cofre de destino. Uma cópia de EBS entre Regiões na mesma conta para um cofre aws/backup usa a chave EBS padrão da Região de destino, que pode ser alterada. Cópias de clusters Aurora, DocumentDB e Neptune não criptografados permanecem não criptografados.
  continuous-copy: Uma regra de backup contínuo com uma ação de cópia compatível produz cópias periódicas de snapshot na frequência da regra.
  copy-no-pitr: Cópias entre Regiões e entre contas de backups contínuos são snapshots sem PITR no destino; cópias na nuvem de bancos de dados SQL Server e Oracle devem ser copiadas de volta para o cofre local para PITR.
  no-on-demand-continuous: O AWS Backup não suporta cópias sob demanda de backups contínuos.
  cold-region-limit: Backups em armazenamento frio não podem ser copiados entre Regiões.
  aurora-replication-limit: A replicação automatizada nativa entre Regiões não está disponível para snapshots de cluster de banco de dados Aurora nem para logs de transações.
  aurora-backup-copy: O AWS Backup suporta cópias de snapshot do Aurora entre Regiões, incluindo cópia simultânea entre contas e entre Regiões.
  aurora-copy-delay: Cópias de snapshot do Aurora entre Regiões podem levar horas e o RDS pode enfileirar solicitações de cópia quando há muitas em andamento.
  rds-option-group: O AWS Backup não copia nem define um option group do RDS em uma cópia entre Regiões, e um grupo existente no destino não ajuda; se o grupo de origem tiver opções persistentes ou permanentes como TDE, a tarefa de cópia falha, portanto use RDS CopyDBSnapshot com um option group de destino.
cards:
  backup-001:
    q: Uma equipe copia backups contínuos do AWS Backup para outra Região e espera recuperação point-in-time no destino. Isso é suportado?
    a: Não. Ações de cópia compatíveis criam snapshots periódicos sem PITR no destino. Verifique o suporte do recurso e da Região antes de configurar a cópia. Para cópias na nuvem de bancos de dados SQL Server e Oracle, copie de volta para o cofre local para PITR.
  backup-024:
    q: Um projeto de recuperação de desastres para Aurora propõe replicação automatizada nativa de backups do RDS para outra Região. Qual abordagem de cópia de backup se adequa ao Aurora?
    a: Use cópias de snapshot do Aurora compatíveis no AWS Backup. A replicação automatizada nativa entre Regiões não está disponível para snapshots e logs de clusters Aurora.
  backup-025:
    q: Por que uma cópia de EBS do AWS Backup pode se tornar completa após alterar a chave de criptografia de destino?
    a: Alterar a chave do cofre de destino causa uma cópia completa de EBS. Cópias repetidas para o mesmo cofre e chave podem permanecer incrementais.
  backup-027:
    q: O AWS Backup pode criar uma cópia sob demanda entre Regiões de um backup contínuo?
    a: Não. Use uma ação de cópia compatível em uma regra de backup contínuo para criar cópias periódicas de snapshot.
  backup-033:
    q: Um plano de recuperação do Aurora precisa de um snapshot recente em outra Região. Por que ele deve considerar atrasos de cópia?
    a: Cópias entre Regiões podem levar horas e entrar em fila, atrasando a disponibilidade do ponto de recuperação mais recente.
diagrams:
  backup-continuous-copy:
    title: Origem contínua, destino em snapshot
    nodes:
      source:
        label: Backup contínuo
        sub: Região de origem
        info: A origem fornece recuperação point-in-time dentro do período de retenção.
      snapshot:
        label: Cópia de snapshot
        sub: Região de destino
        info: Uma ação de cópia compatível na regra cria um snapshot periódico sem histórico de PITR.
      restore:
        label: Tarefa de restauração
        sub: Estado capturado
        info: Restaura o snapshot copiado para o estado capturado no momento em que foi criado.
    edges:
      source>snapshot: cópia da regra
      snapshot>restore: restauração
    steps:
      - A regra contínua cria e copia um snapshot na frequência configurada.
      - O destino restaura o estado do snapshot, sem recuperação point-in-time.
---
Cópias entre Regiões mantêm pontos de recuperação do AWS Backup, ou backups salvos, fora da Região de origem. Uma cópia entre Regiões ou entre contas de um backup contínuo é um snapshot do recurso, sem recuperação point-in-time (PITR) no destino.

Backups contínuos de bancos de dados SQL Server e Oracle permanecem no cofre local do backup appliance. Suas cópias na nuvem são snapshots sem PITR no cofre na nuvem; para usar PITR a partir de uma cópia na nuvem, copie-a de volta para o cofre local primeiro.

### Como funciona

1. Verifique o suporte a cópia para o tipo de recurso e ambas as Regiões. Escolha um cofre de destino e configure o acesso à sua chave de criptografia.
2. Adicione uma ação de cópia à regra de backup ou copie sob demanda um snapshot existente qualificado. Backups contínuos exigem uma ação de cópia na regra; cópias contínuas sob demanda não são suportadas.
3. Para uma regra contínua, o AWS Backup cria e copia snapshots na frequência da regra. As cópias de destino restauram para o estado capturado, sem PITR.
4. A primeira cópia regional é completa. Cópias posteriores geralmente são incrementais quando suportado. Para EBS, alterar a chave do cofre de destino causa outra cópia completa.

### Dicas para a prova

- Se a questão mencionar que um backup contínuo copiado deve suportar PITR em outra Região, pense em limitação de snapshot, pois o ponto de recuperação copiado não tem histórico de PITR.
- Se a questão mencionar que o Aurora precisa de backups em outra Região, pense em cópias de snapshot compatíveis do AWS Backup, pois a replicação automatizada nativa de snapshots e logs entre Regiões não é suportada para clusters Aurora.
- Se a questão mencionar que um ponto de recuperação remoto do Aurora deve estar recente, considere o tempo e as filas de cópia, pois um snapshot mais novo só fica disponível após a conclusão da cópia.
- Se a questão mencionar que uma cópia do RDS falha devido a opções persistentes de banco de dados como TDE, pense em RDS `CopyDBSnapshot` com um option group na Região de destino, pois o AWS Backup não copia nem especifica um option group e um grupo correspondente no destino não evita a falha.

### Para lembrar

- O suporte a cópia varia conforme o recurso e a Região.
- Backups já em armazenamento frio não podem ser copiados entre Regiões.
- Cópias geralmente usam a chave do cofre de destino. Cópias de clusters Aurora, DocumentDB e Neptune não criptografados permanecem não criptografados.

> **Pegadinha:** Uma cópia do Aurora no AWS Backup e a replicação automatizada nativa de backups do RDS são mecanismos diferentes. O Aurora suporta o caminho de cópia de snapshot; essa cópia não adquire PITR.
