---
source: 39d774d84e5c
title: Tarefas de callback e escopo de pipeline
facts:
  callback-approval: Uma tarefa de callback de um fluxo de trabalho Standard pode aguardar a aprovação de uma pessoa antes de retornar seu token de tarefa.
  callback-pattern: O sufixo .waitForTaskToken aguarda um processo externo retornar o token de tarefa usando SendTaskSuccess ou SendTaskFailure.
  integration-support: O Express oferece suporte apenas ao padrão solicitação-resposta; o Standard também oferece suporte aos padrões de job e callback para as integrações que os disponibilizam.
  callback-heartbeat: SendTaskHeartbeat reinicia o temporizador de heartbeat da tarefa sem concluí-la.
  glue-orchestration: Os fluxos de trabalho do AWS Glue coordenam jobs e crawlers do Glue; o Step Functions pode orquestrar pipelines que envolvem serviços adicionais.
  swf-decider: No Amazon SWF, você escreve um programa decider que contém a lógica de coordenação, além de activity workers que consultam o SWF em busca de tarefas e executam o trabalho.
  swf-choice: A AWS recomenda considerar o Step Functions para novas aplicações e o Amazon SWF quando o Step Functions não atender ao caso; o SWF oferece controle total sobre a lógica de orquestração, mas torna o desenvolvimento mais complexo.
  swf-child: Um fluxo de trabalho pai no Amazon SWF pode iniciar execuções de fluxos de trabalho filhos, e seus resultados são registrados no histórico do pai.
  nested-sync: Uma Task do Step Functions pode iniciar outra execução do Step Functions e aguardar por ela com .sync.
cards:
  step-functions-038:
    q: Como um fluxo de trabalho Standard do Step Functions pode aguardar uma aprovação externa?
    a: Use uma tarefa de callback compatível e retorne seu token com o resultado de conclusão.
  step-functions-039:
    q: SendTaskHeartbeat finaliza uma tarefa de callback do Step Functions?
    a: Não. Ele reinicia o temporizador de heartbeat; a conclusão exige uma resposta de sucesso ou falha.
  step-functions-032:
    q: Quando um pipeline deve usar o Step Functions em vez de apenas um fluxo de trabalho do AWS Glue?
    a: Use o Step Functions quando a orquestração abranger serviços adicionais fora do AWS Glue.
  step-functions-100:
    q: Uma nova aplicação precisa de um fluxo de trabalho pai que inicie fluxos de trabalho filhos e aguarde seus resultados. Isso exige o Amazon SWF?
    a: |-
      Não. Uma Task do Step Functions pode iniciar uma execução aninhada e aguardar por ela com `.sync`.
      O Amazon SWF também tem fluxos de trabalho filhos, mas você precisa escrever e executar o decider e os workers.
---
O Step Functions pode pausar um fluxo de trabalho Standard para aguardar uma aprovação externa e pode orquestrar um pipeline que inclua serviços além do AWS Glue.

### Como funciona

1. Use uma tarefa de callback compatível em um fluxo de trabalho Standard quando o trabalho precisar aguardar um processo externo.
2. O padrão `.waitForTaskToken` aguarda esse processo retornar o token de tarefa com `SendTaskSuccess` ou `SendTaskFailure`.
3. `SendTaskHeartbeat` reinicia o temporizador de heartbeat da tarefa, mas não conclui a tarefa.
4. Os fluxos de trabalho do AWS Glue coordenam jobs e crawlers do Glue. O Step Functions pode orquestrar pipelines que envolvem serviços adicionais.
5. O Amazon SWF é a alternativa mais antiga. Você escreve um decider que contém a lógica de coordenação e workers que consultam por tarefas. O Step Functions substitui o decider por uma definição de máquina de estados.

| Necessidade | Amazon SWF | Step Functions |
|---|---|---|
| Lógica de coordenação | Programa decider escrito por você | Definição de máquina de estados |
| Fluxo dentro de fluxo | Fluxo filho | Execução aninhada com `.sync` |

### Dicas para a prova

- Se a questão mencionar que um fluxo de trabalho Standard precisa aguardar uma aprovação externa, pense em uma tarefa de callback compatível, pois o processo externo retorna seu token de tarefa.
- Se a questão perguntar se `SendTaskHeartbeat` conclui uma tarefa de callback, pense em não, pois ele apenas reinicia o temporizador de heartbeat.
- Se um pipeline incluir serviços além do Glue, pense no Step Functions, pois ele pode orquestrar trabalho envolvendo serviços adicionais.
- Se a questão mencionar um novo fluxo de trabalho, pense no Step Functions antes do Amazon SWF, pois o SWF exige um programa decider e mais trabalho de desenvolvimento.

### Para lembrar

- `.waitForTaskToken` aguarda um processo externo retornar o token.
- `SendTaskSuccess` e `SendTaskFailure` retornam o token para concluir a tarefa de callback.
- Um fluxo de trabalho do Glue coordena jobs e crawlers do Glue.
- Fluxos de trabalho filhos por si só não exigem o Amazon SWF.

> **Pegadinha:** `SendTaskHeartbeat` não conclui uma tarefa de callback. Ele reinicia o temporizador de heartbeat.
