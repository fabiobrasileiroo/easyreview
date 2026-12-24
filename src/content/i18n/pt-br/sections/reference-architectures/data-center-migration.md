---
source: 69a9dd88993c
title: Migrando um data center para a AWS
facts:
  seven-rs: As sete estratégias de migração, os 7 Rs, são retire, retain, rehost, relocate, repurchase, replatform e refactor ou re-architect.
  rehost: Rehost, também chamado de lift and shift, move uma aplicação para a AWS sem alterá-la.
  replatform: Replatform, também chamado de lift, tinker and shift, move uma aplicação e adiciona alguma otimização, como migrar um banco de dados SQL Server para o Amazon RDS for SQL Server.
  refactor-cost: Refactor é a estratégia de migração mais complexa e custosa; para grandes migrações, a AWS recomenda fazer rehost, relocate ou replatform primeiro e modernizar depois.
  mgn: O AWS Application Migration Service, agora chamado de AWS Transform MGN, automatiza a migração de servidores físicos, virtuais e em nuvem para a AWS com tempo de inatividade mínimo, normalmente com janelas de transição de minutos.
  mgn-replication: O AWS Transform MGN replica continuamente os servidores de origem em nível de bloco e os converte para execução na AWS.
  mgn-rehost: O AWS Application Migration Service é o principal serviço recomendado pela AWS para migrações lift-and-shift.
  evaluator: O Migration Evaluator cria um caso de negócios baseado em dados para a AWS, descobre instâncias on-premises superprovisionadas e compara opções de BYOL com License Included.
  hub: O AWS Migration Hub oferece um local único para descobrir servidores, planejar migrações e acompanhar o status da migração de cada aplicação, qualquer que seja a ferramenta de migração usada.
  hub-closed: O AWS Migration Hub foi encerrado para novos clientes em 7 de novembro de 2025; o AWS Transform oferece recursos semelhantes.
  dms: O AWS Database Migration Service (AWS DMS) migra bancos de dados relacionais, data warehouses, bancos de dados NoSQL e outros armazenamentos de dados para a AWS ou entre ambientes em nuvem e on-premises.
  dms-ongoing: O AWS DMS pode realizar uma migração única ou replicar alterações contínuas para manter origem e destino sincronizados.
  sct: A AWS Schema Conversion Tool (AWS SCT) converte um esquema de banco de dados existente de um mecanismo de banco de dados para outro, para esquemas OLTP ou de data warehouse.
  schema-not-data: O DMS Schema Conversion converte o esquema do banco de dados, não os dados; a migração de dados usa os recursos de migração de dados do AWS DMS.
  datasync: O AWS DataSync transfere dados de arquivos ou objetos com segurança e em alta velocidade entre serviços de armazenamento da AWS, bem como de e para eles.
  snow-closed: O AWS Snowball Edge não está mais disponível para novos clientes; a AWS direciona novos clientes para o DataSync para transferências online, o AWS Data Transfer Terminal para transferências físicas e o Outposts para computação de borda.
  snow-support-end: O suporte aos dispositivos Snowball Edge termina nas Regiões comerciais em 31 de dezembro de 2026.
  storage-gateway: O AWS Storage Gateway conecta um dispositivo de software on-premises ao armazenamento em nuvem da AWS para que aplicações on-premises possam usá-lo.
  file-gateway: O S3 File Gateway expõe objetos do S3 como arquivos por meio de compartilhamentos Network File System (NFS) ou Server Message Block (SMB).
  vpn: A AWS Site-to-Site VPN conecta uma VPC a uma rede remota, como um ambiente on-premises, que as instâncias em uma VPC não conseguem alcançar por padrão.
  vpn-tunnels: Configure ambos os túneis para redundância; quando um fica indisponível, o tráfego usa automaticamente o túnel disponível.
  dx: O AWS Direct Connect conecta uma rede interna a um local do Direct Connect por meio de um cabo de fibra óptica Ethernet padrão, sem usar a internet pública.
  dx-preferred: Para prefixos de destino idênticos em um gateway privado virtual, as rotas BGP do Direct Connect têm prioridade sobre as rotas da Site-to-Site VPN, sujeitas à integridade do endpoint.
  vpn-backup: Uma Site-to-Site VPN pode atuar como um caminho de backup que mantém a conectividade da VPC caso a conexão do Direct Connect falhe.
  dx-no-encryption: O Direct Connect não criptografa o tráfego em trânsito por padrão.
  migration-retire: O AWS Migration Hub e o AWS Application Discovery Service serão descontinuados em 31 de março de 2027; a AWS orienta migrar para o AWS Transform.
