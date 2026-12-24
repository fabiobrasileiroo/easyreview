---
source: f3e88d95a9bb
title: Noções básicas do Storage Gateway
facts:
  hybrid-storage: O AWS Storage Gateway conecta um appliance de software on-premises ao armazenamento em nuvem da AWS para que aplicações on-premises possam usá-lo.
  file-protocols: O S3 File Gateway expõe objetos do S3 como arquivos por meio de compartilhamentos Network File System (NFS) ou Server Message Block (SMB).
  gateway-types: O Volume Gateway expõe volumes de bloco via iSCSI; o Tape Gateway expõe uma biblioteca de fitas virtual via iSCSI.
cards:
  storage-gateway-016:
    q: Aplicações on-premises devem continuar usando armazenamento local de arquivos ou blocos enquanto os dados ficam armazenados na AWS. Qual serviço se aplica?
    a: AWS Storage Gateway.
  storage-gateway-001:
    q: Qual interface do AWS Storage Gateway atende a compartilhamentos de arquivos, volumes de bloco e software de backup em fita?
    a: S3 File Gateway para arquivos NFS ou SMB armazenados como objetos do S3; Volume Gateway para volumes de bloco iSCSI; Tape Gateway para uma biblioteca de fitas virtual iSCSI.
---
O AWS Storage Gateway é um serviço de armazenamento híbrido: um appliance on-premises armazena dados na AWS.

### Como funciona

1. Implante o appliance do gateway on-premises.
2. As aplicações o utilizam como armazenamento local.
3. O gateway armazena os dados na AWS.

### Dicas para a prova

- Se a questão mencionar armazenamento híbrido conectando aplicações on-premises ao armazenamento da AWS, pense em Storage Gateway.

### Para lembrar

- Appliance on-premises, armazenamento em nuvem.

> **Pegadinha:** O Storage Gateway mantém as aplicações on-premises; o DataSync move dados em massa.
