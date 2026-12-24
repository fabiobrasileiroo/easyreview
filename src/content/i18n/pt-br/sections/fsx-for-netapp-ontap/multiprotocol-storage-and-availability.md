---
source: 7890fcb7f831
title: Armazenamento multiprotocolo e disponibilidade
facts:
  service: O FSx for NetApp ONTAP é um serviço gerenciado de armazenamento de arquivos compartilhado baseado no sistema de arquivos NetApp ONTAP.
  protocols: O FSx for ONTAP oferece suporte a acesso a arquivos via NFS e SMB e acesso em bloco via iSCSI e NVMe over TCP.
  block-limit: O iSCSI está disponível em sistemas de arquivos com seis ou menos pares de alta disponibilidade; o NVMe over TCP requer um sistema de arquivos de segunda ou terceira geração com seis ou menos pares.
  shared-volume: O FSx for ONTAP oferece suporte a acesso simultâneo via NFS e SMB ao mesmo volume.
  volume: Um volume é um contêiner isolado para arquivos, diretórios ou unidades de armazenamento iSCSI; seu caminho de junção é sua localização na árvore de arquivos da máquina virtual de armazenamento.
  single-az: Implantações Single-AZ posicionam os servidores de arquivos ativo e em espera em domínios de falha separados dentro de uma Zona de Disponibilidade e replicam os dados dentro dessa zona.
  multi-az: Implantações Multi-AZ posicionam os servidores em espera e ativo em diferentes Zonas de Disponibilidade na mesma Região e replicam gravações de forma síncrona entre elas.
  failover: Implantações Single-AZ e Multi-AZ fazem failover automático para o servidor em espera; o failover normalmente é concluído em menos de 60 segundos.
  client-failover: Failovers de NFS e SMB são transparentes porque o IP do endpoint permanece o mesmo; o failover transparente de iSCSI e NVMe over TCP requer multipathing no cliente.
  single-az-routing: Endpoints Single-AZ de NFS, SMB e gerenciamento podem ser acessados usando emparelhamento de VPC, Direct Connect ou Site-to-Site VPN sem exigir o Transit Gateway.
  latency: O armazenamento SSD oferece latência submilissegundo para operações de arquivo; o armazenamento em pool de capacidade tem latência de dezenas de milissegundos.
  tiering: O FSx for ONTAP pode mover automaticamente dados acessados com pouca frequência para uma camada de armazenamento de menor custo.
  snapshots-clones: O FSx for ONTAP oferece suporte a snapshots, clones e replicação.
  snapmirror: O NetApp SnapMirror agenda a replicação de volumes de ou para outro sistema de arquivos na mesma Região ou em uma Região diferente, com frequência de até a cada cinco minutos.
  asynchronous: O FSx for ONTAP oferece suporte ao SnapMirror em nível de volume, mas não ao SnapMirror síncrono nem à replicação de recuperação de desastres de máquina virtual de armazenamento.
  openzfs: O FSx for OpenZFS oferece suporte a NFS, snapshots e clones, e pode mover dados de servidores de arquivos ZFS ou Linux para a AWS.
  encryption-transparent: O Amazon FSx for NetApp ONTAP criptografa dados automaticamente antes de gravá-los no sistema de arquivos e os descriptografa na leitura sem alterações na aplicação.
  svm-endpoints: Uma máquina virtual de armazenamento fornece endpoints NFS e SMB para que os clientes acessem seus volumes.
  mount: Um cliente na mesma VPC e conta pode montar um volume usando o nome DNS da máquina virtual de armazenamento e a junção do volume ou compartilhamento SMB.
  snapmirror-changes: O SnapMirror também replica de ou para um cluster ONTAP on-premises. Após a primeira transferência completa, ele envia apenas os blocos alterados.
  flexcache: Um volume FlexCache é um cache de um volume de origem em outro sistema de arquivos, na AWS ou on-premises. Ele começa apenas com metadados e copia os dados quando os clientes precisam deles, portanto não é uma cópia completa.
  storage-efficiency: O FSx for ONTAP inclui desduplicação, compressão e compactação de dados, o que reduz o armazenamento utilizado.
