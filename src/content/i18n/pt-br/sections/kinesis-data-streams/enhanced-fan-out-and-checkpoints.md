---
source: dded9dd006de
title: Enhanced fan-out e checkpoints
facts:
  consumer-shared: Consumidores de taxa de transferência compartilhada fazem polling com GetRecords e compartilham 2 MB por segundo de taxa de transferência de leitura por shard.
  consumer-efo: Um consumidor de enhanced fan-out recebe taxa de transferência dedicada de até 2 MB por segundo por shard, independente de outros consumidores.
  consumer-push: O enhanced fan-out envia registros via HTTP/2 com SubscribeToShard em vez de fazer polling com GetRecords.
  consumer-register: Consumidores de enhanced fan-out são registrados para um stream com RegisterStreamConsumer e assinam shards com SubscribeToShard.
  consumer-limit: Streams On-demand Standard e Provisioned suportam até 20 consumidores de enhanced fan-out registrados por stream; o On-demand Advantage suporta até 50 em Regiões suportadas.
  consumer-date: A AWS anunciou suporte para 50 consumidores de enhanced fan-out em streams On-demand Advantage em novembro de 2025.
  consumer-lease: A KCL usa uma tabela de lease do DynamoDB para rastrear qual worker processa um shard e o número de sequência do checkpoint mais recente.
  consumer-restart: Quando um processador da KCL reinicia após falha de worker, implantação ou resharding, ele retoma do último checkpoint e pode repetir processamentos já concluídos.
  consumer-checkpoint: Um checkpoint registra o progresso concluído; uma falha após um efeito colateral, mas antes do checkpoint, pode fazer esse efeito colateral ser tentado novamente.
  consumer-idempotent: Consumidores devem lidar com registros mais de uma vez sem efeitos colaterais extras indesejados; isso é processamento idempotente.
  lease-table-name: Cada aplicação KCL tem sua própria tabela de lease, nomeada com o nome da aplicação por padrão. Nomes de aplicação devem ser únicos para que duas aplicações não usem a mesma tabela.
  rebalance-restart: Processadores de registros também reiniciam do último checkpoint quando workers são adicionados ou removidos, porque os shards são redistribuídos entre os workers.
  propagation-delay: Registros chegam a um consumidor de taxa de transferência compartilhada após cerca de 200 ms em média com um consumidor e cerca de 1.000 ms com cinco. O enhanced fan-out tem média de cerca de 70 ms com um ou cinco.
  fan-out-cost: O enhanced fan-out adiciona cobrança por dados recuperados e por horas de consumidor-shard, o que leituras compartilhadas não têm.
cards:
  kinesis-data-streams-021:
    q: Um consumidor usa enhanced fan-out e reinicia após uma implantação com falha. A taxa de transferência dedicada garante efeitos colaterais exactly-once?
    a: Não. O enhanced fan-out isola a taxa de transferência de leitura. O reinício a partir do último checkpoint ainda pode repetir o processamento, então os efeitos colaterais devem ser idempotentes.
  kinesis-data-streams-006:
    q: Cinco aplicações do Kinesis Data Streams precisam da taxa total de leitura do shard sem competir entre si. Qual modelo de consumidor se adequa?
    a: Enhanced fan-out. Cada consumidor registrado obtém até 2 MB/s por shard via SubscribeToShard sobre HTTP/2. Os modos Standard e Provisioned permitem 20 consumidores; o On-demand Advantage permite 50 em Regiões suportadas.
  kinesis-data-streams-007:
    q: Como a KCL salva o progresso de processamento no Kinesis e o que acontece se um worker falhar após o processamento, mas antes do checkpoint?
    a: A KCL armazena o número de sequência do checkpoint em uma tabela de lease do DynamoDB. O substituto retoma do último checkpoint, então o processamento concluído pode se repetir. Torne os efeitos colaterais idempotentes.
  kinesis-data-streams-063:
    q: Duas aplicações KCL diferentes leem o mesmo stream de dados do Kinesis e cada uma processa apenas parte dos shards. Qual é a causa provável?
    a: Ambas usam o mesmo nome de aplicação, então compartilham uma única tabela de lease do DynamoDB e dividem os shards. Dê um nome exclusivo a cada aplicação.
  kinesis-data-streams-064:
    q: Um consumidor lê um stream de dados do Kinesis e um atraso de cerca de 200 ms é aceitável. Vale a pena usar enhanced fan-out?
    a: Não. Leituras compartilhadas atendem ao caso e evitam as cobranças extras por dados recuperados e horas de consumidor-shard. Escolha enhanced fan-out para vários consumidores ou menor atraso.
  kinesis-data-streams-065:
    q: Uma frota KCL para Kinesis Data Streams adiciona workers durante um pico, e alguns registros são processados duas vezes mesmo sem falhas. Por quê?
    a: Os shards são movidos para os novos workers, que reiniciam a partir do último checkpoint. O trabalho feito após esse checkpoint é repetido, então o processamento deve ser idempotente.
