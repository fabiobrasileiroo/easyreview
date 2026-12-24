---
source: d5ae5a4f0129
title: Conceitos básicos do Step Functions
facts:
  workflows: O AWS Step Functions cria fluxos de trabalho, chamados de máquinas de estado, compostos por etapas que chamam serviços da AWS para orquestrar microsserviços e automatizar processos.
cards:
  step-functions-026:
    q: Um processo de pedido chama várias funções do Lambda em sequência, com novas tentativas e um desvio em caso de falha. Qual serviço coordena esse processo?
    a: AWS Step Functions.
---
O AWS Step Functions coordena as etapas de um processo como um fluxo de trabalho visual.

### Como funciona

1. Defina um fluxo de trabalho de estados.
2. Cada estado executa uma tarefa, muitas vezes chamando outro serviço da AWS.
3. O Step Functions executa as etapas em ordem e acompanha o progresso.

### Dicas para a prova

- Se a questão mencionar orquestrar várias etapas ou serviços em um fluxo de trabalho, pense em Step Functions.

### Para lembrar

- Fluxos de trabalho são máquinas de estado compostas por estados.

> **Pegadinha:** O Step Functions orquestra etapas; o EventBridge roteia eventos e o SQS enfileira mensagens.
