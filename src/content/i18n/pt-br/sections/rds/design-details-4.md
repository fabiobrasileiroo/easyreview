---
source: a434efe8e97a
title: Segurança do mecanismo e compartilhamento de snapshots
facts:
  force-ssl: Para exigir conexões criptografadas, defina rds.force_ssl como 1 para o RDS for SQL Server (um parâmetro estático, portanto reinicie) ou require_secure_transport como ON para o RDS for MySQL (sem necessidade de reinicialização) no grupo de parâmetros de BD.
  tde: O RDS for Oracle e o RDS for SQL Server também oferecem suporte à Transparent Data Encryption (TDE), um recurso do mecanismo com chaves próprias que pode ser executado em conjunto com a criptografia em repouso do RDS.
  mysql-replica-upgrade: Para uma atualização do RDS MySQL com tempo de inatividade reduzido, atualize uma réplica de leitura, suspenda as gravações na origem, promova a réplica e redirecione as gravações.
  aurora-mysql-tls: Para exigir conexões TLS no Aurora MySQL, defina require_secure_transport como ON no grupo de parâmetros de cluster de BD.
  aurora-pg-tls: Para exigir conexões TLS no Aurora PostgreSQL, defina rds.force_ssl como 1 no grupo de parâmetros de cluster de BD.
  share-manual-only: Snapshots automatizados do RDS não podem ser compartilhados diretamente; copie um snapshot automatizado para um snapshot manual antes de compartilhá-lo.
  share-cmk: Um snapshot do RDS criptografado com a chave gerenciada pela AWS padrão da conta não pode ser compartilhado; copie-o com uma chave gerenciada pelo cliente, compartilhe essa cópia e conceda à conta de destino acesso à chave.
  copy-shared-encrypted: Uma conta receptora pode restaurar um snapshot criptografado compartilhado do RDS diretamente ou copiá-lo com uma chave KMS da conta de destino para evitar dependência da chave de origem.
cards:
  rds-065:
    q: Todas as conexões com uma instância do RDS for SQL Server devem usar SSL. Qual configuração impõe isso?
    a: Defina rds.force_ssl como 1 no grupo de parâmetros de BD e reinicie, pois o parâmetro é estático. (Para o RDS for MySQL, o parâmetro é require_secure_transport.)
  rds-077:
    q: Uma empresa executa o RDS for SQL Server e seus auditores exigem que o próprio mecanismo de banco de dados criptografe os arquivos de dados. Qual recurso atende a isso?
    a: |-
      **Transparent Data Encryption (TDE)**, disponível no RDS for Oracle e no RDS for SQL Server.
      Ela usa chaves próprias e pode ser executada em conjunto com a criptografia em repouso do RDS.
  rds-112:
    q: Como uma equipe pode reduzir o tempo de inatividade durante uma atualização de versão principal do RDS for MySQL?
    a: Atualizar uma réplica de leitura, suspender as gravações na origem na transição, promovê-la e redirecionar as gravações.
  rds-123:
    q: Quais configurações do grupo de parâmetros de cluster impõem conexões TLS para o Aurora MySQL e o Aurora PostgreSQL?
    a: Defina `require_secure_transport` como `ON` para o Aurora MySQL e defina `rds.force_ssl` como `1` para o Aurora PostgreSQL, no grupo de parâmetros de cluster de BD.
  rds-124:
    q: Uma equipe precisa compartilhar um snapshot automatizado e criptografado do RDS com outra conta da AWS para que a conta de destino possa restaurá-lo sem depender da chave KMS de origem. Quais etapas são necessárias?
    a: Copiar o snapshot automatizado para um snapshot manual criptografado com uma chave KMS gerenciada pelo cliente compartilhada, compartilhá-lo com a conta de destino e, em seguida, copiá-lo na conta de destino usando uma chave KMS de destino antes de restaurar.
