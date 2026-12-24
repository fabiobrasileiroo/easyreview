---
source: cfde5d324c7e
title: Visibilidade, retenção e polling
facts:
  queue-delay-attribute: O atributo DelaySeconds da fila define o atraso inicial na entrega das mensagens.
  queue-retention-attribute: O atributo MessageRetentionPeriod define por quanto tempo o SQS retém as mensagens em uma fila.
  receive-no-selection: Uma solicitação de recebimento do SQS não pode selecionar uma mensagem específica na fila.
  visibility-hides: Receber uma mensagem do SQS a mantém na fila, mas a oculta durante o tempo limite de visibilidade.
  visibility-values: O tempo limite de visibilidade da fila do SQS tem padrão de 30 segundos e aceita de 0 a 43.200 segundos, ou 12 horas.
  visibility-redelivery: Se uma mensagem recebida do SQS não for excluída antes do vencimento do tempo limite de visibilidade, ela ficará disponível para outro recebimento.
  visibility-change: ChangeMessageVisibility altera o tempo limite de uma mensagem recebida; defini-lo como zero torna a mensagem disponível imediatamente.
  visibility-ceiling: Estender a visibilidade no SQS não redefine o máximo de 12 horas medido a partir do recebimento inicial.
  retention-values: O SQS retém mensagens por quatro dias por padrão, configurável de um minuto a quatorze dias.
  retention-expiry: O SQS exclui mensagens que permanecem na fila além do período de retenção configurado.
  delay-values: O atraso da fila oculta mensagens recém-enviadas antes do primeiro recebimento, tem padrão zero e pode ser de até quinze minutos.
  delay-retroactive: Alterar o atraso da fila afeta mensagens já enfileiradas em filas FIFO, mas não em filas padrão.
  short-poll: O short polling é o padrão; ele consulta uma amostra de servidores e retorna imediatamente mesmo que nenhuma mensagem seja encontrada.
  long-poll: O long polling consulta todos os servidores e aguarda uma mensagem disponível ou o fim do tempo de espera, reduzindo respostas vazias e falsamente vazias.
  poll-values: WaitTimeSeconds maior que zero em ReceiveMessage habilita o long polling, até vinte segundos; o atributo ReceiveMessageWaitTimeSeconds da fila tem padrão zero.
  receive-size: ReceiveMessage recupera até dez mensagens por solicitação.
  message-size: O tamanho máximo de uma mensagem do SQS é de 1.048.576 bytes, ou 1 MiB.
  queue-action-arns: As políticas do SQS podem restringir permissões de SendMessage, ReceiveMessage e DeleteMessage a ARNs de filas selecionadas.
  queue-arn-attribute: GetQueueAttributes pode retornar QueueArn para identificar a fila.
  inflight: Uma mensagem em trânsito (in-flight) no SQS foi recebida, mas ainda não foi excluída.
  inflight-standard-limit: Filas padrão permitem aproximadamente 120.000 mensagens em trânsito, dependendo do tráfego e do acúmulo.
  inflight-polling: Ao atingir o limite de mensagens em trânsito, o short polling retorna OverLimit, enquanto o long polling não retorna novas mensagens até que a contagem em trânsito diminua.
  request-billing: Cada ação da API do Amazon SQS conta como uma solicitação para cobrança, incluindo um recebimento que não retorna mensagens.
  visibility-no-guarantee: "O tempo limite de visibilidade não garante entrega única: com a entrega pelo menos uma vez (at-least-once), uma mensagem pode chegar mais de uma vez mesmo dentro do tempo limite."
  oldest-age: A métrica ApproximateAgeOfOldestMessage do CloudWatch mostra a idade da mensagem não processada mais antiga em uma fila do SQS.