cards:
  fsx-for-netapp-ontap-001:
    q: Quando uma equipe deve escolher o FSx for NetApp ONTAP ou o FSx for OpenZFS?
    a: Escolha o ONTAP para acesso via NFS, SMB e iSCSI e recursos do NetApp. Escolha o OpenZFS para armazenamento NFS com snapshots e clones do OpenZFS.
  fsx-for-netapp-ontap-002:
    q: Uma aplicação precisa de acesso compartilhado via SMB e NFS ao armazenamento entre Zonas de Disponibilidade. Qual implantação do FSx for NetApp ONTAP se adequa?
    a: Multi-AZ. Ela oferece suporte a ambos os protocolos e replica gravações de forma síncrona para um servidor em espera em outra Zona de Disponibilidade.
  fsx-for-netapp-ontap-004:
    q: Qual latência uma equipe deve esperar do armazenamento SSD e do armazenamento em pool de capacidade do FSx for NetApp ONTAP?
    a: Operações de arquivo em SSD têm latência submilissegundo; o armazenamento em pool de capacidade tem latência de dezenas de milissegundos.
  fsx-for-netapp-ontap-005:
    q: Uma equipe precisa de recuperação de desastres entre Regiões para um volume do FSx for NetApp ONTAP. Qual recurso de replicação ela deve usar?
    a: Replicação de volume do NetApp SnapMirror. Ele permite agendar a replicação para um sistema de arquivos em outra Região.
  fsx-for-netapp-ontap-007:
    q: O que acontece quando um servidor de arquivos ativo Multi-AZ do FSx for NetApp ONTAP falha?
    a: O FSx faz failover automático para o servidor em espera. O failover normalmente é concluído em menos de 60 segundos.
  fsx-for-netapp-ontap-008:
    q: O que um cliente iSCSI deve configurar para ter failover transparente no FSx for NetApp ONTAP?
    a: Multipathing no lado do cliente, para que o cliente possa alternar entre os servidores de arquivos.
  fsx-for-netapp-ontap-011:
    q: Uma aplicação precisa descriptografar os dados lidos de um sistema de arquivos do Amazon FSx for NetApp ONTAP?
    a: Não. O FSx descriptografa automaticamente os dados do sistema de arquivos na leitura.
  fsx-for-netapp-ontap-003:
    q: Como um cliente EC2 na mesma VPC e conta monta um volume do FSx for NetApp ONTAP via NFS ou SMB?
    a: Use o nome DNS da máquina virtual de armazenamento e a junção do volume para NFS ou o compartilhamento SMB para SMB.
  fsx-for-netapp-ontap-006:
    q: O FSx for NetApp ONTAP oferece suporte à replicação síncrona do SnapMirror entre Regiões?
    a: Não. O SnapMirror síncrono não é compatível. Use a replicação agendada em nível de volume.
  fsx-for-netapp-ontap-021:
    q: Um sistema NetApp ONTAP on-premises precisa de uma cópia de recuperação de desastres de seus volumes na AWS, com um ponto de recuperação de minutos. O que se adequa?
    a: |-
      FSx for NetApp ONTAP com SnapMirror agendado.
      Ele envia apenas os blocos alterados, com frequência de até a cada cinco minutos. O FlexCache não é uma cópia completa, pois armazena apenas os dados solicitados pelos clientes.
  fsx-for-netapp-ontap-022:
    q: Usuários na AWS leem um grande conjunto de dados que permanece em um sistema ONTAP on-premises. Qual recurso do FSx for ONTAP acelera as leituras sem copiar tudo?
    a: |-
      Um volume FlexCache.
      Ele armazena em cache os dados que os clientes leem. Mantenha o SnapMirror para uma segunda cópia completa.
