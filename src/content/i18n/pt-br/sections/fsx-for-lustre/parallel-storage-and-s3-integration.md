---
source: 799ca28102e7
title: Armazenamento paralelo e integração com S3
facts:
  interface: O FSx for Lustre é compatível com POSIX e fornece uma interface nativa de sistema de arquivos para aplicações Linux.
  access: Instâncias EC2 acessam o FSx for Lustre usando o cliente Lustre; o EKS pode usar o driver CSI do FSx for Lustre.
  scratch: Sistemas de arquivos scratch são adequados para processamento temporário; os dados não são replicados e não persistem se um servidor de arquivos falhar.
  persistent: Sistemas de arquivos persistent são projetados para cargas de trabalho de longo prazo, replicam dados e substituem servidores de arquivos com falha.
  replication: Dados de SSD e HDD persistent são replicados na Zona de Disponibilidade do sistema de arquivos; dados do Intelligent-Tiering são replicados em várias Zonas de Disponibilidade.
  storage-classes: SSD oferece acesso de baixa latência a todo o conjunto de dados, Intelligent-Tiering move os dados em camadas automaticamente e oferece um cache de leitura SSD opcional, e HDD oferece latência de milissegundos de um dígito.
  intelligent-tiering: O armazenamento FSx for Lustre Intelligent-Tiering é totalmente elástico, move dados para camadas mais baratas conforme o último acesso sem taxas de recuperação e pode ter um cache de leitura SSD opcional.
  s3-files: Um repositório de dados S3 vinculado apresenta objetos S3 como arquivos no FSx for Lustre.
  unsupported: Associações de repositório de dados e exportação automática não estão disponíveis em sistemas de arquivos Lustre 2.10 ou Scratch 1.
  import: Uma associação de repositório de dados pode importar metadados na criação, por meio de uma tarefa de importação ou automaticamente conforme os objetos S3 são alterados.
  export: As alterações podem ser exportadas para um repositório S3 vinculado por exportação automática ou por uma tarefa de exportação sob demanda.
  asynchronous: A exportação automática do FSx for Lustre envia alterações de forma assíncrona após a modificação de um arquivo; adicionar um repositório de dados pelo console habilita por padrão a exportação automática de arquivos novos, alterados e excluídos.
  conflict: O FSx for Lustre não impede gravações conflitantes no mesmo arquivo simultaneamente no sistema de arquivos e no S3.
  lazy-load: Com um repositório S3 vinculado, o FSx for Lustre carrega o conteúdo de um arquivo do S3 na primeira vez que uma aplicação o acessa; leituras posteriores vêm do sistema de arquivos.
  it-no-s3-link: Sistemas de arquivos FSx for Lustre Intelligent-Tiering não podem ser vinculados a um repositório de dados S3.
  backup-scope: Backups do FSx for Lustre são compatíveis apenas com sistemas de arquivos persistent não vinculados ao S3; sistemas de arquivos scratch e vinculados ao S3 não têm backups.
  hybrid-access: Clientes on-premises podem montar o FSx for Lustre via Direct Connect ou Site-to-Site VPN.
  lustre-client: Uma instância Linux precisa do cliente Lustre de código aberto antes de poder montar o FSx for Lustre.
  lustre-mount-type: O comando mount para FSx for Lustre usa o tipo de sistema de arquivos lustre, e não nfs.
  speed: O FSx for Lustre oferece latências abaixo de milissegundos e até vários TBps de taxa de transferência.
  throughput-per-tib: Com armazenamento SSD ou HDD, a taxa de transferência de um sistema de arquivos FSx for Lustre é proporcional à sua capacidade de armazenamento. Créditos acumulados abaixo da linha de base permitem picos de taxa de transferência de leitura.
cards:
  fsx-for-lustre-001:
    q: Como uma carga de trabalho do FSx for Lustre pode processar objetos S3 como arquivos e qual implantação é ideal para trabalho temporário ou de longo prazo?
    a: Vincule um repositório S3. Escolha armazenamento scratch para trabalho temporário ou persistent para cargas de trabalho de longo prazo.
  fsx-for-lustre-002:
    q: Um job de processamento de curta duração no FSx for Lustre pode recriar seus dados após a falha de um servidor. Qual implantação é a mais adequada?
    a: Scratch. Ele foi projetado para processamento temporário e não replica dados.
  fsx-for-lustre-003:
    q: Uma carga de trabalho de longa duração precisa de um sistema de arquivos FSx for Lustre que substitua servidores com falha. Qual implantação é a mais adequada?
    a: Persistent. Seus dados são replicados e servidores de arquivos com falha são substituídos.
  fsx-for-lustre-004:
    q: Toda classe de armazenamento persistent do FSx for Lustre replica dados apenas dentro de uma única Zona de Disponibilidade?
    a: Não. SSD e HDD replicam na mesma Zona de Disponibilidade, enquanto o Intelligent-Tiering replica em várias Zonas de Disponibilidade.
  fsx-for-lustre-005:
    q: Vincular um bucket S3 ao FSx for Lustre garante que as alterações de arquivos apareçam imediatamente no S3?
    a: Não. A exportação automática é assíncrona. O console a habilita por padrão para novas associações de repositório; verifique sua configuração ou execute uma tarefa de exportação.
  fsx-for-lustre-007:
    q: Como as aplicações devem lidar com gravações simultâneas nos mesmos dados no S3 e em um sistema de arquivos FSx for Lustre?
    a: Coordene as gravações no nível da aplicação. O FSx for Lustre não impede gravações conflitantes.
  fsx-for-lustre-011:
    q: Um job de HPC é iniciado no FSx for Lustre vinculado a um bucket S3 de 200 TB. O sistema de arquivos copia todos os dados dos objetos antes que o job possa ler os arquivos?
    a: Não. Os metadados são importados e o **conteúdo do arquivo é carregado do S3 no primeiro acesso**. Leituras posteriores vêm do sistema de arquivos.
  fsx-for-lustre-012:
    q: Uma equipe precisa de backups do FSx para um sistema de arquivos FSx for Lustre scratch usado por um job noturno. Isso é suportado?
    a: Não. Backups funcionam apenas em sistemas de arquivos **persistent não vinculados ao S3**. Mantenha dados duráveis no S3 ou use uma implantação persistent.
  fsx-for-lustre-013:
    q: Servidores existentes podem montar apenas compartilhamentos NFS, e uma equipe propõe o Amazon FSx for Lustre como armazenamento compartilhado. Qual é o problema?
    a: O FSx for Lustre precisa do **cliente Lustre** em cada host Linux e não é montado como compartilhamento NFS. Em vez disso, escolha um sistema de arquivos que ofereça NFS.
  fsx-for-lustre-014:
    q: Um sistema de arquivos Amazon FSx for Lustre em armazenamento SSD está lento demais para sua carga de trabalho, embora tenha espaço livre. Por que adicionar armazenamento pode ajudar?
    a: A taxa de transferência é **proporcional à capacidade de armazenamento**, portanto um sistema de arquivos maior tem uma linha de base mais alta. Créditos de intermitência cobrem apenas picos curtos.
  fsx-for-lustre-015:
    q: Um conjunto de dados do FSx for Lustre cresce de forma imprevisível, fica frequentemente frio e a carga de trabalho se beneficia de cache. Qual classe de armazenamento pode reduzir custos sem planejamento de capacidade?
    a: |-
      **Intelligent-Tiering**, com um cache de leitura SSD opcional.
      Você paga pelos dados armazenados e os dados frios são movidos para camadas mais baratas.
