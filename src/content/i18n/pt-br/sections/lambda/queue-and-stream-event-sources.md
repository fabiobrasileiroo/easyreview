---
source: ac0e9c8f23e4
title: Origens de eventos de fila e stream
facts:
  mapping-batches: Um mapeamento de origem de eventos do Lambda usa sondadores de eventos para ler uma fila ou stream e invocar a função com lotes de registros.
  mapping-duplicates: Mapeamentos de origem de eventos fornecem processamento pelo menos uma vez e podem repetir registros.
  sqs-region: Uma função Lambda e sua origem SQS devem estar na mesma Região, mas podem estar em contas diferentes.
  sqs-role: O perfil de execução precisa de permissões para a fila de origem; AWSLambdaSQSQueueExecutionRole fornece permissões de leitura da fila e uma fila criptografada também pode exigir kms:Decrypt.
  kinesis-role: AWSLambdaKinesisExecutionRole fornece permissões para ler registros do Kinesis por meio de um mapeamento de origem de eventos do Lambda.
  sqs-timeout: O Lambda exige que o tempo limite da função não seja maior que o tempo limite de visibilidade do SQS.
  sqs-redrive: O tempo limite de visibilidade do SQS e a política de redirecionamento da fila de origem governam novas tentativas e roteamento de mensagens mortas, em vez das configurações de invocação assíncrona da função.
  sqs-batch-error: Por padrão, um lote do SQS com falha torna todas as mensagens visíveis novamente após o tempo limite de visibilidade, incluindo mensagens processadas com sucesso.
  sqs-batch-sizes: O tamanho máximo do lote de mapeamento do SQS é 10.000 para filas padrão e 10 para filas FIFO, ou 10.000 para FIFO quando o mapeamento usa o modo provisionado; um tamanho acima de 10 exige uma janela de agrupamento em lote de pelo menos um segundo.
  sqs-batch-payload: Lotes do SQS devem caber na cota de payload de invocação síncrona de 6 MB, incluindo metadados de mensagem de tamanho variável, o que pode reduzir o número de registros entregues.
  kinesis-order: Por padrão, o Lambda processa um lote por vez por shard do Kinesis, e um erro da função bloqueia o avanço nesse shard.
  stream-recovery: No mapeamento do Kinesis, MaximumRecordAgeInSeconds e MaximumRetryAttempts limitam o processamento de registros com falha; BisectBatchOnFunctionError divide lotes com falha para isolar registros inválidos.
  stream-destination: Um destino em caso de falha de mapeamento do Kinesis pode reter informações de lotes descartados; o S3 também retém o registro completo da invocação.
  iterator-age: IteratorAge ajuda a detectar um consumidor de stream do Lambda travado.
  esm-sources: Mapeamentos de origem de eventos do Lambda sondam Amazon SQS, Kinesis, DynamoDB Streams e streams de alterações do Amazon DocumentDB. Eles também sondam Amazon MQ e Amazon MSK.
  kinesis-polling: Um iterador padrão do Kinesis no Lambda sonda cada shard a uma taxa base de uma vez por segundo.
  kinesis-fanout: Um consumidor do Kinesis com fan-out aprimorado tem uma conexão dedicada com cada shard e envia registros por push ao Lambda para reduzir a latência.
  api-gateway-push: O API Gateway invoca o Lambda diretamente; já os mapeamentos de origem de eventos sondam origens compatíveis em busca de registros.
  parallel-factor: ParallelizationFactor pode aumentar os lotes simultâneos por shard do Kinesis do padrão 1 para até 10, preservando a ordenação por chave de partição.
  batch-time-budget: Para um mapeamento SQS do Lambda, o tempo limite da função deve permitir que todo o lote seja concluído; reduza o tamanho do lote quando mensagens individuais demorarem mais para processar.
