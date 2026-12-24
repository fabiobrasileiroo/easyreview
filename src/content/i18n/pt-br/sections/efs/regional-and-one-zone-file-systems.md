---
source: ff0d44240f3e
title: Sistemas de arquivos Regional e One Zone
facts:
  shared-nfs: O EFS fornece armazenamento de arquivos compartilhado e elástico via NFS versões 4.0 e 4.1 para clientes simultâneos.
  regional-placement: O EFS Regional armazena dados de forma redundante em várias AZs de uma Região e permanece disponível quando uma AZ fica indisponível.
  one-zone-placement: O EFS One Zone armazena dados em uma única AZ, portanto um desastre que afete todas as cópias nessa AZ pode causar perda de dados.
  regional-targets: O EFS Regional pode ter um destino de montagem por AZ; os clientes devem usar um destino em sua própria AZ para otimizar desempenho e custo.
  one-zone-target: O EFS One Zone tem um único destino de montagem em sua AZ de armazenamento; clientes em outras AZs podem acessá-lo, mas incorrem em cobranças de acesso a dados entre AZs.
  gp-default: General Purpose é o modo de desempenho padrão e tem menor latência por operação do que o Max I/O; o One Zone sempre usa General Purpose.
  maxio-restrictions: O Max I/O é um modo de geração anterior com maior latência e não é compatível com One Zone nem com taxa de transferência Elastic; a AWS recomenda o General Purpose.
  elastic-throughput: Elastic é o modo de taxa de transferência padrão, acompanha automaticamente a demanda da carga de trabalho e não usa créditos de burst.
  provisioned-throughput: A taxa de transferência Provisioned permite especificar a taxa de transferência de forma independente do tamanho do sistema de arquivos e do saldo de créditos de burst.
  bursting-throughput: A taxa de transferência Bursting baseia a capacidade de linha de base nos dados armazenados no Standard e usa créditos para atividades acima da linha de base.
  lifecycle-timer: As políticas de ciclo de vida do EFS se aplicam a todo o sistema de arquivos e usam um temporizador interno de último acesso em vez de atributos de acesso POSIX visíveis.
  lifecycle-return: Por padrão, os arquivos não retornam do IA ou do Archive para o Standard ao serem acessados; configure On first access para habilitar o retorno.
  ecs-persistence: Os volumes do EFS permitem que tarefas do ECS acessem os mesmos arquivos persistentes entre instâncias de contêiner; tarefas Linux no Fargate oferecem suporte ao EFS na versão de plataforma 1.4.0 ou posterior.
  eks-persistence: O EKS oferece suporte a volumes persistentes do EFS no Fargate usando provisionamento estático, em que o volume é preparado com antecedência; o provisionamento dinâmico não é suportado nesse cenário.
  eks-no-ebs: Volumes do EBS não podem ser montados em pods do EKS no Fargate.
  access-charges: O EFS cobra por GB para leituras e gravações, além de uma cobrança adicional por GB para ler dados das classes de armazenamento Infrequent Access e Archive.
  efs-kms-keys: O EFS criptografa os dados dos arquivos em repouso usando a chave pertencente à AWS aws/elasticfilesystem (padrão, sem custo extra) ou uma chave do KMS gerenciada pelo cliente para maior controle e auditoria.
  efs-default-backups: Sistemas de arquivos criados no console do EFS recebem backups automáticos do AWS Backup por padrão; pela CLI ou API, os backups automáticos vêm ativados por padrão apenas para sistemas de arquivos One Zone.
  on-premises: Servidores on-premises podem montar um sistema de arquivos do Amazon EFS quando conectados à VPC por meio do AWS Direct Connect ou Site-to-Site VPN.
  efs-encryption-policy: Uma política de identidade do IAM pode exigir a condição elasticfilesystem:Encrypted na criação do EFS; todos os novos sistemas de arquivos atendem a essa condição automaticamente a partir de dezembro de 2026.
  efs-encryption-scp: As políticas de controle de serviços (SCPs) do AWS Organizations podem impor a criptografia do EFS em todas as contas da organização.
  efs-encryption-migrate: Um sistema de arquivos EFS existente não criptografado não pode ser convertido no local; replique seus dados para um novo sistema de arquivos criptografado.
  efs-windows-unsupported: O Amazon EFS não oferece suporte a instâncias EC2 baseadas em Microsoft Windows.
  efs-high-throughput: Para cargas de trabalho com alta taxa de transferência e IOPS, a AWS recomenda o EFS Regional com o modo de desempenho General Purpose e taxa de transferência Elastic.
  efs-performance-immutable: O modo de desempenho de um sistema de arquivos EFS não pode ser alterado depois que o sistema de arquivos fica disponível.
  read-metering: O Amazon EFS contabiliza operações de leitura a um terço da taxa de outras operações; portanto, a mesma taxa de transferência medida comporta mais leituras do que gravações.
  default-backup-plan: O plano de backup padrão do EFS no AWS Backup faz backups diários e os mantém por 35 dias; você define outra frequência ou retenção em seu próprio plano de backup.
