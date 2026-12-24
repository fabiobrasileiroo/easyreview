---
source: e599753c7ae8
title: Pool de conexões do RDS Proxy
facts:
  pooling: O RDS Proxy compartilha e reutiliza conexões de banco de dados para reduzir a sobrecarga de abrir conexões para cada requisição de cliente.
  proxy-auth: O RDS Proxy pode exigir autenticação do IAM para clientes e usar autenticação de banco de dados do IAM ou credenciais do Secrets Manager para conexões com o banco de dados.
  proxy-failover: O RDS Proxy pode se conectar a uma instância standby durante uma falha do banco de dados enquanto preserva as conexões da aplicação.
  client-endpoint: Os clientes se conectam ao RDS Proxy, enquanto o proxy gerencia conexões separadas com o banco de dados.
  pinning: A fixação de sessão (session pinning) do RDS Proxy reserva uma conexão subjacente de banco de dados para uma sessão de cliente até que essa sessão termine, reduzindo a reutilização.
  load-shedding: O RDS Proxy pode enfileirar ou limitar requisições e rejeitar conexões de clientes quando os limites configurados são excedidos.
  cache-reads: Armazenar em cache resultados de consultas relacionais repetidas no ElastiCache reduz leituras repetidas no banco de dados; uma falha de cache consulta o banco de dados e armazena o resultado.
  cache-consistency: O cache de consultas é inadequado quando as consultas exigem consistência forte ou consistência de leitura após gravação (read-after-write) dentro de transações com múltiplas instruções.
  proxy-endpoints: O endpoint padrão de um proxy é provisionado em duas Zonas de Disponibilidade escolhidas a partir de suas sub-redes; até 20 endpoints adicionais podem ser adicionados por proxy.
  proxy-engine-support: O RDS Proxy oferece suporte a versões elegíveis do RDS para MariaDB, MySQL, PostgreSQL e SQL Server, além de Aurora MySQL e Aurora PostgreSQL.
  proxy-managed-scaling: O RDS Proxy é totalmente gerenciado e escala automaticamente sua capacidade de acordo com a demanda da aplicação.
  proxy-client-tls: Os clientes podem exigir TLS/SSL ao se conectar a um endpoint do RDS Proxy; o proxy pode aceitar uma versão de TLS mais recente do que a do banco de dados subjacente.
  mysql-connect-errors: No Aurora MySQL, max_connect_errors controla quando um host cliente é bloqueado após tentativas sucessivas de conexão interrompidas; não tem efeito quando skip_name_resolve é 1.
  proxy-read-only-endpoint: Para um cluster Aurora, um endpoint somente leitura adicional do RDS Proxy distribui consultas de leitura entre as instâncias leitoras; o endpoint padrão do proxy é de leitura/gravação.
  proxy-require-tls: A configuração Require Transport Layer Security de um RDS Proxy impõe TLS/SSL para todas as conexões de clientes.
cards:
  rds-002:
    q: Invocações curtas do Lambda abrem conexões repetidamente e esgotam o limite de conexões de um banco de dados RDS. O que a equipe deve usar?
    a: RDS Proxy. Aponte os clientes para o proxy para que ele compartilhe e reutilize conexões de backend com o banco de dados em vez de abrir uma para cada requisição de cliente.
  rds-031:
    q: Uma aplicação que usa o RDS Proxy altera o estado da sessão e as conexões de banco de dados permanecem dedicadas a clientes individuais. O que explica a baixa reutilização?
    a: Fixação de sessão (session pinning). O proxy reserva uma conexão de backend até que a sessão do cliente termine para que o estado da sessão permaneça consistente.
  rds-033:
    q: Uma aplicação RDS repete consultas de leitura custosas cujos resultados toleram alguma defasagem. Qual técnica complementar reduz o trabalho de consulta ao banco de dados?
    a: Armazenar em cache os resultados reutilizáveis das consultas no ElastiCache. Um acerto de cache evita uma consulta repetida ao banco de dados. Evite isso para consultas que exigem consistência forte.
  rds-034:
    q: Adicionar o RDS Proxy garante que toda conexão recebida seja aceita durante sobrecarga?
    a: Não. O proxy pode enfileirar ou limitar a demanda, e rejeita conexões se os limites configurados forem excedidos.
  rds-085:
    q: Uma equipe está escolhendo o RDS Proxy para um banco de dados Amazon RDS for Oracle. Esse mecanismo é compatível?
    a: Não. O RDS Proxy oferece suporte a versões elegíveis do RDS para MariaDB, MySQL, PostgreSQL e SQL Server, além de Aurora MySQL e Aurora PostgreSQL.
  rds-086:
    q: Uma aplicação precisa de pool de conexões de banco de dados, mas sua equipe não pode operar nem escalar servidores proxy. Qual recurso do Amazon RDS se encaixa?
    a: RDS Proxy. A AWS gerencia o proxy e escala sua capacidade automaticamente com a demanda.
  rds-096:
    q: Uma aplicação se conecta ao Amazon RDS por meio do RDS Proxy e precisa criptografar a conexão entre cliente e proxy. O que suas configurações de conexão devem exigir?
    a: TLS/SSL para o endpoint do RDS Proxy. Defina o requisito de TLS na configuração de conexão do cliente.
  rds-137:
    q: Uma aplicação abre repetidamente conexões de curta duração e esgota seu limite de conexões do Amazon RDS. O que o operador deve configurar?
    a: Apontar a aplicação para o RDS Proxy para que ele possa compartilhar e reutilizar conexões de banco de dados.
  rds-176:
    q: Uma aplicação usa o RDS Proxy com um cluster Aurora, mas todas as leituras vão para o gravador. Como as leituras podem ir para os leitores e ainda usar o proxy?
    a: |-
      Crie um endpoint somente leitura no proxy e envie as consultas de leitura para ele. Ele as distribui entre as instâncias leitoras.
      O endpoint padrão do proxy é de leitura/gravação.
  rds-177:
    q: Uma equipe de segurança deve recusar toda conexão de cliente não criptografada que passe pelo RDS Proxy, independentemente do que os clientes escolherem. Qual configuração faz isso?
    a: |-
      Require Transport Layer Security no proxy. Ela impõe TLS para todas as conexões de clientes.
      Uma opção de TLS no cliente protege apenas aquele cliente.
