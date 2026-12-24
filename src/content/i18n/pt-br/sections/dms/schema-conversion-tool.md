---
source: dedeacaa954e
title: Conversão de esquema
facts:
  sct: O AWS Schema Conversion Tool (AWS SCT) converte um esquema de banco de dados existente de um mecanismo de banco de dados para outro, para esquemas OLTP ou de data warehouse.
  sct-targets: A saída do AWS SCT é adequada para Amazon RDS for MySQL, MariaDB, Oracle, SQL Server e PostgreSQL, Amazon Aurora e Amazon Redshift, e também pode ser usada com um banco de dados no Amazon EC2.
  dms-sc: O DMS Schema Conversion é um recurso do AWS DMS que converte esquemas de origem para um formato compatível com Aurora, Amazon RDS ou Amazon Redshift.
  schema-not-data: O DMS Schema Conversion converte o esquema do banco de dados, não os dados; a migração de dados usa os recursos de migração de dados do AWS DMS.
cards:
  dms-013:
    q: Uma empresa está migrando um banco de dados Oracle para Amazon Aurora PostgreSQL. Quais ferramentas da AWS convertem o esquema?
    a: AWS Schema Conversion Tool (AWS SCT) ou DMS Schema Conversion. Em seguida, o AWS DMS migra os dados.
  dms-014:
    q: O AWS Schema Conversion Tool também copia os dados para o novo mecanismo de banco de dados?
    a: Não. A conversão de esquema converte o esquema; o AWS DMS migra os dados.
---
O AWS SCT converte um esquema de banco de dados existente de um mecanismo de banco de dados para outro. O DMS Schema Conversion é um recurso do AWS DMS que converte esquemas para Aurora, Amazon RDS ou Amazon Redshift. O AWS DMS migra os dados.

### Como funciona

1. Converta o esquema de origem com o AWS SCT ou o DMS Schema Conversion.
2. Migre os dados com o AWS DMS.

| Necessidade | Ferramenta | Função |
|---|---|---|
| Converter um esquema de banco de dados | AWS SCT ou DMS Schema Conversion | Converter o esquema para o mecanismo de destino |
| Mover dados do banco de dados | AWS DMS | Migrar os dados |

### Dicas para a prova

- Se a questão mencionar trocar de mecanismo de banco de dados, pense primeiro em conversão de esquema e depois no AWS DMS para os dados.

### Para lembrar

- A conversão de esquema converte o esquema, não os dados.
- A saída do AWS SCT oferece suporte a Amazon RDS for MySQL, MariaDB, Oracle, SQL Server e PostgreSQL, Amazon Aurora, Amazon Redshift e bancos de dados no EC2.

> **Pegadinha:** A migração de dados do AWS DMS move dados, não esquemas. Converta o esquema com o AWS SCT ou o DMS Schema Conversion.
