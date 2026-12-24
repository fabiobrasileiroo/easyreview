---
source: 9bf6d72e5668
title: Volume e Tape Gateways
facts:
  iscsi: O Volume Gateway expõe armazenamento em bloco respaldado pela nuvem para servidores de aplicação como dispositivos iSCSI, que transportam comandos de armazenamento por redes IP.
  cached: Volumes em cache armazenam os dados primários no S3 e mantêm os dados acessados com frequência localmente.
  stored: Volumes armazenados mantêm o conjunto de dados primário completo on-premises e fazem backup assíncrono para o S3 como snapshots do EBS.
  buffer: Um buffer de upload prepara as gravações do volume antes de o gateway enviá-las para a AWS.
  snapshots: Os snapshots do Volume Gateway são backups incrementais point-in-time do EBS que podem restaurar volumes do gateway ou criar volumes do EBS para recuperação no EC2.
  not-objects: Dados e snapshots do Volume Gateway em cache não podem ser lidos pela API do S3 nem pelo console do S3, mesmo estando armazenados no S3.
  vtl: O Tape Gateway apresenta uma biblioteca de fitas virtual (VTL) com unidades de fita e um trocador de mídia como dispositivos iSCSI para o software de backup existente.
  tape-upload: O Tape Gateway armazena as gravações localmente antes de enviar os dados da fita virtual de forma assíncrona para o S3.
  tape-archive: Ejetar uma fita pelo software de backup move-a para um arquivo respaldado pelo S3 Glacier Flexible Retrieval ou pelo S3 Glacier Deep Archive.
  tape-retrieve: Fitas arquivadas não podem ser lidas diretamente; recupere-as para o Tape Gateway antes de lê-las.
  tape-time: A recuperação de fitas arquivadas normalmente leva de 3 a 5 horas no S3 Glacier Flexible Retrieval ou 12 horas no S3 Glacier Deep Archive.
  gateway-vm-recovery: O Storage Gateway não oferece suporte à restauração de uma VM de gateway a partir de um snapshot do hypervisor ou de uma AMI do EC2.
  gateway-tls: O Storage Gateway criptografa com TLS os dados transferidos entre seu appliance e o armazenamento da AWS.
  gateway-sse: O Storage Gateway usa SSE-S3 por padrão para dados armazenados no S3 e oferece suporte a SSE-KMS.
  backup-plan: Planos do AWS Backup podem agendar backups de volumes do Storage Gateway.
  cache-add-disk: Para adicionar capacidade de cache ao gateway, crie um novo disco no host e aloque-o como cache.
  chap: O Volume Gateway usa credenciais CHAP, definidas para cada destino de volume, para autenticar conexões iSCSI e protegê-las contra ataques de repetição.
  private-activation: Um Volume Gateway ou Tape Gateway pode ser ativado por meio de um VPC endpoint para Storage Gateway, de modo que transfira dados para a AWS sem usar a internet pública. O endpoint e a ativação devem estar na mesma Região.
  ec2-gateway: O Volume Gateway e o Tape Gateway também podem ser executados em uma instância do EC2 na AWS, para usos como recuperação de desastres e espelhamento de dados.
  auto-tapes: O Tape Gateway pode criar novas fitas virtuais automaticamente quando houver menos fitas disponíveis do que o número mínimo configurado.
cards:
  storage-gateway-002:
    q: Qual é a diferença entre volumes em cache e volumes armazenados no AWS Volume Gateway?
    a: Volumes em cache mantêm os dados primários no S3 e os dados acessados com frequência localmente. Volumes armazenados mantêm todo o conjunto de dados primário localmente e fazem backup assíncrono como snapshots do EBS.
  storage-gateway-003:
    q: Um data center precisa substituir o hardware de fitas físicas mantendo o software de backup em fita compatível. Qual tipo do AWS Storage Gateway se encaixa?
    a: Tape Gateway. Sua biblioteca de fitas virtual iSCSI aceita gravações de backup e arquiva fitas ejetadas no S3 Glacier Flexible Retrieval ou Deep Archive.
  storage-gateway-010:
    q: Uma aplicação em bloco on-premises precisa de acesso de baixa latência a todo o seu conjunto de dados e backups externos. Qual modo do AWS Volume Gateway se encaixa?
    a: Volumes armazenados. O conjunto de dados primário completo permanece local e snapshots do EBS fazem backup assíncrono para a AWS.
  storage-gateway-011:
    q: Uma aplicação que usa o AWS Volume Gateway precisa de menos armazenamento primário local e lê principalmente um subconjunto quente de dados. Qual modo de volume se encaixa?
    a: Volumes em cache. Os dados primários ficam no S3, enquanto os dados acessados com frequência permanecem no cache local.
  storage-gateway-012:
    q: Uma aplicação pode usar a API do S3 para ler dados de um volume em cache do AWS Volume Gateway?
    a: Não. Use a interface de volume iSCSI. Os dados subjacentes no S3 não são acessíveis diretamente pela API ou pelo console do S3.
  storage-gateway-023:
    q: Como uma VM com falha do Storage Gateway deve ser substituída?
    a: Ative um novo gateway e recupere seus dados, em vez de restaurar um snapshot de VM ou uma AMI.
  storage-gateway-026:
    q: Como o tráfego entre um appliance do Storage Gateway e o armazenamento da AWS é protegido?
    a: O Storage Gateway o criptografa com TLS.
  storage-gateway-027:
    q: Como o Storage Gateway criptografa dados na nuvem por padrão?
    a: Ele usa SSE-S3 por padrão e oferece suporte a SSE-KMS.
  storage-gateway-032:
    q: Como os backups de volume do Storage Gateway podem ser agendados centralmente?
    a: Use um plano do AWS Backup.
  storage-gateway-034:
    q: Como a capacidade de cache do Storage Gateway deve ser expandida?
    a: Adicione um novo disco no host e aloque-o como cache.
  storage-gateway-036:
    q: Um data center usa o AWS Volume Gateway. A segurança exige que cada servidor comprove sua identidade antes de poder usar um volume iSCSI. O que deve ser configurado?
    a: |-
      Credenciais CHAP no destino do volume.
      O CHAP autentica a conexão iSCSI. TLS e SSE protegem os dados entre o gateway e a AWS, o que é uma necessidade diferente.
  storage-gateway-037:
    q: Um AWS Volume Gateway deve enviar seus dados para a AWS por um link privado, nunca pela internet pública. Do que o gateway precisa?
    a: |-
      Ativação por meio de um **VPC endpoint para Storage Gateway**.
      Crie o endpoint na Região em que você ativar o gateway.
  storage-gateway-038:
    q: Uma empresa fecha seu data center, mas ainda precisa restaurar dados de fitas no arquivo do AWS Tape Gateway. Onde o gateway pode ser executado?
    a: |-
      Em uma instância do EC2, junto ao software de backup.
      Recupere a fita arquivada para esse gateway e depois restaure.
  storage-gateway-043:
    q: Backups noturnos para o AWS Storage Gateway Tape Gateway falham quando não resta nenhuma fita virtual vazia. Como evitar isso sem um script?
    a: Ative a criação automática de fitas com um número mínimo de fitas disponíveis.
