---
source: 4f89bc260fe2
title: Gateways de arquivos
facts:
  file-protocols: O S3 File Gateway expõe objetos do S3 como arquivos por meio de compartilhamentos Network File System (NFS) ou Server Message Block (SMB).
  file-object-mapping: Um arquivo é mapeado para um objeto do S3 e seu caminho de arquivo é mapeado para a chave do objeto; as alterações do gateway são enviadas de forma assíncrona.
  local-cache: O S3 File Gateway mantém dados acessados recentemente em um cache local para acesso de baixa latência.
  deployment: O S3 File Gateway pode ser executado como um appliance virtual local ou como uma imagem do EC2.
  s3-access: Os dados do S3 File Gateway são diretamente acessíveis pelo S3 e podem usar versionamento, replicação e gerenciamento de ciclo de vida do S3.
  fsx-availability: O FSx File Gateway foi encerrado para novos clientes em outubro de 2024; clientes existentes podem continuar usando-o.
  smb-ad: Um compartilhamento de arquivos SMB do S3 File Gateway autentica usuários com o Microsoft Active Directory (local ou AWS Managed Microsoft AD) após o gateway ingressar no domínio, ou com acesso de convidado.
  private-endpoints: O S3 File Gateway pode usar endpoints privados da VPC para suas conexões com a AWS e transferências de dados sem exigir acesso público à internet.
  hardware-end: A AWS deixou de oferecer o Storage Gateway Hardware Appliance em 12 de maio de 2025; appliances existentes recebem suporte até maio de 2028.
  managed-appliance: "A AWS desaconselha alterar a instalação ou o software do appliance do Storage Gateway por conta própria: trate-o como uma máquina virtual gerenciada que é atualizada por meio de seu próprio mecanismo."
  cache-eviction: O S3 File Gateway remove dados em cache usando um algoritmo menos usado recentemente.
  glacier-restore: Um cliente do S3 File Gateway pode ler um objeto no S3 Glacier Flexible Retrieval depois que o objeto for restaurado.
  one-writer: Quando vários gateways ou compartilhamentos de arquivos gravam no mesmo bucket do S3, os resultados podem ser imprevisíveis. A AWS recomenda um único compartilhamento de arquivos com permissão de gravação por bucket, imposto com uma política de bucket, ou um prefixo separado para cada compartilhamento.
  share-class: "Um compartilhamento de arquivos do S3 File Gateway possui uma configuração de classe de armazenamento para seus objetos: S3 Standard, Standard-IA, One Zone-IA ou Intelligent-Tiering. Uma política de S3 Lifecycle pode movê-los posteriormente para o Glacier Flexible Retrieval."
cards:
  storage-gateway-004:
    q: Uma aplicação local precisa continuar usando SMB enquanto aplicações na AWS leem seus arquivos como objetos do S3. Qual tipo de Storage Gateway é adequado?
    a: S3 File Gateway. Ele mapeia arquivos para objetos do S3 e retém localmente os dados acessados recentemente. Os uploads ocorrem de forma assíncrona.
  storage-gateway-009:
    q: Como o S3 File Gateway mapeia um caminho de arquivo para o Amazon S3?
    a: O arquivo se torna um objeto do S3, e seu caminho se torna a chave do objeto.
  storage-gateway-015:
    q: Usuários do Windows precisam acessar um compartilhamento do S3 File Gateway com seus logins corporativos. O que é necessário?
    a: Um compartilhamento de arquivos SMB com autenticação do Active Directory, com o gateway ingressado no domínio.
  storage-gateway-017:
    q: Um S3 File Gateway local precisa se conectar à AWS e transferir dados sem acesso público à internet. Qual opção de conectividade de serviço é adequada?
    a: Endpoints privados da VPC configurados para as conexões com a AWS e transferências de dados do gateway.
  storage-gateway-019:
    q: Uma aplicação local precisa de acesso a arquivos via NFS ou SMB para dados armazenados no Amazon S3. Qual opção do AWS Storage Gateway é adequada?
    a: Use o S3 File Gateway. Ele expõe objetos do S3 por meio de compartilhamentos de arquivos NFS ou SMB e pode ser executado como um appliance virtual local.
  storage-gateway-020:
    q: Uma equipe executa um AWS Storage Gateway como máquina virtual local e quer personalizá-lo com software adicional. O que a AWS recomenda?
    a: Não altere o software do appliance. Trate-o como uma máquina virtual gerenciada que é atualizada por meio do próprio mecanismo de atualização do gateway.
  storage-gateway-021:
    q: O tamanho do cache de um S3 File Gateway garante que os arquivos permaneçam em cache por um tempo fixo?
    a: Não. O gateway remove dados em cache usando um algoritmo menos usado recentemente.
  storage-gateway-031:
    q: Como um cliente do S3 File Gateway pode ler um objeto movido para o S3 Glacier Flexible Retrieval?
    a: Restaure o objeto primeiro e depois leia-o por meio do compartilhamento de arquivos.
  storage-gateway-041:
    q: Dois escritórios executam cada um um S3 File Gateway com um compartilhamento no mesmo bucket, e usuários em ambos editam os mesmos arquivos. As alterações se perdem. Qual é o design correto?
    a: |-
      Permita que apenas um compartilhamento grave nesses objetos e torne o outro compartilhamento somente leitura.
      Se ambos precisarem gravar, dê a cada compartilhamento seu próprio prefixo. Os compartilhamentos não coordenam suas gravações.
  storage-gateway-042:
    q: Arquivos gravados por meio de um S3 File Gateway devem começar no Standard-IA e ser movidos para o Glacier Flexible Retrieval mais tarde. Quais duas configurações fazem isso?
    a: A classe de armazenamento do compartilhamento de arquivos para novos objetos e uma regra de S3 Lifecycle no bucket para a movimentação posterior.
