---
source: c2e2e5b7f9f8
title: Destinos e buffering
facts:
  dynamodb-kinesis-source: Alterações em tabelas do DynamoDB podem chegar ao Firehose por meio de um fluxo de dados do Kinesis configurado como destino de streaming.
  deliver-managed: O Firehose entrega registros de streaming a um destino configurado sem um consumidor de entrega personalizado.
  deliver-options: As opções de destino do Firehose incluem S3, Redshift, OpenSearch Service, OpenSearch Serverless, Splunk, endpoints HTTP, Snowflake e tabelas Apache Iceberg. O Snowflake fecha para novos clientes em 14 de janeiro de 2027, e o suporte termina após 15 de dezembro de 2027.
  deliver-s3: Para entrega no S3, o Firehose concatena os registros em buffer em objetos sem delimitadores por padrão; uma opção de delimitador de nova linha está disponível.
  deliver-redshift: Para entrega no Redshift, o Firehose primeiro grava os registros no S3 e depois executa um comando COPY do Redshift para carregá-los.
  deliver-search: O Firehose indexa os registros em buffer no OpenSearch com solicitações em massa; a entrada deve ser composta por objetos JSON UTF-8 de linha única.
  deliver-trigger: A primeira condição de buffer configurada que for atingida no destino, tamanho ou intervalo, aciona a entrega do Firehose.
  deliver-s3-buffer: As sugestões de buffer do destino S3 variam de 1 a 128 MB, com padrão de 5 MB, e de 0 a 900 segundos, com padrão de 300 segundos.
  deliver-search-buffer: As sugestões de buffer do destino OpenSearch variam de 1 a 100 MB, com padrão de 5 MB, e de 0 a 900 segundos, com padrão de 300 segundos.
  deliver-http-buffer: As sugestões de buffer do destino de endpoint HTTP variam de 1 a 64 MB, com padrão de 5 MB, e de 0 a 900 segundos, com padrão de 60 segundos.
  deliver-latest: Quando o Kinesis Data Streams é a origem do Firehose, o Firehose inicia em LATEST e desabilita suas próprias operações de ingestão PutRecord e PutRecordBatch.
  deliver-role: A função de entrega do Firehose concede as permissões necessárias de leitura na origem e gravação no destino; sua política de confiança permite que firehose.amazonaws.com a assuma.
  deliver-logs: Filtros de assinatura do CloudWatch Logs podem encaminhar eventos de log para o Firehose.
  deliver-waf: Os logs de solicitação do AWS WAF podem ser enviados para o CloudWatch Logs, S3 ou um fluxo de entrega do Firehose.
  deliver-directput: As aplicações podem enviar registros diretamente para o Firehose usando PutRecord ou PutRecordBatch.
  deliver-api-filter: PutSubscriptionFilter cria ou atualiza uma assinatura do CloudWatch Logs para um grupo de logs e pode direcionar para um fluxo de entrega do Firehose na mesma conta.
  deliver-api-role: Criar um filtro de assinatura direcionado ao Firehose exige iam:PassRole, e a função de entrega concede ao CloudWatch Logs acesso ao fluxo de destino.
  deliver-create-event: Padrões do EventBridge podem corresponder a eventos de API do CloudWatch Logs entregues pelo CloudTrail usando source aws.logs, detail eventSource logs.amazonaws.com e eventName.
  deliver-event-target: Uma regra do EventBridge pode invocar o Lambda de forma assíncrona como seu destino.
  ingestion-cost: O Amazon Data Firehose cobra pelo volume de dados ingeridos.
  deliver-agent: O Amazon Kinesis Agent pode monitorar continuamente arquivos locais em um host e enviar novos registros para um fluxo de entrega do Firehose.
  deliver-zero-latency: Para destinos que oferecem suporte a buffer zero, definir o intervalo de buffering do Amazon Data Firehose como zero remove a espera de buffering, com a entrega levando alguns segundos.
  deliver-s3-cross-account: O Firehose pode entregar em um bucket do S3 em outra conta; a política de bucket deve permitir a função de entrega, e a política da função adiciona s3:PutObjectAcl para que o proprietário do bucket tenha acesso total aos objetos.
