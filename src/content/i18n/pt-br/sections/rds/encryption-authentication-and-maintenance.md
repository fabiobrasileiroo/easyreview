---
source: 4e6b19be5fcb
title: Criptografia, autenticação e manutenção
facts:
  kms: O Amazon RDS criptografa instâncias de banco de dados em repouso com uma chave do AWS KMS, seja a chave gerenciada pela AWS para o RDS (padrão) ou uma chave gerenciada pelo cliente escolhida ao criar a instância.
  encrypt-existing: Para criptografar uma instância de banco de dados RDS não criptografada ou alterar sua chave do KMS, crie uma nova instância por meio de uma implantação blue/green, uma réplica de leitura ou uma restauração, especificando a chave desejada.
  key-fixed: Depois que uma instância de banco de dados RDS criptografada existe, não é possível alterar a chave do KMS que ela usa.
  share-cmk: Um snapshot do RDS criptografado com a chave gerenciada pela AWS padrão da conta não pode ser compartilhado; copie-o com uma chave gerenciada pelo cliente, compartilhe essa cópia e dê acesso à chave para a conta de destino.
  share-public: Snapshots criptografados do RDS não podem ser compartilhados publicamente.
  tls: Conexões SSL/TLS criptografam dados em trânsito entre um cliente e uma instância de banco de dados RDS e podem verificar a identidade do servidor com seu certificado.
  maz-os: Em uma implantação Multi-AZ, o RDS aplica atualizações do sistema operacional primeiro na instância standby, promove-a a primária e depois atualiza a antiga primária, que se torna a nova standby.
  maz-engine: Uma atualização de mecanismo de banco de dados em uma instância Multi-AZ do RDS modifica a primária e a standby ao mesmo tempo, portanto o banco de dados fica indisponível até a conclusão da atualização.
  replica-encryption: Uma réplica de leitura criptografada de uma instância RDS não criptografada deve estar na mesma Região da origem. Uma réplica de uma instância criptografada não pode ser não criptografada.
  log-export: O RDS pode publicar logs de banco de dados, como logs de auditoria, erro, gerais e de consultas lentas do MySQL, no CloudWatch Logs, onde são mantidos até que um período de retenção seja configurado.
  auto-minor-upgrade: Atualizações de versão principal do RDS são sempre iniciadas manualmente; atualizações de versão secundária podem ser aplicadas de forma manual ou automática ativando Auto minor version upgrade.
  cross-region-key: Chaves do KMS pertencem a uma única Região, portanto copiar um snapshot de banco de dados criptografado ou criar uma réplica de leitura criptografada em outra Região exige uma chave do KMS na Região de destino.
  encryption-scope: A criptografia em repouso do RDS cobre o armazenamento da instância de banco de dados, além de seus logs, backups automáticos, réplicas de leitura e snapshots.
  iam-connect-resource: Uma política do IAM autoriza a autenticação de banco de dados do IAM do RDS com rds-db:connect em um ARN de recurso que identifica o ID do recurso da instância de banco de dados e o nome de usuário do banco de dados.
  no-direct-encrypted-restore: O RDS pode restaurar um backup ou snapshot não criptografado para uma nova instância de banco de dados criptografada especificando uma chave do KMS.
  no-disable-encryption: A criptografia não pode ser desativada em uma instância de banco de dados RDS criptografada existente.
  rds-transparent-decryption: O Amazon RDS descriptografa os dados de forma transparente quando eles são lidos do armazenamento criptografado.
  sqlserver-tde: O Transparent Data Encryption do SQL Server criptografa arquivos de banco de dados em repouso e descriptografa os dados na leitura.
  kerberos-authentication: O Amazon RDS oferece suporte a Kerberos com Active Directory para autenticação centralizada de usuários de banco de dados e logon único (SSO). As integrações documentadas incluem SQL Server, Oracle e PostgreSQL; o MariaDB não oferece suporte à autenticação Kerberos.
  audit-plugin: No RDS for MySQL, a opção MariaDB Audit Plugin registra atividades como logins de usuários e as consultas executadas em um arquivo de log; exportar para o CloudWatch Logs não substitui o plugin.
  postgres-port: Uma instância do RDS for PostgreSQL escuta na porta 5432 por padrão.
  app-sg-source: Uma regra de grupo de segurança para uma instância do RDS pode indicar o grupo de segurança dos servidores da aplicação como origem em vez de endereços IP.
  cert-bundle: Para verificar o certificado de um servidor RDS, o cliente baixa o pacote de certificados de sua Região ou o pacote global e o utiliza ao se conectar.