cards:
  reference-architectures-187:
    q: Uma empresa quer mover centenas de servidores para a AWS rapidamente, sem alterar as aplicações. Qual estratégia e serviço se encaixam?
    a: "**Rehost** (lift and shift) com **AWS Transform MGN**, anteriormente AWS Application Migration Service, que replica servidores e os inicia na AWS."
  reference-architectures-188:
    q: Durante a migração, um banco de dados Oracle autogerenciado passa para um mecanismo gerenciado na AWS com pequenas alterações. Qual é essa estratégia?
    a: "**Replatform** (lift, tinker and shift): mover e fazer algumas otimizações, como usar um banco de dados gerenciado."
  reference-architectures-189:
    q: Quais ferramentas da AWS convertem um esquema de banco de dados para um novo mecanismo e depois copiam os dados enquanto a origem continua em execução?
    a: O **AWS SCT** (ou DMS Schema Conversion) converte o esquema; o **AWS DMS** migra os dados e pode continuar replicando alterações.
  reference-architectures-190:
    q: O DMS Schema Conversion também move as linhas do banco de dados?
    a: Não. Ele converte apenas o **esquema**. Os dados são movidos com o AWS DMS.
  reference-architectures-191:
    q: Grandes compartilhamentos de arquivos precisam ser copiados para o S3 pela rede o mais rápido possível. Qual serviço se encaixa?
    a: "**AWS DataSync**, um serviço de transferência online seguro e de alta velocidade."
  reference-architectures-192:
    q: Aplicações on-premises precisam continuar usando compartilhamentos de arquivos, mas os arquivos devem ser armazenados no Amazon S3. Qual serviço se encaixa?
    a: "**AWS Storage Gateway** com um **S3 File Gateway**, que oferece compartilhamentos NFS ou SMB respaldados pelo S3."
  reference-architectures-193:
    q: Qual é a diferença entre o AWS Direct Connect e a AWS Site-to-Site VPN?
    a: O **Direct Connect** é um link dedicado que não usa a internet pública. A **Site-to-Site VPN** conecta pela internet e pode atuar como caminho de backup.
  reference-architectures-194:
    q: Antes de migrar, a gerência quer um caso de negócios baseado em dados que compare custos on-premises com a AWS. Qual ferramenta se encaixa?
    a: "**Migration Evaluator**, que cria um caso de negócios e identifica servidores on-premises superprovisionados."
  reference-architectures-195:
    q: Qual estratégia de migração costuma ser a mais complexa e custosa?
    a: "**Refactor** (re-architect). Para grandes migrações, a AWS recomenda começar com rehost, relocate ou replatform."
