---
source: 7e45c527ccc1
title: Padrões de integração de serviços
facts:
  asl-definition: Amazon States Language é uma linguagem baseada em JSON para definir máquinas de estados, seu trabalho e suas transições.
  task-work: Um Task representa uma unidade de trabalho, usando uma atividade, Lambda, um serviço suportado ou uma API HTTPS.
  request-response: Solicitação-resposta prossegue após a resposta da API e não aguarda a conclusão de um trabalho em segundo plano enviado.
  sync-job: O sufixo .sync aguarda a conclusão de um trabalho suportado, incluindo Batch, ECS, Glue, CodeBuild ou uma execução aninhada do Step Functions.
  callback-pattern: O sufixo .waitForTaskToken aguarda um processo externo retornar seu token de tarefa usando SendTaskSuccess ou SendTaskFailure.
  integration-support: O Express oferece suporte apenas a solicitação-resposta; o Standard também oferece suporte aos padrões de trabalho e retorno de chamada para integrações que os disponibilizam.
  sync-monitor: O monitoramento de .sync na mesma conta usa polling de API e eventos do EventBridge; o .sync entre contas usa apenas polling.
  sync-cancel: Quando uma tarefa .sync é abortada, o cancelamento é de melhor esforço e o trabalho externo pode continuar em execução.
  choice-state: Choice seleciona uma ramificação avaliando condições; nenhuma correspondência sem um Default causa um erro.
  wait-state: Wait atrasa a execução por uma duração ou até um carimbo de data/hora sem invocar um worker para o atraso; as esperas máximas são de um ano para Standard e cinco minutos para Express.
  parallel-state: Parallel executa ramificações separadas simultaneamente e aguarda o término de todas as ramificações antes de continuar.
  map-state: Map repete um conjunto de etapas para cada item de entrada; Inline é o modo padrão e Distributed executa fluxos de trabalho filhos.
  map-concurrency: Inline Map oferece suporte a até 40 iterações simultâneas; Distributed Map oferece suporte a até 10.000 execuções de fluxos de trabalho filhos em paralelo.
  execution-role: O perfil de execução do IAM da máquina de estados concede permissão para chamar recursos da AWS integrados.
  event-target: Uma regra do EventBridge pode ter uma máquina de estados do Step Functions como destino e iniciar um fluxo de trabalho quando o evento de outro serviço corresponder.
  exposed-key-event: O AWS Health emite AWS_RISK_CREDENTIALS_EXPOSED quando a AWS detecta uma chave de acesso do IAM exposta; a AWS documenta o roteamento desse evento para um fluxo de trabalho de remediação do Step Functions.
  batch-scheduler: O agendador do AWS Batch decide quando e onde trabalhos em lote na fila são executados.
  sns-publish-task: Um Task de solicitação-resposta do AWS Step Functions pode chamar o Publish do Amazon SNS diretamente e prossegue após a resposta da API Publish.
  service-pattern-matrix: As integrações otimizadas do Step Functions oferecem suporte a solicitação-resposta para Batch, DynamoDB, ECS, SNS, SQS, Glue e SageMaker AI; o Standard também oferece suporte à espera de trabalho para Batch, ECS, Glue e SageMaker AI, e a retornos de chamada com token de tarefa para ECS, SNS e SQS.
  iot-start: Uma regra do AWS IoT tem uma ação do Step Functions, permitindo que uma mensagem de dispositivo inicie uma execução de máquina de estados por meio de um perfil do IAM.
  sdk-integration: Um estado Task pode chamar quase qualquer API de serviço da AWS, como GetObject do Amazon S3, por meio da integração com o AWS SDK, sem nenhuma função Lambda intermediária.