diagrams:
  lustre-s3-transfer:
    title: Transferência entre S3 e Lustre
    nodes:
      input:
        label: Repositório S3
      output:
        label: Mesmo repositório
    steps:
      - Importar metadados dos objetos S3 vinculados para o sistema de arquivos.
      - Exportar alterações de arquivos de volta para o repositório vinculado usando exportação automática configurada ou uma tarefa.
---
Aplicações Linux podem usar a interface de arquivos POSIX do Amazon FSx for Lustre, uma forma padrão de acessar arquivos.

### Como funciona

1. Escolha scratch para processamento temporário ou persistent para cargas de trabalho de longo prazo. O scratch não replica dados; o persistent replica dados e substitui servidores com falha.
2. Selecione uma classe de armazenamento. SSD oferece acesso de baixa latência em todo o conjunto de dados. Intelligent-Tiering move os dados entre camadas de armazenamento e pode usar um cache de leitura SSD. HDD oferece latência de milissegundos de um dígito.
3. Vincule um repositório de dados S3. Seus objetos aparecem como arquivos, e uma associação de repositório de dados pode importar seus metadados, como nomes de arquivos e atributos.
4. Monte o sistema de arquivos a partir do EC2 usando o cliente Lustre ou use o driver CSI do FSx for Lustre com o EKS. As aplicações processam os arquivos.
5. Para enviar alterações de volta ao S3, use a exportação automática ou uma tarefa de exportação sob demanda. O console habilita por padrão a exportação automática de arquivos novos, alterados e excluídos ao adicionar um repositório. A exportação automática envia as alterações de forma assíncrona após a aplicação concluir a modificação de um arquivo.

### Dicas para a prova

- Se a questão mencionar que um job de computação temporário pode recriar sua entrada, pense em scratch, porque seus dados não são replicados.
- Se a questão mencionar que um processamento de longa duração precisa sobreviver à falha de um servidor de arquivos, pense em persistent, porque o FSx substitui servidores com falha e replica dados.
- Se a questão mencionar processar objetos S3 por meio de uma interface de arquivos Linux, pense em FSx for Lustre com uma associação S3, porque os objetos são apresentados como arquivos.
- Se a questão mencionar que os resultados devem chegar ao S3, pense em exportação automática ou tarefa de exportação, porque apenas vincular não garante a exportação.
- Se a questão mencionar que um sistema de arquivos vinculado ao S3 precisa ler um grande conjunto de dados, pense em carregamento lento (lazy loading), porque o conteúdo do arquivo é carregado do S3 no primeiro acesso.
- Se a questão mencionar dados frios e crescimento imprevisível no Lustre, pense em Intelligent-Tiering, porque seu armazenamento é elástico e organiza dados em camadas pelo último acesso.
- Se a questão mencionar que um sistema de arquivos FSx for Lustre precisa de backups, pense em persistent sem vínculo com o S3, porque sistemas de arquivos scratch e vinculados ao S3 não suportam backups.

### Para lembrar

- SSD e HDD persistent replicam dentro de uma Zona de Disponibilidade; Intelligent-Tiering replica em várias Zonas de Disponibilidade.
- Lustre 2.10 e Scratch 1 não suportam associações de repositório de dados nem exportação automática.
- Novas associações de repositório criadas pelo console habilitam a exportação automática por padrão; verifique as configurações ao usar outro método de criação.
- O conteúdo do arquivo é carregado do S3 no primeiro acesso; leituras posteriores vêm do sistema de arquivos.
- Backups são suportados apenas em sistemas de arquivos persistent que não estejam vinculados ao S3.
- A taxa de transferência cresce com a capacidade de armazenamento em SSD e HDD, chegando a vários TBps.

> **Pegadinha:** Um bucket S3 vinculado não é um espelho imediato e livre de conflitos. Configure a exportação e coordene gravações simultâneas no mesmo arquivo no S3 e no sistema de arquivos.
