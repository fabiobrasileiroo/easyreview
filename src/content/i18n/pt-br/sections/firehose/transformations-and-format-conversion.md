---
source: 701e1f467dcb
title: Transformações e conversão de formato
facts:
  transform-lambda: O Firehose armazena os registros de origem em buffer, invoca o Lambda de forma síncrona, recebe os registros transformados e aplica o buffering de destino antes da entrega.
  transform-limits: A transformação do Firehose suporta execução do Lambda de até 5 minutos.
  transform-size: A sugestão de tamanho de buffer para transformação do Lambda é configurável de 0,2 a 3 MB.
  transform-convert: O Firehose pode converter JSON em Parquet ou ORC antes da entrega ao S3; entradas que não sejam JSON podem ser transformadas primeiro em JSON com o Lambda.
  transform-columns: Parquet e ORC são formatos colunares que organizam os dados por colunas e reduzem o armazenamento e o trabalho de consulta em comparação com formatos baseados em linha.
  transform-schema: A conversão de formato do Firehose requer um desserializador JSON, um esquema correspondente no AWS Glue Data Catalog e um serializador Parquet ou ORC.
  transform-fields: Campos ausentes no esquema do Glue ficam ausentes na saída convertida; JSON aninhado requer definições STRUCT correspondentes.
  transform-order: A ordem de processamento do Firehose para S3 é desagregação KPL, desagregação por JSON ou delimitador, processamento do Lambda, particionamento de dados, conversão de formato e entrega ao S3.
  transform-compression: A compactação do S3 é uma configuração separada de destino do Firehose com opções de GZIP, Snappy, Zip, Hadoop-Compatible Snappy ou sem compactação.
  transform-source-backup: Para fontes compatíveis, o Firehose pode fazer backup dos registros de origem no S3 quando a transformação ou a conversão de formato estiver configurada para entrega ao S3.
  transform-athena: O Athena pode consultar dados armazenados no S3 usando SQL.
  transform-payload: Cada solicitação e resposta de transformação síncrona do Lambda no Firehose tem um limite de payload de 6 MB.
  compression-redshift: Quando os dados são carregados do S3 para o Amazon Redshift, GZIP é o único formato de compactação compatível com o Firehose.
cards:
  firehose-001:
    q: Os logs já passam pelo Firehose para o S3 e precisam de campos extras antes da entrega. Como a equipe pode manter o pipeline existente?
    a: Configure uma transformação do Lambda no stream do Firehose. O Firehose invoca a função de forma síncrona antes da entrega ao destino.
  firehose-004:
    q: Como o Firehose pode reformular registros antes da entrega ao S3 ou OpenSearch e gerar Parquet para um destino S3?
    a: Use uma transformação do Lambda para reformular os registros. Para o S3, configure separadamente a conversão de JSON para Parquet com um esquema correspondente no Glue Data Catalog.
  firehose-007:
    q: Logs de rede precisam de enriquecimento antes que um arquivo morto no S3 seja consultado pelo Athena. Qual recurso do Firehose se aplica?
    a: Use uma transformação do Lambda no Firehose antes da entrega ao S3. O Athena pode consultar os dados armazenados no S3.
  firehose-013:
    q: Registros CSV chegam ao Firehose e precisam virar Parquet no S3. Qual ordem de processamento a equipe deve usar?
    a: Transforme CSV em JSON com o Lambda primeiro e depois habilite a conversão de JSON para Parquet com um esquema correspondente no Glue. O conversor integrado espera JSON.
  firehose-015:
    q: Uma equipe precisa apenas de saída compactada no S3 pelo Firehose, sem alterar os campos dos registros. Ela precisa implantar uma transformação do Lambda?
    a: Não. Configure a compactação do S3 nas configurações de destino. A compactação é separada da transformação do Lambda.
  firehose-034:
    q: Um stream do Amazon Data Firehose entrega para o Amazon Redshift, e os arquivos intermediários no S3 devem ser compactados. Qual formato você escolhe?
    a: |-
      **GZIP**.
      Snappy e ZIP funcionam para entrega ao S3, mas não quando os arquivos seguem para o Redshift.
diagrams:
  firehose-transform-convert:
    title: Transformar conteúdo antes da conversão de formato para S3
    nodes:
      input:
        label: Entrada do Firehose
        info: A desagregação configurada separa registros combinados antes da transformação do Lambda.
      lambda:
        info: Transforma os registros e retorna o recordId original, um resultado e os dados codificados.
      convert:
        label: Saída do Firehose
        info: O particionamento configurado precede a conversão de JSON usando o esquema do Glue.
      s3:
        label: Objetos do S3
        info: O Firehose entrega os registros convertidos após o buffering de destino.
    edges:
      input>lambda: invocar
      lambda>convert: retornar
      convert>s3: entregar
    steps:
      - O Firehose invoca o Lambda com os registros de origem em buffer.
      - O Lambda retorna os registros transformados; o Firehose os particiona e converte quando configurado.
      - O Firehose entrega a saída convertida ao S3.
---
A transformação do Firehose altera o conteúdo dos registros antes da entrega. A conversão de formato transforma JSON em Parquet ou ORC para o S3. Esses formatos colunares agrupam valores por coluna para reduzir o armazenamento e o trabalho de consulta. A compactação é uma configuração separada de destino que reduz a representação armazenada.

### Como funciona

1. O Firehose separa registros agregados, ou seja, registros combinados por um produtor. Quando configurada, a desagregação da Kinesis Producer Library é executada antes da desagregação por JSON ou delimitador.
2. O Firehose armazena os registros de origem em buffer e invoca o Lambda de forma síncrona, ou seja, aguarda a resposta. O Lambda pode enriquecer registros ou transformar entrada CSV em JSON.
3. Se configurado, particione os dados em prefixos de destino do S3 e, em seguida, converta JSON para Parquet ou ORC. A conversão usa um desserializador para ler JSON, um esquema que descreve campos e tipos no Glue Data Catalog e um serializador para gravar o formato de saída.
4. O Firehose aplica o buffering de destino antes da entrega ao S3. Configure a compactação do S3 separadamente e habilite o backup dos registros de origem quando a entrada original também precisar ser mantida.

### Dicas para a prova

- Se a questão mencionar enriquecer registros em um pipeline existente do Firehose, pense em transformação do Lambda, porque o Firehose a invoca antes da entrega.
- Se a questão mencionar que a entrada CSV precisa virar Parquet, pense em Lambda para JSON seguido de conversão de formato, porque o conversor integrado lê JSON.
- Se a questão mencionar que campos de saída desapareceram após a conversão, pense em esquema do Glue, porque a saída exclui campos ausentes nesse esquema.
- Se a questão mencionar compactar a saída do S3 sem alterar campos, pense na configuração de compactação do S3, porque esse recurso não requer uma transformação do Lambda.
- Se a questão mencionar compactar dados do Firehose que vão para o Redshift, pense em GZIP, porque os outros formatos atendem apenas à entrega ao S3.

### Para lembrar

- Execução do Lambda de transformação: até 5 minutos.
- Payload de transformação síncrona: até 6 MB para cada solicitação e resposta.
- Sugestão de tamanho de buffer da transformação do Lambda: 0,2 a 3 MB.
- Ordem de conversão: Lambda, particionamento de dados, conversão de formato, entrega ao S3.
- Opções de compactação do S3 incluem GZIP, Snappy, Zip, Hadoop-Compatible Snappy e nenhuma.
- Dados que seguem para o Redshift: apenas GZIP.

> **Pegadinha:** A compactação não requer uma transformação do Lambda. Configure-a separadamente nas configurações de destino do S3.
