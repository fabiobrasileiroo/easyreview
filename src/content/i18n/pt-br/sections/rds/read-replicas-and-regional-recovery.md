---
source: dd564d4baa77
title: Réplicas de leitura e recuperação regional
facts:
  async-reads: As réplicas de leitura do RDS usam replicação assíncrona do mecanismo para descarregar cargas de trabalho de leitura compatíveis da origem.
  replica-lag: A replicação assíncrona do RDS pode retornar dados desatualizados; ReplicaLag mede o atraso em relação à origem em segundos para mecanismos compatíveis.
  manual-count: As réplicas de leitura de instâncias de banco de dados do RDS devem ser criadas e removidas manualmente, em vez de serem escaladas automaticamente conforme a demanda de leitura.
  backup-prerequisite: A origem de uma réplica de leitura do RDS deve ter a retenção de backup habilitada.
  regional-copy: Réplicas de leitura de instâncias de banco de dados do RDS compatíveis podem residir em uma Região diferente da origem.
  promote: Promover uma réplica de leitura do RDS a torna uma instância de banco de dados independente e encerra sua relação de replicação com a origem.
  recovery-steps: Para recuperação usando uma réplica de leitura, promova-a, redirecione o tráfego do banco de dados para ela e crie uma réplica substituta.
  promotion-reboot: A promoção de uma réplica de leitura reinicializa a instância e pode levar vários minutos ou mais.
  replica-multi-az: Uma réplica de leitura do RDS compatível pode ter seu próprio standby Multi-AZ, independentemente do tipo de implantação da origem.
  local-transfer: O RDS não cobra pela transferência de dados de replicação para uma réplica de leitura na mesma Região.
  regional-transfer: As cobranças de transferência de réplica de leitura entre Regiões se aplicam ao snapshot inicial e às alterações contínuas que saem da Região de origem.
  replica-compute: As réplicas de leitura do RDS são faturadas como instâncias de banco de dados padrão de acordo com sua classe de instância.
  mysql-packet: A replicação do RDS for MySQL pode parar se o max_allowed_packet da réplica for menor que o da origem; use valores correspondentes em seus grupos de parâmetros para resolver esse erro.
  instance-class-capacity: A classe de instância de banco de dados do RDS determina a capacidade de computação e memória da instância.
  replica-endpoint: Cada réplica de leitura de instância de banco de dados do RDS tem seu próprio endpoint. Com várias réplicas, a aplicação decide como distribuir as leituras entre elas.
  cluster-reader-endpoint: Um cluster de banco de dados Multi-AZ do RDS possui um endpoint de leitura que envia conexões somente leitura para suas instâncias de leitura.
  replica-transit-encryption: O RDS criptografa os dados que trafegam entre uma instância de banco de dados de origem e suas réplicas de leitura, inclusive entre Regiões.
  replica-secure-channel: Para uma réplica de leitura entre Regiões, o RDS configura o canal seguro para a origem e adiciona a configuração de segurança necessária.
  replica-chain: O RDS for MySQL, o RDS for MariaDB e o RDS for PostgreSQL 14.1 ou posterior podem criar uma réplica de leitura a partir de outra réplica de leitura; o RDS for Oracle, SQL Server e Db2 não podem.
  replica-chain-load: Em uma cadeia de réplicas de leitura do RDS for PostgreSQL, cada réplica envia as alterações para a próxima, o que reduz essa carga da origem. Uma cadeia tem no máximo três níveis.
  sqlserver-cross-region: O RDS for SQL Server Enterprise Edition oferece suporte a réplicas de leitura, inclusive em outra Região; uma origem criptografada precisa de uma chave do KMS da Região da réplica.
