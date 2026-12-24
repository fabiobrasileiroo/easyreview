---
source: 7fd29b0677bc
title: Escolhas e custos de banco de dados
facts:
  rds-manages: O Amazon RDS gerencia backups, aplicação de patches de software, detecção e recuperação automática de falhas e oferece alta disponibilidade com uma instância secundária síncrona e réplicas de leitura para escalonamento de leitura.
  comparison: No ambiente local, o cliente gerencia tudo; no Amazon EC2, a AWS gerencia manutenção de servidores, ciclo de vida de hardware, energia, rede e refrigeração; com o Amazon RDS, a AWS também gerencia escalonamento, alta disponibilidade, backups, instalação e aplicação de patches do banco de dados e do sistema operacional, enquanto o cliente continua otimizando a aplicação.
  default-choice: A AWS recomenda o Amazon RDS como padrão para a maioria dos bancos de dados relacionais; executar um banco de dados no EC2 exige mais tempo gerenciando software e aumenta o risco de erro humano, por exemplo, ao aplicar patches manualmente.
  rds-custom: O Amazon RDS Custom oferece aos administradores de banco de dados acesso para personalizar o ambiente de banco de dados e o sistema operacional em aplicações legadas, personalizadas e empacotadas, automatizando tarefas administrativas.
  engines: O Amazon RDS oferece suporte a IBM Db2, MariaDB, Microsoft SQL Server, MySQL, Oracle Database e PostgreSQL.
  per-second-billing: O uso de instâncias do RDS é cobrado em incrementos de um segundo, com mínimo de 10 minutos.
  reserved-db: As instâncias de banco de dados reservadas do RDS oferecem descontos de um ou três anos com pagamento Partial Upfront ou All Upfront; o pagamento No Upfront está disponível apenas para um ano, e a disponibilidade das ofertas depende da classe da instância.
  oracle-byol: O RDS for Oracle oferece dois modelos de licenciamento, License Included e Bring Your Own License (BYOL), e você pode alternar entre eles modificando a instância de banco de dados.
  sql-server-byom: O modelo Bring Your Own Media do RDS for SQL Server oferece suporte a licenças existentes do SQL Server com Software Assurance e License Mobility ativos.
  stopped-billing: Uma instância de banco de dados do RDS interrompida não gera cobrança por hora de instância de banco de dados, mas o armazenamento provisionado e o armazenamento de backups continuam sendo cobrados.
  snapshot-restore: Um snapshot manual de banco de dados do RDS captura um backup da instância de banco de dados que pode ser restaurado em uma nova instância de banco de dados.
  modify-class: Alterar a classe de uma instância de banco de dados do RDS é uma modificação da instância de banco de dados.
  running-billing: A cobrança de instâncias de banco de dados sob demanda do RDS começa quando a instância fica disponível e é baseada na classe da instância.
  storage-autoscaling: O escalonamento automático de armazenamento do RDS aumenta o armazenamento alocado quando as condições configuradas são atendidas.
  rds-encryption-at-rest: O Amazon RDS pode criptografar o armazenamento da instância de banco de dados em repouso usando uma chave do AWS KMS.
  client-side-encryption: O AWS Database Encryption SDK adiciona criptografia do lado do cliente ao design de um banco de dados, de modo que os registros sejam criptografados pela aplicação antes de serem armazenados.
