---
source: 484568c493d7
title: Escalonamento, conexões e integrações
facts:
  dimension: O Application Auto Scaling registra um cluster do Aurora com o namespace de serviço rds e a dimensão escalável rds:cluster:ReadReplicaCount.
  cpu: RDSReaderAverageCPUUtilization é a utilização média de CPU entre os leitores do Aurora.
  connections: RDSReaderAverageDatabaseConnections é a contagem média de conexões entre os leitores do Aurora.
  proxy: O RDS Proxy gerencia conexões reutilizáveis de banco de dados separadamente das conexões de cliente; os clientes se conectam ao endpoint do proxy.
  proxy-cap: O parâmetro MaxConnectionsPercent do RDS Proxy limita as conexões de banco de dados como uma porcentagem da configuração max_connections do Aurora; ele não abre todas as conexões permitidas antecipadamente.
  proxy-reserve: O RDS Proxy reserva conexões internas, portanto MaxDatabaseConnectionsAllowed pode ser menor do que o valor calculado a partir de MaxConnectionsPercent.
  secondary: O Aurora Auto Scaling não é compatível com clusters secundários do Global Database.
  serverless: O Aurora Auto Scaling não é compatível com o Serverless v2; leitores Serverless pré-criados escalam a capacidade de computação em vez de serem adicionados por uma política de contagem de leitores.
  cloning: O Aurora cloning cria um novo cluster que inicialmente compartilha as páginas de dados da origem usando copy-on-write, por isso é rápido e usa pouco espaço extra; é adequado para ambientes de teste criados a partir de dados de produção.
  lambda-native: O Aurora MySQL pode invocar uma função Lambda via SQL com as funções nativas lambda_sync e lambda_async, após o cluster ter acesso ao Lambda.
  free-backup-allowance: O Aurora fornece armazenamento de backup automatizado igual ao tamanho mais recente do volume do cluster sem custo adicional; apenas o uso além dessa franquia é cobrado.
  lambda-row-trigger: Um gatilho do Aurora MySQL pode invocar o Lambda para cada linha modificada usando uma função nativa do Lambda.
  lambda-row-input: Um gatilho do Aurora MySQL pode passar valores de uma nova linha como entrada para o Lambda.
  instance-endpoint: Cada instância de banco de dados do Aurora também possui um endpoint de instância que se conecta a essa instância específica, útil para diagnóstico ou ajuste; ele não muda para outra instância após uma falha, como fazem os endpoints de cluster e de leitor.
cards:
  aurora-002:
    q: Quais métricas predefinidas o Aurora Auto Scaling pode usar para rastreamento de destino de leitores?
    a: RDSReaderAverageCPUUtilization e RDSReaderAverageDatabaseConnections.
  aurora-014:
    q: Uma aplicação sem servidor abre muitas conexões de curta duração com um banco de dados Amazon Aurora. O que reduz a carga de conexões no banco de dados?
    a: Amazon RDS Proxy. Ele faz pooling e reutiliza conexões de banco de dados, e os clientes se conectam ao endpoint do proxy.
  aurora-015:
    q: O Aurora Auto Scaling pode adicionar leitores a um cluster secundário do Global Database ou a um cluster Aurora Serverless v2?
    a: Não. O Auto Scaling por contagem de leitores não é compatível com essas configurações. Leitores Serverless pré-criados podem escalar sua capacidade de computação.
  aurora-036:
    q: Os desenvolvedores precisam de uma cópia completa de um banco de dados Aurora de produção de 5 TB para testes, criada em minutos e com baixo custo de armazenamento. Qual recurso se encaixa?
    a: "**Aurora cloning** (copy-on-write: compartilha páginas até que um dos lados as altere)."
  aurora-040:
    q: Quando uma linha é excluída no Aurora MySQL, uma função Lambda deve ser executada e encaminhar a alteração. Como o banco de dados pode chamar o Lambda diretamente?
    a: Com as funções nativas lambda_sync ou lambda_async do Aurora MySQL, após conceder ao cluster acesso ao Lambda.
  aurora-049:
    q: Quanto armazenamento de backup automatizado do Amazon Aurora está incluído sem custo adicional?
    a: Uma quantidade igual ao tamanho mais recente do volume do cluster. Apenas o uso de backup além desse limite é cobrado.
  aurora-060:
    q: Como o Aurora MySQL pode invocar o AWS Lambda quando uma linha de tabela é alterada?
    a: Use um gatilho de linha que chame uma função nativa do Lambda, como lambda_async, e monte a entrada a partir dos valores da linha.
  aurora-083:
    q: Uma aplicação se conecta ao Amazon Aurora por meio do endpoint de uma instância de banco de dados e para de funcionar após um failover. Quais endpoints ela deve usar?
    a: |-
      **O endpoint de cluster para gravações e o endpoint de leitor para leituras.**
      Um endpoint de instância sempre aponta para uma única instância. Reserve-o para diagnóstico ou ajuste.
