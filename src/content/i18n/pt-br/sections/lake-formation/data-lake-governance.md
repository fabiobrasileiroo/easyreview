---
source: 5a58ce127c69
title: Governança de data lake
facts:
  what: O AWS Lake Formation governa, protege e compartilha dados de forma centralizada para análise e ML, com controle de acesso granular para dados de data lake no Amazon S3 e seus metadados no AWS Glue Data Catalog.
  permissions: O Lake Formation possui seu próprio modelo de permissões que complementa o IAM e concede acesso granular com uma simples concessão ou revogação, inclusive para fontes externas como Amazon Redshift e Amazon DynamoDB.
  cross-account: O Lake Formation compartilha recursos do Data Catalog com outras contas da AWS, organizações ou entidades principais do IAM em outra conta usando o AWS RAM, com acesso granular tanto aos metadados quanto aos dados subjacentes.
  athena-data-access: Usuários do Athena que consultam dados registrados no Lake Formation precisam da permissão do IAM para lakeformation:GetDataAccess e de permissões do Lake Formation nos recursos consultados.
  no-charge: As permissões do Lake Formation e o compartilhamento entre contas não têm custo; aplicam-se as tarifas padrão para serviços integrados, como Amazon S3 e AWS Glue Data Catalog.
  governed-ended: O suporte a governed tables do Lake Formation foi encerrado em 31 de dezembro de 2024. A AWS indica Apache Iceberg, Apache Hudi e Delta Lake como alternativas para transações ACID.
cards:
  lake-formation-001:
    q: Uma empresa precisa permitir que sua equipe de ML leia apenas determinadas colunas das tabelas de clientes em um data lake no S3. Qual serviço da AWS é adequado?
    a: AWS Lake Formation, que concede permissões granulares (em nível de tabela e coluna) nos dados do data lake.
  lake-formation-002:
    q: Qual serviço governa de forma centralizada quem pode acessar dados catalogados no AWS Glue Data Catalog?
    a: AWS Lake Formation.
  lake-formation-003:
    q: O Lake Formation substitui o IAM?
    a: Não. Seu modelo de permissões complementa o IAM com acesso granular aos dados.
  lake-formation-004:
    q: Qual serviço da AWS governa e controla de forma centralizada o acesso a dados em um data lake do Amazon S3 para análise e machine learning?
    a: O AWS Lake Formation oferece governança centralizada e controle de acesso granular para dados de data lake.
  lake-formation-005:
    q: Como o AWS Lake Formation pode compartilhar tabelas do AWS Glue Data Catalog e os dados subjacentes do Amazon S3 com outra conta da AWS mantendo o controle de acesso granular?
    a: Use o AWS Lake Formation com o AWS RAM para compartilhar recursos do Data Catalog entre contas ou organizações com permissões granulares.
  lake-formation-068:
    q: O AWS Lake Formation cobra por cada concessão de permissão ou tabela compartilhada?
    a: Não. As permissões e o compartilhamento entre contas são gratuitos. Serviços integrados, como Amazon S3 e AWS Glue Data Catalog, são cobrados conforme suas próprias tarifas.
---
O AWS Lake Formation é a camada de governança de um data lake: ele decide quem pode ver quais bancos de dados, tabelas e colunas no S3 e no Glue Data Catalog, e compartilha dados com segurança para análise e ML.

### Como funciona

1. Registre locais do S3 e catalogue tabelas no AWS Glue Data Catalog.
2. Conceda ou revogue permissões do Lake Formation em bancos de dados, tabelas e colunas.
3. Os serviços de análise e ML leem apenas o que cada entidade principal tem permissão para ver.

Usuários do Athena que consultam dados registrados também precisam da ação do IAM `lakeformation:GetDataAccess`, além das concessões do Lake Formation.

### Dicas para a prova

- Se a questão mencionar controle de acesso granular e centralizado para um data lake usado em ML, pense em AWS Lake Formation.
- Se a questão mencionar que um usuário do Athena tem concessões do Lake Formation, mas não consegue consultar os dados registrados, verifique a permissão do IAM para `lakeformation:GetDataAccess`, pois ambas as permissões são necessárias.

### Para lembrar

- Permissões e compartilhamento entre contas não são cobrados.
- Governa dados do S3 e metadados do Glue Data Catalog.
- Complementa o IAM com permissões de concessão e revogação.
- As governed tables foram encerradas em 31 de dezembro de 2024. Use um formato de tabela aberto, como Apache Iceberg, para transações ACID.

> **Pegadinha:** O Glue Data Catalog armazena metadados; o Lake Formation governa o acesso a eles.