cards:
  sqs-035:
    q: Um consumidor do SQS pode solicitar uma mensagem específica da fila por sua identidade?
    a: Não. Uma solicitação de recebimento não pode selecionar uma mensagem específica.
  sqs-036:
    q: Quais atributos de fila do SQS controlam o atraso inicial de entrega e o tempo de vida da mensagem?
    a: DelaySeconds controla o atraso inicial. MessageRetentionPeriod controla a retenção.
  sqs-003:
    q: Quais limites de temporizador, polling e mensagem do SQS o design de um consumidor deve considerar?
    a: A visibilidade tem padrão de 30 segundos, variando de 0 a 12 horas. A retenção tem padrão de quatro dias, variando de um minuto a quatorze dias. O atraso inicial é de no máximo quinze minutos; o long polling aguarda no máximo vinte segundos. As mensagens têm no máximo 1 MiB e um recebimento retorna até dez.
  sqs-010:
    q: Um worker do SQS ainda está processando quando sua mensagem se torna visível e outro worker a recebe. Qual configuração ele deve ajustar?
    a: Aumente o tempo limite de visibilidade ou estenda-o usando ChangeMessageVisibility durante o processamento. Exclua a mensagem após o sucesso. Alterar o atraso inicial não protege o trabalho já recebido.
  sqs-011:
    q: Uma aplicação do SQS faz muitas chamadas de recebimento com resultados vazios mesmo quando há mensagens na fila. O que ela deve habilitar?
    a: Habilite o long polling com WaitTimeSeconds positivo, até vinte segundos. Ele consulta todos os servidores e reduz respostas vazias e falsamente vazias.
  sqs-015:
    q: Um worker estende repetidamente a visibilidade de uma mensagem do SQS. Cada extensão inicia um novo limite de doze horas?
    a: Não. O máximo de doze horas é medido a partir do recebimento inicial; estender a visibilidade não o redefine.
  sqs-032:
    q: Como uma política do IAM pode restringir operações de mensagem do SQS a uma fila específica?
    a: Especifique as ações de mensagem necessárias e o ARN da fila como recurso.
  sqs-014:
    q: Uma fila padrão do SQS tem muitas mensagens recebidas e o long polling não retorna novos trabalhos sem erro OverLimit. O que a equipe deve investigar?
    a: Verifique o limite de mensagens em trânsito e a taxa de exclusão. Nesse limite, o long polling para de retornar novas mensagens sem retornar o erro OverLimit do short polling.
  sqs-041:
    q: Um worker do Amazon SQS recebe repetidamente respostas vazias de short polling. Por que o long polling pode reduzir os custos por solicitação?
    a: Ele reduz chamadas de recebimento vazias. Cada ação de API conta como uma solicitação mesmo quando um recebimento não retorna mensagens; o long polling aguarda trabalho disponível.
  sqs-042:
    q: Todos os consumidores de uma fila padrão do Amazon SQS concluem bem antes do tempo limite de visibilidade. A equipe pode então remover o tratamento de duplicatas?
    a: |-
      Não. Filas padrão entregam pelo menos uma vez, portanto uma segunda cópia pode chegar mesmo durante o tempo limite de visibilidade.
      Mantenha o processamento idempotente, para que uma repetição não cause efeito adicional.
  sqs-054:
    q: As mensagens em uma fila do Amazon SQS precisam ser processadas dentro de um limite de tempo. Qual métrica mostra que os consumidores estão ficando para trás?
    a: |-
      `ApproximateAgeOfOldestMessage`.
      Um alarme nela pode adicionar consumidores antes que o limite seja atingido.
diagrams:
  sqs-message-visibility-lifecycle:
    title: Receber oculta a mensagem até a exclusão ou o vencimento da visibilidade
    nodes:
      queue:
        label: Disponível
      work:
        label: Consumidor
      delete:
        label: Excluir mensagem
      retry:
        label: Visível novamente
    edges:
      queue>work: recebe e oculta
      work>delete: sucesso
      work>retry: tempo limite expira
    steps:
      - ReceiveMessage inicia a janela de visibilidade do processamento.
      - Após o sucesso do processamento, exclua com o receipt handle mais recente.
      - Sem exclusão, a expiração da visibilidade torna a mensagem disponível novamente.
      - Uma mensagem disponível pode ser recebida para outra tentativa.
---
O SQS separa quando uma mensagem fica disponível, por quanto tempo um consumidor pode processá-la enquanto oculta e quando ela expira. O atraso é a espera antes do primeiro recebimento. O tempo limite de visibilidade é a janela de processamento após um recebimento. A retenção é o tempo de vida da mensagem na fila.