diagrams:
  rds-proxy-client-backend:
    title: Conexões de clientes e conexões de banco de dados compartilhadas
    nodes:
      client:
        label: Aplicação
        sub: muitas conexões curtas
      proxy:
        sub: pool de backend compartilhado
      db:
        label: Banco de dados
        sub: conexões limitadas
    edges:
      client>proxy: conecta
      proxy>db: reutiliza pool
    steps:
      - As conexões da aplicação terminam no endpoint do proxy.
      - O proxy compartilha conexões de banco de dados até o limite configurado; a fixação de sessão reduz o compartilhamento.
---
O RDS Proxy reduz a pressão de conexões mantendo um pool compartilhado de conexões de banco de dados. Um pool de conexões é um conjunto de conexões abertas que os clientes podem reutilizar. O guia do RDS Proxy descreve a reutilização, a autenticação e a recuperação por meio de uma instância standby após falha do banco de dados.

### Como funciona

1. Aponte os clientes da aplicação para o endpoint do proxy, o endereço de conexão do proxy. As conexões dos clientes terminam ali; o RDS Proxy gerencia conexões separadas com o banco de dados.
2. O proxy compartilha conexões de backend entre as requisições dos clientes. Ele pode exigir autenticação do IAM, que usa identidades da AWS, e se conectar ao banco de dados usando autenticação do IAM ou credenciais do Secrets Manager.
3. Sob sobrecarga, o proxy pode enfileirar ou limitar requisições e rejeitar conexões de clientes quando os limites configurados são excedidos.
4. Fique atento à fixação de sessão (session pinning), em que um cliente mantém uma conexão de backend até que sua sessão termine. Isso reduz o compartilhamento. Para leituras repetidas que toleram resultados defasados, o cache de consultas no ElastiCache pode reduzir o trabalho do banco de dados: uma falha de cache consulta o banco de dados e armazena o resultado.
5. Verifique a elegibilidade de mecanismo e versão: os mecanismos RDS compatíveis com o RDS Proxy incluem SQL Server, PostgreSQL, MySQL e MariaDB. Ele também oferece suporte a Aurora PostgreSQL e MySQL. A AWS gerencia e escala a capacidade do proxy.
6. Exija TLS/SSL nas configurações de conexão do cliente para criptografar a conexão com o proxy. A versão de TLS entre cliente e proxy pode ser diferente da versão usada com o banco de dados.

### Dicas para a prova

- Se a questão mencionar se max_connect_errors do Aurora MySQL define o limite de conexões simultâneas, pense não. Ele diz respeito a requisições interrompidas sucessivas de um host cliente e não tem efeito quando skip_name_resolve é 1, porque no Aurora MySQL, max_connect_errors controla quando um host cliente é bloqueado após tentativas sucessivas de conexão interrompidas; ele não tem efeito quando skip_name_resolve é 1.
- Se a questão mencionar picos de invocações curtas do Lambda esgotando conexões do RDS, pense em RDS Proxy, porque ele reutiliza conexões entre requisições de clientes.
- Se a questão mencionar consultas de leitura repetidas consumindo CPU do banco de dados, pense em cache de consultas quando resultados defasados forem aceitáveis, porque um acerto de cache evita outra consulta ao banco de dados.
- Se a questão mencionar conexões em pool e leituras em réplicas do Aurora, pense em um endpoint somente leitura no RDS Proxy, porque o endpoint padrão do proxy é de leitura/gravação.

### Para lembrar

- A fixação de sessão (session pinning) vincula uma conexão de backend a uma sessão de cliente até que ela termine.
- O proxy pode enfileirar ou limitar requisições e rejeitar conexões quando os limites configurados são excedidos.
- Exija TLS no proxy para impor criptografia para todos os clientes.

> **Pegadinha:** Um proxy compartilha conexões, mas ainda possui limites de capacidade. Ele pode rejeitar demanda, e a fixação (pinning) pode reduzir a reutilização. O cache de consultas também exige uma decisão de consistência: evite-o para leituras que devem sempre refletir a gravação mais recente.