cards:
  rds-048:
    q: Uma instância de produção do RDS for MySQL foi criada sem criptografia. A conformidade agora exige criptografia em repouso. Qual é o caminho compatível?
    a: Crie uma nova instância criptografada usando um snapshot ou restauração pontual, uma réplica de leitura na mesma Região ou uma implantação blue/green. Especifique a chave do KMS e faça a alternância.
  rds-049:
    q: Um snapshot criptografado do RDS precisa ser compartilhado com outra conta da AWS, mas o compartilhamento falha. O snapshot usa a chave padrão aws/rds. O que resolve isso?
    a: Copie o snapshot com uma chave do KMS gerenciada pelo cliente, compartilhe a cópia e conceda à outra conta permissão para usar essa chave.
  rds-051:
    q: Como uma implantação Multi-AZ do RDS reduz o tempo de inatividade durante a manutenção do sistema operacional?
    a: O RDS aplica o patch na instância standby, faz failover para ela e depois aplica o patch na antiga primária, que passa a ser a standby.
  rds-052:
    q: Uma equipe espera que uma atualização de versão do mecanismo de banco de dados em uma instância Multi-AZ do RDS não cause tempo de inatividade. Isso está correto?
    a: Não. Atualizações de mecanismo modificam a primária e a standby juntas, portanto o banco de dados fica indisponível até a conclusão da atualização.
  rds-053:
    q: É possível alterar no local a chave do KMS de uma instância RDS criptografada existente?
    a: Não. Crie uma nova instância com a chave desejada usando uma restauração, réplica de leitura ou implantação blue/green.
  rds-054:
    q: Qual mecanismo criptografa dados em trânsito entre uma aplicação e um banco de dados Amazon RDS?
    a: Conexões SSL/TLS com a instância de banco de dados.
  rds-070:
    q: É possível criar uma réplica de leitura criptografada para obter uma cópia criptografada de uma instância RDS não criptografada?
    a: Sim. Crie uma réplica de leitura criptografada na mesma Região da origem não criptografada e especifique uma chave do KMS.
  rds-071:
    q: Auditores precisam que os logs de auditoria do RDS for MySQL sejam pesquisáveis e retidos por um ano. O que você configura?
    a: Publique o log de auditoria no CloudWatch Logs e defina a retenção do grupo de logs para um ano.
  rds-078:
    q: A cópia de um snapshot criptografado do RDS de us-east-1 para eu-west-1 falha quando a equipe seleciona a chave do KMS de origem. O que é necessário?
    a: Uma **chave do KMS na Região de destino** (eu-west-1). Chaves do KMS são regionais, portanto uma cópia entre Regiões ou réplica de leitura criptografada deve usar uma chave da Região de destino.
  rds-083:
    q: Uma instância de banco de dados RDS é criptografada em repouso com o KMS. Quais dados relacionados também são criptografados?
    a: Seus **logs, backups automáticos, réplicas de leitura e snapshots**, além do armazenamento da instância.
  rds-126:
    q: Um perfil da aplicação precisa se conectar como um usuário de banco de dados configurado por meio da autenticação de banco de dados do IAM do Amazon RDS. Qual permissão do IAM e escopo de recurso autorizam essa conexão?
    a: Permitir `rds-db:connect` no ARN do usuário de banco de dados contendo o ID do recurso da instância de banco de dados e esse nome de usuário do banco de dados.
  rds-138:
    q: O Amazon RDS pode restaurar diretamente um snapshot não criptografado para uma instância de banco de dados criptografada?
    a: Sim. Especifique uma chave do KMS ao restaurar para uma nova instância de banco de dados.
  rds-139:
    q: A criptografia pode ser desativada em uma instância de banco de dados Amazon RDS criptografada existente?
    a: Não. A instância criptografada não pode ser alterada para não criptografada.
  rds-160:
    q: O que o Transparent Data Encryption do SQL Server protege no Amazon RDS?
    a: Ele criptografa arquivos de banco de dados em repouso e descriptografa os dados na leitura.
  rds-162:
    q: Uma aplicação que se conecta ao Amazon RDS for PostgreSQL deve usar identidades existentes do Active Directory para logon no banco de dados. Qual opção de autenticação se encaixa?
    a: Autenticação Kerberos integrada ao Active Directory. Ela fornece autenticação centralizada de usuários de banco de dados e logon único (SSO).
  rds-190:
    q: A exportação de log de auditoria para o CloudWatch Logs está habilitada no Amazon RDS for MySQL, mas nenhum evento de auditoria chega. O que provavelmente está faltando?
    a: O **MariaDB Audit Plugin** no grupo de opções. O plugin registra logins e consultas, e a exportação apenas encaminha esse log.
  rds-196:
    q: Qual porta padrão um grupo de segurança deve abrir para clientes do Amazon RDS for PostgreSQL?
    a: |-
      TCP 5432.
      Use o grupo de segurança da aplicação como origem, para que a regra acompanhe seus servidores.
  rds-199:
    q: O que um cliente precisa para verificar o servidor ao se conectar ao Amazon RDS via SSL/TLS?
    a: O pacote de certificados do RDS, Regional ou global, importado no cliente.
