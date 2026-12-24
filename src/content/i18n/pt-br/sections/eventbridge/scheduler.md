---
source: 361bac8a7296
title: Scheduler
facts:
  schedule-precision: O Scheduler invoca destinos com precisão de 60 segundos quando nenhuma janela de tempo flexível está configurada.
  dst-skip: Uma invocação cron em um horário local inexistente durante a transição de avanço para o horário de verão é ignorada.
  dst-once: Uma invocação cron em um horário local repetido durante a transição de retorno do horário de verão é executada apenas uma vez, na segunda ocorrência após a mudança.
  schedule-types: O Scheduler oferece suporte a agendamentos recorrentes do tipo rate e cron, além de agendamentos únicos do tipo at.
  schedule-zones: Agendamentos cron e únicos podem usar um fuso horário IANA.
  rate-start: Um agendamento rate sem StartDate começa a invocar seu destino imediatamente.
  cron-fields: "Expressões cron do Scheduler têm seis campos: minutos, horas, dia do mês, mês, dia da semana e ano."
  rate-day: Um dia em um agendamento rate tem duração de 24 horas mesmo durante mudanças de horário de verão.
  window: Uma janela de tempo flexível distribui a invocação do destino dentro da janela configurada; escolha OFF para desativá-la.
  execution-role: O Scheduler assume um perfil de execução que confia em scheduler.amazonaws.com para chamar o destino.
  schedule-retries: A política de novas tentativas do Scheduler aceita idade do evento de 60 a 86400 segundos e de 0 a 185 novas tentativas; as tentativas param quando qualquer um dos limites é atingido.
  schedule-dlq: O Scheduler oferece suporte a uma SQS DLQ padrão, e seu perfil de execução precisa da permissão sqs:SendMessage para entregar invocações com falha nela.
  scheduled-lambda: Um evento agendado do EventBridge pode invocar uma função Lambda em um agendamento cron.
  legacy-rules: Regras agendadas são um recurso legado limitado ao barramento padrão, usam UTC e têm precisão mínima de um minuto; a AWS recomenda o Scheduler para invocações agendadas de destinos.
  snapshot-target: Uma regra do EventBridge pode ter a API EBS CreateSnapshot como destino direto.
  scheduler-input: Um agendamento do EventBridge Scheduler define seu destino, um perfil de execução e uma entrada opcional entregue ao destino, como um payload JSON para uma função Lambda.
  metric-alarm-threshold: Um alarme de métrica do CloudWatch avalia dados de métricas em relação a um limite configurado.
  metric-query: A API GetMetricData do CloudWatch recupera dados de métricas programaticamente.
  legacy-rate: Regras agendadas do EventBridge oferecem suporte a expressões rate para invocações recorrentes com intervalo mínimo de um minuto.
  scheduler-lambda-recurring: O EventBridge Scheduler pode invocar uma função Lambda em um agendamento recorrente rate ou cron.
  lambda-console-schedule: O fluxo Add trigger do console do Lambda pode criar um agendamento do EventBridge Scheduler para uma função.
  rds-snapshot-api: A API CreateDBSnapshot do RDS cria um snapshot de instância de banco de dados.
  schedule-groups: Um schedule group organiza agendamentos do EventBridge Scheduler, armazena as tags para eles e exclui todos os seus agendamentos quando é excluído.
  group-fixed: Um agendamento entra em um grupo apenas quando é criado; ele não pode ser movido para outro grupo depois.
  universal-target: Um universal target permite que um agendamento chame diretamente uma operação de API de vários serviços da AWS. O ARN do destino indica o serviço e a operação, Input contém os parâmetros da solicitação e o perfil de execução deve permitir a chamada.
