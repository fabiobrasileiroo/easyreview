---
source: 15a6e8e97231
title: Fundamentos do SQS
facts:
  delete-queue: A operação DeleteQueue do SQS remove a fila mesmo que ela ainda contenha mensagens.
  purge-queue: A operação PurgeQueue do SQS remove mensagens de uma fila, incluindo mensagens em processamento (in-flight), mantendo a fila.
  remove-permission: A operação RemovePermission do SQS revoga permissões da política da fila correspondentes ao rótulo especificado.
  backlog-unlimited: Uma fila do SQS pode armazenar um backlog ilimitado de mensagens.
  decouple: O Amazon SQS é uma fila hospedada para desacoplar componentes de software; ele armazena mensagens em vários servidores e fornece infraestrutura redundante para disponibilidade.
cards:
  sqs-037:
    q: Quantas mensagens uma fila do SQS pode reter em seu backlog?
    a: O backlog armazenado não tem limite fixo de quantidade de mensagens.
  sqs-030:
    q: Uma camada web precisa repassar tarefas para uma camada de workers que às vezes fica atrasada, sem perder tarefas. Qual serviço se encaixa?
    a: Amazon SQS, uma fila entre as duas camadas.
  sqs-040:
    q: Uma aplicação armazena tarefas em buffer no Amazon SQS e precisa tolerar a falha de um servidor de armazenamento da fila. Quem fornece o armazenamento redundante?
    a: Não. O SQS armazena mensagens em vários servidores e fornece infraestrutura de fila redundante.
---
O Amazon SQS é uma fila de mensagens: produtores adicionam mensagens e consumidores as processam em seu próprio ritmo.

### Como funciona

1. Um produtor envia uma mensagem para a fila.
2. O SQS armazena a mensagem em vários servidores e fornece infraestrutura redundante para a disponibilidade da fila.
3. Um consumidor faz polling, processa e exclui a mensagem.

### Dicas para a prova

- Se a questão mencionar limpar mensagens enfileiradas mantendo a fila do SQS, pense em PurgeQueue, porque DeleteQueue remove a própria fila.
- Se a questão mencionar revogar uma permissão rotulada da política de fila do SQS, pense em RemovePermission, porque ela seleciona a permissão pelo rótulo.
- Se a questão mencionar desacoplar componentes ou armazenar trabalho em buffer, pense no SQS.

### Para lembrar

- O backlog de mensagens armazenadas é ilimitado.
- Fila hospedada com mensagens armazenadas em vários servidores.

> **Pegadinha:** Consumidores do SQS buscam mensagens (pull); o SNS as envia por push aos assinantes.
