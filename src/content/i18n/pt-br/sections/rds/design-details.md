---
source: c74ce130dbce
title: Escolhas de design e limites do RDS
facts:
  multiaz-backup-latency: Implantações RDS Multi-AZ podem apresentar latência elevada por alguns minutos durante backups automatizados, mesmo em mecanismos cujo I/O primário não é suspenso.
  iam-auth: A autenticação de banco de dados do IAM funciona com RDS for MariaDB, MySQL e PostgreSQL; os clientes se conectam usando um token de autenticação que dura 15 minutos em vez de uma senha.
  public-access: Toda instância de banco de dados possui um endereço IP privado em sua VPC. Para torná-la acessível publicamente, todas as sub-redes do seu grupo de sub-redes de banco de dados devem ser públicas, e a VPC precisa ter nomes de host DNS e resolução de DNS ativados.
  stop-seven-days: Uma instância de banco de dados do RDS pode permanecer interrompida por no máximo 7 dias consecutivos; após esse prazo, o RDS a inicia automaticamente para que não perca manutenções obrigatórias.
  proxy-private: O RDS Proxy e seu banco de dados devem compartilhar a mesma VPC. O proxy não pode ser acessível publicamente, mesmo que o banco de dados seja.
  failover-cancel: Durante um failover, a maioria das conexões de cliente via RDS Proxy permanece aberta; apenas conexões no meio de uma transação ou instrução SQL são canceladas, e o proxy aceita novas conexões imediatamente.
  replica-count: O RDS for MySQL suporta até 15 réplicas de leitura por instância de banco de dados de origem na mesma Região.
  vpc-change: Uma instância de banco de dados do RDS elegível pode ser movida para outra VPC selecionando um grupo de sub-redes de banco de dados na VPC de destino; instâncias Multi-AZ e instâncias com relacionamentos de réplica de leitura devem primeiro ter essas restrições resolvidas.
  relational-tables: Um banco de dados relacional organiza registros em linhas de tabela e seus atributos em colunas.
  key-value-selection: Um banco de dados chave-valor associa um valor a uma chave única, e as aplicações podem recuperar os dados associados por meio dessa chave.
  multiple-databases: Uma única instância de banco de dados do RDS pode atender a mais de um banco de dados lógico quando seu mecanismo permite.
  compute-storage-cost: A definição de preço do Amazon RDS inclui a capacidade computacional da instância de banco de dados e o armazenamento provisionado; o armazenamento Provisioned IOPS também cobra pelos IOPS provisionados.
  iam-auth-privileges: A autenticação de banco de dados do IAM controla quem pode se conectar como usuário do banco de dados; os privilégios concedidos a esse usuário dentro do banco continuam controlando o que ele pode fazer.
  iam-ec2-credentials: Uma aplicação no EC2 pode usar as credenciais do seu perfil de instância com a autenticação de banco de dados do IAM do RDS.
  iam-tls: A autenticação de banco de dados do IAM do RDS criptografa o tráfego de rede do banco de dados usando SSL ou TLS.
  resource-events: As notificações de eventos do RDS relatam eventos em categorias associadas a recursos do RDS.
  instance-storage-maximum: A maioria das classes de instância de banco de dados do RDS pode escalar o armazenamento primário até 64 TiB, com limites que variam conforme o mecanismo e a classe da instância.
  additional-volumes: Instâncias de banco de dados do RDS compatíveis podem usar volumes de armazenamento adicionais para atingir uma capacidade total de até 256 TiB.
  mysql-transactions: O mecanismo de armazenamento InnoDB usado pelo RDS for MySQL oferece suporte a transações.
  application-security-group: Uma instância de banco de dados do Amazon RDS pode restringir as conexões de banco de dados a uma aplicação no EC2 permitindo tráfego de entrada em sua porta de banco de dados a partir do grupo de segurança da aplicação.
  application-endpoint: Uma aplicação se conecta a uma instância de banco de dados do Amazon RDS usando o endpoint da instância como host do banco de dados e a porta configurada para ela.
  events-not-rows: Os eventos do RDS vêm de recursos como instâncias de banco de dados, snapshots e grupos de parâmetros, em categorias como disponibilidade, backup e failover.
