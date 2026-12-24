---
source: 1a40d1e0d766
title: Filas de mensagens mortas (DLQ) e redrive
facts:
  dlq-isolation: Uma fila de mensagens mortas (DLQ) isola mensagens da fila de origem que não puderam ser processadas com sucesso para diagnóstico e processamento posterior.
  dlq-policy: A RedrivePolicy da fila de origem identifica deadLetterTargetArn e maxReceiveCount; o SQS move a mensagem quando a contagem de recebimentos excede maxReceiveCount.
  dlq-type: Uma fila de origem padrão precisa de uma DLQ padrão; uma fila de origem FIFO precisa de uma DLQ FIFO.
  dlq-order: Remover mensagens com falha de uma fila FIFO pode quebrar a ordem exata da operação de negócio.
  dlq-allow-default: O padrão allowAll permite filas de origem na mesma conta e Região; byQueue permite até dez ARNs de origem especificados.
  standard-dlq-age: Uma mensagem padrão mantém seu timestamp original de enfileiramento ao ser movida para uma DLQ, então o tempo gasto na fila de origem conta para a expiração.
  fifo-dlq-age: O timestamp de enfileiramento de uma mensagem FIFO é redefinido quando ela é movida para uma DLQ.
  dlq-age-metric: ApproximateAgeOfOldestMessage em uma DLQ mede o tempo desde a chegada na DLQ, e não o horário de envio original.
  dlq-retention: A AWS recomenda uma retenção na DLQ maior que a retenção da fila de origem.
  redrive-target: Uma tarefa de redrive de DLQ move as mensagens de volta para a fila de origem por padrão, ou para outra fila do mesmo tipo.
  redrive-api: StartMessageMoveTask inicia uma tarefa de redrive de DLQ, ListMessageMoveTasks lista tarefas e CancelMessageMoveTask cancela uma tarefa em execução.
  redrive-rate: A velocidade máxima personalizada de redrive é de no máximo 500 mensagens por segundo; a AWS recomenda começar devagar e aumentar enquanto monitora a fila de origem.
  redrive-interleave: Mensagens reenviadas por redrive podem se intercalar com novas mensagens de produtores no destino, inclusive em um destino FIFO.
cards:
  sqs-005:
    q: Mensagens do SQS que falham repetidamente consomem novas tentativas. Como a equipe deve isolá-las e qual é o risco de ordenação em FIFO?
    a: Configure a RedrivePolicy da fila de origem com deadLetterTargetArn e maxReceiveCount. Filas padrão devem apontar para padrão, e FIFO para FIFO. Remover uma mensagem FIFO com falha pode quebrar a ordem exata da operação de negócio.
  sqs-016:
    q: Uma mensagem SQS padrão passa algum tempo na fila de origem antes de chegar a uma DLQ. O relógio de expiração reinicia ao chegar na DLQ?
    a: Não. O timestamp original de enfileiramento permanece, então o tempo na fila de origem conta para a expiração. Use um período de retenção da DLQ maior que o da origem. Mensagens FIFO redefinem o timestamp de enfileiramento ao chegar na DLQ.
  sqs-017:
    q: Uma equipe corrigiu o consumidor que fazia mensagens do SQS se acumularem na DLQ. Como reprocessar o backlog com segurança?
    a: Inicie um redrive de DLQ com StartMessageMoveTask ou pelo console, direcionando para a fila de origem ou outra fila do mesmo tipo. Comece com uma velocidade personalizada baixa e monitore a origem conforme aumenta a taxa.
  sqs-020:
    q: A métrica de idade da DLQ parece baixa, mas mensagens SQS padrão expiram antes do esperado. Por quê?
    a: ApproximateAgeOfOldestMessage mede o tempo desde a chegada na DLQ, enquanto a expiração de mensagens padrão ainda usa o timestamp original de enfileiramento.
diagrams:
  sqs-dlq-isolation-and-redrive:
    title: Roteamento de falhas e recuperação movem mensagens em direções opostas
    nodes:
      source:
        label: Fila de origem
      repair:
        label: Corrigir consumidor
      move:
        label: Tarefa de redrive
    edges:
      source>dlq: limite de recebimentos
      dlq>repair: diagnosticar
      dlq>move: iniciar redrive
    steps:
      - A política da origem isola mensagens cuja contagem de recebimentos excede maxReceiveCount.
      - Inspecione as mensagens retidas e corrija a causa da falha de processamento.
      - Inicie uma tarefa controlada de redrive de DLQ após a correção.
      - A tarefa retorna as mensagens à origem para outra tentativa de processamento.
---
Uma fila de mensagens mortas (DLQ) isola mensagens que falham repetidamente no processamento. Uma política de redrive move mensagens com falha para a DLQ. Uma tarefa de redrive de DLQ move mensagens retidas de volta para outra tentativa de processamento após a correção da causa.

### Como funciona

1. Crie uma DLQ do mesmo tipo da origem: padrão para padrão, FIFO para FIFO. Na fila de origem, configure `RedrivePolicy` com `deadLetterTargetArn`, o Amazon Resource Name (ARN) da DLQ, e `maxReceiveCount`, o limite de contagem de recebimentos. O SQS move mensagens cuja contagem de recebimentos excede esse limite.
2. Inspecione a falha e corrija sua causa. Para filas padrão, o horário original de enfileiramento ainda controla a expiração após a chegada na DLQ. Para filas FIFO, mover para a DLQ redefine esse timestamp. Defina a retenção da DLQ maior que a retenção da origem.
3. Inicie uma tarefa de movimentação de mensagens com `StartMessageMoveTask` ou pelo console. O redrive retorna as mensagens para a origem por padrão, ou as envia para outra fila do mesmo tipo. Comece com uma velocidade personalizada baixa, a taxa de mensagens movidas por segundo, e aumente observando a origem.
4. Mensagens reenviadas por redrive podem se intercalar com mensagens recém-enviadas.

| Política ou operação | Configurada em | Finalidade |
|---|---|---|
| `RedrivePolicy` | Fila de origem | Mover mensagens recebidas repetidamente para a DLQ |
| Tarefa de redrive de DLQ | Iniciada na DLQ | Mover mensagens retidas de volta para processamento |

### Dicas para a prova

- Se a questão mencionar que mensagens com falha repetida precisam de isolamento, pense em `RedrivePolicy` na origem, porque ela define quando movê-las.
- Se a questão mencionar que um consumidor corrigido deve reprocessar o backlog da DLQ, pense em uma tarefa de redrive controlada, porque ela retorna as mensagens a uma taxa selecionada.
- Se a questão mencionar que mensagens padrão na DLQ expiram cedo inesperadamente, pense no horário original de enfileiramento, porque a chegada na DLQ não reinicia esse relógio de expiração.

### Para lembrar

- `ApproximateAgeOfOldestMessage` na DLQ mede a idade desde a chegada na DLQ. A expiração de mensagens padrão ainda inclui o tempo na fila de origem.

> **Pegadinha:** Separar uma mensagem FIFO com falha permite que operações de negócio posteriores continuem sem ela. Nem o roteamento FIFO-para-FIFO para a DLQ nem o redrive posterior preservam a sequência completa original de negócio.