cards:
  rds-041:
    q: O que o Amazon RDS gerencia que um banco de dados no Amazon EC2 deixa a cargo do cliente?
    a: Instalação e aplicação de patches do banco de dados e do sistema operacional, backups, escalonamento, alta disponibilidade e detecção e recuperação de falhas.
  rds-042:
    q: Uma equipe quer um banco de dados relacional MySQL sem precisar aplicar patches ou fazer backups por conta própria. Ela deve executá-lo no EC2 ou no Amazon RDS?
    a: Amazon RDS, recomendado pela AWS como padrão para bancos de dados relacionais.
  rds-043:
    q: Quando faz sentido gerenciar um banco de dados por conta própria no Amazon EC2 em vez de usar o Amazon RDS?
    a: Quando você precisa de controle total sobre o sistema operacional ou o software do banco de dados, ou de um mecanismo sem suporte no RDS. O RDS Custom é a opção gerenciada quando você precisa de acesso ao sistema operacional em alguns mecanismos.
  rds-044:
    q: Quais mecanismos de banco de dados o Amazon RDS suporta (além do Aurora)?
    a: IBM Db2, MariaDB, Microsoft SQL Server, MySQL, Oracle Database e PostgreSQL.
  rds-045:
    q: Com o Amazon RDS, a AWS otimiza as consultas da aplicação do cliente?
    a: Não. A otimização da aplicação permanece sob responsabilidade do cliente no ambiente local, no EC2 e no RDS.
  rds-047:
    q: Uma empresa executa um banco de dados Amazon RDS continuamente pelos próximos três anos. Como ela pode reduzir o custo da instância?
    a: Comprar instâncias de banco de dados reservadas do RDS com prazo de três anos e pagamento Partial Upfront ou All Upfront, sujeito às ofertas da classe da instância. O pagamento No Upfront é limitado a reservas de um ano.
  rds-057:
    q: Uma empresa executa o Amazon RDS for Oracle no modelo License Included e agora quer usar licenças Oracle que já possui. O que ela deve fazer?
    a: Modificar a instância de banco de dados para alternar para o modelo Bring Your Own License (BYOL). O RDS for Oracle oferece suporte a ambos os modelos de licenciamento e permite alternar entre eles.
  rds-058:
    q: Qual mecanismo do RDS permite que uma empresa traga suas próprias licenças de banco de dados existentes?
    a: O RDS for Oracle, que oferece Bring Your Own License além de License Included.
  rds-059:
    q: Uma empresa precisa de um banco de dados relacional gerenciado compatível com PostgreSQL. Qual serviço da AWS ela pode escolher?
    a: O Amazon RDS oferece suporte ao PostgreSQL e gerencia tarefas como backups e aplicação de patches de software.
  rds-106:
    q: Por que a AWS recomenda o Amazon RDS em vez de gerenciar um banco de dados relacional por conta própria no Amazon EC2 para a maioria das cargas de trabalho?
    a: Executar um banco de dados no EC2 exige mais tempo gerenciando software e aumenta o risco de erro humano, como durante a aplicação manual de patches.
  rds-107:
    q: Quais cobranças permanecem quando uma instância de banco de dados compatível do Amazon RDS é interrompida?
    a: O armazenamento provisionado e o armazenamento de backups continuam sendo cobrados; as cobranças por hora de instância de banco de dados são interrompidas.
  rds-108:
    q: Como uma equipe pode restaurar um banco de dados Amazon RDS a partir de um backup manual?
    a: Restaurar o snapshot manual de banco de dados para uma nova instância de banco de dados.
  rds-110:
    q: Como uma equipe pode alterar a capacidade de computação de uma instância de banco de dados do Amazon RDS?
    a: Modificar a instância de banco de dados e selecionar uma classe de instância diferente.
  rds-119:
    q: Uma instância de banco de dados sob demanda do Amazon RDS disponível, mas ociosa, gera cobranças de instância?
    a: Sim. A cobrança começa quando a instância fica disponível.
  rds-120:
    q: O que o escalonamento automático de armazenamento do Amazon RDS aumenta?
    a: O armazenamento alocado, quando as condições de escalonamento automático são atendidas.
  rds-131:
    q: Uma equipe usa criptografia em repouso no Amazon RDS e também precisa que valores de campos confidenciais cheguem ao RDS como texto cifrado que apenas sua aplicação possa descriptografar. Qual abordagem adicional ela deve usar?
    a: Criptografia do lado do cliente (na aplicação) desses campos antes de enviá-los ao RDS. A aplicação gerencia a descriptografia.
---
O Amazon RDS gerencia tarefas comuns de banco de dados para que as equipes executem bancos de dados relacionais com menos administração. A escolha entre o RDS e um banco de dados no Amazon EC2 depende de quanto controle a aplicação precisa.

### Como funciona

1. Escolha o RDS para um mecanismo relacional compatível quando quiser que a AWS cuide da instalação, aplicação de patches, backups, escalonamento e disponibilidade. O cliente ainda otimiza a aplicação.
2. Considere o EC2 quando precisar de controle total sobre o sistema operacional ou o software do banco de dados, ou de um mecanismo sem suporte no RDS. O RDS Custom oferece personalização do banco de dados e do sistema operacional enquanto automatiza tarefas administrativas.
3. Para um banco de dados RDS de longa duração, considere uma instância de banco de dados reservada para obter desconto. Para o RDS for Oracle, escolha License Included ou Bring Your Own License (BYOL). Instâncias de banco de dados reservadas, licenciamento do Oracle

### Dicas para a prova

- Se a questão mencionar criptografar dados antes de enviá-los ao Amazon RDS, pense em criptografia do lado do cliente, pois a criptografia em repouso do RDS protege dados armazenados.

- Se a questão mencionar aumentar automaticamente o espaço em disco do RDS, pense em escalonamento automático de armazenamento, pois ele expande o armazenamento alocado quando as condições são atendidas.
- Se a questão mencionar que uma instância do RDS está disponível, mas ociosa, pense em cobranças da instância, pois a cobrança começa quando a instância fica disponível.
- Se a questão mencionar aumentar a capacidade de computação da instância do RDS, pense em modificar a classe da instância de banco de dados, pois o escalonamento automático de armazenamento altera o armazenamento alocado.
- Se a questão mencionar manter um backup do banco de dados RDS para recuperação posterior, pense em um snapshot manual de banco de dados, pois ele pode restaurar uma nova instância de banco de dados.
- Se a questão mencionar reduzir cobranças de computação de uma instância compatível ociosa do RDS, pense em interrompê-la, pois as cobranças por hora de instância param enquanto as cobranças de armazenamento e backup permanecem.
- Se a questão mencionar usar licenças elegíveis existentes do SQL Server com o Amazon RDS, pense em Bring Your Own Media, pois ele usa License Mobility por meio do Software Assurance.
- Se a questão mencionar que um banco de dados MySQL precisa de menos trabalho com patches e backups, pense no RDS, pois ele gerencia essas tarefas.
- Se a questão mencionar que uma licença Oracle existente deve ser usada, pense no RDS for Oracle BYOL, pois ele oferece esse modelo de licenciamento.

### Para lembrar

- O Amazon RDS oferece suporte a IBM Db2, MariaDB, Microsoft SQL Server, MySQL, Oracle Database e PostgreSQL.
- As instâncias de banco de dados reservadas oferecem prazos de um ou três anos com pagamento Partial Upfront ou All Upfront; o pagamento No Upfront vale apenas para um ano, e as opções disponíveis dependem da classe da instância.

> **Pegadinha:** O RDS gerencia tarefas do banco de dados, mas o cliente ainda otimiza a aplicação.
