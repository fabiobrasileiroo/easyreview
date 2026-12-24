---
source: 88a9fb637dc8
title: Fundamentos do AWS Backup
facts:
  central-backup: O AWS Backup centraliza e automatiza a proteção de dados em serviços da AWS, na nuvem e no ambiente on-premises, com políticas de backup e monitoramento em um só lugar.
cards:
  backup-034:
    q: Uma empresa quer um único lugar para agendar e monitorar backups do EBS, RDS e DynamoDB. Qual serviço se encaixa?
    a: AWS Backup.
---
O AWS Backup gerencia backups de vários serviços da AWS em um só lugar.

### Como funciona

1. Crie um plano de backup com agendamento e retenção.
2. Atribua recursos a ele.
3. O AWS Backup executa e monitora os backups.

### Dicas para a prova

- Se a questão mencionar centralizar backups entre serviços, pense em AWS Backup.

### Para lembrar

- Backups centralizados e baseados em políticas.

> **Pegadinha:** O AWS Backup coordena backups; ele não substitui a replicação para alta disponibilidade.
