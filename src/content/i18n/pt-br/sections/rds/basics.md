---
source: 985cb7e83b97
title: Fundamentos de disponibilidade e escalabilidade do RDS
facts:
  multi-az-basic: Uma implantação Multi-AZ do RDS mantém uma instância de banco de dados standby em outra Zona de Disponibilidade para failover; no formato com uma standby, a instância standby não atende leituras.
  read-replica-basic: Uma réplica de leitura do RDS é uma cópia somente leitura de uma instância de banco de dados que absorve consultas de leitura da primária em cargas de trabalho com muitas leituras.
  cluster-readers: Um cluster de banco de dados Multi-AZ do RDS possui uma instância gravadora e duas instâncias leitoras em Zonas de Disponibilidade separadas; as leitoras atendem consultas e são alvos de failover.
  cluster-console: Um cluster de banco de dados Multi-AZ pode ser criado no console do Amazon RDS.
  automatic-endpoint-failover: Quando uma instância de banco de dados Multi-AZ do RDS sofre failover, o RDS redireciona automaticamente seu nome DNS existente para a instância standby; as aplicações devem se reconectar.
  replica-promotion-recovery: Recuperar uma instância primária com falha do RDS usando uma réplica de leitura de instância de banco de dados exige promover a réplica e direcionar o tráfego do banco de dados para ela.
  engines: O Amazon RDS executa Db2, MariaDB, MySQL, Oracle, PostgreSQL e SQL Server; o Amazon Aurora é uma família de mecanismos separada com seu próprio guia.
cards:
  rds-073:
    q: Um banco de dados RDS precisa sobreviver à perda de uma Zona de Disponibilidade. Qual recurso se encaixa?
    a: Implantação Multi-AZ, com uma instância standby em outra Zona de Disponibilidade.
  rds-074:
    q: Um banco de dados está sobrecarregado por consultas de relatórios. Qual recurso do RDS absorve as leituras?
    a: Réplicas de leitura, cópias somente leitura que atendem às consultas.
  rds-075:
    q: Uma instância standby do RDS Multi-AZ (implantação com uma standby) atende tráfego de leitura?
    a: Não. Ela serve para failover; réplicas de leitura atendem leituras.
  rds-109:
    q: Qual implantação Multi-AZ do Amazon RDS atende leituras a partir de suas instâncias standby?
    a: Um cluster de banco de dados Multi-AZ possui duas instâncias leitoras que atendem leituras e podem se tornar a instância gravadora.
  rds-121:
    q: É possível criar um cluster de banco de dados Multi-AZ do Amazon RDS no AWS Management Console?
    a: Sim. Escolha cluster de banco de dados Multi-AZ ao criar um banco de dados no console do RDS.
  rds-129:
    q: Um banco de dados Amazon RDS precisa de recuperação automática contra uma falha de Zona de Disponibilidade mantendo o mesmo nome de endpoint. Qual implantação se encaixa?
    a: Uma implantação de instância de banco de dados Multi-AZ. O RDS redireciona o endpoint para a instância standby; as aplicações se reconectam usando o mesmo nome.
  rds-130:
    q: Uma réplica de leitura de instância de banco de dados do Amazon RDS substitui automaticamente uma primária com falha como uma instância standby Multi-AZ?
    a: Não. Promova a réplica de leitura e redirecione o tráfego do banco de dados para a instância promovida.
  rds-191:
    q: Uma empresa deseja migrar um banco de dados Oracle ou SQL Server para um serviço gerenciado mantendo o mesmo mecanismo. Amazon RDS ou Amazon Aurora se encaixa?
    a: |-
      **Amazon RDS**, que executa ambos os mecanismos.
      - O Aurora funciona apenas com MySQL e PostgreSQL.
---
O Amazon RDS melhora a disponibilidade com instâncias standby Multi-AZ e escala leituras com réplicas de leitura.

### Como funciona

1. O Multi-AZ mantém uma cópia standby em outra Zona de Disponibilidade.
2. Se a primária falhar, o RDS faz failover para a instância standby.
3. As réplicas de leitura copiam os dados para que as aplicações possam enviar leituras a elas.

### Dicas para a prova

- Se a questão mencionar recuperar uma primária com falha do RDS usando uma réplica de leitura, pense em promoção e redirecionamento de tráfego, pois não é um failover automático Multi-AZ.
- Se a questão mencionar failover automático do RDS com o mesmo nome de endpoint, pense em instância de banco de dados Multi-AZ, pois o RDS atualiza o DNS para a instância standby.
- Se a questão mencionar criar um cluster de banco de dados RDS Multi-AZ interativamente, pense no console do RDS, pois ele suporta a criação do cluster.
- Se a questão mencionar que uma implantação Multi-AZ do RDS precisa atender leituras a partir de sua capacidade standby, pense em um cluster de banco de dados Multi-AZ, pois suas duas leitoras atendem leituras e suportam failover.
- Se a questão mencionar alta disponibilidade para o RDS, pense em Multi-AZ.
- Se a questão mencionar excesso de leituras, pense em réplicas de leitura.

### Para lembrar

- Multi-AZ: disponibilidade. Réplicas de leitura: escalabilidade de leitura.
- Mecanismos do RDS: Db2, MariaDB, MySQL, Oracle, PostgreSQL e SQL Server.

> **Pegadinha:** Em uma implantação de instância de banco de dados Multi-AZ, a instância standby não recebe tráfego de leitura. Em um cluster de banco de dados Multi-AZ, as instâncias leitoras recebem.
