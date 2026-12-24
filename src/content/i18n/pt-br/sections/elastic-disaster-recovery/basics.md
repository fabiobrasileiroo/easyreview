---
source: cc59c592bfd0
title: Conceitos básicos do Elastic Disaster Recovery
facts:
  drs: O AWS Elastic Disaster Recovery reduz o tempo de inatividade e a perda de dados com recuperação rápida de aplicações locais e na nuvem, usando armazenamento de baixo custo, computação mínima e recuperação pontual (point-in-time recovery).
  scope: O Elastic Disaster Recovery recupera aplicações locais e baseadas na nuvem em execução em sistemas operacionais de servidor compatíveis.
  agent: O AWS Replication Agent copia continuamente alterações de blocos de disco dos servidores de origem para uma área de preparação (staging) de destino.
  recovery-dashboard: O painel de recuperação do Elastic Disaster Recovery exibe o status de replicação do servidor de origem, o progresso da replicação e o atraso (lag).
cards:
  elastic-disaster-recovery-013:
    q: Uma empresa quer recuperar servidores locais na AWS rapidamente após um desastre, pagando pouco enquanto estiverem ociosos. Qual serviço se encaixa?
    a: AWS Elastic Disaster Recovery.
  elastic-disaster-recovery-001:
    q: O que o AWS Replication Agent copia para o Elastic Disaster Recovery?
    a: Ele copia continuamente alterações de blocos de disco dos servidores de origem para uma área de preparação de destino.
  elastic-disaster-recovery-014:
    q: O AWS Elastic Disaster Recovery pode proteger aplicações baseadas na nuvem além de servidores locais?
    a: Sim. Ele recupera tanto aplicações locais quanto baseadas na nuvem em execução em sistemas operacionais de servidor compatíveis.
---
O AWS Elastic Disaster Recovery replica servidores para a AWS para que possam ser recuperados rapidamente.

### Como funciona

1. Replique os servidores de origem para a AWS continuamente.
2. Mantenha armazenamento de baixo custo e computação mínima enquanto estiver ocioso.
3. Inicie instâncias de recuperação quando necessário.

### Dicas para a prova

- Se a questão mencionar verificar o progresso ou o atraso (lag) da replicação, pense no painel de recuperação do Elastic Disaster Recovery, pois ele exibe o status de replicação do servidor de origem.
- Se a questão mencionar recuperar servidores locais ou na nuvem para a AWS, pense em Elastic Disaster Recovery.

### Para lembrar

- Espera (standby) de baixo custo, recuperação pontual (point-in-time recovery).

> **Pegadinha:** O Elastic Disaster Recovery é para recuperação; projetos de migração usam o AWS Application Migration Service.
