---
source: 08bdd97361e5
title: Partições e formatos colunares
facts:
  partition: O particionamento agrupa dados relacionados por chaves, como data; filtrar colunas de partição restringe quais locais o Athena verifica.
  keys: Escolha chaves de partição para filtros de consulta comuns; chaves em excesso podem criar conjuntos de dados fragmentados com arquivos pequenos demais.
  string: O Athena recomenda chaves de partição STRING para que a filtragem de partições possa ser enviada para o Glue Data Catalog.
  columnar: Parquet e ORC organizam os dados por coluna para que o Athena carregue apenas as colunas exigidas pela consulta.
  compression: O armazenamento colunar oferece suporte à compactação por coluna para reduzir o armazenamento e a E/S de consulta.
  pushdown: Parquet e ORC usam estatísticas de blocos de dados para ignorar blocos que não podem corresponder a um filtro, comportamento chamado de predicate pushdown.
  convert: O comando CREATE TABLE AS SELECT do Athena pode converter dados de origem em Parquet ou ORC.
  glue-convert: Trabalhos do Glue ETL podem transformar CSV ou JSON em Parquet ou ORC.
  small-files: Muitos arquivos pequenos aumentam a sobrecarga de listagem e de processamento por arquivo no Athena, inclusive para dados colunares.
  compact: Armazenar gravações em buffer ou combinar arquivos com o Glue ETL pode gerar arquivos maiores e reduzir a sobrecarga de arquivos pequenos.
  parallel: A maioria dos arquivos de texto compactados não pode ser dividida entre leitores; portanto, evite reduzir um conjunto de dados a poucos arquivos desse tipo.
  explain: EXPLAIN mostra quais valores de partição o Athena planeja verificar.
  scan-limit: O Athena não pode ler mais de um milhão de partições em uma única verificação.
  schema-on-read: Definir uma tabela externa do Athena descreve o esquema e a localização no S3 de dados existentes para consultas em tempo de leitura sem alterar esses objetos de origem.
  workgroups: Os workgroups do Athena separam cargas de trabalho, controlam o acesso das equipes, impõem configurações, rastreiam métricas de consulta e controlam custos.
  dynamodb-read-only: O conector do Athena para DynamoDB consulta tabelas do DynamoDB, mas não oferece suporte a operações de gravação, como INSERT INTO.
  sql-on-s3: O Amazon Athena executa consultas SQL padrão diretamente em dados armazenados no Amazon S3.
  gzip-text: O Athena lê arquivos compactados diretamente, como texto gzip e arquivos JSON. Ele não oferece suporte a arquivos tar.gz.
cards:
  athena-003:
    q: Como uma equipe pode fazer com que consultas SQL do Athena em um grande arquivo de logs no S3 verifiquem menos dados e sejam executadas mais rapidamente?
    a: Use Parquet ou ORC, particione com base em filtros comuns, como data, e filtre as colunas de partição. Compacte arquivos pequenos para que a listagem e a sobrecarga por arquivo não anulem os ganhos.
  athena-011:
    q: Uma tabela do Athena usa Parquet, mas milhares de arquivos minúsculos tornam as consultas lentas. O que a equipe deve mudar?
    a: Compacte os arquivos ou armazene gravações em buffer para criar arquivos maiores. O formato colunar não elimina a sobrecarga de listar e solicitar muitos arquivos.
  athena-012:
    q: Uma consulta do Athena precisa apenas de uma pequena seleção de colunas dos logs no S3. Como Parquet e ORC ajudam?
    a: Eles permitem que o Athena carregue apenas as colunas necessárias e ignore blocos que não atendem aos predicados de filtro, enquanto usa compactação por coluna.
  athena-013:
    q: Uma tabela do Athena possui partições por data, mas as consultas omitem o filtro de partição de data. O particionamento sozinho restringirá a verificação às datas desejadas?
    a: Não. Filtre as colunas de partição para selecionar os locais de partição correspondentes. Use EXPLAIN para inspecionar os valores de partição planejados.
  athena-014:
    q: Uma equipe quer que o Athena converta logs JSON em Parquet sem movê-los por um serviço de processamento separado. Qual operação SQL se adequa?
    a: CREATE TABLE AS SELECT, também chamada de CTAS, especificando a saída em Parquet. O Glue ETL é outro caminho de conversão compatível.
  athena-020:
    q: Definir uma tabela externa do Amazon Athena sobre objetos existentes do S3 carrega ou altera esses objetos de origem?
    a: Não. A tabela apenas descreve o esquema e a localização para consultas em tempo de leitura.
  athena-021:
    q: Duas equipes de análise compartilham o Amazon Athena e o setor financeiro precisa de rastreamento de custos e limites separados por equipe. O que deve ser configurado?
    a: Um workgroup por equipe, o que separa cargas de trabalho, rastreia métricas de consulta e controla custos.
  athena-023:
    q: O conector do Amazon Athena para DynamoDB pode inserir registros em uma tabela do DynamoDB?
    a: Não. Ele consulta tabelas, mas não oferece suporte a operações de gravação.
  athena-024:
    q: Qual serviço da AWS executa SQL diretamente em dados armazenados no Amazon S3?
    a: Amazon Athena.
  athena-077:
    q: Arquivos CSV no Amazon S3 estão compactados com gzip. Eles precisam ser descompactados antes que o Amazon Athena possa consultá-los?
    a: |-
      Não. O Athena lê arquivos de texto gzip diretamente, mas não arquivos tar.gz.
      Parquet ou ORC ainda leem menos dados quando uma consulta precisa apenas de algumas colunas.