cards:
  lambda-079:
    q: Como um consumidor do Kinesis no Lambda pode reduzir a latência em comparação com um iterador padrão que compartilha a taxa de transferência do shard?
    a: Use um consumidor com fan-out aprimorado. Ele tem uma conexão dedicada e envia registros por push ao Lambda; um iterador padrão sonda cada shard a uma taxa base de uma vez por segundo.
  lambda-001:
    q: Uma função Lambda que consome do Kinesis falha repetidamente em um registro inválido com as configurações padrão de processamento. O que acontece com seu shard?
    a: O progresso no shard afetado para enquanto o Lambda tenta novamente o lote com falha. Use limites de tentativas/idade do mapeamento e bisseção de lote para isolar ou descartar registros inválidos; um destino em caso de falha pode reter informações de lotes descartados.
  lambda-008:
    q: A configuração de nova tentativa assíncrona ou a DLQ da função controla mensagens com falha no Lambda acionado por SQS?
    a: Não. Configure o tempo limite de visibilidade da fila de origem do SQS e a política de redirecionamento com sua DLQ. O mapeamento de origem de eventos usa o comportamento de nova tentativa da fila de origem.
  lambda-038:
    q: Um mapeamento de origem de eventos do Lambda não consegue ler seu stream do Kinesis. Onde a equipe deve verificar as permissões?
    a: Verifique as permissões de leitura da origem no perfil de execução da função. AWSLambdaKinesisExecutionRole fornece as permissões relevantes do Kinesis.
  lambda-040:
    q: Uma origem SQS do Lambda usa uma fila criptografada. Que permissão adicional do perfil de execução pode ser necessária além do acesso à fila?
    a: kms:Decrypt para a chave de criptografia da fila.
  lambda-056:
    q: Um mapeamento de origem de eventos SQS para o Lambda tem um tamanho de lote grande configurado, mas envia menos mensagens por invocação. Qual limite de tamanho pode explicar isso?
    a: O limite de payload de invocação síncrona de 6 MB inclui os metadados das mensagens. Um lote pode conter menos mensagens do que o máximo configurado.
  lambda-076:
    q: Uma equipe quer que o AWS Lambda processe mensagens de um broker do Amazon MQ sem escrever um sondador. Isso é compatível?
    a: Sim. Um mapeamento de origem de eventos pode sondar o Amazon MQ, assim como faz com SQS, Kinesis, DynamoDB Streams, MSK e streams de alterações do DocumentDB.
  lambda-151:
    q: O API Gateway usa um mapeamento de origem de eventos para invocar uma função Lambda?
    a: Não. O API Gateway invoca a função diretamente. Mapeamentos de origem de eventos sondam origens de eventos compatíveis.
  lambda-039:
    q: Um consumidor do Kinesis no Lambda precisa de mais trabalho em paralelo por shard mantendo a ordem por chave de partição. Qual configuração se aplica?
    a: ParallelizationFactor, de 1 por padrão até 10 lotes simultâneos por shard.
  lambda-159:
    q: Uma função AWS Lambda que consome uma fila do Amazon SQS precisa sondar mensagens dentro de seu handler?
    a: Não. O mapeamento de origem de eventos sonda a fila e invoca o handler com um lote.
diagrams:
  lambda-sqs-batch-routing:
    title: Uma fila de origem SQS controla o redirecionamento de mensagens com falha
    nodes:
      queue:
        label: SQS de origem
      function:
        label: Lote do Lambda
      retry:
        label: Mensagens com falha
      dlq:
        label: DLQ da fila
    steps:
      - O mapeamento lê um lote da fila SQS de origem e invoca o Lambda.
      - Com respostas parciais habilitadas, o handler informa os IDs das mensagens com falha.
      - Mensagens com falha na fila de origem ficam disponíveis novamente após o tempo limite de visibilidade.
      - A política de redirecionamento da origem isola na DLQ da fila as mensagens que excedem o limite de contagem de recebimentos.
  lambda-stream-failure-recovery:
    title: Um lote de stream com falha deve ser tratado antes de retomar o avanço
    nodes:
      stream:
        label: Shard do Kinesis
      function:
        label: Lote do Lambda
      dest:
        label: Registro de falha
    steps:
      - O mapeamento invoca a função com um lote do shard; erros padrão bloqueiam o avanço do shard.
      - Novas tentativas ou idade limitadas permitem descartar o lote; um destino em caso de falha retém informações da falha.
