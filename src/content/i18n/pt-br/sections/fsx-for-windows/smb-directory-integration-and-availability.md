---
source: e09c7286af4e
title: SMB, integração com diretório e disponibilidade
facts:
  active-directory: O FSx for Windows File Server ingressa em um domínio do AWS Managed Microsoft AD ou do Microsoft Active Directory autogerenciado para autenticação e controle de acesso.
  permissions: As listas de controle de acesso do Windows controlam o acesso a arquivos e pastas; os grupos de segurança da VPC controlam o acesso no nível do sistema de arquivos.
  single-az: Sistemas de arquivos Single-AZ usam um servidor de arquivos em uma Zona de Disponibilidade e se recuperam de falhas de componentes.
  multi-az: Sistemas de arquivos Multi-AZ replicam dados de forma síncrona entre duas Zonas de Disponibilidade e realizam failover automático para um servidor de arquivos standby.
  failover: O failover Multi-AZ normalmente leva menos de 30 segundos; o FSx realiza failback automático quando o servidor preferencial se recupera.
  windows-failover: Aplicações Windows retomam as operações no sistema de arquivos sem intervenção manual após o failover porque o nome DNS permanece o mesmo.
  linux-failover: Clientes Linux não se conectam automaticamente ao standby durante o failover e retomam as operações no sistema de arquivos após o failback.
  shadow-copies: Cópias de sombra (shadow copies) são snapshots pontuais do sistema de arquivos armazenados junto aos dados, que os usuários podem usar para restaurar arquivos; não vêm habilitadas por padrão e não substituem backups.
  backup: Backups diários automáticos vêm habilitados por padrão, e backups manuais também podem ser feitos.
  dfs: O DFS Namespaces pode agrupar compartilhamentos de arquivos de vários sistemas de arquivos FSx for Windows File Server em um único namespace comum.
  shares: Um compartilhamento de arquivos é uma pasta e suas subpastas expostas via SMB; o compartilhamento padrão se chama share.
  networking: Clientes on-premises podem acessar compartilhamentos do FSx for Windows File Server usando AWS Direct Connect ou Site-to-Site VPN.
  dfs-support: O FSx for Windows File Server oferece suporte a DFS Namespaces em todos os tipos de implantação, mas a DFS Replication apenas em sistemas de arquivos Single-AZ 1; sistemas de arquivos Multi-AZ fornecem redundância própria entre AZs.
  no-ad-connector: AD Connector e Simple AD não são compatíveis com o FSx for Windows File Server. Ingresse-o em um Active Directory autogerenciado ou no AWS Managed Microsoft AD.
  dedup: O Data Deduplication do FSx for Windows File Server reduz custos de armazenamento ao gravar partes duplicadas de um conjunto de dados apenas uma vez.
  smb-encryption: Você pode exigir criptografia SMB para todo o sistema de arquivos ou para compartilhamentos específicos, de modo que apenas clientes compatíveis com criptografia SMB possam se conectar.
  kms-at-rest: O Amazon FSx for Windows File Server criptografa automaticamente dados e metadados do sistema de arquivos em repouso usando chaves gerenciadas no AWS KMS.
  throughput-iops: O desempenho de rede do FSx for Windows File Server depende da capacidade de taxa de transferência, enquanto os IOPS de disco dependem da capacidade de taxa de transferência e da configuração de armazenamento.
  ntfs-permissions: O FSx for Windows File Server usa listas de controle de acesso NTFS do Windows para permissões de arquivos e pastas.
cards:
  fsx-for-windows-002:
    q: Servidores Windows precisam de uma unidade compartilhada com contas de domínio e failover entre Zonas de Disponibilidade. Qual serviço e implantação atendem a isso?
    a: FSx for Windows File Server com Multi-AZ, ingressado no AWS Managed Microsoft AD ou no Microsoft Active Directory autogerenciado.
  fsx-for-windows-003:
    q: Um usuário do FSx for Windows File Server precisa recuperar uma versão anterior de um arquivo sem restaurar um backup. Qual recurso ajuda?
    a: Habilite e agende cópias de sombra (shadow copies). Os usuários podem restaurar versões anteriores a partir delas.
  fsx-for-windows-005:
    q: Como vários compartilhamentos do FSx for Windows File Server podem aparecer sob uma única estrutura de pastas comum?
    a: Use DFS Namespaces para agrupar os compartilhamentos em um namespace comum.
  fsx-for-windows-006:
    q: Clientes Linux se conectam automaticamente ao standby durante o failover Multi-AZ do FSx for Windows File Server?
    a: Não. Eles retomam após o failback; clientes Windows retomam usando o mesmo nome DNS inalterado.
  fsx-for-windows-007:
    q: O que controla o acesso a arquivos individuais no FSx for Windows File Server?
    a: Listas de controle de acesso do Windows. Grupos de segurança controlam o acesso de rede ao sistema de arquivos.
  fsx-for-windows-008:
    q: Como clientes on-premises podem alcançar compartilhamentos do FSx for Windows File Server?
    a: Use AWS Direct Connect ou Site-to-Site VPN.
  fsx-for-windows-009:
    q: Uma configuração on-premises de DFS Replication (DFSR) mantém arquivos sincronizados entre vários servidores Windows. O que a substitui na AWS?
    a: Amazon FSx for Windows File Server. Um sistema de arquivos Multi-AZ oferece redundância nativa entre AZs, e o DFS Namespaces pode agrupar compartilhamentos; o DFS Replication em si só é compatível com Single-AZ 1.
  fsx-for-windows-011:
    q: Uma empresa planeja ingressar o FSx for Windows File Server no seu Active Directory on-premises por meio de um AD Connector existente. Isso vai funcionar?
    a: Não. O FSx for Windows **não oferece suporte a AD Connector nem a Simple AD**. Ingresse-o no AWS Managed Microsoft AD ou diretamente no AD autogerenciado.
  fsx-for-windows-012:
    q: Um compartilhamento do FSx for Windows File Server armazena muitos arquivos de usuário quase idênticos, e os custos de armazenamento continuam crescendo. Qual recurso os reduz?
    a: "**Data Deduplication**. Ele armazena partes duplicadas dos dados apenas uma vez."
  fsx-for-windows-013:
    q: Uma empresa escolhe o Amazon FSx for Windows File Server e exige criptografia dos arquivos armazenados. Como a criptografia em repouso é fornecida?
    a: Automaticamente por meio de chaves do AWS KMS. O FSx criptografa dados e metadados do sistema de arquivos em repouso sem alterações na aplicação.
  fsx-for-windows-014:
    q: Qual mecanismo fornece controle de acesso no nível de arquivos e pastas no Amazon FSx for Windows File Server?
    a: Listas de controle de acesso NTFS do Windows.