cards:
  step-functions-037:
    q: Qual é o papel do AWS Batch em um fluxo de trabalho do Step Functions que envia trabalho em lote?
    a: O AWS Batch agenda trabalhos de computação na fila; o Step Functions pode coordenar o fluxo de trabalho em torno deles.
  step-functions-007:
    q: Como diferem as integrações solicitação-resposta, .sync e .waitForTaskToken do Step Functions?
    a: Solicitação-resposta aguarda a resposta da API. .sync aguarda a conclusão de um trabalho suportado. .waitForTaskToken aguarda um retorno de chamada com token. O Express suporta apenas solicitação-resposta.
  step-functions-008:
    q: Uma equipe encadeia funções Lambda e precisa de ramificação, novas tentativas e atrasos entre chamadas. Como ela deve coordenar o processo?
    a: Defina uma máquina de estados do Step Functions em Amazon States Language. Estados Task chamam as funções; Choice seleciona ramificações e Wait implementa atrasos sem um worker.
  step-functions-015:
    q: Um fluxo de trabalho do Step Functions deve processar cada item de um array e, em seguida, executar duas verificações diferentes simultaneamente. Quais estados se adequam?
    a: Map repete as etapas de processamento para cada item. Parallel executa as verificações diferentes em ramificações separadas e prossegue após todas as ramificações terminarem.
  step-functions-017:
    q: Uma definição de máquina de estados do Step Functions chama um serviço, mas a chamada é negada. Qual identidade precisa de permissão?
    a: O perfil de execução do IAM da máquina de estados. Suas políticas devem autorizar o acesso ao recurso da AWS integrado.
  step-functions-022:
    q: Uma equipe precisa coordenar a remediação de credenciais após o AWS Health relatar uma chave de acesso do IAM exposta. Como ela pode iniciar um fluxo de trabalho do Step Functions?
    a: Corresponda AWS_RISK_CREDENTIALS_EXPOSED com uma regra do EventBridge direcionada à máquina de estados de remediação. O fluxo de trabalho pode coordenar as tarefas de resposta.
  step-functions-041:
    q: Uma ramificação do AWS Step Functions precisa apenas publicar uma notificação do Amazon SNS. É necessária uma função Lambda para essa chamada de API?
    a: Não. Use um Task que chame `Publish` do SNS diretamente. Com solicitação-resposta, o próximo estado é executado após a resposta da API.
  step-functions-042:
    q: Um fluxo de trabalho do AWS Step Functions deve pausar por várias horas antes da próxima tarefa. Qual tipo de fluxo de trabalho e qual estado se adequam?
    a: Um fluxo de trabalho Standard com um estado Wait. O Standard suporta esperas de até um ano; as esperas do Express são limitadas a cinco minutos.
  step-functions-043:
    q: Um fluxo de trabalho Standard do AWS Step Functions pode usar o padrão otimizado `.sync` tanto para uma tarefa do ECS quanto para uma operação de item do DynamoDB?
    a: Não. O ECS oferece suporte à espera de trabalho `.sync`. A integração otimizada do DynamoDB oferece suporte a solicitação-resposta, sem espera de trabalho nem retornos de chamada com token de tarefa.
  step-functions-103:
    q: Mensagens que dispositivos publicam no AWS IoT Core precisam iniciar um processo de várias etapas. O que inicia o fluxo de trabalho do Step Functions sem código personalizado?
    a: Uma regra do AWS IoT com a ação do Step Functions. A regra usa um perfil do IAM para iniciar a máquina de estados.
  step-functions-104:
    q: Um fluxo de trabalho do Step Functions precisa ler um objeto pequeno do Amazon S3 antes da próxima etapa. Ele precisa de uma função Lambda para a chamada?
    a: |-
      Não. Um estado **Task** pode chamar `GetObject` por meio da integração com o AWS SDK.
      Ele cobre quase qualquer API de serviço da AWS.
diagrams:
  sfn-job-before-next-step:
    title: Aguardar o trabalho antes de continuar
    nodes:
      job:
        label: Tarefa do ECS
      next:
        label: Próxima tarefa
    edges:
      sfn>job: enviar .sync
      job>next: concluído
    steps:
      - O Step Functions inicia uma tarefa do ECS usando o padrão .sync.
      - O Step Functions aguarda a conclusão do trabalho antes de invocar a próxima tarefa.
---
As integrações de serviço do Step Functions chamam tarefas a partir de uma máquina de estados, a definição de um fluxo de trabalho. Amazon States Language (ASL) é a linguagem baseada em JSON que descreve suas etapas e transições. O padrão de integração determina o que significa conclusão: uma resposta da API, um trabalho finalizado ou um retorno de chamada externo.

