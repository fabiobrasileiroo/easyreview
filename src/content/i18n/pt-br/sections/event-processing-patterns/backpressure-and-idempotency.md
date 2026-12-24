---
source: af386ae37039
title: Backpressure e idempotência
facts:
  pressure-visibility: O SQS oculta uma mensagem recebida durante o tempo limite de visibilidade; se ela não for excluída, poderá ser recebida novamente após esse prazo.
  pressure-idempotent: As filas padrão do SQS podem entregar uma mensagem mais de uma vez; os consumidores devem tolerar o processamento repetido sem efeitos indesejados.
  pressure-lambda-duplicates: Os mapeamentos de origem de eventos SQS do Lambda processam mensagens pelo menos uma vez, incluindo origens FIFO, portanto o código da função deve lidar com processamento duplicado.
  pressure-limit: Para um mapeamento de origem de eventos SQS sem modo provisionado, a simultaneidade máxima limita as invocações simultâneas do Lambda a partir dessa fila.
  pressure-reserved: Se uma função Lambda tiver simultaneidade reservada, esse valor deve ser pelo menos a soma dos valores de simultaneidade máxima de todos os seus mapeamentos SQS para evitar throttling.
  pressure-fifo: A ordenação FIFO do SQS se aplica dentro de um grupo de mensagens; grupos de mensagens diferentes podem ser processados de forma independente.
  pressure-dlq: O parâmetro maxReceiveCount da política de redirecionamento do SQS controla quantas vezes uma mensagem pode ser recebida antes de ser movida para uma fila de mensagens mortas.
  pressure-age: No SQS, ApproximateNumberOfMessagesVisible estima o trabalho disponível e ApproximateAgeOfOldestMessage informa a idade da mensagem não processada mais antiga, com exclusões documentadas para mensagens recebidas repetidamente em filas padrão.
  pressure-backlog: O backpressure ocorre quando um produtor do SQS envia mensagens de forma persistente mais rápido do que o consumidor do Lambda consegue processá-las.
  pressure-recover: Para aumentar a capacidade de processamento SQS do Lambda, analise o desempenho da função, o tamanho do lote, a cota de simultaneidade ou o polling provisionado na origem de eventos.
  pressure-send-dedup: O SQS FIFO evita adicionar mensagens duplicadas quando a mesma chamada SendMessage é repetida dentro do intervalo de desduplicação de 5 minutos.
  pressure-reserved-definition: A simultaneidade reservada reserva uma alocação de execução no nível da função e define seu limite máximo de simultaneidade.
  pressure-smooth-writes: Uma função Lambda com simultaneidade limitada que drena uma fila SQS para o DynamoDB consome capacidade de gravação a uma taxa constante, ao custo de um tempo maior para processar o backlog.
  pressure-autoscaling-lag: O auto scaling do DynamoDB só começa depois que a capacidade consumida permanece acima da meta por dois minutos consecutivos, e o alarme do CloudWatch pode adicionar um atraso de alguns minutos.
  pressure-on-demand: O modo sob demanda do DynamoDB não exige capacidade provisionada nem auto scaling e reduz drasticamente a chance de throttling em picos repentinos.