diagrams:
  fsx-windows-multi-az:
    title: Failover Multi-AZ
    nodes:
      client:
        label: Cliente Windows
      primary:
        label: Servidor preferencial
        sub: Zona de Disponibilidade A
      standby:
        label: Servidor standby
        sub: Zona de Disponibilidade B
    steps:
      - Clientes Windows acessam o compartilhamento de arquivos.
      - Os dados são replicados de forma síncrona; o FSx realiza failover para o standby quando necessário.
---
O FSx for Windows File Server adiciona integração com diretórios, controles de acesso e opções de disponibilidade a compartilhamentos de arquivos Windows gerenciados.

### Como funciona

1. Crie um sistema de arquivos. Ingresse-o em um diretório de usuários e recursos de rede: um domínio do Microsoft Active Directory autogerenciado ou o AWS Managed Microsoft AD.
2. Exponha um compartilhamento de arquivos, uma pasta e suas subpastas, para clientes SMB. Os usuários se autenticam com identidades do diretório; listas de controle de acesso do Windows, que listam permissões, controlam o acesso a arquivos e pastas.
3. Escolha Single-AZ para um servidor de arquivos em uma Zona de Disponibilidade, ou Multi-AZ para replicação síncrona e failover automático para um standby em outra zona.
4. Habilite e agende cópias de sombra (shadow copies), snapshots pontuais que permitem aos usuários recuperar arquivos. Mantenha backups também: backups diários automáticos vêm habilitados por padrão.
5. Para apresentar compartilhamentos de vários sistemas de arquivos sob uma única estrutura de pastas, use o Distributed File System (DFS) Namespaces.

### Dicas para a prova

- Se a questão mencionar permissões de arquivos Windows sobre SMB, pense em listas de controle de acesso NTFS, porque elas controlam o acesso a arquivos e pastas.
- Se a questão mencionar dimensionar o FSx for Windows File Server para taxa de transferência e IOPS, pense em capacidade de taxa de transferência e configuração de armazenamento, porque elas determinam os limites de desempenho.
- Se a questão mencionar sobreviver a uma interrupção de Zona de Disponibilidade, pense em Multi-AZ, porque ele replica e faz failover para um standby em outra zona.
- Se a questão mencionar que os usuários precisam de versões anteriores de arquivos, pense em cópias de sombra (shadow copies), porque os usuários podem restaurar arquivos a partir delas quando habilitadas.
- Se a questão mencionar que vários sistemas de arquivos precisam de uma estrutura de pastas compartilhada, pense em DFS Namespaces, porque ele agrupa compartilhamentos em um namespace comum.
- Se a questão mencionar acesso SMB on-premises, pense em Direct Connect ou Site-to-Site VPN, porque qualquer um deles conecta os clientes ao sistema de arquivos.

### Para lembrar

- Dados e metadados do sistema de arquivos são criptografados em repouso usando chaves do AWS KMS.
- O failover Multi-AZ normalmente leva menos de 30 segundos; o failback é automático após a recuperação.
- Cópias de sombra (shadow copies) vêm desabilitadas por padrão; backups diários automáticos vêm habilitados por padrão.
- Clientes Windows retomam usando o mesmo nome DNS. Clientes Linux retomam após o failback, o retorno ao servidor preferencial, e não no failover automático.

> **Pegadinha:** Cópias de sombra (shadow copies) não substituem backups. Elas são armazenadas junto aos dados do sistema de arquivos.

> **Pegadinha:** O failover Multi-AZ não é automático para clientes Linux. Eles retomam o acesso após o retorno do servidor preferencial.
