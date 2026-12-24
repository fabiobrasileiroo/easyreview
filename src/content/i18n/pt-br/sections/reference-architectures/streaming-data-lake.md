---
source: 12d64025c712
title: Ingestão por streaming em um data lake no S3
facts:
  kds: O Kinesis Data Streams coleta e processa grandes fluxos de registros de dados em tempo real, como logs, fluxos de cliques e eventos de negócios, para leitura por aplicações consumidoras.
  firehose-source: Um fluxo do Firehose pode usar um fluxo de dados do Kinesis como origem.
  parquet: O Data Firehose pode converter entradas JSON para Apache Parquet ou Apache ORC antes de gravar no S3, usando um esquema do AWS Glue Data Catalog; formatos colunares economizam espaço e aceleram consultas.
  crawler: Um crawler do AWS Glue preenche o Glue Data Catalog criando ou atualizando tabelas para os armazenamentos de dados que rastreia.
  athena: O Athena executa SQL padrão diretamente nos dados no S3; ele é serverless, portanto você paga apenas pelas consultas executadas.
  lake-formation: O Lake Formation adiciona um modelo de permissões sobre o IAM para acesso granular aos dados do data lake no S3 e aos seus metadados no Glue Data Catalog.
  spectrum: O Redshift Spectrum consulta dados diretamente de arquivos no S3.
  quick-sources: O Quick Sight pode usar Athena, Redshift, OpenSearch Service e S3 como fontes de dados para painéis.
  kms-stream: O Kinesis Data Streams oferece suporte à criptografia do lado do servidor dos dados armazenados com chaves do AWS KMS.
  kms-athena: Ler um conjunto de dados do S3 criptografado com KMS exige a permissão kms:Decrypt além do acesso ao Athena e ao S3.
  esm-batches: Um mapeamento de origem de eventos do Lambda lê registros de fila ou fluxo e invoca uma função com um lote.
  buffer-trigger: A primeira condição de buffer de destino configurada que for atingida, tamanho ou intervalo, aciona a entrega do Firehose.
  direct-put: O Direct PUT envia registros de aplicação para o Firehose por meio de PutRecord ou PutRecordBatch.
  conversion-errors: Erros de análise na conversão de formato gravam os registros com falha em um prefixo de erro no S3; se essa gravação falhar, o Firehose tenta novamente por tempo indeterminado e bloqueia novas entregas.
  stream-retry: Para um destino S3 com origens Kinesis Data Streams ou MSK, as novas tentativas de entrega com falha são limitadas pela política de retenção do fluxo de origem.
  lifecycle: O S3 Lifecycle pode fazer a transição ou expirar objetos armazenados, com ações separadas para versões não atuais.