cards:
  rds-055:
    q: Uma implantação Multi-AZ do Amazon RDS garante ausência de impacto no desempenho durante backups automatizados?
    a: Não. Implantações Multi-AZ podem apresentar latência elevada por alguns minutos durante backups automatizados, mesmo quando o I/O primário não é suspenso.
  rds-050:
    q: Uma função Lambda precisa se conectar ao RDS for PostgreSQL sem armazenar uma senha de banco de dados. Qual recurso atende a esse requisito?
    a: "Autenticação de banco de dados do IAM: o perfil da função gera um token válido por 15 minutos, usado no lugar de uma senha."
  rds-076:
    q: Uma instância de banco de dados do RDS foi criada com acesso público definido como Sim, mas seu grupo de sub-redes de banco de dados contém sub-redes privadas. Clientes na internet conseguem alcançá-la?
    a: Não. **Todas** as sub-redes do grupo de sub-redes de banco de dados devem ser públicas para uma instância acessível publicamente, e a VPC precisa ter nomes de host DNS e resolução de DNS ativados.
  rds-066:
    q: Um banco de dados de testes no RDS é usado dois dias por semana. A equipe pode simplesmente mantê-lo interrompido entre os testes?
    a: Apenas por até 7 dias consecutivos; depois disso, o RDS o inicia automaticamente. Para períodos ociosos mais longos, crie um snapshot e exclua a instância, restaurando-a quando necessário.
  rds-072:
    q: Um cliente na internet pode se conectar diretamente a um endpoint do RDS Proxy?
    a: Não. O RDS Proxy nunca é acessível publicamente; os clientes o acessam de dentro da VPC ou por meio de redes conectadas.
  rds-082:
    q: Uma aplicação se conecta ao Aurora por meio do RDS Proxy. Durante o failover do gravador, quais conexões de cliente são afetadas?
    a: Apenas conexões **no meio de uma transação ou instrução SQL** são canceladas. Conexões ociosas permanecem abertas e o proxy aceita novas conexões imediatamente; portanto, a aplicação deve tentar novamente o trabalho interrompido.
  rds-081:
    q: Quantas réplicas de leitura na mesma Região uma instância de banco de dados de origem do RDS for MySQL pode ter?
    a: Até **15**. Dimensione cada réplica de forma semelhante à origem e escale as réplicas quando escalar a origem.
  rds-095:
    q: Uma instância de banco de dados do Amazon RDS pode ser movida para outra VPC alterando seu grupo de sub-redes de banco de dados?
    a: Sim, quando elegível. Use um grupo de sub-redes na VPC de destino; primeiro resolva restrições como implantação Multi-AZ ou relacionamentos de réplica de leitura.
  rds-099:
    q: Uma aplicação avaliada para o Amazon RDS organiza registros com atributos consistentes e relacionamentos entre tabelas. Qual modelo de banco de dados se aplica?
    a: O modelo relacional. Registros são linhas, atributos são colunas e as tabelas podem ser relacionadas.
  rds-101:
    q: Uma equipe que compara o Amazon RDS a um banco de dados chave-valor precisa apenas consultar um objeto pelo seu identificador único. Qual modelo de acesso atende a esse requisito?
    a: Acesso chave-valor. A chave única identifica o valor associado a ser recuperado.
  rds-103:
    q: Uma equipe que planeja a capacidade do Amazon RDS possui vários bancos de dados lógicos. Cada banco de dados lógico exige uma instância de banco de dados separada?
    a: Não. Dependendo dos recursos do mecanismo, uma instância de banco de dados pode conter vários bancos de dados criados pelo usuário.
  rds-104:
    q: Uma equipe estima o custo do Amazon RDS para um banco de dados usando armazenamento Provisioned IOPS SSD. Quais cobranças de capacidade ela deve incluir?
    a: Capacidade computacional da instância de banco de dados, armazenamento provisionado e IOPS provisionados. Dimensione cada item conforme os requisitos da carga de trabalho.
  rds-105:
    q: Uma aplicação se conecta ao Amazon RDS for MySQL com autenticação de banco de dados do IAM. A política do IAM decide quais tabelas ela pode ler?
    a: Não. O IAM decide quem pode se conectar como usuário do banco de dados; os privilégios do banco de dados (GRANT, REVOKE) decidem o que esse usuário pode fazer.
  rds-113:
    q: Como uma aplicação no EC2 pode se autenticar em um banco de dados RDS usando o IAM?
    a: Usar as credenciais do perfil de instância do EC2 para obter um token de autenticação de banco de dados do IAM.
  rds-116:
    q: Como uma conexão com autenticação de banco de dados do IAM do Amazon RDS protege o tráfego?
    a: Ela usa SSL ou TLS para criptografar o tráfego de rede.
  rds-118:
    q: Uma equipe deseja receber notificações sobre eventos associados a recursos do Amazon RDS. O que ela deve usar?
    a: Notificações de eventos do Amazon RDS, que relatam eventos em categorias associadas a recursos do RDS.
  rds-133:
    q: Para a maioria das classes de instância de banco de dados do Amazon RDS, qual é o máximo documentado de armazenamento primário e volumes adicionais podem aumentar a capacidade total?
    a: 64 TiB de armazenamento primário, sujeito aos limites do mecanismo e da classe. Mecanismos compatíveis podem adicionar volumes de armazenamento para aumentar a capacidade total.
  rds-159:
    q: Um banco de dados do Amazon RDS for MySQL pode usar transações com tabelas InnoDB?
    a: Sim. O InnoDB oferece suporte a transações, incluindo commit e rollback.
  rds-161:
    q: Uma aplicação no EC2 precisa se conectar ao Amazon RDS mantendo o acesso ao banco de dados restrito à camada de aplicação. Qual regra de entrada deve constar no grupo de segurança da instância de banco de dados?
    a: Permitir a porta do banco de dados tendo o grupo de segurança da aplicação como origem. Associe o grupo de segurança da regra à instância de banco de dados.
  rds-167:
    q: Uma aplicação está sendo configurada para usar uma instância de banco de dados do Amazon RDS. Quais valores devem ser informados nas configurações de host e porta do banco de dados?
    a: Use o endpoint da instância de banco de dados como host e a porta configurada para o banco de dados. Ambos aparecem em Connectivity & security no console do RDS.
  rds-198:
    q: Uma notificação de evento do Amazon RDS pode informar a uma aplicação que uma linha foi inserida?
    a: Não. Os eventos do RDS relatam o que acontece com os recursos, como um failover ou um backup, e não alterações em linhas.
