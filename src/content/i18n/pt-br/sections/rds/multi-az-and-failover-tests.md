---
source: 339f58e7de76
title: Testes de Multi-AZ e failover
facts:
  instance-standby: Uma instância de banco de dados Multi-AZ copia alterações de forma síncrona para uma instância standby em outra Zona de Disponibilidade.
  standby-no-reads: A instância standby de uma instância de banco de dados Multi-AZ não pode atender leituras da aplicação.
  cluster-topology: Um cluster de banco de dados Multi-AZ tem um gravador e duas réplicas legíveis em três Zonas de Disponibilidade em uma Região.
  cluster-replication: Um cluster de banco de dados Multi-AZ usa replicação semissíncrona.
  automatic-failover: O RDS faz failover automático de uma instância de banco de dados Multi-AZ para sua instância standby após falhas de infraestrutura qualificadas.
  endpoint-reconnect: O failover de uma instância de banco de dados Multi-AZ altera o registro DNS do endpoint para a instância standby e exige que os clientes restabeleçam as conexões.
  failover-duration: O failover de uma instância de banco de dados Multi-AZ geralmente leva de 60 a 120 segundos e pode demorar mais com transações grandes ou durante a recuperação.
  jvm-dns: A AWS recomenda um tempo de vida de cache DNS do Java de no máximo 60 segundos para o failover do RDS.
  convert-instance: Uma instância de banco de dados Single-AZ existente pode ser modificada para Multi-AZ adicionando uma instância standby em outra Zona de Disponibilidade.
  conversion-io: A conversão de Single-AZ para Multi-AZ cria volumes standby a partir de um snapshot e habilita a replicação síncrona; o desempenho de gravação pode ser afetado.
  subnet-group-azs: Uma instância de banco de dados do RDS precisa de uma VPC com sub-redes em pelo menos duas Zonas de Disponibilidade, mesmo para Single-AZ, para que uma instância standby possa ser criada posteriormente.
  cluster-failover-time: O failover de um cluster de banco de dados Multi-AZ geralmente é concluído em menos de 35 segundos, assim que ambos os leitores tiverem aplicado as transações pendentes do gravador com falha.
  cluster-instance-endpoint: Um endpoint de instância de um cluster de banco de dados Multi-AZ do RDS endereça uma única instância de banco de dados; os endpoints de gravação e de leitura são mais adequados para conexões que precisam acompanhar o failover.
  cluster-endpoint-roles: Em um cluster de banco de dados Multi-AZ do RDS, o endpoint de cluster conecta-se ao gravador para leituras e gravações, enquanto o endpoint de leitura envia conexões somente leitura para as instâncias leitoras.
  primary-storage-failure: A falha do armazenamento subjacente à instância primária de uma instância de banco de dados Multi-AZ do RDS pode acionar o failover automático.
  multi-az-cost: Uma implantação de instância de banco de dados Multi-AZ do RDS custa mais que Single-AZ porque a instância standby adiciona recursos de instância e armazenamento.
  ebs-storage: Instâncias de banco de dados do RDS usam volumes do Amazon EBS para armazenamento de banco de dados e logs.
  aurora-shared-volume: Um cluster do Aurora mantém seus dados em um único volume de cluster compartilhado que é independente de suas instâncias de banco de dados.
  modify-failover: Além de falhas, uma aplicação de patch do sistema operacional, uma alteração na instância de banco de dados ou uma reinicialização com failover pode fazer uma instância de banco de dados Multi-AZ realizar failover.
  cluster-nvme: Clusters de banco de dados Multi-AZ do RDS usam tipos de instância com armazenamento NVMe local junto com volumes do Amazon EBS para armazenamento durável.
  cluster-write-latency: Clusters de banco de dados Multi-AZ geralmente têm menor latência de gravação do que instâncias de banco de dados Multi-AZ. Um commit exige confirmação de pelo menos um dos dois leitores.