cards:
  reference-architectures-027:
    q: Um JSON de fluxo de cliques chega por um fluxo de dados do Kinesis e deve ser gravado no S3 em um formato que torne as consultas do Athena mais baratas e rápidas, sem escrever código. Qual arquitetura se aplica?
    a: Um fluxo do **Data Firehose** lendo o fluxo do Kinesis, com **conversão de formato de registro para Parquet** usando um esquema do Glue Data Catalog.
  reference-architectures-028:
    q: Analistas precisam executar SQL ad hoc em terabytes de arquivos de log no S3 sem carregá-los em um banco de dados nem gerenciar servidores. Qual serviço se aplica?
    a: "**Amazon Athena**: SQL padrão diretamente no S3, serverless, pago por consulta."
  reference-architectures-029:
    q: Novas partições e arquivos continuam chegando em um data lake no S3, e as tabelas do Athena devem permanecer atualizadas sem DDL manual. O que mantém o catálogo atualizado?
    a: Um **crawler do AWS Glue**, que cria e atualiza tabelas do Data Catalog para os dados que rastreia.
  reference-architectures-030:
    q: Diferentes equipes de analistas podem ver apenas certas colunas das tabelas do data lake no S3. Qual serviço gerencia esse acesso de forma centralizada?
    a: "**AWS Lake Formation**, cujas permissões adicionam acesso granular sobre o IAM para dados no S3 e tabelas do Glue Data Catalog."
  reference-architectures-031:
    q: Um data warehouse do Redshift precisa fazer junção de suas tabelas com anos de dados históricos mantidos no S3, sem carregar esses dados. Qual recurso se aplica?
    a: "**Redshift Spectrum**, que consulta arquivos no S3 diretamente."
  reference-architectures-032:
    q: Usuários de negócios precisam de painéis sobre consultas de data lake que já rodam no Athena. Qual serviço se aplica?
    a: "**Quick Sight**, com o Athena como fonte de dados."
  reference-architectures-084:
    q: Cada evento de fluxo de cliques deve acionar uma verificação de fraude em segundos, e os mesmos eventos também devem ir para o S3 para análise. Qual arquitetura se aplica?
    a: "Um **fluxo de dados do Kinesis** com dois consumidores: **Lambda** por meio de um mapeamento de origem de eventos para a verificação em tempo real, e **Data Firehose** para entrega ao S3."
  reference-architectures-085:
    q: Uma equipe planeja executar alertas por evento a partir do Data Firehose porque ele já lê o fluxo. Por que essa não é uma boa escolha?
    a: O Firehose **armazena registros em buffer** e os entrega quando o limite de tamanho ou intervalo é atingido, sendo adequado para carregar dados, não para reagir a cada evento. Use um consumidor de fluxo como o Lambda.
  reference-architectures-086:
    q: Os logs só precisam chegar ao S3 como Parquet; nada os lê em tempo real. Qual é a ingestão mais simples?
    a: Enviar registros diretamente para o **Data Firehose** com **Direct PUT** (PutRecord ou PutRecordBatch). Não é necessário um fluxo de dados do Kinesis.
  reference-architectures-087:
    q: Um data lake de streaming deve criptografar registros de eventos em repouso enquanto ficam em buffer no Amazon Kinesis Data Streams antes de chegar ao S3. Como configurar isso?
    a: Habilitar a criptografia do lado do servidor no fluxo de dados do Kinesis usando uma chave do AWS KMS.
  reference-architectures-088:
    q: Analistas com permissões no Athena e no S3 recebem acesso negado ao consultar um data lake criptografado com uma chave gerenciada pelo cliente do KMS. O que está faltando?
    a: A permissão **kms:Decrypt** na chave usada para criptografar os dados.
  reference-architectures-089:
    q: Arquivos de eventos brutos com mais de 90 dias raramente são consultados, mas devem ser mantidos com baixo custo. O que cuida disso automaticamente?
    a: Uma regra do **S3 Lifecycle** que faz a transição deles para uma classe de armazenamento mais barata ou os expira quando não forem mais necessários.
diagrams:
  streaming-data-lake:
    title: Eventos enviados por streaming para um data lake criptografado no S3 e consultados no local
    nodes:
      apps:
        label: Aplicações
        sub: eventos e logs
      kms:
        label: Chave KMS
        sub: criptografia em repouso
        info: Criptografa o fluxo e o bucket. Leitores precisam de kms:Decrypt além de acesso ao Athena e ao S3.
      kds:
        sub: fluxo em tempo real
        info: Vários consumidores podem ler os mesmos registros. A retenção limita por quanto tempo o Firehose pode tentar novamente.
      lambda:
        sub: consumidor em tempo real
        info: Um mapeamento de origem de eventos lê o fluxo e invoca a função com lotes de registros.
      fh:
        sub: para Parquet
        info: Armazena registros em buffer até atingir o limite de tamanho ou intervalo, converte JSON para Parquet com um esquema do Glue e grava no S3.
      err:
        label: Prefixo de erro
        sub: registros com falha
      s3:
        label: Data lake S3
        sub: Parquet particionado
      archive:
        label: Classe de arquivo
        sub: regra de ciclo de vida
        info: Uma regra de ciclo de vida move dados brutos antigos para uma classe de armazenamento mais barata ou os expira.
      lf:
        sub: acesso granular
        info: Concede acesso por tabela, coluna e linha a analistas em vez de permissões amplas de bucket S3.
      glue:
        info: O crawler mantém atualizadas as tabelas e partições no Data Catalog.
      athena:
        sub: SQL serverless
      quick:
        sub: painéis
      rs:
        info: Faz junção de tabelas do warehouse com dados que permanecem no S3.
    groups:
      - Região
    steps:
      - Uma chave KMS criptografa o fluxo e o bucket do data lake em repouso.
      - O Lake Formation concede aos analistas acesso granular às tabelas do catálogo em vez de permissões amplas de bucket.
      - As aplicações enviam eventos e logs para o fluxo de dados do Kinesis.
      - Uma função Lambda lê o fluxo por meio de um mapeamento de origem de eventos e reage a cada lote em segundos.
      - O Data Firehose lê o mesmo fluxo, armazena registros em buffer, converte JSON para Parquet com um esquema do Glue Data Catalog e grava no S3.
      - Um crawler do Glue mantém atualizadas as tabelas e partições do Data Catalog para o lake.
      - O Athena executa SQL nos arquivos Parquet no local, e o Quick Sight cria painéis sobre as consultas do Athena.
      - O Redshift Spectrum permite que o warehouse consulte os mesmos dados do S3 sem carregá-los.
      - Uma regra do S3 Lifecycle move dados brutos antigos para uma classe de armazenamento mais barata ou os expira.
      - Registros que falham na conversão de formato vão para um prefixo de erro no S3. Se a entrega ao S3 falhar, o Firehose tenta novamente enquanto o fluxo mantiver os registros.