cards:
  firehose-025:
    q: Como o Amazon Data Firehose pode receber alterações de uma tabela do DynamoDB?
    a: Envie as alterações da tabela em streaming para o Kinesis Data Streams e configure esse fluxo como origem do Firehose.
  firehose-002:
    q: Um destino S3 do Firehose entrega cada registro de entrada imediatamente?
    a: Não. O Firehose armazena os registros em buffer até atingir a sugestão de tamanho ou intervalo. Os padrões do S3 são 5 MB e 300 segundos; o intervalo de tamanho é de 1 a 128 MB, e o de tempo é de 0 a 900 segundos.
  firehose-003:
    q: Quais destinos do Firehose estão disponíveis e como o destino Redshift carrega os dados?
    a: Os destinos incluem S3, Redshift, OpenSearch, Splunk, endpoints HTTP e tabelas Iceberg. O Snowflake fecha para novos clientes em 14 de janeiro de 2027, e o suporte termina após 15 de dezembro de 2027. Para o Redshift, o Firehose prepara os objetos no S3 e executa COPY.
  firehose-008:
    q: Uma equipe conecta o Firehose a um fluxo de dados do Kinesis que já possui registros retidos. O Firehose copiará os registros históricos?
    a: Não. O Firehose começa a ler em LATEST. Use um consumidor com uma posição inicial histórica apropriada se os registros retidos precisarem ser reproduzidos.
  firehose-009:
    q: O Firehose não consegue ler uma origem Kinesis nem gravar objetos no S3. Qual função a equipe deve inspecionar?
    a: A função de entrega do Firehose. Ela precisa de permissões de leitura na origem, permissões no destino e uma política de confiança permitindo que firehose.amazonaws.com a assuma.
  firehose-011:
    q: Uma equipe deseja entrega gerenciada de eventos do CloudWatch Logs para o S3. Qual caminho se aplica?
    a: Use um filtro de assinatura do CloudWatch Logs direcionado ao Firehose, com o S3 como destino do Firehose. O Firehose armazena os registros em buffer em objetos do S3.
  firehose-021:
    q: Novos grupos de logs do CloudWatch devem encaminhar eventos automaticamente pelo Firehose. Como a equipe pode automatizar a criação da assinatura?
    a: Corresponda o evento de API CreateLogGroup registrado pelo CloudTrail no EventBridge e invoque o Lambda. Faça a função chamar PutSubscriptionFilter para o novo grupo com o destino Firehose e a função de entrega; o chamador precisa de iam:PassRole.
  firehose-023:
    q: Como o Amazon Data Firehose cobra pela ingestão de dados?
    a: Ele cobra com base no volume de dados ingeridos.
  firehose-024:
    q: Um servidor grava logs de aplicação em arquivos locais que precisam ser enviados continuamente em streaming para o Amazon Data Firehose sem escrever código de SDK personalizado. O que você deve instalar no host?
    a: Amazon Kinesis Agent. Ele monitora arquivos locais configurados e envia novos registros diretamente para o Firehose.
  firehose-026:
    q: Uma aplicação define o intervalo de buffering do Amazon Data Firehose como zero. Isso garante que os registros cheguem ao destino instantaneamente?
    a: Não. Zero desativa a espera de buffering; a entrega ainda leva alguns segundos.
  firehose-041:
    q: Um fluxo do Amazon Data Firehose deve entregar dados a um bucket do S3 pertencente a outra conta. Quais duas políticas são necessárias?
    a: |-
      A função de entrega precisa de permissões de gravação no S3, incluindo `s3:PutObjectAcl`.
      A política de bucket, na conta proprietária do bucket, deve permitir essa função.
diagrams:
  firehose-redshift-staging:
    title: O Firehose prepara cargas do Redshift no S3
    nodes:
      fire:
        info: O Firehose armazena registros em buffer antes da entrega ao destino.
      stage:
        label: Staging no S3
        info: Os registros são armazenados como objetos do S3 antes da carga no Redshift.
      warehouse:
        info: Um comando COPY carrega os objetos preparados no S3 para o Redshift.
    edges:
      fire>stage: armazena lote
      stage>warehouse: COPY
    steps:
      - O Firehose grava os registros em buffer no S3.
      - O Firehose executa COPY para carregar esses objetos do S3 no Redshift.
---
O Amazon Data Firehose entrega registros de streaming para destinos de armazenamento e análise. Seu buffer coleta os registros antes da entrega, permitindo que as aplicações enviem dados sem precisar implementar um consumidor personalizado de entrega no destino.