diagrams:
  ontap-multi-az-failover:
    title: Armazenamento Multi-AZ e failover
    nodes:
      client:
        label: Cliente
      active:
        label: Servidor ativo
      standby:
        label: Servidor em espera
    groups:
      - Zona de Disponibilidade A
      - Zona de Disponibilidade B
    steps:
      - O cliente acessa os dados pelo endpoint da máquina virtual de armazenamento.
      - As gravações são replicadas de forma síncrona para o servidor em espera em outra Zona de Disponibilidade; o FSx faz failover para ele, se necessário.
---
O Amazon FSx for NetApp ONTAP fornece armazenamento compartilhado gerenciado para aplicações que precisam de recursos do NetApp e de múltiplos protocolos de acesso. Um volume é um contêiner isolado para arquivos, diretórios ou unidades de armazenamento em bloco.

### Como funciona

1. Escolha Single-AZ ou Multi-AZ. Ambos usam servidores de arquivos ativo e em espera. O Single-AZ os mantém em uma Zona de Disponibilidade; o Multi-AZ os posiciona em zonas diferentes e replica gravações de forma síncrona.
2. Crie volumes para os dados. Um volume é um contêiner isolado para arquivos, diretórios ou unidades de armazenamento iSCSI.
3. Use Network File System (NFS) ou Server Message Block (SMB) para acesso a arquivos; ambos podem acessar o mesmo volume ao mesmo tempo. Internet Small Computer Systems Interface (iSCSI) e NVMe over TCP fornecem acesso em bloco, no qual os clientes veem dispositivos de armazenamento em vez de arquivos compartilhados.
4. Quando um servidor falha, o FSx promove automaticamente o servidor em espera. Clientes NFS e SMB mantêm o IP do endpoint; clientes iSCSI e NVMe precisam de multipathing, ou seja, múltiplos caminhos do cliente até os servidores, para failover transparente.
5. Para uma cópia separada de recuperação de desastres, agende a replicação de volume do NetApp SnapMirror para outro sistema de arquivos, inclusive em outra Região.

| Opção de acesso ou armazenamento | Uso |
|---|---|
| SSD | Latência submilissegundo em operações de arquivo. |
| Pool de capacidade | Camada mais barata com latência de dezenas de milissegundos. |
| SnapMirror | Replicação agendada de volumes para outro sistema de arquivos ONTAP. |

### Dicas para a prova

- Se a questão mencionar que uma aplicação lê dados criptografados do FSx for ONTAP, pense em descriptografia transparente, pois o FSx descriptografa os dados durante a leitura.
- Se a questão mencionar que clientes Windows e Linux precisam de acesso compartilhado via SMB e NFS entre zonas, pense em FSx for ONTAP Multi-AZ, pois ele oferece suporte a ambos os protocolos e replica gravações entre zonas.
- Se a questão mencionar para recuperar um volume em outra Região, pense em SnapMirror, pois ele agenda a replicação de volumes entre Regiões.
- Se a questão mencionar replicar volumes ONTAP para recuperação, pense em SnapMirror; se disser acelerar leituras remotas, pense em FlexCache, pois um cache não armazena todos os dados.

### Para lembrar

- O failover normalmente é concluído em menos de 60 segundos.
- A replicação de volume do SnapMirror pode ser executada a cada cinco minutos. O SnapMirror síncrono e a replicação de recuperação de desastres de máquina virtual de armazenamento não são compatíveis.
- O iSCSI oferece suporte a sistemas de arquivos com até seis pares de alta disponibilidade; o NVMe over TCP também requer um sistema de arquivos de segunda ou terceira geração.
- O SnapMirror é uma cópia agendada. O FlexCache é um cache preenchido sob demanda.

> **Pegadinha:** A replicação síncrona Multi-AZ ocorre dentro de uma única Região. Ela não é replicação síncrona do SnapMirror entre Regiões.