diagrams:
  kinesis-independent-consumers:
    title: Consumidores independentes mantêm progresso de leitura separado
    nodes:
      stream:
        label: Stream do Kinesis
        info: Cada consumidor de enhanced fan-out tem taxa de transferência dedicada de até 2 MB/s por shard.
      a:
        label: App KCL A
        info: Esta aplicação processa o stream de forma independente e faz checkpoint do seu progresso.
      b:
        label: App KCL B
        info: Outra aplicação pode processar os mesmos registros de forma independente.
      db:
        label: Metadados de lease
        info: Cada aplicação KCL mantém sua própria tabela de lease do DynamoDB com posse de shards e checkpoints.
    edges:
      stream>a: envio (push)
      stream>b: envio (push)
      a>db: checkpoint A
      b>db: checkpoint B
    steps:
      - O consumidor A recebe seu próprio fluxo de registros via enhanced fan-out.
      - O consumidor B recebe os mesmos registros de forma independente.
      - A aplicação A salva o progresso concluído em seus próprios metadados de lease.
      - A aplicação B salva seu próprio progresso de forma independente.
---
O enhanced fan-out dá a cada consumidor registrado sua própria taxa de transferência de leitura por shard. A Kinesis Client Library, ou KCL, coordena workers e armazena o progresso de leitura. Eles resolvem problemas distintos: o isolamento de leitura controla a capacidade, enquanto o checkpointing registra o trabalho concluído.

### Como funciona

1. Escolha leituras compartilhadas quando as aplicações puderem dividir os 2 MB/s do shard via polling com `GetRecords`, ou seja, solicitações repetidas por novos registros. Escolha enhanced fan-out quando cada aplicação precisar de taxa de transferência de leitura dedicada.
2. Registre o consumidor de enhanced fan-out com `RegisterStreamConsumer`. `SubscribeToShard` envia registros via HTTP/2 com até 2 MB/s por consumidor por shard.
3. Se usar a KCL, deixe seus workers coordenarem a posse dos shards por meio de um lease, a atribuição armazenada de um shard a um worker. A tabela de lease do DynamoDB também armazena o checkpoint de cada shard, sua posição concluída salva.
4. Conclua o efeito colateral do processamento antes de fazer o checkpoint desse progresso. Se o worker falhar entre essas operações, seu substituto inicia a partir do último checkpoint e pode repetir o efeito colateral.
5. Torne o processamento idempotente para que um registro repetido não cause efeitos extras indesejados.

| | Leituras compartilhadas | Enhanced fan-out |
|---|---|---|
| Taxa de transferência por shard | 2 MB/s para todos os consumidores | Até 2 MB/s por consumidor |
| Atraso médio | Cerca de 200 ms com um consumidor, 1.000 ms com cinco | Cerca de 70 ms |
| Custo extra | Nenhum | Dados recuperados e horas consumidor-shard |

### Dicas para a prova

- Se a questão mencionar que vários consumidores precisam do menor atraso, pense em enhanced fan-out, pois seu atraso permanece próximo de 70 ms à medida que consumidores são adicionados.
- Se a questão mencionar poucos consumidores e baixo custo, pense em leituras compartilhadas, pois o enhanced fan-out adiciona cobranças.
- Se a questão mencionar que leitores competem pela mesma taxa de transferência do shard, pense em enhanced fan-out, pois cada consumidor registrado tem capacidade independente.
- Se a questão mencionar que o processamento concluiu antes de um worker falhar, mas o checkpoint não foi feito, pense em processamento repetido após o reinício, pois a posição salva ainda aponta para trás do trabalho concluído.

### Para lembrar

- Um nome de aplicação KCL, uma tabela de lease. Duas aplicações precisam de dois nomes.
- Repetições ocorrem por falha de worker, escalonamento, resharding e implantações.
- Leituras compartilhadas: 2 MB/s no total por shard. Enhanced fan-out: até 2 MB/s por consumidor por shard.
- Standard e Provisioned: até 20 consumidores de enhanced fan-out registrados por stream.
- Novembro de 2025: a AWS anunciou até 50 para On-demand Advantage em Regiões suportadas.

> **Pegadinha:** O enhanced fan-out não torna o processamento exactly-once. Capacidade de leitura dedicada e checkpoints salvos ainda exigem efeitos colaterais seguros contra duplicidade.