cards:
  rds-008:
    q: Como as réplicas de leitura de instâncias de banco de dados do RDS escalam leituras e o que acontece quando uma é promovida?
    a: Elas recebem alterações de forma assíncrona e podem retornar dados desatualizados. Adicione ou remova réplicas manualmente. A promoção cria um banco de dados independente e encerra a replicação a partir da origem.
  rds-009:
    q: Uma Região de origem do RDS está indisponível e existe uma réplica de leitura entre Regiões. Quais etapas de recuperação e custos a equipe deve esperar?
    a: Promova a réplica, redirecione o tráfego do banco de dados e estabeleça uma réplica substituta. A replicação assíncrona pode deixar gravações recentes faltando. A transferência entre Regiões do snapshot e das alterações gera cobranças.
  rds-017:
    q: Uma réplica de relatórios do RDS deve sobreviver a uma falha de Zona de Disponibilidade sem ser promovida e desconectada de sua origem. O que a equipe deve configurar?
    a: Uma implantação Multi-AZ para a réplica de leitura compatível. Seu próprio standby fornece suporte a failover independentemente da implantação da origem.
  rds-018:
    q: Como o preço da replicação de réplicas de leitura do RDS difere dentro de uma mesma Região e entre Regiões?
    a: A transferência de replicação na mesma Região não tem custo. A transferência entre Regiões do snapshot inicial e das alterações contínuas é faturada. As cobranças da instância da réplica ainda se aplicam.
  rds-019:
    q: Uma equipe de RDS desabilitou os backups automatizados em uma instância de banco de dados de origem e deseja uma réplica de leitura. O que deve mudar primeiro?
    a: Habilitar a retenção de backup na origem. A API de criação de réplica de leitura exige isso.
  rds-020:
    q: Promover uma réplica de leitura do RDS fornece uma troca de função instantânea e reversível?
    a: Não. A promoção reinicializa a réplica e encerra sua relação de replicação com a origem. Planeje o redirecionamento de tráfego e uma réplica substituta.
  rds-039:
    q: Uma empresa precisa de uma opção de recuperação de desastres regional para um banco de dados RDS. Como uma réplica de leitura entre Regiões pode ajudar?
    a: Promova a réplica se a Região de origem estiver indisponível e, em seguida, redirecione o tráfego do banco de dados. A replicação assíncrona pode deixar gravações recentes faltando.
  rds-151:
    q: Como uma equipe pode fornecer mais computação e memória a uma instância de banco de dados do Amazon RDS?
    a: Escolha uma classe de instância com maior capacidade de computação e memória.
  rds-178:
    q: Uma equipe adiciona três réplicas de leitura a uma instância de banco de dados do Amazon RDS for PostgreSQL, mas a carga na origem não diminui. Qual é a causa provável?
    a: |-
      A aplicação ainda se conecta à origem. Cada réplica de leitura tem seu próprio endpoint, e a aplicação deve enviar as leituras para lá e distribuí-las.
      Um endpoint de leitura compartilhado é um recurso de clusters de banco de dados Multi-AZ do RDS, não de réplicas de instâncias de banco de dados.
  rds-179:
    q: Uma equipe precisa criar uma VPN ou emparelhamento de VPC para criptografar a replicação para uma réplica de leitura entre Regiões do Amazon RDS?
    a: Não. O RDS configura o canal seguro e criptografa os dados em trânsito entre a origem e a réplica.
  rds-180:
    q: Uma origem do RDS for PostgreSQL está ocupada enviando alterações para muitas réplicas de leitura. Como a equipe pode adicionar réplicas com menos carga nela?
    a: |-
      Crie novas réplicas a partir de uma réplica existente, em uma cadeia de até três níveis.
      Cada nível é outra cópia assíncrona, portanto a última réplica pode ficar ainda mais atrasada em relação à origem.
  rds-195:
    q: O Amazon RDS for SQL Server pode manter uma réplica de leitura em outra Região para recuperação, assim como o MySQL?
    a: |-
      Sim, com a Enterprise Edition.
      Para uma origem criptografada, informe uma chave do KMS da Região da réplica.