---
O RDS e o Aurora usam configurações de conexão específicas de cada mecanismo. O RDS também oferece opções de criptografia no nível do mecanismo, um caminho de atualização do MySQL com tempo de inatividade reduzido e etapas para compartilhamento de snapshots.

### Como funciona

1. Para o RDS for SQL Server, defina `rds.force_ssl` como `1` no grupo de parâmetros de BD e reinicie, pois o parâmetro é estático. Para o RDS for MySQL, defina `require_secure_transport` como `ON`; não é necessário reiniciar.
2. Para o Aurora MySQL, defina `require_secure_transport` como `ON` no grupo de parâmetros de cluster de BD. Para o Aurora PostgreSQL, defina `rds.force_ssl` como `1` nesse mesmo grupo.
3. O RDS for Oracle e o RDS for SQL Server oferecem suporte à Transparent Data Encryption (TDE). A TDE usa chaves próprias e pode ser executada em conjunto com a criptografia em repouso do RDS.
4. Para reduzir o tempo de inatividade em uma atualização do RDS for MySQL, atualize uma réplica de leitura, suspenda as gravações na origem, promova a réplica e redirecione as gravações.
5. Para compartilhar um snapshot do RDS, primeiro copie um snapshot automatizado para um snapshot manual. Um snapshot criptografado que usa a chave gerenciada pela AWS padrão da conta não pode ser compartilhado. Copie-o usando uma chave gerenciada pelo cliente e conceda à conta de destino acesso a essa chave. A conta receptora pode restaurar o snapshot compartilhado diretamente ou copiá-lo com uma chave KMS da conta de destino para evitar depender da chave de origem.

### Dicas para a prova

- Se a questão mencionar exigir SSL no RDS for SQL Server, pense em `rds.force_ssl = 1` e reinicialização, porque o parâmetro é estático.
- Se a questão mencionar exigir conexões seguras no RDS for MySQL, pense em `require_secure_transport = ON`, porque essa configuração não exige reinicialização.
- Se a questão mencionar impor TLS no Aurora MySQL ou no Aurora PostgreSQL, pense no parâmetro correspondente do grupo de parâmetros de cluster de BD, porque cada mecanismo usa uma configuração diferente.
- Se a questão mencionar que o mecanismo do RDS for Oracle ou RDS for SQL Server deve criptografar os dados, pense em TDE, porque é um recurso do mecanismo que pode ser executado com a criptografia em repouso do RDS.
- Se a questão mencionar reduzir o tempo de inatividade em uma atualização do RDS for MySQL, pense em atualizar e promover uma réplica de leitura após suspender as gravações na origem, porque essa é a sequência documentada de transição.
- Se a questão mencionar compartilhar um snapshot automatizado ou um snapshot criptografado com a chave padrão, pense em copiá-lo primeiro para um snapshot manual ou uma cópia com chave gerenciada pelo cliente, porque esses snapshots originais não podem ser compartilhados diretamente.
- Se a questão mencionar restaurar um snapshot criptografado compartilhado sem depender da chave de origem, pense em copiá-lo na conta receptora com uma chave KMS de destino, porque a cópia remove essa dependência.

### Para lembrar

- O RDS for SQL Server usa um parâmetro estático e exige reinicialização; o RDS for MySQL não exige reinicialização para sua configuração de segurança de transporte.
- O Aurora MySQL e o Aurora PostgreSQL usam configurações diferentes de grupo de parâmetros de cluster de BD para exigir TLS.
- A TDE está disponível para o RDS for Oracle e o RDS for SQL Server e usa chaves próprias.
- O compartilhamento de snapshots usa um snapshot manual e uma chave gerenciada pelo cliente; uma cópia com chave de destino evita dependência da chave de origem.

> **Pegadinha:** Não trate a TDE como substituta da criptografia em repouso do RDS. Para compartilhamento de snapshots, um snapshot automatizado ou criptografado com a chave gerenciada pela AWS padrão da conta não é diretamente compartilhável, e a restauração direta de um snapshot criptografado compartilhado depende do acesso à chave de origem.