---
Um mapeamento de origem de eventos é um recurso do Lambda que lê uma fila ou stream e invoca uma função com lotes de registros. Suas novas tentativas pertencem a esse caminho de origem. O processamento pelo menos uma vez significa que o mesmo registro pode ser processado novamente.

### Como funciona

1. Conceda ao perfil de execução permissão para ler a origem. `AWSLambdaSQSQueueExecutionRole` e `AWSLambdaKinesisExecutionRole` fornecem permissões de origem; uma fila SQS criptografada também pode exigir `kms:Decrypt`.
2. Para o SQS, mantenha a fila e a função na mesma Região, inclusive quando as contas forem diferentes. O Lambda lê mensagens para um lote; o tempo limite de visibilidade oculta as mensagens recebidas enquanto são processadas.
3. Um lote do SQS com falha normalmente torna todas as mensagens visíveis novamente após esse tempo limite. A política de redirecionamento da fila de origem move mensagens recebidas repetidamente para sua DLQ.
4. Para o Kinesis, um shard é uma parte do stream. Por padrão, o Lambda processa um lote por shard por vez; um erro bloqueia o avanço nesse shard.
5. Limite falhas de stream com `MaximumRecordAgeInSeconds` e `MaximumRetryAttempts`. Use `BisectBatchOnFunctionError` para dividir lotes com falha e isolar registros inválidos. Um destino em caso de falha do mapeamento retém informações de lotes descartados; o S3 também retém o registro completo da invocação.
6. Um lote pode ser menor que o máximo configurado quando as mensagens e seus metadados atingem o limite de payload síncrono de 6 MB.

Defina o tempo limite da função para o lote inteiro do SQS. Reduza o tamanho do lote quando o processamento de cada mensagem demorar mais; o mapeamento de origem de eventos realiza a sondagem fora do handler.

### Dicas para a prova

- Se a questão mencionar que um handler SQS atinge o tempo limite em um lote grande, pense em um lote menor, porque cada item deve caber no tempo limite da função.
- Se a questão mencionar que uma solicitação do API Gateway invoca o Lambda, pense em invocação direta, porque mapeamentos de origem de eventos sondam filas ou streams.
- Se a questão mencionar reduzir a latência do consumidor do Kinesis no Lambda, pense em fan-out aprimorado, porque uma conexão dedicada envia registros por push de cada shard.
- Se a questão mencionar que um lote do SQS contém menos registros que o configurado, pense no limite de payload de 6 MB, porque os metadados das mensagens também ocupam espaço.
- Se a questão mencionar que um registro do Kinesis trava um shard, pense em bisseção e novas tentativas ou idade limitadas, porque mais capacidade sozinha não corrige o registro inválido.
- Se a questão mencionar que um consumidor de stream para de avançar, pense em `IteratorAge`, porque ajuda a detectar um consumidor travado.
- Se a questão mencionar que um consumidor do Kinesis precisa de mais trabalho em paralelo por shard mantendo a ordem por chave, pense em `ParallelizationFactor`, porque permite até 10 lotes simultâneos por shard.

### Para lembrar

- Um iterador padrão do Kinesis no Lambda sonda cada shard a uma taxa base de uma vez por segundo.
- O tempo limite da função não deve ser maior que o tempo limite de visibilidade da fila SQS.
- Tamanho máximo do lote de mapeamento do SQS: 10.000 para padrão, 10 para FIFO (10.000 no modo provisionado). Mais de 10 registros exige uma janela de agrupamento em lote de pelo menos 1 segundo.
- Coloque a DLQ na fila de origem do SQS. Coloque configurações e destinos de falha de stream no mapeamento de origem de eventos.
- Mapeamentos de origem de eventos: SQS, Kinesis, DynamoDB Streams, Amazon MQ, MSK, streams de alterações do DocumentDB.

> **Pegadinha:** Uma DLQ da função e configurações de nova tentativa assíncrona não controlam mensagens SQS com falha. Configure a política de redirecionamento e o tempo limite de visibilidade da fila de origem.