### Como funciona

1. Envie registros por meio de uma origem compatível. Direct PUT significa chamadas de aplicação para o Firehose usando `PutRecord` ou `PutRecordBatch`. O CloudWatch Logs pode usar um filtro de assinatura, que encaminha eventos de log selecionados. O WAF também pode enviar logs de solicitação para o Firehose.
2. Para configurar assinaturas automaticamente em novos grupos de logs, uma regra do EventBridge pode corresponder ao evento de API `CreateLogGroup` registrado pelo CloudTrail e invocar o Lambda. A função chama `PutSubscriptionFilter` para o grupo, o destino do Firehose e a função de entrega. As permissões do chamador exigem `iam:PassRole`.

3. Forneça ao Firehose uma função de entrega do IAM, um conjunto de permissões que ele pode assumir. Sua política de confiança permite `firehose.amazonaws.com`; suas permissões cobrem leituras na origem e gravações no destino.
4. Se a origem for o Kinesis Data Streams, grave nesse fluxo de origem. O Firehose começa a ler em `LATEST`, a posição mais recente, e desabilita suas próprias chamadas de ingestão `PutRecord` e `PutRecordBatch`.
5. O Firehose realiza a entrega quando a condição de tamanho ou intervalo do buffer é atingida. Um intervalo de zero segundo remove a espera de buffering, com a entrega levando alguns segundos. O S3 recebe objetos; o OpenSearch recebe solicitações de indexação em massa. O Redshift recebe dados por meio de um bucket S3 intermediário seguido por `COPY`, o comando de banco de dados que carrega esses objetos.

| Destino | Sugestão de tamanho do buffer, padrão | Sugestão de intervalo, padrão |
|---|---|---|
| S3 | 1 a 128 MB, 5 MB | 0 a 900 segundos, 300 segundos |
| OpenSearch | 1 a 100 MB, 5 MB | 0 a 900 segundos, 300 segundos |
| Endpoint HTTP | 1 a 64 MB, 5 MB | 0 a 900 segundos, 60 segundos |

### Dicas para a prova

- Se a questão mencionar entregar alterações do DynamoDB pelo Firehose, pense em Kinesis Data Streams entre a tabela e o Firehose, pois o Firehose consegue ler esse fluxo.
- Se a questão mencionar estimar custos de ingestão do Firehose, pense em volume de dados, pois a ingestão é cobrada por volume.
- Se a questão mencionar enviar arquivos de log locais de um host em streaming para o Firehose sem código personalizado, pense no Amazon Kinesis Agent, pois ele monitora arquivos locais e envia registros para o Firehose.
- Se a questão mencionar enviar CloudWatch Logs para o S3 sem um consumidor de entrega personalizado, pense em filtro de assinatura para o Firehose, pois o Firehose gerencia a entrega em buffer.
- Se a questão mencionar que o Firehose carrega dados no Redshift, pense em S3 e depois `COPY`, pois o Firehose prepara os objetos antes de carregá-los.
- Se a questão mencionar que novos grupos de logs precisam de assinaturas automáticas do Firehose, pense em EventBridge para Lambda chamando `PutSubscriptionFilter`, pois a criação do grupo de logs pode acionar a configuração da assinatura.
- Se a questão mencionar que o histórico retido no Kinesis deve ser copiado ao conectar o Firehose, pense em um consumidor separado de reprodução, pois o Firehose começa em `LATEST`.

### Para lembrar

- Padrões do destino S3: 5 MB ou 300 segundos, o que for atingido primeiro.
- Um intervalo de zero segundo remove a espera de buffering; isso não garante entrega instantânea.
- A concatenação no S3 não adiciona delimitador por padrão. Habilite a opção de nova linha quando necessário.
- O OpenSearch espera objetos JSON UTF-8 de linha única.
- Os logs de solicitação do WAF podem usar CloudWatch Logs, S3 ou Firehose.
- O Snowflake fecha para novos clientes do Firehose em 14 de janeiro de 2027, e o suporte termina após 15 de dezembro de 2027.
- Entrega no S3 em outra conta: permissões na função de entrega mais a política de bucket.

> **Pegadinha:** O intervalo de buffering pertence ao destino selecionado. Não aplique o intervalo do destino S3 à entrega HTTP.
