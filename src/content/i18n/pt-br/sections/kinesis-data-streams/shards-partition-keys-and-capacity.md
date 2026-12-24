---
source: 526ae7524a71
title: Shards, chaves de partição e capacidade
facts:
  shard-record: Um stream de dados do Kinesis contém shards; um registro contém uma chave de partição, um número de sequência atribuído e os bytes de dados.
  shard-hash: O Kinesis usa um hash MD5 da chave de partição para mapear registros a um intervalo de hash de shard; a mesma chave mapeia para o mesmo shard, a menos que seja substituída explicitamente.
  shard-write: Um shard suporta gravações sustentadas de até 1 MB por segundo; registros grandes intermitentes usam capacidade de rajada (burst).
  shard-read: Consumidores GetRecords compartilhados têm coletivamente 2 MB por segundo por shard e até 5 transações de leitura por segundo.
  shard-hot: Streams on-demand ainda podem sofrer throttling quando uma chave de partição excede o limite do shard; distribuir o tráfego entre chaves evita concentrá-lo em um único shard.
  shard-provisioned: O modo Provisioned exige uma contagem de shards escolhida e cobra por shard-hora.
  shard-standard: O modo On-demand Standard gerencia automaticamente a capacidade de shards para tráfego variável; as cobranças de uso dependem dos GB de dados gravados e lidos no stream.
  shard-advantage: O On-demand Advantage é uma configuração em nível de conta para streams on-demand e oferece suporte ao aquecimento proativo da capacidade de gravação.
  shard-initial: Novos streams on-demand começam com taxa de transferência de 4 MB por segundo para gravação e 8 MB por segundo para leitura.
  shard-spike: O modo on-demand acomoda até o dobro do pico de gravação dos 30 dias anteriores; aumentos acima do dobro desse pico em menos de 15 minutos podem sofrer throttling.
  shard-record-limit: O tamanho máximo padrão de registro é de 1 MiB; a configuração do stream pode ser aumentada para até 10 MiB nas Regiões com suporte.
  shard-record-config: UpdateMaxRecordSize aceita valores de MaxRecordSizeInKiB de 1024 a 10240 KiB, o equivalente a 1 a 10 MiB.
  shard-large-date: A AWS anunciou suporte a tamanhos de registro de até 10 MiB em outubro de 2025.
  shard-encryption: O Kinesis Data Streams oferece suporte à criptografia do lado do servidor dos dados armazenados com chaves do AWS KMS.
  shard-tls: Os clientes da API do Kinesis devem oferecer suporte ao TLS 1.2; a AWS recomenda o TLS 1.3 para conexões.
  shard-compatibility: Aumentar o tamanho máximo de registro do Kinesis exige verificar os limites downstream; o Firehose oferece suporte à entrega de registros grandes no S3, mas não ao particionamento dinâmico nem à entrega para HTTP, Snowflake ou Redshift.
  shard-record-rate: Um shard suporta gravações de até 1000 registros de serviço do Kinesis por segundo.
  shard-resharding: O resharding divide ou mescla shards para alterar a capacidade do stream provisionado.
  real-time: O Amazon Kinesis Data Streams coleta e processa grandes fluxos de registros de dados em tempo real.
  kinesis-agent: O Kinesis Agent é uma aplicação Java para servidores Linux que monitora arquivos de log e envia novas linhas para um stream de dados do Kinesis.
  reshard-update: UpdateShardCount altera o número de shards em um stream.
  reshard-direction: Dividir um shard aumenta a capacidade do stream, enquanto mesclar shards a reduz.
  producer-retry-duplicates: Uma nova tentativa do produtor do Kinesis após uma confirmação incerta pode criar registros duplicados.
  producer-dedup-key: Uma chave da aplicação em cada registro pode identificar duplicatas criadas por novas tentativas do produtor do Kinesis.
  producer-ordered-writes: Para obter números de sequência estritamente crescentes do mesmo cliente e da mesma chave de partição, um produtor do Kinesis pode usar PutRecord com o número de sequência do registro anterior em SequenceNumberForOrdering.
  producer-shard-order: Os números de sequência do Kinesis Data Streams são ordenados dentro de um shard, não entre shards.
  consumer-producer-retry: Uma nova tentativa do produtor após uma confirmação incerta pode armazenar cargas úteis duplicadas com números de sequência diferentes; uma chave em nível de aplicação pode identificar duplicatas.
  producer-reduce-throughput: Quando PutRecords excede a taxa de transferência disponível, a AWS recomenda enviar solicitações menores ou reduzir sua frequência.
  client-side-encryption: Com a criptografia do lado do cliente, a aplicação produtora criptografa os dados antes de gravá-los em um stream de dados do Kinesis, e o consumidor os descriptografa; a criptografia do lado do servidor não exige trabalho criptográfico em nenhum dos dois.
