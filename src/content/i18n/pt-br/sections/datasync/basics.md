---
source: c2851d9f8dc6
title: Fundamentos do DataSync
facts:
  online-transfer: O AWS DataSync transfere dados de arquivos ou objetos com segurança e em alta velocidade. As transferências podem ocorrer para, a partir de ou entre serviços de armazenamento da AWS.
  scheduled-task: As tarefas do AWS DataSync podem ser executadas repetidamente seguindo um agendamento.
cards:
  datasync-007:
    q: Qual serviço da AWS transfere dados de arquivos online para o Amazon S3?
    a: AWS DataSync.
  datasync-008:
    q: Como o AWS DataSync pode repetir uma transferência de dados em um agendamento?
    a: Configure um agendamento recorrente na tarefa do DataSync.
---
O AWS DataSync move dados de arquivos e objetos pela rede para dentro, para fora e entre serviços de armazenamento da AWS.

### Como funciona

1. Configure os locais de origem e de destino.
2. Crie uma tarefa de transferência.
3. O DataSync copia e verifica os dados.

### Dicas para a prova

- Se a questão mencionar copiar dados em um agendamento recorrente, pense em um agendamento de tarefa do DataSync, pois a tarefa pode ser executada repetidamente.
- Se a questão mencionar mover grandes volumes de dados de arquivos online, pense no DataSync.

### Para lembrar

- Transferência online.

> **Pegadinha:** O DataSync transfere dados; o Storage Gateway oferece acesso híbrido contínuo.