cards:
  eventbridge-058:
    q: Qual é a menor taxa recorrente suportada por uma regra agendada do Amazon EventBridge?
    a: Um minuto. Regras agendadas são um recurso legado.
  eventbridge-037:
    q: Desativar a janela de tempo flexível do EventBridge Scheduler garante invocação em um segundo exato?
    a: Não. O Scheduler ainda invoca com precisão de 60 segundos.
  eventbridge-034:
    q: Um horário cron do EventBridge Scheduler ocorre duas vezes quando os relógios são atrasados. Quantas invocações agendadas ocorrem para esse horário local?
    a: Uma. Um horário repetido no fim do horário de verão é executado apenas uma vez; um horário inexistente no início do horário de verão é ignorado.
  eventbridge-013:
    q: Qual recurso do EventBridge oferece suporte a agendamentos únicos, fusos horários locais e janelas de entrega flexíveis?
    a: EventBridge Scheduler. Use `at` para execução única, `cron` para agendamentos baseados em calendário e `rate` para intervalos regulares.
  eventbridge-033:
    q: Uma equipe precisa de uma tarefa diária do EventBridge em um horário local específico durante mudanças de horário de verão. Qual agendamento deve escolher?
    a: Use o Scheduler com uma expressão cron e o fuso horário IANA necessário. Um dia rate tem sempre 24 horas e pode se deslocar em relação ao horário local.
  eventbridge-035:
    q: Uma equipe precisa reter falhas do EventBridge Scheduler após novas tentativas. Quais configurações e permissões são necessárias?
    a: Configure uma SQS DLQ padrão e conceda ao perfil de execução do Scheduler a permissão `sqs:SendMessage`. O perfil também deve autorizar a invocação do destino.
  eventbridge-036:
    q: Uma regra agendada existente do EventBridge precisa criar snapshots EBS sem uma função Lambda. Qual destino está disponível?
    a: Use o destino integrado `CreateSnapshot` do EBS. Regras agendadas usam o barramento padrão e UTC; a AWS recomenda o Scheduler para novas invocações agendadas.
  eventbridge-053:
    q: Uma função Lambda invocada pelo Amazon EventBridge Scheduler precisa de um ID de cliente em cada execução. Como o agendamento pode enviá-lo?
    a: Defina a entrada do destino do agendamento; o Scheduler entrega esse payload à função.
  eventbridge-057:
    q: Como uma regra agendada do EventBridge pode executar uma consulta de métricas do Lambda e o que avalia diretamente um limite de métrica?
    a: Defina a função Lambda como destino agendado e consulte o CloudWatch com GetMetricData. Um alarme de métrica do CloudWatch avalia um limite.
  eventbridge-061:
    q: Como um agendamento do EventBridge Scheduler pode invocar uma função Lambda repetidamente?
    a: Defina a função como destino e escolha uma expressão recorrente cron ou rate.
  eventbridge-080:
    q: Uma aplicação cria muitos agendamentos do Amazon EventBridge Scheduler por ambiente. Como uma equipe pode aplicar tags a eles e removê-los juntos quando o ambiente terminar?
    a: |-
      Crie os agendamentos em um schedule group por ambiente.
      As tags ficam no grupo, não nos agendamentos individuais, e excluir o grupo exclui seus agendamentos.
  eventbridge-081:
    q: Agendamentos do EventBridge Scheduler foram criados no schedule group padrão. Eles podem ser movidos para um novo grupo?
    a: |-
      Não. O grupo é escolhido quando o agendamento é criado.
      Crie os agendamentos novamente no novo grupo.
  eventbridge-099:
    q: O EventBridge Scheduler precisa chamar uma operação de API da AWS todas as noites. É necessária uma função Lambda para fazer a chamada?
    a: |-
      Não, quando um universal target oferece suporte à operação.
      Informe o ARN do destino com o serviço e a operação, os parâmetros da solicitação em `Input` e um perfil de execução que permita a chamada.
---
O EventBridge Scheduler invoca um destino em um horário escolhido ou em um agendamento recorrente. Ele oferece suporte a fusos horários locais e janelas de entrega flexíveis, permitindo que uma tarefa siga um calendário ou seja executada dentro de um intervalo aceitável.

