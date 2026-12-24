---
source: fae32e2f8880
title: Escolhas de esquema e endpoint
facts:
  s3-target-default-format: Uma tarefa do AWS DMS que grava no Amazon S3 usa CSV por padrão tanto para carga completa quanto para captura de dados de alterações.
  dms-schema: O DMS Schema Conversion avalia e converte esquemas e código para um mecanismo de destino diferente; objetos que não podem ser convertidos automaticamente exigem conversão manual.
  dms-sct: O AWS Schema Conversion Tool é uma alternativa ao DMS Schema Conversion para converter esquemas de origem.
  s3-source: O AWS DMS pode usar o Amazon S3 como origem, lendo arquivos CSV ou Parquet para uma carga completa e novos arquivos para alterações contínuas.
  kinesis-target: O AWS DMS pode usar o Amazon Kinesis Data Streams como destino.
  endpoint-ssl: O AWS DMS pode criptografar conexões de endpoints de origem e destino com SSL atribuindo um certificado ao endpoint, como um certificado de autoridade certificadora (CA) importado.
  dynamodb-target: O AWS DMS pode migrar dados para uma tabela do DynamoDB, tendo um banco de dados relacional ou MongoDB como origem.
  assessment: O DMS Schema Conversion pode executar uma avaliação mostrando o que é convertido automaticamente e o que exige trabalho manual, e depois aplicar o código convertido ao destino ou exportá-lo como scripts SQL.
  sct-babelfish-assessment: O AWS SCT oferece suporte ao Babelfish for Aurora PostgreSQL como um destino somente de avaliação para o Microsoft SQL Server.
  endpoint-secret: Um endpoint do DMS pode ler suas credenciais de banco de dados de um segredo do AWS Secrets Manager por meio de um perfil do IAM, e o segredo pode ser rotacionado durante uma migração. Em algumas configurações de mecanismo de banco de dados, a tarefa precisa ser reiniciada para obter as novas credenciais.
  sct-report: O relatório de avaliação do AWS SCT lista itens de ação para esquemas que não podem ser convertidos automaticamente e estima o esforço para escrever o código equivalente para o destino.
  same-engine: Quando a origem e o destino usam o mesmo mecanismo de banco de dados, ferramentas nativas como MySQL Workbench ou pgAdmin podem mover o esquema. A conversão de esquema serve para mudança de mecanismo.
cards:
  dms-022:
    q: Qual formato o AWS DMS usa por padrão para arquivos de carga completa e de captura de dados de alterações em um destino S3?
    a: CSV.
  dms-012:
    q: Uma equipe está migrando para um mecanismo de banco de dados diferente com o AWS DMS. Como ela pode converter o esquema de origem?
    a: Use o DMS Schema Conversion ou o AWS Schema Conversion Tool. Converta manualmente os objetos que a conversão automática não conseguir tratar.
  dms-016:
    q: Arquivos de dados existentes no S3 e cada alteração posterior neles devem ser transmitidos para o Kinesis Data Streams rapidamente, com pouco código. O que pode conectá-los?
    a: O AWS DMS, com o S3 como endpoint de origem e o Kinesis Data Streams como endpoint de destino, executando carga completa mais alterações contínuas.
  dms-017:
    q: Uma replicação do DMS a partir de um banco de dados MySQL on-premises precisa criptografar a conexão com a origem. O que você configura?
    a: Uma conexão SSL no endpoint do DMS, com o certificado da CA do banco de dados importado para o DMS e atribuído ao endpoint.
  dms-018:
    q: Uma aplicação mantinha dados NoSQL incorporados em seus servidores e agora precisa de um armazenamento NoSQL gerenciado. O AWS DMS pode mover dados do MongoDB para o DynamoDB?
    a: Sim. O DMS oferece suporte ao DynamoDB como destino, com um banco de dados relacional ou MongoDB como origem.
  dms-015:
    q: Antes de converter um esquema de banco de dados com o DMS Schema Conversion, como uma equipe pode ver quanto trabalho manual a conversão exige?
    a: Execute uma avaliação. Ela mostra o que é convertido automaticamente e o que exige trabalho manual.
  dms-023:
    q: O AWS SCT pode converter um esquema do Microsoft SQL Server para um destino Babelfish?
    a: Não. O Babelfish é um destino somente de avaliação para o SQL Server no AWS SCT.
  dms-082:
    q: Uma regra de segurança proíbe armazenar senhas de banco de dados em endpoints do AWS DMS. Como um endpoint pode se autenticar?
    a: |-
      Com um segredo do **AWS Secrets Manager**. O endpoint indica o segredo e um perfil do IAM que pode lê-lo, e o segredo pode ser rotacionado durante a migração.
      Se a tarefa não obtiver as novas credenciais, reinicie-a.
  dms-083:
    q: Um banco de dados migra do MySQL em um servidor para o Amazon RDS for MySQL. Ele precisa do AWS SCT ou do DMS Schema Conversion?
    a: |-
      Não. O mecanismo permanece o mesmo, portanto ferramentas nativas podem mover o esquema e o AWS DMS ou a replicação nativa move os dados.
      A conversão de esquema é para um mecanismo de destino diferente.
  dms-084:
    q: Antes de mudar de mecanismo, uma equipe precisa estimar o trabalho para stored procedures que não serão convertidas. O que o AWS Schema Conversion Tool oferece?
    a: O **relatório de avaliação**. Ele lista itens de ação para objetos que exigem conversão manual e estima o esforço.