cards:
  efs-002:
    q: Como o EFS Regional e o One Zone diferem no posicionamento de dados e na exposição a falhas de AZ?
    a: O Regional armazena dados em várias AZs e tolera a indisponibilidade de uma AZ. O One Zone armazena todas as cópias em uma única AZ, portanto um desastre de AZ que afete essas cópias pode causar perda de dados.
  efs-006:
    q: Uma aplicação Linux é executada em três AZs e precisa de um diretório compartilhado gravável disponível durante uma interrupção de AZ. Qual configuração do EFS é adequada?
    a: EFS Regional com um destino de montagem em cada AZ dos clientes. Ele armazena dados entre AZs e permite que esses clientes compartilhem um único sistema de arquivos.
  efs-007:
    q: Uma carga de trabalho do EFS tem taxa de transferência imprevisível e não deve gerenciar créditos de burst. Qual modo de taxa de transferência é adequado?
    a: Taxa de transferência Elastic. Ela acompanha automaticamente a demanda da carga de trabalho e não usa créditos de burst.
  efs-008:
    q: Uma carga de trabalho do EFS precisa de um nível conhecido de taxa de transferência, independente do tamanho armazenado. Qual modo é adequado?
    a: Taxa de transferência Provisioned. Já o Bursting depende do tamanho armazenado no Standard e dos créditos disponíveis.
  efs-009:
    q: Uma aplicação EFS precisa de baixa latência por operação. A equipe deve selecionar Max I/O apenas porque espera acesso paralelo?
    a: Use General Purpose, a recomendação padrão da AWS. O Max I/O tem maior latência por operação e não é compatível com One Zone nem com taxa de transferência Elastic.
  efs-010:
    q: Um arquivo do EFS foi movido para o IA e voltou a ficar ativo. Uma leitura o retorna automaticamente para o Standard na política padrão?
    a: Não. Configure a política de retorno ao Standard como On first access. O padrão mantém os arquivos acessados no IA ou no Archive.
  efs-011:
    q: Pods do EKS no Fargate precisam de arquivos persistentes compartilhados. Qual opção de armazenamento é adequada e como os volumes devem ser provisionados?
    a: EFS com volumes persistentes provisionados estaticamente. O provisionamento dinâmico do EFS não é suportado no Fargate, e volumes do EBS não podem ser montados em pods do Fargate.
  efs-022:
    q: Clientes em outra Zona de Disponibilidade podem usar um destino de montagem do EFS One Zone, e qual cobrança se aplica?
    a: Sim. Eles podem acessar o único destino de montagem na AZ de armazenamento, com cobranças de acesso a dados entre AZs.
  efs-024:
    q: Ler arquivos do armazenamento EFS Infrequent Access custa mais do que do EFS Standard?
    a: Sim. As leituras no IA e no Archive adicionam uma cobrança por GB além da cobrança normal de leitura, razão pela qual são indicados para dados acessados raramente.
  efs-026:
    q: Um sistema de arquivos do Amazon EFS deve ser criptografado com uma chave cujo uso a equipe de segurança controla e audita. Qual chave ela deve escolher?
    a: Uma chave do KMS gerenciada pelo cliente. A chave pertencente à AWS padrão não tem custo adicional, mas oferece menos controle.
  efs-027:
    q: Uma equipe cria um sistema de arquivos Amazon EFS Regional pela API e assume que o AWS Backup o protege automaticamente. Isso está correto?
    a: Não. Os backups automáticos vêm ativados por padrão para sistemas de arquivos criados no console e, pela API, apenas para sistemas de arquivos One Zone.
  efs-031:
    q: Um sistema de arquivos Amazon EFS existente e não criptografado precisa ser criptografado. O que um operador pode fazer?
    a: Replicar seus dados para um novo sistema de arquivos criptografado. A configuração de criptografia existente não pode ser alterada.
  efs-033:
    q: Uma equipe pode alterar o modo de desempenho de um sistema de arquivos Amazon EFS já disponível?
    a: Não. Crie outro sistema de arquivos com o modo desejado e migre seus dados.
  efs-038:
    q: Um sistema de arquivos Amazon EFS usa apenas os backups automáticos padrão, mas a perda de dados deve permanecer abaixo de algumas horas. O plano padrão é suficiente?
    a: |-
      Não. O plano padrão faz backup uma vez por dia e os mantém por 35 dias.
      Crie um plano do AWS Backup com uma frequência maior.
  efs-039:
    q: Como o Amazon EFS contabiliza leituras e gravações na taxa de transferência medida?
    a: |-
      As leituras são medidas a um terço da taxa de outras operações.
      Uma carga de trabalho com predominância de leitura, portanto, transfere mais dados pela mesma taxa de transferência do que uma com predominância de gravação.
diagrams:
  efs-regional-clients:
    title: Clientes em AZs diferentes compartilham um sistema de arquivos Regional
    nodes:
      a:
        label: EC2 na AZ A
      b:
        label: EC2 na AZ B
      efs:
        label: EFS Regional
    edges:
      a>efs: pelo destino da AZ A
      b>efs: pelo destino da AZ B
    steps:
      - O cliente na AZ A monta o sistema de arquivos Regional compartilhado por meio do seu destino de montagem local.
      - O cliente na AZ B monta o mesmo sistema de arquivos por meio do destino de montagem da sua própria AZ.