### Como funciona

1. Defina o trabalho em um estado `Task`. Conceda à máquina de estados um perfil de execução do IAM, a identidade com permissões que o Step Functions usa para acessar recursos da AWS.
2. Escolha o padrão de integração abaixo. Só use um padrão de trabalho ou retorno de chamada quando a integração oferecer suporte a ele. Uma tarefa de notificação pode chamar o `Publish` do SNS diretamente e avançar após a resposta da API.
3. Direcione resultados com `Choice`, atrase com `Wait` ou coordene trabalho simultâneo com `Parallel` e `Map`. Use Standard para atrasos que duram horas: um Wait pode durar até um ano no Standard, contra cinco minutos no Express.

| Padrão | Continuar quando | Suporte ao fluxo |
|---|---|---|
| Solicitação-resposta | A API responde | Standard e Express |
| `.sync` | O trabalho suportado termina | Standard |
| `.waitForTaskToken` | Um processo externo responde usando seu token | Standard |

Integrações otimizadas oferecem suporte a diferentes padrões por serviço:

| Serviço | Solicitação-resposta | Espera de trabalho (Standard) | Retorno de chamada (Standard) |
|---|---|---|---|
| Batch | Sim | Sim | Não |
| DynamoDB | Sim | Não | Não |
| ECS | Sim | Sim | Sim |
| SNS | Sim | Não | Sim |
| SQS | Sim | Não | Sim |
| Glue | Sim | Sim | Não |
| SageMaker AI | Sim | Sim | Não |

| Estado de fluxo | Finalidade |
|---|---|
| `Choice` | Selecionar ramificação por condições; `Default` trata ausência de correspondência |
| `Wait` | Atrasar por uma duração ou até um carimbo de data/hora |
| `Parallel` | Executar ramificações diferentes e aguardar todas terminarem |
| `Map` | Repetir etapas para cada item do conjunto de dados |

### Dicas para a prova

- Se a questão mencionar agendar trabalho em lote na fila dentro de um fluxo de trabalho do Step Functions, pense em AWS Batch, porque seu agendador decide quando e onde os trabalhos são executados.
- Se a questão mencionar que um trabalho do Batch precisa terminar antes da próxima etapa, pense em `.sync` no Standard, porque o sucesso do envio significa apenas que a API aceitou o trabalho.
- Se a questão mencionar repetir etapas para cada registro, pense em Map; se mencionar executar verificações diferentes juntas, pense em Parallel, porque suas unidades de concorrência diferem.
- Se a questão mencionar chamar uma API da AWS a partir de um fluxo de trabalho com o mínimo de código, pense na integração com o AWS SDK, porque o próprio estado Task faz a chamada.
- Se a questão mencionar aguardar até um horário futuro, pense em Wait, porque ele atrasa o progresso do fluxo de trabalho sem invocar um worker.
- Se a questão mencionar coordenar a remediação de uma chave de acesso do IAM exposta, pense em uma regra do EventBridge que corresponda a `AWS_RISK_CREDENTIALS_EXPOSED` do AWS Health e tenha o Step Functions como destino, porque eventos de serviço podem iniciar um fluxo de trabalho de resposta.
- Se a questão mencionar que uma mensagem de dispositivo deve iniciar um fluxo de trabalho, pense em uma regra do AWS IoT com a ação do Step Functions, porque nenhuma função intermediária é necessária.

### Para lembrar

- Limites máximos de Wait: um ano no Standard, cinco minutos no Express.
- Inline Map é o padrão: até 40 iterações simultâneas. Distributed Map: até 10.000 execuções filhas em paralelo.
- O monitoramento de `.sync` na mesma conta usa polling e EventBridge; o monitoramento entre contas usa apenas polling.
- O cancelamento de `.sync` é de melhor esforço, portanto um fluxo de trabalho abortado pode deixar um trabalho em execução.

> **Pegadinha:** Um envio bem-sucedido de trabalho por solicitação-resposta não significa que o trabalho em segundo plano foi concluído. Escolha uma integração `.sync` suportada quando a conclusão precisar preceder a próxima etapa.