---
O AWS Database Migration Service (AWS DMS) oferece conversão de esquema e opções de endpoint para diferentes necessidades de migração. Um esquema descreve a estrutura de um banco de dados; convertê-lo ajuda quando o destino usa um mecanismo diferente.

### Como funciona

1. Para um mecanismo de destino diferente, use o DMS Schema Conversion ou o AWS Schema Conversion Tool para converter o esquema de origem. Com o DMS Schema Conversion, execute uma avaliação para ver quais objetos exigem trabalho manual.
2. Converta o esquema e o código, trate manualmente os objetos que não podem ser convertidos automaticamente e aplique o código convertido ao destino ou exporte-o como scripts SQL.
3. Escolha os endpoints de origem e destino para os dados. Por exemplo, o DMS pode ler arquivos CSV ou Parquet do Amazon S3 para uma carga completa e novos arquivos para alterações contínuas, com o Amazon Kinesis Data Streams como destino.
4. Para criptografar a conexão de um endpoint de origem ou destino com SSL, atribua um certificado ao endpoint, como um certificado de autoridade certificadora (CA) importado.

### Dicas para a prova

- Se a questão mencionar que um destino S3 precisa do formato padrão do AWS DMS, pense em CSV, porque tanto a carga completa quanto a captura de dados de alterações o usam por padrão.
- Se a questão mencionar estimar o trabalho manual de conversão de esquema, pense na avaliação do DMS Schema Conversion, porque ela mostra o que é convertido automaticamente e o que exige trabalho manual.
- Se a questão mencionar carregar arquivos do S3 e alterações contínuas em um stream, pense em origem S3 e destino Kinesis Data Streams, porque o DMS oferece suporte a ambos os endpoints.
- Se a questão mencionar mover dados do MongoDB para o Amazon DynamoDB, pense no DMS, porque o DynamoDB pode ser um destino para uma origem MongoDB ou relacional.
- Se a questão mencionar criptografar a conexão de um endpoint de banco de dados, pense em SSL e um certificado atribuído ao endpoint.
- Se a questão mencionar avaliar a compatibilidade do SQL Server com o Babelfish, pense em uma avaliação do AWS SCT, porque o Babelfish é um destino somente de avaliação.

### Para lembrar

- O AWS Schema Conversion Tool é uma alternativa ao DMS Schema Conversion.
- Uma avaliação identifica o trabalho de conversão que exige atenção manual.
- Mesmo mecanismo nos dois lados: nenhuma conversão de esquema.

> **Pegadinha:** A conversão de esquema não trata automaticamente todos os objetos. Revise a avaliação e converta manualmente os objetos sem suporte.