### Como funciona

1. Escolha a expressão de agendamento, texto que descreve quando a tarefa é executada.

   | Expressão | Uso | Tempo |
   | --- | --- | --- |
   | `rate` | Intervalos regulares | Sem `StartDate`, inicia imediatamente |
   | `cron` | Recorrência por calendário | Seis campos: minutos, horas, dia do mês, mês, dia da semana, ano |
   | `at` | Invocação única | Executa na data e hora especificadas |

2. Para cron ou execução única, escolha um fuso horário IANA, um conjunto nomeado de regras de horário local.
3. Defina a janela de tempo flexível como `OFF` ou escolha uma janela dentro da qual a invocação pode ocorrer.
4. Forneça um perfil de execução, um perfil do IAM assumido por `scheduler.amazonaws.com`, com permissão para chamar o destino.
5. Configure idade de novas tentativas, contagem de novas tentativas e uma SQS DLQ padrão para invocações com falha. Conceda ao perfil de execução permissão para enviar mensagens à DLQ.
6. Escolha o schedule group ao criar o agendamento. Grupos organizam, aplicam tags e excluem agendamentos em conjunto.

Regras agendadas legadas usam o barramento de eventos padrão, UTC e precisão mínima de um minuto. A AWS recomenda o Scheduler para invocações agendadas. Uma regra existente pode ter como destino direto a API `CreateSnapshot` do EBS sem uma função Lambda intermediária.

### Dicas para a prova

- Se a questão mencionar executar uma operação de API do RDS em um agendamento, pense em um destino do Scheduler que invoca uma função Lambda usando um AWS SDK, pois a função pode chamar a API do RDS.
- Se a questão mencionar invocar repetidamente uma função Lambda em um cronograma, pense em EventBridge Scheduler com uma expressão cron ou rate, pois ele oferece suporte a destinos Lambda recorrentes.
- Se a questão mencionar criar um agendamento ao configurar uma função Lambda, pense em Add trigger no console do Lambda, pois ele pode criar um agendamento do EventBridge Scheduler.
- Se a questão mencionar executar uma regra agendada existente do EventBridge a cada minuto, pense em uma expressão rate, pois um minuto é seu intervalo mínimo.
- Se a questão mencionar avaliar um limite de métrica, pense em um alarme do CloudWatch, pois uma regra agendada invoca seu destino em um agendamento e não avalia o limite por conta própria.
- Se a questão mencionar executar uma vez em um fuso horário nomeado, pense em Scheduler com `at`, pois há suporte para agendamento único e fusos horários.
- Se a questão mencionar manter o mesmo horário diário local, pense em cron com o fuso horário local, pois um dia rate tem sempre 24 horas.
- Se a questão mencionar distribuir tarefas dentro de um intervalo aceitável, pense em uma janela de tempo flexível, pois o Scheduler pode distribuir as invocações dentro dela.
- Se a questão mencionar reter invocações agendadas com falha, pense em uma SQS DLQ padrão mais permissões no perfil de execução, pois o Scheduler precisa entregar a falha lá.
- Se a questão mencionar chamar uma API da AWS em um agendamento com o mínimo de código, pense em um universal target, pois o próprio Scheduler faz a chamada.

### Para lembrar

- Tipos: `rate`, `cron` e `at`.
- Configuração de novas tentativas: idade do evento de 60 a 86400 segundos e de 0 a 185 novas tentativas; o primeiro limite atingido interrompe as tentativas.
- Um dia rate tem 24 horas, incluindo transições de horário de verão.
- Um agendamento pode passar um payload de entrada para seu destino.
- Schedule groups armazenam as tags. Excluir um grupo exclui seus agendamentos, e um agendamento não pode mudar de grupo.

> **Pegadinha:** Um dia rate tem sempre 24 horas, portanto pode se deslocar em relação ao horário local quando o horário de verão muda.