---
O Aurora oferece controles separados para capacidade de leitores e conexões de banco de dados, além de formas de clonar dados e invocar o Lambda. Escolha o recurso que corresponde ao problema: escalar leitores, reutilizar conexões, criar um cluster de teste ou chamar uma função.

### Como funciona

1. Registre o cluster no Application Auto Scaling sob o namespace `rds` e a dimensão `rds:cluster:ReadReplicaCount`. Os destinos predefinidos usam a média de CPU ou de conexões dos leitores.
2. Conecte os clientes ao endpoint do RDS Proxy. O proxy gerencia conexões reutilizáveis de banco de dados separadamente das conexões de cliente. Defina MaxConnectionsPercent para limitar as conexões de banco de dados como uma porcentagem de `max_connections`.
3. Crie um clone do Aurora para um ambiente de teste. Ele inicialmente compartilha páginas de dados com a origem usando copy-on-write, o que usa pouco espaço extra.
4. Dê a um cluster Aurora MySQL acesso ao Lambda e, em seguida, chame uma função a partir do SQL usando `lambda_sync` ou `lambda_async`.

### Dicas para a prova

- Se a questão mencionar invocar o Lambda quando uma linha do Aurora MySQL for alterada, pense em um gatilho de linha chamando `lambda_async`, porque o gatilho é executado para cada linha modificada e pode passar valores da linha.

- Se a questão mencionar que muitos clientes precisam de um limite nas conexões de banco de dados, pense em RDS Proxy e MaxConnectionsPercent, porque o proxy reutiliza conexões de banco de dados.
- Se a questão mencionar criar um cluster de teste rápido e econômico em espaço a partir de dados de produção, pense em Aurora cloning, porque o clone inicialmente compartilha páginas de dados.
- Se a questão mencionar que o Aurora MySQL deve chamar o Lambda via SQL, pense em `lambda_sync` ou `lambda_async`, porque essas funções nativas invocam o Lambda após o cluster ter acesso.
- Se a questão mencionar examinar uma única instância do Aurora para diagnóstico, pense em endpoint de instância, porque os outros endpoints podem se conectar a qualquer instância adequada.

### Para lembrar

- As métricas predefinidas de leitor são `RDSReaderAverageCPUUtilization` e `RDSReaderAverageDatabaseConnections`.
- `MaxDatabaseConnectionsAllowed` pode ser menor do que o cálculo percentual porque o RDS Proxy reserva conexões internas. O proxy não abre todas as conexões permitidas antecipadamente.
- O armazenamento de backup automatizado até o tamanho mais recente do volume do cluster é gratuito.

> **Pegadinha:** O Aurora Auto Scaling não pode adicionar leitores a um cluster secundário do Global Database ou a um cluster Aurora Serverless v2. Em vez disso, leitores Serverless pré-criados escalam a capacidade de computação.