diagrams:
  rds-regional-replica-promotion:
    title: Réplica entre Regiões antes e depois da promoção
    nodes:
      source:
        label: Banco de dados de origem
        sub: Região A
      replica:
        label: Réplica de leitura
        sub: "Região B: antes da recuperação"
      writer:
        label: BD independente
        sub: "Região B: após a promoção"
    steps:
      - As alterações fluem da origem para a réplica entre Regiões e podem sofrer atraso.
      - A promoção reinicializa a réplica e encerra a replicação da origem; redirecione o tráfego da aplicação para o banco de dados independente.
---
Uma réplica de leitura é uma cópia de banco de dados usada para retirar consultas de leitura de uma origem do RDS. Réplicas compatíveis também podem fornecer uma cópia de recuperação em outra Região. O guia de réplicas de leitura do RDS explica que a replicação é assíncrona: a origem pode confirmar uma gravação antes que a réplica a receba.

### Como funciona

1. Habilite a retenção de backup na origem e, em seguida, crie uma réplica de leitura compatível. O RDS inicializa a cópia e usa o mecanismo de replicação do banco para enviar as alterações.
2. Envie cargas de trabalho de relatórios ou outras leituras compatíveis para a réplica. Monitore `ReplicaLag`, o atraso em segundos em relação à origem; gravações recentes podem ainda não estar visíveis.
3. Para recuperação regional, crie a réplica em outra Região antes de uma interrupção. Uma réplica compatível também pode ter seu próprio standby Multi-AZ, independente da configuração da origem.
4. Quando a recuperação exigir um novo banco de dados gravável, promova a réplica. O RDS a reinicializa e encerra a replicação a partir da origem antiga. Redirecione a aplicação e crie uma réplica substituta.
5. Para uma réplica do MySQL parada por erro de tamanho de pacote, iguale `max_allowed_packet` nos grupos de parâmetros da origem e da réplica.

### Dicas para a prova

- Se a questão mencionar que uma carga de trabalho do RDS precisa de mais computação e memória, pense em uma classe de instância de banco de dados maior e adequada, pois a classe determina essas capacidades.
- Se a questão mencionar que consultas de relatórios sobrecarregam a origem, pense em réplicas de leitura, pois elas movem o trabalho de leitura para instâncias de banco de dados separadas.
- Se a questão mencionar recuperar em outra Região com uma cópia de banco de dados em execução, pense na promoção de uma réplica de leitura entre Regiões, pois a réplica pode se tornar independente. Considere as gravações recentes que ainda não foram replicadas.
- Se a questão mencionar que a réplica de relatórios também precisa de failover de Zona de Disponibilidade, pense em Multi-AZ para essa réplica, pois ela pode ter seu próprio standby.
- Se a replicação do RDS for MySQL parar por erro de tamanho de pacote, compare `max_allowed_packet` na origem e na réplica.
- Se a questão mencionar que existem réplicas, mas a origem continua sobrecarregada, pense nas configurações de conexão da aplicação, pois cada réplica tem seu próprio endpoint.
- Se a questão mencionar que a própria replicação sobrecarrega a origem, pense em uma réplica de uma réplica, pois a réplica repassa as alterações adiante.

### Para lembrar

- Adicione e remova réplicas de leitura de instâncias de banco de dados do RDS manualmente; a quantidade não escala automaticamente com a demanda de leitura.
- A promoção pode levar vários minutos ou mais e interrompe a replicação a partir da origem.
- A transferência de replicação na mesma Região é gratuita. A transferência entre Regiões do snapshot inicial e das alterações contínuas é faturada.
- As instâncias de réplica têm suas próprias cobranças de instância de banco de dados padrão.
- O tráfego de replicação para réplicas de leitura do RDS é criptografado, inclusive entre Regiões.

> **Pegadinha:** Uma réplica de leitura entre Regiões não garante que toda gravação confirmada sobreviva a uma falha na origem. A replicação assíncrona pode deixar a cópia de recuperação desatualizada.