### Como funciona

1. Um produtor envia uma mensagem. O atraso da fila oculta novas mensagens antes do primeiro recebimento.
2. O consumidor chama `ReceiveMessage`. O short polling consulta uma amostra de servidores e responde imediatamente. O long polling consulta todos os servidores e aguarda uma mensagem disponível ou o prazo de espera, reduzindo resultados vazios e falsamente vazios, em que existem mensagens, mas a resposta não contém nenhuma. Cada ação de API conta como uma solicitação, incluindo recebimentos vazios; portanto, reduzir chamadas vazias pode reduzir custos por solicitação.
3. Receber mantém a mensagem na fila, mas inicia o tempo limite de visibilidade. Processe e exclua a mensagem após o sucesso.
4. Se o processamento precisar de mais tempo, chame `ChangeMessageVisibility`. Extensões não redefinem o limite máximo medido a partir do recebimento inicial. Defina a visibilidade como 0 para liberar a mensagem imediatamente. Uma mensagem não excluída fica disponível novamente quando a visibilidade expira.
5. O SQS exclui mensagens após a expiração da retenção. Um atraso ou um tempo limite de visibilidade maior não substitui a escolha de uma retenção suficiente.

| Controle | Inicia quando | Padrão | Intervalo ou máximo |
|---|---|---|---|
| Tempo limite de visibilidade | A mensagem é recebida | 30 segundos | 0 segundos a 12 horas |
| Retenção | A mensagem entra na fila | 4 dias | 1 minuto a 14 dias |
| Atraso da fila | Mensagem enviada | 0 segundos | Até 15 minutos |
| Espera no recebimento | Solicitação aguarda | 0 segundos, short polling | Até 20 segundos |

### Dicas para a prova

- Se a questão mencionar configurar atraso inicial ou retenção, pense em `DelaySeconds` ou `MessageRetentionPeriod`, pois cada um controla uma parte diferente do tempo de vida da mensagem.
- Se a questão mencionar receber uma mensagem específica da fila, pense em redesenhar a seleção, pois o SQS não consegue selecionar uma mensagem específica no recebimento.
- Se a questão mencionar restringir operações de mensagem do SQS a uma fila, pense em permissões de ação com escopo no ARN dessa fila, pois cada ação aceita um recurso de fila.
- Se a questão mencionar dois workers repetindo trabalho enquanto um ainda está processando, pense em tempo limite de visibilidade e tratamento seguro de duplicatas, pois a janela de processamento pode ter expirado.
- Se a questão mencionar reduzir chamadas de recebimento vazias e seus custos por solicitação, pense em long polling, pois ele aguarda e consulta todos os servidores.
- Se a questão mencionar adiar uma nova mensagem, pense em atraso, pois a visibilidade só começa após o recebimento.
- Se a questão mencionar que o long polling não retorna nada enquanto há muitas mensagens em trânsito, pense no limite em trânsito e na taxa de exclusão, pois nesse limite o long polling para de retornar trabalho sem erro OverLimit.
- Se a questão mencionar que duplicatas aparecem mesmo com tempo limite de visibilidade longo o suficiente, pense em processamento idempotente, pois uma fila padrão entrega pelo menos uma vez.

### Para lembrar

- A visibilidade máxima é de 12 horas a partir do recebimento inicial, incluindo extensões.
- `WaitTimeSeconds > 0` habilita o long polling. O padrão da fila `ReceiveMessageWaitTimeSeconds` é 0.
- `ReceiveMessage` retorna até 10 mensagens. Máximo por mensagem individual: 1 MiB (1.048.576 bytes).
- Alterar o atraso da fila se aplica a mensagens FIFO já enfileiradas, mas não a mensagens padrão já enfileiradas.
- Um tempo limite de visibilidade maior torna duplicatas menos prováveis; não as elimina.

> **Pegadinha:** Receber uma mensagem não a exclui. A visibilidade a oculta temporariamente, e uma mensagem não excluída fica disponível novamente quando a visibilidade expira.
