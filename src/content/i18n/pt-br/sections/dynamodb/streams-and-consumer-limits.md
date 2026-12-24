---
source: 101c07af439c
title: Streams e limites de consumidores
facts:
  transaction-propagation: Após a conclusão de uma transação do DynamoDB, seus registros de stream propagam-se gradualmente e podem ser intercalados com registros de outras transações.
  transaction-read-snapshot: TransactGetItems pode fornecer um snapshot atômico dos itens alterados por uma transação.
  transaction-stream-guarantees: Os consumidores de stream do DynamoDB não podem assumir atomicidade ou ordenação no nível da transação para esses registros.
  stream: O DynamoDB Streams registra modificações de itens quase em tempo real por 24 horas.
  order: Um stream contém cada alteração uma única vez e ordena as alterações por item; os leitores processam shards pai antes dos shards filho.
  views: StreamViewType aceita KEYS_ONLY, NEW_IMAGE, OLD_IMAGE e NEW_AND_OLD_IMAGES para chaves, imagem posterior, imagem anterior ou ambas.
  change: Alterar StreamViewType exige desabilitar o stream atual e criar outro stream.
  retry: Os event source mappings do Lambda processam eventos pelo menos uma vez e podem repetir registros; os handlers devem ser idempotentes.
  kinesis: O Kinesis Data Streams for DynamoDB é uma opção separada de captura de alterações com retenção de até um ano e enhanced fan-out.
  cloudtrail-events: O CloudTrail entrega eventos de API do DynamoDB ao EventBridge com base em melhor esforço (best-effort).
  kcl-adapter: O DynamoDB Streams Kinesis Adapter permite que aplicações da Kinesis Client Library processem registros do DynamoDB Streams.
  cdc-choice: O DynamoDB Streams e o Kinesis Data Streams for DynamoDB são duas opções separadas de captura de alterações, e uma tabela pode ter ambos habilitados.
  cdc-consumers: Os registros do DynamoDB Streams são processados com Lambda ou com o DynamoDB Streams Kinesis Adapter; os registros capturados em um stream de dados do Kinesis também podem ir para Data Firehose, Managed Service for Apache Flink ou ETL de streaming do AWS Glue.
  keys-always: Um registro de stream do DynamoDB possui um campo Keys com a chave primária do item modificado, separado dos campos NewImage e OldImage.
  stream-reads-separate: As solicitações de leitura em um stream do DynamoDB são diferentes das solicitações de leitura em sua tabela, qualquer que seja o modo de capacidade da tabela.
  two-readers: No máximo dois processos devem ler o mesmo shard de um stream do DynamoDB ao mesmo tempo; mais leitores podem causar throttling.
cards:
  dynamodb-002:
    q: Como uma aplicação pode reagir a alterações de itens do DynamoDB e por quanto tempo os registros são mantidos?
    a: Habilite o DynamoDB Streams e conecte o Lambda. A retenção é de 24 horas. Para repetição (replay) de até um ano, escolha o Kinesis Data Streams for DynamoDB. Torne o processamento seguro para repetições.
  dynamodb-017:
    q: Um consumidor do DynamoDB precisa comparar um item antes e depois de cada alteração. Qual configuração se aplica?
    a: NEW_AND_OLD_IMAGES. KEYS_ONLY não inclui os valores do item.
  dynamodb-019:
    q: Um único registro de alteração no DynamoDB Streams significa que o Lambda o processará exatamente uma vez?
    a: Não. O Lambda pode processar um registro novamente. Use um handler idempotente para que repeti-lo não repita seu efeito de negócio.
  dynamodb-143:
    q: Uma equipe quer que o Amazon Data Firehose entregue cada alteração de item do DynamoDB a um destino sem código personalizado. Qual opção de captura de alterações ela habilita na tabela?
    a: |-
      **Kinesis Data Streams for DynamoDB**. A tabela grava alterações em um stream de dados do Kinesis, que o Firehose pode ler.
      O DynamoDB Streams é lido pelo Lambda ou pelo Kinesis Adapter, não pelo Firehose.
  dynamodb-173:
    q: Um stream do DynamoDB usa `NEW_IMAGE`. O consumidor ainda consegue encontrar a chave de um item excluído?
    a: |-
      Sim. O campo `Keys` do registro contém a chave primária.
      `NEW_IMAGE` controla apenas a imagem do item.
  dynamodb-179:
    q: Consumidores de um stream do DynamoDB estão sofrendo throttling. Mais capacidade de leitura na tabela ajuda?
    a: |-
      Não. As leituras de stream são separadas das leituras da tabela.
      Mantenha no máximo dois leitores para cada shard.
