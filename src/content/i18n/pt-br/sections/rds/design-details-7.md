---
source: 3743c51d8224
title: Posicionamento e conectividade do RDS
facts:
  oracle-rac: O Amazon RDS for Oracle não oferece suporte ao Oracle Real Application Clusters (RAC); a AWS direciona cargas de trabalho de alta disponibilidade para o Multi-AZ.
  subnet-group-placement: Um grupo de sub-redes de banco de dados do RDS lista as sub-redes elegíveis da VPC; o RDS seleciona uma sub-rede e um endereço IP desse grupo ao posicionar uma instância de banco de dados.
  cluster-engines: Os mecanismos de banco de dados disponíveis para um cluster de banco de dados RDS Multi-AZ são MySQL e PostgreSQL.
  public-ip: Uma instância de banco de dados RDS acessível publicamente possui um endereço IP público, além do seu endereço privado na VPC.
  aurora-proxy-failover: Para bancos de dados Aurora Multi-AZ, o RDS Proxy ignora os caches de DNS e pode reduzir o tempo de failover em até 66%.
cards:
  rds-016:
    q: Uma migração para o RDS for Oracle exige o Oracle RAC para disponibilidade. Esse recurso tem suporte?
    a: Não. O RDS for Oracle não oferece suporte ao Oracle RAC. Use o RDS Multi-AZ para atender ao requisito de standby gerenciado e failover.
  rds-088:
    q: Ao criar uma instância de banco de dados do Amazon RDS em uma VPC, o que controla quais sub-redes o RDS pode escolher para o posicionamento?
    a: O grupo de sub-redes de banco de dados. Ele lista as sub-redes elegíveis da VPC das quais o RDS seleciona uma sub-rede e um endereço IP.
  rds-093:
    q: Uma equipe que está escolhendo o Amazon RDS precisa de um cluster de banco de dados Multi-AZ com réplicas de leitura. Quais mecanismos de banco de dados ela pode selecionar?
    a: MySQL ou PostgreSQL. Os clusters de banco de dados RDS Multi-AZ oferecem suporte a esses dois mecanismos.
  rds-150:
    q: Qual endereço permite que uma instância de banco de dados do Amazon RDS acessível publicamente seja alcançada de fora da sua VPC?
    a: Um endereço IP público, sujeito aos controles de acesso à rede.
  rds-149:
    q: O RDS Proxy garante uma redução de pelo menos 66% no tempo de failover do Aurora Multi-AZ?
    a: Não. A AWS descreve uma redução de até 66%, não um mínimo.
---
O posicionamento e a conectividade do RDS dependem das sub-redes em um grupo de sub-redes de banco de dados, da acessibilidade da instância e do mecanismo de banco de dados selecionado. Esses detalhes também importam ao escolher um cluster Multi-AZ ou planejar o failover do Aurora com o RDS Proxy.

### Como funciona

1. Um grupo de sub-redes de banco de dados lista as sub-redes da VPC elegíveis para posicionamento. O RDS seleciona uma sub-rede e um endereço IP desse grupo para uma instância de banco de dados.
2. Uma instância de banco de dados acessível publicamente possui tanto um endereço IP público quanto o seu endereço privado na VPC.
3. Os clusters de banco de dados RDS Multi-AZ estão disponíveis para MySQL e PostgreSQL.
4. O RDS for Oracle não oferece suporte ao Oracle Real Application Clusters (RAC). A AWS direciona cargas de trabalho de alta disponibilidade para o Multi-AZ.
5. Para bancos de dados Aurora Multi-AZ, o RDS Proxy ignora os caches de DNS e pode reduzir o tempo de failover em até 66%.

### Dicas para a prova

- Se a questão mencionar que o RDS deve escolher entre sub-redes elegíveis da VPC, pense em grupo de sub-redes de banco de dados, porque o RDS seleciona uma sub-rede e um endereço IP desse grupo.
- Se a questão mencionar que uma instância de banco de dados RDS acessível publicamente precisa de um endereço além do seu endereço privado na VPC, pense em endereço IP público, porque ela possui ambos.
- Se a questão mencionar que um cluster de banco de dados RDS Multi-AZ é necessário, pense em MySQL ou PostgreSQL, porque esses são os mecanismos disponíveis.
- Se a questão mencionar que uma carga de trabalho do RDS for Oracle exige Oracle RAC, pense em sem suporte, porque o RDS for Oracle não oferece suporte ao RAC; a AWS direciona cargas de trabalho de alta disponibilidade para o Multi-AZ.
- Se a questão mencionar que o RDS Proxy deve garantir pelo menos 66% de redução no tempo de failover do Aurora Multi-AZ, pense em não, porque a AWS afirma que ele pode reduzir o tempo de failover em até 66%.

### Para lembrar

- Um grupo de sub-redes de banco de dados lista as sub-redes elegíveis; o RDS seleciona a sub-rede e o endereço IP.
- Uma instância de banco de dados RDS acessível publicamente possui endereços IP público e privado.
- Os clusters de banco de dados RDS Multi-AZ oferecem suporte a MySQL e PostgreSQL.
- O RDS Proxy pode reduzir o tempo de failover do Aurora Multi-AZ em até 66%.

> **Pegadinha:** “Até 66%” não é uma redução mínima garantida no tempo de failover do Aurora Multi-AZ.