cards:
  rds-003:
    q: Uma aplicação com RDS precisa de recuperação automática caso a Zona de Disponibilidade de seu banco de dados falhe. Qual implantação a equipe deve escolher?
    a: Uma instância de banco de dados Multi-AZ. O RDS mantém uma instância standby síncrona em outra Zona de Disponibilidade e faz failover automático após falhas qualificadas.
  rds-004:
    q: A instância standby de uma instância de banco de dados Multi-AZ do RDS pode atender consultas de relatórios?
    a: Não. Use uma réplica de leitura ou um cluster de banco de dados Multi-AZ com réplicas legíveis. A única instância standby é reservada para failover.
  rds-005:
    q: Uma instância de banco de dados Multi-AZ do RDS sofreu failover, mas a aplicação ainda usa uma conexão antiga. O que a aplicação deve fazer?
    a: Resolver o endpoint do banco de dados novamente e reconectar. O RDS atualiza seu registro DNS, mas as conexões existentes precisam ser restabelecidas.
  rds-015:
    q: Uma equipe precisa recriar uma instância de banco de dados Single-AZ do RDS existente para obter uma instância standby Multi-AZ?
    a: Não. Modifique a instância existente para habilitar Multi-AZ. Planeje um possível impacto no desempenho de gravação enquanto a instância standby é inicializada.
  rds-079:
    q: Uma carga de trabalho do RDS for PostgreSQL precisa de failover mais rápido do que os 60 a 120 segundos de uma instância de banco de dados Multi-AZ, além de instâncias standby legíveis. Qual implantação do RDS se encaixa?
    a: "Um **cluster de banco de dados Multi-AZ**: um gravador e duas réplicas legíveis em três AZs. O failover normalmente leva **menos de 35 segundos**."
  rds-092:
    q: Uma aplicação com cluster de banco de dados Multi-AZ do Amazon RDS usa um endpoint de instância individual para gravações. Qual endpoint oferece melhor suporte à reconexão após o failover do gravador?
    a: O endpoint de gravação do cluster. Ele acompanha o gravador atual; um endpoint de instância identifica uma instância de banco de dados específica.
  rds-094:
    q: Um cluster de banco de dados Multi-AZ do Amazon RDS atende atualizações de pedidos e relatórios somente leitura. Quais endpoints a aplicação deve usar?
    a: O endpoint de gravação do cluster para atualizações e o endpoint de leitura para relatórios. O endpoint de leitura cria conexões somente leitura para instâncias leitoras.
  rds-115:
    q: O que acontece se o armazenamento sob uma instância de banco de dados primária Multi-AZ do Amazon RDS falhar?
    a: O RDS pode fazer failover automático para a instância standby.
  rds-117:
    q: Por que uma implantação de instância de banco de dados Multi-AZ do Amazon RDS custa mais que Single-AZ?
    a: A instância standby adiciona recursos de instância e armazenamento.
  rds-181:
    q: Uma instância de banco de dados Multi-AZ do RDS sofreu failover, embora nenhuma Zona de Disponibilidade tenha tido problemas. Cite ações planejadas que podem causar isso.
    a: |-
      Uma aplicação de patch no sistema operacional durante a janela de manutenção, uma modificação da instância de banco de dados ou uma reinicialização com failover.
      Os clientes devem se reconectar, assim como após uma falha.
  rds-182:
    q: Uma carga de trabalho do Amazon RDS for MySQL precisa de menor latência de gravação que uma instância de banco de dados Multi-AZ e de instâncias standby legíveis, sem migrar para o Aurora. Qual opção se encaixa?
    a: |-
      Um cluster de banco de dados Multi-AZ do RDS. Ele usa tipos de instância com armazenamento NVMe local, e a confirmação de um leitor é suficiente para um commit.
      Seus dois leitores também atendem leituras.