cards:
  event-processing-patterns-013:
    q: Uma função Lambda acionada pelo SQS sobrecarrega um banco de dados downstream durante picos de tráfego. Qual configuração da origem de eventos pode limitar o trabalho simultâneo?
    a: Defina a simultaneidade máxima no mapeamento de origem de eventos SQS sem modo provisionado. Mantenha a simultaneidade reservada da função suficiente para todos os limites configurados de mapeamentos SQS.
  event-processing-patterns-014:
    q: Uma função Lambda acionada pelo SQS conclui uma operação de pagamento, mas falha antes que a mensagem seja excluída. O FIFO sozinho pode impedir que a operação se repita?
    a: Não. Os mapeamentos SQS do Lambda podem processar uma mensagem mais de uma vez, incluindo origens FIFO. Torne o manipulador de pagamento idempotente para que uma mensagem repetida não cause efeito adicional.
  event-processing-patterns-018:
    q: O que significa processamento idempotente para um consumidor do SQS?
    a: Processar a mesma mensagem novamente não causa nenhum efeito adicional indesejado. Filas padrão e mapeamentos de origem de eventos do Lambda podem entregar trabalho duplicado.
  event-processing-patterns-038:
    q: Picos curtos de gravação causam throttling em uma tabela do DynamoDB com capacidade provisionada, e as gravações podem ser concluídas depois. Como a arquitetura pode absorver os picos sem aumentar a capacidade?
    a: |-
      Envie as gravações para uma fila do SQS e deixe uma função Lambda com simultaneidade limitada gravá-las na tabela.
      A fila retém o pico e a tabela recebe uma taxa constante. O auto scaling reage minutos depois, tarde demais para um pico curto.
  event-processing-patterns-039:
    q: Picos repentinos causam throttling em uma tabela do Amazon DynamoDB, e o chamador precisa que cada gravação seja confirmada imediatamente. Um buffer com SQS é a solução adequada?
    a: |-
      Não. Um buffer atrasa a gravação na tabela. O modo sob demanda é mais adequado, pois absorve picos repentinos sem planejamento de capacidade.
      Use o buffer quando as gravações puderem esperar.
---
O backpressure ocorre quando um produtor envia trabalho de forma consistente mais rápido do que seu consumidor consegue processá-lo. Um backlog do SQS retém o trabalho em espera enquanto um limite de simultaneidade na origem de eventos do Lambda controla o processamento simultâneo. Idempotência significa que o processamento repetido não causa nenhum efeito adicional indesejado.

### Como funciona

1. Armazene trabalho em buffer no SQS. Monitore as mensagens visíveis e a idade aproximada da mensagem não processada mais antiga para detectar um backlog crescente. Para aumentar a capacidade de processamento, analise a velocidade da função, o tamanho do lote, as cotas de simultaneidade ou o polling provisionado.
2. Para um mapeamento SQS do Lambda sem modo provisionado, defina a simultaneidade máxima para limitar as invocações simultâneas. A simultaneidade reservada é a alocação no nível da função; mantenha-a suficiente para a soma dos limites de seus mapeamentos SQS.
3. O recebimento de uma mensagem inicia seu tempo limite de visibilidade, o período em que ela fica oculta de outros recebimentos. Exclua-a após o sucesso. Mensagens não excluídas podem retornar após esse período.
4. Torne o manipulador idempotente porque o processamento pode se repetir, inclusive com filas FIFO (first in, first out).
5. Use uma política de redirecionamento para mover mensagens que falham repetidamente para uma fila de mensagens mortas para investigação.

### Dicas para a prova

- Se a questão mencionar que uma função acionada por fila sobrecarrega seu serviço downstream, pense em simultaneidade máxima no mapeamento, pois ela limita as invocações simultâneas dessa fila.
- Se a questão mencionar que mensagens repetidas não devem causar efeitos extras, pense em processamento idempotente, pois filas padrão e mapeamentos SQS do Lambda podem processar mensagens mais de uma vez.
- Se a questão mencionar que um pagamento foi concluído antes de o manipulador falhar, pense em tratamento idempotente, pois a exclusão ou confirmação do trabalho pode falhar após o efeito colateral ser concluído com sucesso.
- Se a questão mencionar que picos de gravação excedem a capacidade provisionada de uma tabela do DynamoDB e as gravações podem esperar, pense em SQS com Lambda e simultaneidade limitada, pois a fila distribui as gravações ao longo do tempo.

### Para lembrar

- A ordenação FIFO é por grupo de mensagens; grupos diferentes podem ser processados de forma independente.
- A simultaneidade reservada deve cobrir a soma dos valores de simultaneidade máxima dos mapeamentos SQS da função.
- `maxReceiveCount` controla a movimentação no SQS para uma fila de mensagens mortas.
- O auto scaling do DynamoDB precisa de dois minutos acima da meta antes de agir, portanto não absorve picos curtos.

> **Pegadinha:** A desduplicação FIFO remove envios repetidos do produtor em um intervalo de 5 minutos. Ela não faz os efeitos colaterais de um manipulador do Lambda executarem exatamente uma vez: mapeamentos SQS do Lambda podem processar uma mensagem mais de uma vez.