diagrams:
  storage-tape-archive:
    title: Gravações em fita e arquivamento
    nodes:
      backup:
        label: Software de backup
      archive:
        label: Arquivo de fitas
    steps:
      - Gravar fitas virtuais
      - Ejetar para arquivamento
---
O Volume Gateway fornece armazenamento em bloco para servidores existentes, que o acessam como discos. O Tape Gateway fornece ao software de backup uma biblioteca de fitas virtual, uma substituição em software para unidades de fita e trocador de fitas. Ambos usam iSCSI, um protocolo que envia comandos de armazenamento por uma rede IP.

### Como funciona

1. Para armazenamento em bloco, implante o Volume Gateway e apresente volumes iSCSI aos servidores de aplicação. Escolha onde o conjunto de dados primário deve residir.
2. Volumes em cache mantêm os dados primários no S3 e os dados acessados recentemente localmente. Um buffer de upload prepara as gravações antes da transferência para a AWS.
3. Volumes armazenados mantêm todo o conjunto de dados primário localmente e criam backups na nuvem de forma assíncrona como snapshots do EBS. Um snapshot é um backup point-in-time; snapshots incrementais retêm os dados alterados.
4. Para backups em fita, conecte o software de backup existente às unidades virtuais e ao trocador de mídia do Tape Gateway. O gateway prepara as gravações localmente e envia os dados de fita de forma assíncrona para o S3.
5. Ejete uma fita virtual pelo software de backup para arquivá-la no S3 Glacier Flexible Retrieval ou Deep Archive. Recupere uma fita arquivada para o gateway antes de lê-la.

| Requisito | Escolha | Acesso primário |
|---|---|---|
| Reduzir armazenamento em bloco local | Cached Volume Gateway | iSCSI, dados quentes em cache local |
| Manter todos os dados em bloco locais com backups na nuvem | Stored Volume Gateway | iSCSI, conjunto de dados local completo |
| Substituir infraestrutura física de fita | Tape Gateway | Biblioteca de fitas virtual iSCSI |

### Dicas para a prova

- Se a questão mencionar expandir o cache do gateway, pense em adicionar e alocar um novo disco no host, pois isso aumenta a capacidade de cache.

- Se a questão mencionar agendar backups de volume centralmente, pense em um plano do AWS Backup, pois ele oferece suporte a volumes do Storage Gateway.

- Se a questão mencionar selecionar criptografia para dados do gateway no S3, pense em SSE-S3 por padrão ou SSE-KMS, pois ambos têm suporte.

- Se a questão mencionar proteger o tráfego do gateway para o armazenamento da AWS, pense em TLS, pois o Storage Gateway criptografa a transferência.

- Se a questão mencionar recuperar uma VM de gateway com falha, pense em ativar um novo gateway, pois snapshots do hypervisor e AMIs não restauram uma VM de gateway.

- Se a questão mencionar autenticar servidores que se conectam a um volume, pense em CHAP, pois ele autentica conexões iSCSI.
- Se a questão mencionar que o tráfego do gateway deve evitar a internet pública, pense em um VPC endpoint para Storage Gateway, pois o gateway pode ser ativado por meio dele.
- Se a questão mencionar restaurar fitas na AWS sem um data center, pense no Tape Gateway no EC2, pois o gateway não precisa estar on-premises.
- Se a questão mencionar que todos os dados em bloco devem permanecer locais para baixa latência, pense em volumes armazenados, pois apenas os backups vão para a AWS de forma assíncrona.
- Se a questão mencionar reduzir o armazenamento em bloco local mantendo leituras rápidas de dados quentes, pense em volumes em cache, pois o S3 armazena o conjunto de dados primário.
- Se a questão mencionar preservar o software de backup em fita removendo as fitas físicas, pense no Tape Gateway, pois ele apresenta uma biblioteca de fitas virtual compatível.

### Para lembrar

- Snapshots do EBS oferecem suporte à restauração do gateway ou à recuperação no EC2 por meio de um volume do EBS.
- Recuperação típica de fita arquivada: 3 a 5 horas no Flexible Retrieval, 12 horas no Deep Archive.

> **Pegadinha:** O Volume Gateway armazena dados no S3, mas não os expõe como objetos comuns do S3 para acesso direto via API do S3. Esse modelo de acesso de arquivo para objeto pertence ao S3 File Gateway.