diagrams:
  athena-log-conversion:
    title: Converter logs brutos para verificações seletivas
    nodes:
      raw:
        label: Logs brutos no S3
        sub: JSON ou CSV
      columnar:
        label: Dados de tabela no S3
        sub: Parquet ou ORC
    steps:
      - O CTAS lê os registros de origem por meio da tabela de origem.
      - O CTAS grava os registros selecionados no formato colunar escolhido.
---
O particionamento e o armazenamento colunar reduzem a quantidade de dados que o Athena precisa ler. Uma partição agrupa objetos por uma chave, como data. Um arquivo colunar agrupa valores por coluna para que uma consulta leia apenas os campos necessários.

### Como funciona

1. Escolha chaves de partição que correspondam a filtros comuns. Defina colunas de partição como STRING para que o Athena possa enviar a filtragem para o Glue Data Catalog.
2. Converta logs para Parquet ou ORC com CREATE TABLE AS SELECT (CTAS) ou com um trabalho de extração, transformação e carregamento (ETL) do Glue.
3. Filtre colunas de partição em SQL. Parquet e ORC também usam estatísticas de bloco para predicate pushdown, que ignora blocos que não atendem a um filtro.
4. Compacte arquivos pequenos, ou seja, combine-os em arquivos maiores, para reduzir a sobrecarga de listagem e solicitação. Inspecione os valores de partição planejados com EXPLAIN.

| Técnica | O que evita ler ou fazer |
|---|---|
| Filtragem de partição | Locais de partição não correspondentes |
| Parquet ou ORC | Colunas desnecessárias e blocos excluídos por estatísticas |
| Compactação por coluna | Armazenamento e leitura de dados extras |
| Compactação de arquivos | Trabalho repetido para muitos arquivos pequenos |

### Dicas para a prova

- Se a questão mencionar executar SQL diretamente em dados do S3, pense no Athena, pois ele consulta os dados no local.
- Se a questão mencionar alterar registros do DynamoDB pelo Athena, pense em usar outro método de gravação, pois o conector oferece suporte a consultas, mas não a gravações.
- Se a questão mencionar que consultas verificam anos de logs para um intervalo de datas, pense em filtros de partição de data, pois apenas os locais de partição correspondentes precisam ser lidos.
- Se a questão mencionar que consultas Parquet continuam lentas com muitos arquivos minúsculos, pense em compactação de arquivos, pois o armazenamento colunar ainda tem sobrecarga por arquivo.
- Se a questão mencionar converter logs JSON em Parquet com o Athena, pense em CTAS, pois ele cria uma tabela a partir do resultado da consulta no formato escolhido.
- Se a questão mencionar consultar arquivos CSV gzip no S3 sem etapa de conversão, pense no Athena nos arquivos como estão, pois ele lê essa compactação.

### Para lembrar

- Parquet e ORC oferecem suporte à compactação por coluna e ao predicate pushdown.
- Escolha chaves de partição para consultas comuns; chaves em excesso podem criar muitos arquivos pequenos.
- O Athena não pode ler mais de um milhão de partições em uma única verificação.
- A maioria dos arquivos de texto compactados não pode ser dividida entre leitores. Evite consolidar em poucos arquivos que impeçam a leitura paralela.
- Definições de tabela externa descrevem dados existentes no S3 para consultas em tempo de leitura sem alterar esses objetos de origem.
- Workgroups separam equipes, rastreiam métricas de consulta e controlam custos.
- O Athena lê arquivos gzip, mas não arquivos tar.gz.

> **Pegadinha:** O particionamento não restringe automaticamente uma consulta às datas pretendidas. Inclua condições nas colunas de partição e inspecione com EXPLAIN quando a verificação for inesperadamente ampla.