diagrams:
  dynamodb-stream-consumption:
    title: Da alteração na tabela ao handler
    nodes:
      table:
        label: Tabela do DynamoDB
      stream:
        label: Log de alterações de itens
      handler:
        label: Handler do Lambda
    steps:
      - Alterações na tabela criam registros de stream com as imagens selecionadas.
      - Um event source mapping lê os registros e invoca o Lambda; o processamento pode se repetir.
---
O DynamoDB Streams é um log de alterações de itens para reagir a inserções, atualizações e exclusões. Um consumidor lê o log. Um shard é um grupo de registros do stream.

### Como funciona

1. Habilite o stream e selecione os valores de item a capturar. Uma imagem é uma cópia de um item antes ou depois de uma alteração.
2. O DynamoDB registra cada alteração uma única vez e preserva a ordem para o mesmo item. Os leitores processam shards pai antes dos shards filho após uma divisão.
3. Um event source mapping do Lambda, a conexão que consulta o stream e invoca uma função, entrega os registros. Torne o handler idempotente, ou seja, o processamento repetido não produz efeito adicional de negócio.
4. Para replay mais longo ou leitores independentes, considere o Kinesis Data Streams for DynamoDB. O enhanced fan-out fornece taxa de transferência de leitura dedicada por consumidor.
5. Para alimentar o Data Firehose, o Managed Service for Apache Flink ou streaming do AWS Glue, habilite o Kinesis Data Streams for DynamoDB na tabela. É um caminho de captura próprio, não um leitor do DynamoDB Streams.

| StreamViewType | Valores registrados |
| --- | --- |
| `KEYS_ONLY` | Chaves do item |
| `NEW_IMAGE` | Item após a alteração |
| `OLD_IMAGE` | Item antes da alteração |
| `NEW_AND_OLD_IMAGES` | Ambas as imagens |

### Dicas para a prova

- Se a questão mencionar que um consumidor de stream precisa de uma visão atômica de uma transação, pense em leitura transacional, porque os registros do stream podem chegar separados e intercalados.

- Se a questão mencionar rotear eventos de API do DynamoDB via EventBridge, pense no CloudTrail, porque os eventos de serviço chegam ao CloudTrail com base em melhor esforço (best-effort).

- Se a questão mencionar reagir a cada modificação da tabela, pense em Streams e Lambda, porque o log captura alterações de itens.
- Se a questão mencionar comparar valores antigos e novos, pense em NEW_AND_OLD_IMAGES, porque apenas as chaves não contêm esses valores.
- Se a questão mencionar replay mais longo ou leitores independentes do stream, pense no Kinesis Data Streams for DynamoDB, porque sua retenção e fan-out são diferentes.
- Se a questão mencionar entregar alterações da tabela via Firehose, pense no Kinesis Data Streams for DynamoDB, porque o DynamoDB Streams é processado com Lambda ou Kinesis Adapter.

### Para lembrar

- DynamoDB Streams: no máximo dois leitores por shard.
- Retenção do Streams: 24 horas. Kinesis Data Streams for DynamoDB: até um ano.
- Alterar StreamViewType exige desabilitar o stream antigo e criar um novo.
- Os registros do stream carregam a chave do item em `Keys`.

> **Pegadinha:** Um registro por alteração no Streams não garante uma única execução do Lambda. O processamento do consumidor pode se repetir.