cards:
  kinesis-data-streams-039:
    q: Como um produtor do Kinesis Data Streams pode reduzir a pressão quando PutRecords excede a taxa de transferência disponível?
    a: Reduza o tamanho ou a frequência das solicitações.
  kinesis-data-streams-001:
    q: Qual capacidade sustentada de gravação e de leitura compartilhada um shard do Kinesis Data Streams fornece?
    a: "Gravações: 1 MB/s ou 1000 registros/s. Leituras compartilhadas: 2 MB/s com até 5 chamadas GetRecords/s. O suporte a rajadas (burst) para registros grandes não aumenta a taxa sustentada."
  kinesis-data-streams-003:
    q: Um stream do Kinesis Data Streams aplica throttling nas gravações enquanto a maioria dos shards está ociosa. O que a equipe deve investigar?
    a: Uma chave de partição quente pode sobrecarregar um único shard. Distribua os registros entre mais chaves; a capacidade on-demand ou shards extras não eliminam o gargalo de uma única chave.
  kinesis-data-streams-005:
    q: Como diferem os modos de capacidade Provisioned e On-demand Standard do Kinesis Data Streams?
    a: O modo Provisioned exige escolher e gerenciar a capacidade de shards e cobra por shard-hora. O On-demand Standard gerencia os shards automaticamente e cobra por GB gravado e lido.
  kinesis-data-streams-009:
    q: Uma aplicação do Kinesis precisa de registros ocasionais de 4 MiB. A configuração padrão do stream é suficiente e habilitar registros grandes aumenta a taxa de transferência sustentada do shard?
    a: Aumente a configuração de tamanho máximo de registro do padrão de 1 MiB para até 10 MiB nas Regiões com suporte. Registros grandes usam capacidade de rajada (burst); os limites sustentados do shard permanecem inalterados. Verifique a compatibilidade downstream.
  kinesis-data-streams-010:
    q: Um stream on-demand do Kinesis recebe mais do que o dobro do seu pico recente em 15 minutos e sofre throttling. O escalonamento on-demand pode eliminar esse caso?
    a: Não. O modo on-demand acomoda até o dobro do pico dos 30 dias anteriores; aumentos mais rápidos podem sofrer throttling e exigir novas tentativas.
  kinesis-data-streams-011:
    q: Uma empresa precisa coletar novas linhas de log de servidores Linux para processamento de streams em tempo real. Qual opção do Amazon Kinesis se encaixa?
    a: Use o Kinesis Agent para enviar novas linhas de log ao Amazon Kinesis Data Streams para processamento em tempo real.
  kinesis-data-streams-023:
    q: Como uma equipe pode criptografar dados armazenados no Amazon Kinesis Data Streams?
    a: Habilite a criptografia do lado do servidor com uma chave do AWS KMS.
  kinesis-data-streams-025:
    q: Quais versões do TLS um cliente deve usar para se conectar à API do Kinesis Data Streams?
    a: Os clientes devem oferecer suporte ao TLS 1.2; a AWS recomenda o TLS 1.3.
  kinesis-data-streams-028:
    q: Como uma equipe pode ajustar a capacidade de shards provisionada do Kinesis Data Streams?
    a: Use UpdateShardCount ou divida e mescle shards. Dividir aumenta a capacidade; mesclar a reduz.
  kinesis-data-streams-029:
    q: Um produtor do Kinesis Data Streams faz nova tentativa após um timeout. Como sua aplicação pode reconhecer registros duplicados?
    a: Inclua uma chave da aplicação em cada registro e use-a para identificar duplicatas.
  kinesis-data-streams-030:
    q: Como um produtor do Kinesis Data Streams pode garantir números de sequência crescentes para registros com a mesma chave de partição?
    a: Grave em série em um único shard com PutRecord e defina SequenceNumberForOrdering com o número de sequência do registro anterior. Números de sequência não estabelecem ordem entre shards.