---
A segurança do RDS inclui criptografia em repouso e criptografia SSL/TLS para conexões. O comportamento de manutenção em Multi-AZ é outro tópico comum na prova.

### Como funciona

1. Escolha a criptografia e uma chave do KMS ao criar a instância.
2. Para criptografar uma instância não criptografada existente, crie uma nova instância criptografada por meio de restauração, réplica de leitura na mesma Região ou implantação blue/green.
3. Para compartilhar um snapshot criptografado: ele deve usar uma chave gerenciada pelo cliente compartilhada com a conta de destino.
4. Os clientes usam SSL/TLS para criptografar conexões em trânsito.
5. Para logon único de usuários de banco de dados com o Active Directory, considere Kerberos em um mecanismo compatível, como SQL Server, Oracle ou PostgreSQL. O MariaDB não oferece suporte à autenticação Kerberos.

Para autenticação de banco de dados do IAM, conceda ao perfil da aplicação `rds-db:connect` no ARN do usuário de banco de dados. Esse ARN identifica o ID do recurso da instância de banco de dados e o nome de usuário de banco de dados configurado, permitindo direcionar a permissão a uma única conta de banco de dados.

| Manutenção Multi-AZ | Efeito |
|---|---|
| Atualização de SO | Standby primeiro, failover, antiga primária: interrupção breve |
| Atualização de mecanismo | Primária e standby juntas: inatividade até concluir |

### Dicas para a prova

- Se a questão mencionar usar identidades do Active Directory para logon único no banco de dados RDS, pense em Kerberos em um mecanismo compatível, pois ele centraliza a autenticação de usuários do banco de dados.
- Se a questão mencionar criptografar arquivos de banco de dados do SQL Server, pense em Transparent Data Encryption, pois o SQL Server criptografa os dados em repouso e os descriptografa na leitura.
- Se a questão mencionar se a criptografia pode ser desativada em uma instância de banco de dados Amazon RDS criptografada existente, pense em não. A instância criptografada não pode ser alterada para não criptografada, pois a criptografia não pode ser desativada em uma instância RDS criptografada existente.
- Se a questão mencionar se o Amazon RDS pode restaurar diretamente um snapshot não criptografado para uma instância de banco de dados criptografada, pense em sim, pois o RDS pode criptografar a nova instância durante a restauração quando você especifica uma chave do KMS.
- Se a questão mencionar autorizar um perfil da aplicação a se conectar como um usuário de banco de dados RDS por meio da autenticação do IAM, pense em `rds-db:connect` nesse ARN de usuário de banco de dados, pois a permissão identifica tanto a instância quanto o usuário.
- Se a questão mencionar criptografar um banco de dados RDS não criptografado existente, pense em restauração, réplica de leitura na mesma Região ou implantação blue/green com uma chave do KMS.
- Se a questão mencionar compartilhar um snapshot criptografado entre contas, pense em uma chave gerenciada pelo cliente.
- Se a questão mencionar criptografar conexões com um banco de dados RDS, pense em SSL/TLS.
- Se a questão mencionar registrar quem fez login e quais consultas foram executadas no RDS for MySQL, pense no MariaDB Audit Plugin, pois ele grava essa atividade no log de auditoria.

### Para lembrar

- A criptografia em repouso é definida na criação; a chave do KMS não pode ser alterada depois.
- Snapshots com chave padrão não podem ser compartilhados; snapshots criptografados não podem ser públicos.

> **Pegadinha:** O Multi-AZ protege contra patches de SO e falhas de instância, não contra atualizações de mecanismo. Uma atualização de versão do mecanismo ainda causa tempo de inatividade.