---
O EFS Regional e o One Zone são baseados em armazenamento de arquivos compartilhado com opções de posicionamento de dados, desempenho e configurações de ciclo de vida.

### Como funciona

1. Escolha Regional para dados armazenados entre Zonas de Disponibilidade (AZs), locais separados dentro de uma Região. O One Zone armazena todas as cópias em uma única AZ.
2. Crie um destino de montagem, o endereço de rede usado para montar o sistema de arquivos, em cada AZ dos clientes no Regional. No One Zone, um único destino de montagem fica na AZ de armazenamento.
3. Selecione um modo de desempenho, que afeta a latência por operação, e um modo de taxa de transferência, que controla quantos dados o sistema de arquivos pode movimentar ao longo do tempo.
4. As políticas de ciclo de vida do EFS se aplicam a todo o sistema de arquivos e usam um temporizador interno de último acesso em vez de atributos de acesso POSIX visíveis.
5. O plano de backup padrão é executado diariamente com retenção de 35 dias. Para pontos de recuperação mais frequentes, configure um plano personalizado do AWS Backup.

| Configuração | Comportamento | Dica de escolha |
|---|---|---|
| Desempenho General Purpose | Padrão; menor latência por operação | Recomendação da AWS para todos os sistemas |
| Desempenho Max I/O | Geração anterior; maior latência | Sem suporte no One Zone e com Elastic |
| Taxa de transferência Elastic | Padrão; segue a demanda sem créditos | Atividade imprevisível |
| Taxa de transferência Provisioned | Capacidade especificada independentemente do tamanho | Requisito conhecido de taxa de transferência |
| Taxa de transferência Bursting | A linha de base acompanha o tamanho dos dados em Standard; créditos permitem picos | Desempenho que escala com os dados armazenados |

| Cliente de computação | Comportamento do armazenamento |
|---|---|
| EC2 | Vários clientes NFS compartilham um sistema de arquivos |
| ECS, incluindo tarefas Linux Fargate suportadas | Volumes EFS persistem entre posicionamentos de tarefas |
| EKS Fargate | Volumes persistentes EFS usam provisionamento estático prévio |

### Dicas para a prova

- Se a questão mencionar criptografar um sistema de arquivos EFS existente não criptografado, pense em replicação para um novo sistema de arquivos criptografado, pois sua configuração de criptografia não pode ser alterada.
- Se a questão mencionar usar o EFS a partir de EC2 Windows, pense em outra opção de armazenamento, pois o EFS não oferece suporte a instâncias EC2 baseadas em Windows.
- Se a questão mencionar alterar o modo de desempenho de um sistema de arquivos disponível, pense em um novo sistema de arquivos e migração de dados, pois o modo existente não pode mudar.
- Se a questão mencionar alta taxa de transferência e IOPS no EFS, pense em armazenamento Regional com General Purpose e taxa de transferência Elastic, pois a AWS recomenda essa combinação.
- Se a questão mencionar impor um requisito de criptografia do EFS em uma política de identidade, pense em `elasticfilesystem:Encrypted`, pois novos sistemas de arquivos atendem automaticamente a essa condição. Uma política de controle de serviços do Organizations pode impor o requisito entre contas.
- Se a questão mencionar um diretório Linux compartilhado gravável que precisa sobreviver a uma interrupção de AZ, pense em EFS Regional com destinos de montagem locais, pois os dados abrangem várias AZs.
- Se a questão mencionar taxa de transferência imprevisível sem gerenciamento de créditos, pense em Elastic, pois a capacidade acompanha a demanda da carga de trabalho.
- Se a questão mencionar que o EKS Fargate precisa de arquivos persistentes compartilhados, pense em EFS provisionado estaticamente, pois esses pods não podem montar volumes EBS.

### Para lembrar

- Regional: um destino de montagem por AZ. One Zone: um único destino na sua AZ de armazenamento; o acesso de outras AZs gera cobranças de acesso a dados entre AZs.
- O retorno ao Standard no acesso é desabilitado por padrão. Configure `On first access` para retornar arquivos ativos ao Standard.
- Chave de criptografia: `aws/elasticfilesystem` pertencente à AWS por padrão, ou uma chave do KMS gerenciada pelo cliente.
- AWS Backup automático: ativado por padrão pelo console; pela CLI ou API, apenas para One Zone.
- Plano de backup padrão: diário, mantido por 35 dias.
- As leituras são medidas a um terço da taxa de outras operações.

> **Pegadinha:** Um destino de montagem em outra AZ não altera o posicionamento dos dados do One Zone. O One Zone continua mantendo suas cópias em uma única AZ, onde um desastre que afete essas cópias pode causar perda de dados.

> **Pegadinha:** Um modo de taxa de transferência e um modo de desempenho são escolhas separadas. Max I/O não significa escalar a taxa de transferência automaticamente.