---
As escolhas de design do RDS afetam o acesso, a disponibilidade e as operações do banco de dados. Esses detalhes ajudam a definir como os clientes se conectam e o que esperar de backups, failover e instâncias interrompidas.

### Como funciona

1. Backups automatizados podem causar latência elevada por alguns minutos em uma implantação Multi-AZ, mesmo quando o I/O primário não é suspenso.
2. Para MariaDB, MySQL e PostgreSQL, a autenticação de banco de dados do IAM permite que os clientes usem um token de curta duração em vez de uma senha.
3. Toda instância de banco de dados possui um endereço IP privado em sua VPC, uma rede virtual privada. Para tornar uma instância acessível publicamente, todas as sub-redes do seu grupo de sub-redes de banco de dados devem ser públicas, e a VPC deve ter nomes de host DNS e resolução de DNS habilitados. Consulte as diretrizes sobre como trabalhar com uma instância de banco de dados em uma VPC.
4. O RDS Proxy deve estar na VPC do banco de dados e não pode ser público. Durante um failover, a maioria das conexões de cliente permanece aberta, mas conexões no meio de uma transação ou instrução SQL são canceladas. O proxy aceita novas conexões imediatamente.
5. Uma instância de banco de dados interrompida é iniciada automaticamente após o período máximo de interrupção, para não perder manutenções obrigatórias.
6. Para modelagem de dados, tabelas relacionais armazenam registros como linhas e atributos como colunas. O acesso chave-valor é indicado para consultar um valor pela sua chave.
7. Uma instância de banco de dados pode hospedar vários bancos de dados lógicos, dependendo do seu mecanismo. Estime separadamente a capacidade computacional da instância, o armazenamento provisionado e quaisquer IOPS provisionados.
8. Uma instância elegível pode mudar de VPC por meio de um grupo de sub-redes de banco de dados de destino, após resolver restrições de Multi-AZ e de réplicas.
9. Para uma aplicação no EC2 que se conecta ao RDS, permita tráfego de entrada na porta do banco de dados a partir do grupo de segurança da aplicação no grupo de segurança da instância de banco de dados.
10. Use o endpoint da instância de banco de dados como host de banco de dados da aplicação e sua porta configurada. Encontre ambos em **Connectivity & security** no console do RDS.