diagrams:
  data-center-migration:
    title: Servidores, um banco de dados e arquivos migram para a AWS por uma conexão privada
    nodes:
      servers:
        label: Servidores de aplicação
        sub: VMs VMware
      db:
        label: Banco de dados Oracle
        sub: on-premises
      files:
        label: Servidor de arquivos
        sub: pastas compartilhadas
      sgw:
        info: Fornece às aplicações on-premises compartilhamentos NFS ou SMB cujos arquivos são armazenados como objetos no S3.
      router:
        label: Roteador do cliente
        sub: on-premises
      vpn:
        sub: caminho de backup
        info: Dois túneis; se um ficar indisponível, o tráfego usa o outro.
      dx:
        sub: link privado
      mgn:
        info: Anteriormente AWS Application Migration Service. Replica servidores em nível de bloco e os converte para execução na AWS.
      ec2:
        label: Instâncias EC2
        sub: com rehost
      dms:
        sub: replicação contínua
        info: A conversão de esquema (AWS SCT ou DMS Schema Conversion) converte o esquema primeiro; o DMS então move os dados.
      aurora:
        sub: com replatform
      datasync:
        sub: transferência online
      s3:
        label: Bucket S3
        sub: arquivos migrados
      vgw:
        label: Gateway da VPC
        sub: anexado à VPC
    groups:
      - Data center corporativo
      - Região
    steps:
      - Uma conexão do Direct Connect liga o data center à AWS sem passar pela internet pública, garantindo um caminho privado para o tráfego de migração.
      - "Rehost: o AWS Transform MGN replica os servidores continuamente e os inicia como instâncias EC2, sem alterações."
      - "Replatform: o esquema é convertido para o Aurora e, em seguida, o AWS DMS copia os dados e continua replicando alterações até a transição."
      - O DataSync copia os compartilhamentos de arquivos para um bucket S3 online.
      - Aplicações que permanecem on-premises continuam gravando arquivos pelo Storage Gateway, que os armazena no S3.
      - Se o link do Direct Connect cair, uma Site-to-Site VPN pela internet mantém o data center conectado.
---
Questões de migração descrevem uma empresa deixando seu data center e perguntam qual estratégia se encaixa em cada carga de trabalho e qual serviço da AWS faz a movimentação. Este design reúne os componentes comuns: servidores com rehost, um banco de dados com replatform, arquivos transferidos, um gateway para arquivos que permanecem e um link de rede privado.

### Como funciona

1. O Direct Connect fornece uma conexão privada para o tráfego de migração; uma Site-to-Site VPN serve como backup.
2. O AWS Transform MGN faz o rehost de servidores no EC2 sem alterá-los.
3. A conversão de esquema e o AWS DMS fazem o replatform do banco de dados para o Aurora, mantendo-o sincronizado até a transição.
4. O DataSync copia compartilhamentos de arquivos para o S3, e o Storage Gateway permite que aplicações on-premises continuem usando o S3 por meio de compartilhamentos de arquivos.

| Estratégia | O que muda | Exemplo |
|---|---|---|
| Rehost | Nada | Servidores para o EC2 com Transform MGN |
| Replatform | Alguma otimização | Oracle para o Aurora com DMS |
| Refactor | A aplicação é rearquitetada | Mais complexa e custosa |
| Retire, retain, relocate, repurchase | As outras quatro dos 7 Rs | Escolhidas por aplicação |

| Necessidade | Serviço |
|---|---|
| Mover servidores sem alterações | AWS Transform MGN |
| Converter um esquema de banco de dados | AWS SCT ou DMS Schema Conversion |
| Mover dados do banco de dados | AWS DMS |
| Copiar arquivos online | AWS DataSync |
| Acesso on-premises ao armazenamento S3 | AWS Storage Gateway |
| Link de rede dedicado privado | AWS Direct Connect |
| Conexão pela internet ou backup | AWS Site-to-Site VPN |
| Caso de negócios para migração | Migration Evaluator |

### Dicas para a prova

- Se a questão mencionar lift and shift, pense em rehost com AWS Transform MGN.
- Se a questão mencionar migrar um banco de dados com tempo de inatividade mínimo, pense em AWS DMS com replicação contínua.
- Se a questão mencionar converter o esquema para outro mecanismo, pense em AWS SCT ou DMS Schema Conversion.
- Se a questão mencionar transferir arquivos online, pense em DataSync.
- Se a questão mencionar aplicações on-premises usando armazenamento em nuvem, pense em Storage Gateway.
- Se a questão mencionar uma conexão privada que evita a internet, pense em Direct Connect.

### Para lembrar

- Os 7 Rs: retire, retain, rehost, relocate, repurchase, replatform, refactor.
- A conversão de esquema altera o esquema; o DMS move os dados.
- O Direct Connect não usa a internet pública; uma VPN usa.

> **Pegadinha:** O Snowball Edge não é mais oferecido a novos clientes, e seu suporte termina em 31 de dezembro de 2026 nas Regiões comerciais. Para transferências online, pense em DataSync.