diagrams:
  rds-instance-multi-az:
    title: Caminhos de conexão e replicação de instância de banco de dados Multi-AZ
    nodes:
      app:
        label: Aplicação
        sub: conecta via endpoint
      primary:
        label: Primária
        sub: "AZ A: leituras e gravações"
      standby:
        sub: "AZ B: sem leituras de clientes"
    edges:
      app>primary: SQL
      primary>standby: síncrona
    steps:
      - A aplicação se conecta à primária por meio do endpoint do banco de dados.
      - O RDS copia alterações de forma síncrona para a standby; após o failover, o endpoint aponta para essa standby e os clientes se reconectam.
---
O Multi-AZ mantém cópias do banco de dados em Zonas de Disponibilidade (AZs) separadas, que são locais isolados dentro de uma Região da AWS. Isso permite que o RDS mova o serviço de banco de dados para outra AZ após uma falha de infraestrutura. Os modelos de implantação do RDS diferem quanto à capacidade de suas cópias standby atenderem leituras.

### Como funciona

1. Para uma instância de banco de dados Multi-AZ, o RDS mantém uma instância standby síncrona: as alterações são copiadas como parte do commit das gravações. A instância standby fica em outra AZ e não aceita leituras da aplicação.
2. Um cluster de banco de dados Multi-AZ oferece suporte a MySQL ou PostgreSQL e possui um gravador e duas réplicas legíveis em três AZs. Ele usa replicação semissíncrona, na qual uma réplica confirma o recebimento antes que todas as réplicas tenham aplicado a alteração.
3. Se uma instância de banco de dados Multi-AZ sofrer uma falha qualificada, o RDS promove a instância standby e atualiza o registro DNS do endpoint do banco de dados. O DNS mapeia o nome do endpoint para um endereço. Os clientes devem resolver o endpoint e reconectar.
4. Para adicionar disponibilidade a uma instância Single-AZ existente, modifique-a para habilitar Multi-AZ. O RDS inicializa o armazenamento standby a partir de um snapshot e habilita a replicação síncrona. Considere o impacto no desempenho de gravação.
5. Para um cluster de banco de dados Multi-AZ, conecte gravações ao endpoint de gravação do cluster e cargas somente leitura ao endpoint de leitura. Esses endpoints lidam melhor com o failover do que um endpoint vinculado a uma única instância de banco de dados.

### Dicas para a prova

- Se a questão mencionar comparar custos de RDS Single-AZ e Multi-AZ, pense em recursos standby adicionais, porque o Multi-AZ inclui outra instância e seu armazenamento.
- Se a questão mencionar falha no armazenamento sob uma instância primária Multi-AZ do RDS, pense em failover automático, porque a falha de armazenamento é uma condição de failover.
- Se a questão mencionar recuperação automática após falha de uma AZ, pense em Multi-AZ, porque o RDS gerencia uma cópia em outra AZ e o failover.
- Se a questão mencionar leituras de relatórios a partir de uma instância standby, pense em um cluster de banco de dados Multi-AZ ou em uma réplica de leitura, porque a única instância standby de uma instância de banco de dados Multi-AZ não atende leituras.
- Se a questão mencionar que clientes Java não conseguem reconectar após failover, pense em configurações de cache DNS, porque um endereço antigo em cache pode ocultar a mudança do endpoint.
- Se a questão mencionar um failover após uma alteração planejada, pense em uma modificação da instância de banco de dados ou em um patch, porque ambos podem acionar failover em uma instância de banco de dados Multi-AZ.

### Para lembrar

- Instância de banco de dados Multi-AZ: uma instância standby. Cluster de banco de dados Multi-AZ: duas réplicas legíveis em três AZs.
- O failover de instância de banco de dados geralmente leva de 60 a 120 segundos; transações grandes podem estendê-lo.
- A AWS recomenda um tempo de vida de cache DNS do Java de no máximo 60 segundos.
- Cópias Multi-AZ do RDS têm cada uma seu próprio armazenamento. As instâncias de banco de dados de um cluster do Aurora compartilham um único volume.

> **Pegadinha:** Uma réplica legível e uma única instância standby Multi-AZ têm papéis diferentes. A instância standby única oferece failover sem atender leituras da aplicação.