---
Questões de análise descrevem eventos ou logs que chegam continuamente e precisam ser consultados a baixo custo, muitas vezes por várias equipes com diferentes níveis de acesso. A resposta é um data lake: faça streaming para o S3 em formato colunar, catalogue uma vez e consulte no local com mecanismos serverless.

### Como funciona

1. As aplicações gravam eventos em um fluxo de dados do Kinesis, que consumidores em tempo real também podem ler.
2. O Data Firehose lê o fluxo, converte JSON para Parquet com um esquema do Glue Data Catalog e grava no S3.
3. Um crawler do Glue mantém as tabelas do catálogo atualizadas; o Lake Formation controla quem pode ver quais tabelas e colunas.
4. Uma função Lambda lê o mesmo fluxo para processamento por evento, pois o Firehose armazena em buffer antes de entregar.
5. O Athena consulta os arquivos no local, o Quick Sight cria painéis sobre eles e o Redshift Spectrum faz junção dos mesmos dados com tabelas do warehouse.
6. Uma chave KMS criptografa o fluxo e o bucket; o S3 Lifecycle move dados antigos para armazenamento mais barato; registros com falha vão para um prefixo de erro.

| Necessidade | Serviço |
|---|---|
| Fluxo em tempo real com vários consumidores | Kinesis Data Streams |
| Carregar no S3 sem código e converter formatos | Data Firehose |
| Esquema e tabelas do lake | Glue Data Catalog e crawlers |
| Acesso granular a tabelas e colunas | Lake Formation |
| SQL ad hoc, pago por consulta | Athena |
| Junções do warehouse com o lake | Redshift Spectrum |
| Painéis | Quick Sight |
| Reagir a cada evento em segundos | Lambda lendo o stream |
| Apenas carregar no S3, sem leitura em tempo real | Direct PUT no Firehose, sem fluxo |
| Manter dados antigos a baixo custo | Transições do S3 Lifecycle |

### Dicas para a prova

- Se a questão mencionar carregar dados de streaming no S3 com o mínimo de código, pense em Data Firehose, pois ele armazena em buffer, converte e entrega para você.
- Se a questão mencionar consultas do Athena mais baratas e rápidas, pense em Parquet ou ORC, pois formatos colunares leem menos dados.
- Se a questão mencionar consultar o S3 com SQL e sem servidores, pense em Athena.
- Se a questão mencionar acesso em nível de coluna para analistas em um data lake, pense em Lake Formation.
- Se a questão mencionar que o warehouse deve consultar dados mantidos no S3, pense em Redshift Spectrum.
- Se a questão mencionar processar cada evento em segundos, pense em Lambda ou outro consumidor no Kinesis Data Streams, pois o Firehose armazena em buffer.

### Para lembrar

- O Firehose pode ler de um fluxo de dados do Kinesis e converter JSON para Parquet ou ORC.
- Crawlers criam e atualizam tabelas do Data Catalog.
- Athena: serverless, pago por consulta.
- Falhas de conversão de formato vão para um prefixo de erro no S3.
- Lake criptografado com KMS: leitores precisam de kms:Decrypt.

> **Pegadinha:** Carregar o lake em um banco de dados antes de os analistas poderem consultá-lo adiciona custo e atraso. O Athena e o Redshift Spectrum consultam os arquivos onde estão.