diagrams:
  storage-file-upload:
    title: Arquivos se tornam objetos do S3 enviados de forma assíncrona
    nodes:
      client:
        label: Cliente NFS ou SMB
      s3:
        label: Objetos do S3
    steps:
      - Gravar arquivos
      - Enviar de forma assíncrona
---
O S3 File Gateway permite que aplicações existentes usem arquivos compartilhados enquanto armazenam seus dados como objetos do S3. Network File System (NFS) e Server Message Block (SMB) são protocolos para acessar arquivos em uma rede. Pense no gateway como uma interface de arquivos apoiada por um bucket do S3.

### Como funciona

1. Implante e ative o gateway como um appliance virtual local ou uma imagem do EC2. Associe um compartilhamento de arquivos a um bucket do S3.
2. Os clientes acessam o compartilhamento NFS ou SMB. Cada arquivo se torna um objeto do S3, e seu caminho se torna a chave do objeto, o nome do objeto dentro do bucket.
3. O gateway envia alterações de forma assíncrona, após a operação local de arquivo. Um cache local mantém os dados acessados recentemente por perto.
4. Para um compartilhamento SMB, ingresse o gateway no domínio para autenticar usuários com o Microsoft Active Directory ou use acesso de convidado.

### Dicas para a prova

- Se a questão mencionar que um compartilhamento de arquivos não consegue ler um objeto arquivado, pense em restaurar o objeto, pois objetos no Glacier Flexible Retrieval exigem restauração.

- Se a questão mencionar instalar software dentro de um appliance do Storage Gateway, pense no mecanismo de atualização gerenciado, pois outras alterações podem causar mau funcionamento.
- Se a questão mencionar que o tamanho do cache garante um período de retenção fixo, pense em remoção pelo algoritmo menos usado recentemente, pois dados em cache podem ser removidos conforme a carga de trabalho muda.
- Se a questão mencionar manter acesso NFS ou SMB enquanto armazena objetos do S3 acessíveis, pense no S3 File Gateway, pois ele mapeia arquivos para objetos.
- Se a questão mencionar que usuários do Windows precisam de logins corporativos para um compartilhamento SMB, pense em autenticação do Active Directory, pois o gateway pode ingressar no domínio.
- Se a questão mencionar que dois locais gravam em um mesmo bucket por meio de file gateways, pense em um único gravador ou um prefixo por compartilhamento, pois gravações simultâneas geram resultados imprevisíveis.
- Se a questão mencionar volumes de bloco ou biblioteca de fitas virtual, pense no Volume Gateway ou no Tape Gateway, pois ambos expõem interfaces iSCSI.

### Para lembrar
- O Storage Gateway Hardware Appliance deixou de ser oferecido em 12 de maio de 2025; appliances existentes têm suporte até maio de 2028.
- Endpoints privados da VPC permitem conexões do gateway e transferências de dados para a AWS sem acesso público à internet.
- Os dados do S3 podem usar versionamento, replicação e gerenciamento de ciclo de vida.
- O FSx File Gateway foi encerrado para novos clientes em outubro de 2024. Clientes existentes podem continuar usando-o.

> **Pegadinha:** O FSx File Gateway está encerrado para novos clientes, embora clientes existentes possam continuar usando-o.
