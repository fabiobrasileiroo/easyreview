---
source: e3c02bdd7973
title: Fundamentos do Athena
facts:
  sql-on-s3: O Amazon Athena permite executar consultas SQL padrão interativas diretamente sobre dados no Amazon S3.
  serverless: O Athena SQL e o Apache Spark no Athena são serverless, portanto os usuários não configuram nem gerenciam infraestrutura.
cards:
  athena-019:
    q: Analistas querem executar SQL em arquivos de log no Amazon S3 sem carregá-los em um banco de dados. Qual serviço se encaixa?
    a: Amazon Athena.
  athena-022:
    q: Uma equipe precisa de consultas SQL sem gerenciar servidores. Qual propriedade do Amazon Athena se encaixa?
    a: O Athena SQL é serverless, portanto a equipe não configura nem gerencia infraestrutura de consulta.
---
O Amazon Athena executa consultas SQL sobre dados onde eles estão armazenados no Amazon S3.

### Como funciona

1. Aponte o Athena para dados no S3.
2. Defina uma tabela sobre eles.
3. Execute consultas SQL.

### Dicas para a prova

- Se a questão mencionar executar análises sem gerenciar infraestrutura, pense em Athena, porque seus mecanismos de consulta são serverless.
- Se a questão mencionar consultar dados no S3 com SQL, pense em Athena.

### Para lembrar

- SQL padrão sobre dados no S3.

> **Pegadinha:** O Athena consulta dados no local; um data warehouse com dados carregados é o Amazon Redshift.
