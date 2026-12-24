---
source: 3c6ae767070d
title: NFS, snapshots e clones
facts:
  nfs-access: O FSx for OpenZFS fornece armazenamento de arquivos gerenciado acessível via NFS versões 3, 4.0, 4.1 e 4.2 a partir de clientes Linux, Windows e macOS.
  exports: Cada volume possui exportações NFS que especificam os clientes permitidos e suas opções de acesso.
  snapshot: Um snapshot é uma imagem pontual somente leitura de um volume, armazenada no sistema de arquivos, que consome capacidade referente às partes alteradas dos arquivos.
  clone: Um clone é um volume gravável inicializado a partir de um snapshot; é criado quase instantaneamente e inicialmente não consome capacidade adicional.
  backup: Os backups do FSx são armazenados no S3 e oferecem suporte a cópias de backup entre Regiões, enquanto os snapshots são armazenados localmente no sistema de arquivos.
  availability: Sistemas de arquivos Multi-AZ replicam dados e oferecem suporte a failover entre Zonas de Disponibilidade na mesma Região; o Single-AZ HA usa um primário e um em espera (standby) em uma única Zona de Disponibilidade.
  storage-classes: O FSx for OpenZFS oferece armazenamento SSD provisionado ou armazenamento elástico Intelligent-Tiering, que é cobrado pelos dados armazenados e pode ter um cache de leitura em SSD.
cards:
  fsx-for-openzfs-001:
    q: Qual serviço de arquivos gerenciado oferece recursos do OpenZFS e acesso NFS na AWS?
    a: Amazon FSx for OpenZFS. Ele oferece suporte a acesso NFS e a snapshots e clones do OpenZFS.
  fsx-for-openzfs-002:
    q: O que é um snapshot do Amazon FSx for OpenZFS?
    a: Uma imagem pontual somente leitura de um volume, armazenada em seu sistema de arquivos.
  fsx-for-openzfs-003:
    q: Uma equipe precisa de uma cópia gravável quase imediata de um conjunto de dados do FSx for OpenZFS para testes. O que ela deve criar?
    a: Criar um volume clone a partir de um snapshot. Inicialmente, ele não consome capacidade adicional.
  fsx-for-openzfs-007:
    q: Uma equipe precisa de uma cópia de backup do FSx for OpenZFS em outra Região da AWS. Snapshots locais são suficientes?
    a: Não. Use uma cópia de backup entre Regiões; os snapshots são armazenados localmente no sistema de arquivos.
  fsx-for-openzfs-008:
    q: Uma equipe precisa que o FSx for OpenZFS faça failover entre Zonas de Disponibilidade. Qual implantação deve escolher?
    a: Multi-AZ. O Single-AZ HA mantém o primário e o em espera em uma única Zona de Disponibilidade.
---
O Amazon FSx for OpenZFS fornece armazenamento compartilhado gerenciado de arquivos para clientes que usam Network File System (NFS), um protocolo para acessar arquivos pela rede. Ele oferece suporte a snapshots pontuais e cópias graváveis de um conjunto de dados.

### Como funciona

1. Crie um sistema de arquivos e um volume, uma parte nomeada do seu armazenamento. Os clientes montam o volume via NFS; as configurações de exportação do volume determinam quais clientes podem acessá-lo e com quais permissões.
2. Crie um snapshot, uma imagem somente leitura do volume em um ponto no tempo. Ele permanece no sistema de arquivos e consome capacidade para as partes alteradas dos arquivos.
3. Crie um clone a partir de um snapshot para obter uma cópia gravável quase imediata. Inicialmente, ele não consome capacidade adicional.
4. Use backups para uma cópia de backup separada, incluindo cópias entre Regiões. Escolha Multi-AZ quando o failover entre Zonas de Disponibilidade for necessário.

### Dicas para a prova

- Se a questão mencionar que um teste precisa de uma cópia gravável rápida, pense em clone, pois ele parte de um snapshot sem usar capacidade adicional inicialmente.
- Se a questão mencionar preservar uma cópia em outra Região, pense em cópia de backup entre Regiões, pois os snapshots são locais ao sistema de arquivos.
- Se a questão mencionar failover entre Zonas de Disponibilidade, pense em Multi-AZ, pois o Single-AZ HA mantém seu primário e seu em espera em uma única zona.

### Para lembrar

- As versões NFS 3, 4.0, 4.1 e 4.2 têm suporte.
- Multi-AZ replica entre Zonas de Disponibilidade; Single-AZ HA mantém o primário e o em espera em uma única zona.
- O armazenamento é SSD provisionado ou elástico Intelligent-Tiering, que cobra pelos dados armazenados.
- Um snapshot é somente leitura; um clone é gravável e inicialmente não consome capacidade adicional.

> **Pegadinha:** Um snapshot não é um backup entre Regiões. Ele é armazenado no mesmo sistema de arquivos.
