---
source: 75d43259f2d8
title: Pontos de recuperação e comportamento de snapshots
facts:
  latest-time: LatestRestorableTime informa o horário de recuperação mais recente disponível para uma instância de banco de dados do RDS.
  log-upload: O RDS envia os logs de transações da instância de banco de dados para o Amazon S3 a cada cinco minutos.
  restore-new: Com a recuperação pontual do RDS, a instância de banco de dados restaurada é nova e a origem permanece inalterada.
  regional-backups: Instâncias de banco de dados do RDS compatíveis podem replicar snapshots e logs de transações para outra Região; essa replicação automatizada de backups não é compatível com clusters de banco de dados Multi-AZ.
  snapshot-lazy-loading: A restauração de um snapshot do RDS pode ficar disponível enquanto os dados ainda carregam em segundo plano; acessar dados ainda não carregados faz o download deles a partir do Amazon S3.
  backup-s3-storage: Os backups automatizados do RDS e os snapshots de banco de dados criados manualmente usam o Amazon S3 para armazenamento de backups.
  cross-region-copy-duration: Uma cópia de snapshot de banco de dados do RDS entre Regiões pode levar horas, dependendo das Regiões e da quantidade de dados.
cards:
  rds-022:
    q: Uma equipe do RDS quer restaurar até o segundo atual após um incidente. Qual valor ela deve verificar primeiro?
    a: LatestRestorableTime. O RDS envia os logs de transações a cada cinco minutos, portanto o ponto de recuperação mais recente disponível pode ficar atrás do horário atual. A recuperação cria uma nova instância.
  rds-024:
    q: Um cluster de banco de dados Multi-AZ do RDS pode usar o mesmo recurso nativo de replicação automatizada de backups entre Regiões que uma instância de banco de dados do RDS compatível?
    a: Não. Esse recurso replica snapshots e logs de transações de instâncias de banco de dados, mas não oferece suporte a clusters de banco de dados Multi-AZ.
  rds-087:
    q: Uma restauração de snapshot do Amazon RDS já está disponível, mas consultas que acessam alguns dados estão lentas. Qual comportamento de recuperação a equipe deve considerar?
    a: Lazy loading (carregamento sob demanda). Os dados continuam sendo carregados do Amazon S3 após a instância ficar disponível, e o acesso a dados ainda não carregados aciona um download.
  rds-091:
    q: Qual serviço de armazenamento da AWS guarda os backups automatizados e os snapshots manuais de banco de dados do Amazon RDS?
    a: Amazon S3. O RDS o utiliza para armazenamento de backups.
  rds-111:
    q: Agendar um snapshot do RDS a cada hora garante um ponto de recuperação de hora em hora em outra Região?
    a: Não. Cópias de snapshots entre Regiões podem levar horas para serem concluídas.
---
A recuperação do RDS usa backups e logs de transações para restaurar uma instância até um horário disponível, enquanto snapshots fornecem cópias para restauração ou exportação. Verifique o horário de recuperação mais recente disponível e considere o tempo para cópias de snapshots ou carregamento de dados ao planejar a recuperação.

### Como funciona

1. O RDS envia os logs de transações da instância de banco de dados para o Amazon S3 a cada cinco minutos. `LatestRestorableTime` informa o horário de recuperação mais recente disponível.
2. A recuperação pontual cria uma nova instância de banco de dados e mantém a origem inalterada.
3. Instâncias de banco de dados do RDS compatíveis podem replicar snapshots e logs de transações para outra Região. Essa replicação automatizada de backups não é compatível com clusters de banco de dados Multi-AZ. Uma cópia de snapshot de banco de dados entre Regiões pode levar horas, dependendo das Regiões e da quantidade de dados.
4. A restauração de um snapshot do RDS pode ficar disponível enquanto os dados continuam sendo carregados do Amazon S3. Acessar dados que ainda não foram carregados faz o download deles a partir do S3.
5. Backups automatizados do RDS e snapshots manuais de banco de dados usam o Amazon S3 para armazenamento de backups.

### Dicas para a prova

- Se a questão mencionar restaurar uma instância de banco de dados do RDS para o ponto mais recente disponível após um incidente, pense em `LatestRestorableTime`, porque os logs de transações são enviados a cada cinco minutos e o horário de recuperação mais recente pode não ser o horário atual.
- Se a questão mencionar replicar backups automatizados para outra Região em um cluster de banco de dados Multi-AZ, pense que a replicação nativa de backups de instância de banco de dados do RDS não é compatível com esse tipo de cluster.
- Se a questão mencionar que uma cópia de snapshot do RDS entre Regiões precisa estar pronta rapidamente, pense na duração da cópia, porque ela pode levar horas dependendo das Regiões e do tamanho dos dados.
- Se a questão mencionar que a restauração de um snapshot do RDS está disponível, mas algumas consultas estão lentas, pense em lazy loading, porque os dados ainda podem estar sendo baixados do S3 quando acessados.

### Para lembrar

- `LatestRestorableTime` é o horário de recuperação mais recente disponível; os envios de logs de transações ocorrem a cada cinco minutos.
- A recuperação pontual cria uma nova instância de banco de dados e mantém a origem inalterada.
- Cópias de snapshots entre Regiões podem levar horas.
- Backups do RDS e snapshots de banco de dados usam o Amazon S3 para armazenamento de backups.

> **Pegadinha:** Não presuma que `LatestRestorableTime` seja o horário atual; os logs de transações são enviados a cada cinco minutos.