### Dicas para a prova

- Se a questão mencionar configurar a conexão de uma aplicação a uma instância de banco de dados do RDS, pense no endpoint e na porta configurada, pois eles identificam o destino da conexão ao banco de dados.
- Se a questão mencionar que apenas a camada de aplicação no EC2 pode se conectar ao RDS, pense em tráfego de entrada na porta do banco de dados a partir do grupo de segurança da aplicação, pois essa regra limita a origem permitida.
- Se a questão mencionar agrupar alterações em uma transação no RDS for MySQL, pense no InnoDB, pois esse mecanismo de armazenamento oferece suporte a transações.
- Se a questão mencionar proteger o tráfego de uma conexão com autenticação de banco de dados do IAM do RDS, pense em SSL ou TLS, pois a autenticação de banco de dados do IAM criptografa o tráfego do banco.
- Se a questão mencionar que uma aplicação no EC2 precisa de autenticação de banco de dados do IAM para o RDS, pense nas credenciais do perfil de instância, pois elas podem ser usadas para acessar o banco de dados.
- Se a questão mencionar evitar o armazenamento de senha do banco de dados para um cliente PostgreSQL, pense na autenticação de banco de dados do IAM, pois ela usa um token.
- Se a questão mencionar que o acesso público está ativado, mas o grupo de sub-redes de banco de dados contém sub-redes privadas, pense na configuração de sub-redes, pois todas as sub-redes do grupo devem ser públicas.
- Se a questão mencionar que um cliente via proxy estava executando uma transação durante o failover, pense em conexão cancelada, pois o trabalho em andamento é interrompido.
- Se a questão mencionar que uma instância de testes deve permanecer interrompida indefinidamente, pense em reinício automático, pois o RDS limita o período de interrupção.
- Se a questão mencionar dimensionar o armazenamento do RDS, pense nos limites de mecanismo e classe de instância, pois o máximo do volume primário não é o mesmo para todas as configurações.

### Para lembrar

- Host de banco de dados da aplicação: endpoint da instância de banco de dados; porta do banco de dados: a porta configurada da instância.
- Tokens de autenticação do IAM duram 15 minutos.
- Uma instância de banco de dados pode permanecer interrompida por no máximo 7 dias consecutivos.
- O RDS for MySQL suporta até 15 réplicas de leitura por instância de banco de dados de origem na mesma Região.
- A autenticação de banco de dados do IAM decide quem se conecta; os privilégios do banco de dados decidem o que esse usuário pode fazer.

> **Pegadinha:** O acesso público em uma instância de banco de dados não torna o RDS Proxy público. O proxy permanece privado mesmo quando seu banco de dados é acessível publicamente.