diagrams:
  kinesis-partition-routing:
    title: Chaves de partição distribuem registros entre shards
    nodes:
      producer:
        label: Produtor
        info: Cada registro carrega uma chave de partição. Seu hash MD5 o mapeia para um shard.
      a:
        info: Registros cuja chave tem hash nesse intervalo usam este shard e sua capacidade.
      b:
        info: Um intervalo de hash diferente pode usar outro shard. Não há ordenação entre shards.
    edges:
      producer>a: intervalo de hash A
      producer>b: intervalo de hash B
    steps:
      - O hash da chave de partição seleciona o shard A quando cai nesse intervalo.
      - Um hash em outro intervalo seleciona o shard B; uma chave quente permanece no seu shard mapeado.
---
A capacidade de shards do Kinesis Data Streams baseia-se em streams em tempo real. Um shard é uma via ordenada de registros com capacidade própria. A chave de partição é o valor de agrupamento do produtor que normalmente decide qual via recebe um registro.

### Como funciona

1. Um produtor envia os bytes do registro com uma chave de partição. O Kinesis calcula o hash dessa chave usando MD5, uma função que a mapeia para um número, e escolhe o shard cujo intervalo de hash a contém.
2. Distribua o tráfego entre chaves. Uma chave quente (hot key), ou seja, uma chave com tráfego excessivo, pode causar throttling em seu shard mesmo enquanto outros shards têm espaço livre.
3. Escolha o gerenciamento de capacidade. O modo Provisioned exige uma contagem de shards e cobra por shard-hora; o modo on-demand gerencia shards automaticamente e cobra por GB gravado e lido. O modo on-demand ainda pode sofrer throttling em uma chave quente ou em um aumento repentino além de seu envelope de escalonamento.
4. Escolha um tamanho máximo de registro que os consumidores downstream consigam processar. Proteja os dados armazenados com criptografia do lado do servidor do KMS e as conexões da API com Transport Layer Security, ou TLS, que criptografa os dados em trânsito.

| Modo | Responsabilidade pela capacidade | Dica |
|---|---|---|
| Provisioned | Escolher a quantidade de shards; dividir ou mesclar shards | Gerenciar explicitamente uma capacidade conhecida |
| On-demand Standard | O Kinesis gerencia os shards | Tráfego variável e imprevisível |
| On-demand Advantage | Configuração no nível da conta para streams sob demanda | Aquecer proativamente a capacidade de gravação |

### Dicas para a prova

- Se a questão mencionar que PutRecords excede a taxa de transferência disponível, pense em solicitações menores ou menos frequentes, pois reduzem a pressão de gravação.
- Se a questão mencionar ajustar a capacidade de um stream provisionado, pense em UpdateShardCount ou em divisões e mesclagens de shards, pois a contagem de shards controla a capacidade.
- Se a questão mencionar que um produtor tenta novamente após um timeout, pense em registros duplicados e em uma chave da aplicação, pois a primeira gravação pode ter tido sucesso com um número de sequência diferente.
- Se a questão mencionar manter números de sequência crescentes de um mesmo cliente para a mesma chave de partição, pense em `PutRecord` com `SequenceNumberForOrdering` definido como o número de sequência anterior, pois isso garante a ordenação dessas gravações.
- Se a questão mencionar que a maioria dos shards está ociosa, mas há throttling nas gravações, pense em chave de partição quente, pois a mesma chave mapeia para um único shard.
- Se a questão mencionar tráfego imprevisível sem gerenciamento de shards, pense em On-demand Standard, pois ele gerencia a capacidade automaticamente.

### Para lembrar

- O uso on-demand é medido pelos dados gravados e lidos; a capacidade provisionada é cobrada por shard-hora.
- Gravações sustentadas por shard: 1 MB/s ou 1.000 registros de serviço/s. Leituras compartilhadas: 2 MB/s e 5 chamadas `GetRecords`/s.
- Novo stream on-demand: 4 MB/s de gravação e 8 MB/s de leitura.
- O modo on-demand suporta o dobro do pico dos 30 dias anteriores; exceder isso em 15 minutos pode causar throttling.
- Outubro de 2025: a AWS introduziu registros de até 10 MiB. O máximo padrão continua sendo 1 MiB; `UpdateMaxRecordSize` aceita de 1024 a 10240 KiB.
- Registros grandes usam capacidade intermitente de rajada (burst). Verifique o suporte por Região e os limites downstream, incluindo restrições de destino do Firehose.
- Conexões da API exigem TLS 1.2; a AWS recomenda TLS 1.3.
- Criptografia do lado do servidor: nenhuma alteração no produtor. Criptografia do lado do cliente: código no produtor e no consumidor.

> **Pegadinha:** Permitir um registro maior não cria uma taxa sustentada de gravação mais alta por shard. Separe a configuração de tamanho por registro da capacidade sustentada.
