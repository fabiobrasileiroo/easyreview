---
source: 480a926e43ba
title: Conceitos básicos do EFS
facts:
  efs-encryption-all: Todo sistema de arquivos do Amazon EFS criado a partir de dezembro de 2026 é criptografado em repouso.
  shared-files: O Amazon EFS fornece armazenamento de arquivos sem servidor e totalmente elástico que muitos clientes podem compartilhar, crescendo até petabytes sem provisionamento de capacidade.
  lifecycle-ia: A transição padrão documentada para IA move arquivos após 30 dias sem acesso na classe Standard.
  lifecycle-archive: A transição padrão documentada para Archive move arquivos após 90 dias sem acesso na classe Standard.
  archive-requires-elastic: A classe Archive requer taxa de transferência Elastic; uma política de transição para Archive impede a mudança para Bursting ou Provisioned.
  shared-nfs: O EFS fornece armazenamento de arquivos compartilhado e elástico via NFS versões 4.0 e 4.1 para clientes simultâneos.
  posix-files: O EFS oferece suporte a permissões de arquivos POSIX, usando usuários e grupos numéricos para controlar o acesso aos arquivos.
  regional-placement: A AWS recomenda o Regional EFS, que armazena dados de forma redundante em várias AZs de uma Região e permanece disponível quando uma AZ fica indisponível.
  regional-targets: O Regional EFS pode ter um destino de montagem por AZ; os clientes devem usar um destino na própria AZ para otimizar desempenho e custo.
  nfs-port: Os clientes do EFS precisam de saída TCP 2049 para o destino de montagem, e o grupo de segurança deste deve permitir entrada TCP 2049 desses clientes.
  other-region: Uma instância EC2 em uma Região da AWS diferente de um sistema de arquivos EFS pode montá-lo após definir a Região do sistema de arquivos no efs-utils.
  on-premises: Servidores on-premises podem montar o Amazon EFS por meio de uma conexão VPC via AWS Direct Connect ou Site-to-Site VPN.
  lifecycle-maximum: As políticas de transição do EFS para IA e Archive podem usar um intervalo de até 365 dias desde o último acesso aos arquivos no armazenamento Standard.
  ia-infrequent: O EFS Infrequent Access é uma classe de armazenamento otimizada para custos destinada a dados acessados raramente.
  ia-direct-access: Os arquivos no EFS Infrequent Access permanecem acessíveis por meio de operações normais de arquivo, sem restauração separada.
  ia-lower-cost: O EFS Infrequent Access tem custos de armazenamento menores que o EFS Standard para dados acessados com pouca frequência.
  ia-read-charge: O EFS cobra pelo acesso a dados quando arquivos no Infrequent Access são lidos.
  ia-latency: O EFS Infrequent Access tem latência de leitura do primeiro byte medida em dezenas de milissegundos.
  standard-latency: O EFS Standard destina-se a dados ativos e tem latência de leitura do primeiro byte inferior a um milissegundo.
  compute-clients: O Amazon EFS pode fornecer arquivos compartilhados para cargas de trabalho do Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda e AWS Fargate.
  lifecycle-only-moves: As políticas de ciclo de vida do EFS definem quando os arquivos entram e saem das classes de armazenamento Infrequent Access e Archive.
cards:
  efs-030:
    q: Qual criptografia em repouso se aplica aos sistemas de arquivos do Amazon EFS criados a partir de dezembro de 2026?
    a: A criptografia em repouso é automática para todos os novos sistemas de arquivos a partir de dezembro de 2026.
  efs-025:
    q: Muitas instâncias EC2 Linux precisam ler e gravar os mesmos arquivos ao mesmo tempo. Qual serviço de armazenamento da AWS é adequado?
    a: Amazon EFS, um sistema de arquivos compartilhado e elástico.
  efs-012:
    q: Uma equipe precisa pré-provisionar capacidade de armazenamento antes de armazenar arquivos no Amazon EFS?
    a: Não. O Amazon EFS é sem servidor e totalmente elástico, crescendo automaticamente até petabytes à medida que arquivos são adicionados.
  efs-001:
    q: Qual serviço da AWS oferece aos clientes Linux armazenamento de arquivos POSIX compartilhado entre AZs e qual acesso de rede ele requer?
    a: Regional EFS via NFS. Use um destino de montagem em cada AZ dos clientes, saída TCP 2049 nos clientes e entrada TCP 2049 no destino de montagem.
  efs-023:
    q: Que tipo de armazenamento o Amazon EFS fornece e como sua capacidade muda?
    a: Armazenamento de arquivos compartilhado. Sua capacidade cresce automaticamente conforme arquivos são adicionados, sem provisionar capacidade.
  efs-028:
    q: Como servidores Linux on-premises podem montar um sistema de arquivos do Amazon EFS?
    a: Conecte-se à sua VPC por meio do AWS Direct Connect ou Site-to-Site VPN.
  efs-029:
    q: O que acontece com um sistema de arquivos Regional Amazon EFS se uma Zona de Disponibilidade ficar indisponível?
    a: Ele permanece disponível porque o Regional EFS armazena dados de forma redundante em várias Zonas de Disponibilidade na Região.
  efs-034:
    q: Qual classe de armazenamento do EFS é adequada para arquivos acessados com pouca frequência e qual custo se aplica à leitura deles?
    a: EFS Infrequent Access. Os arquivos permanecem acessíveis por operações normais de arquivo e as leituras geram cobranças de acesso a dados.
  efs-035:
    q: Qual classe de armazenamento do EFS oferece menor latência de leitura do primeiro byte para dados ativos?
    a: EFS Standard. Sua latência de leitura do primeiro byte é inferior a um milissegundo; a do Infrequent Access é medida em dezenas de milissegundos.
  efs-036:
    q: Quais serviços de computação da AWS podem usar o Amazon EFS para armazenamento de arquivos compartilhado?
    a: Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda e AWS Fargate.
  efs-037:
    q: Qual implantação do Amazon EFS a AWS recomenda para arquivos que precisam permanecer disponíveis durante uma interrupção de Zona de Disponibilidade?
    a: Regional EFS. Ele armazena dados em várias Zonas de Disponibilidade na Região.
  efs-045:
    q: O gerenciamento de ciclo de vida do Amazon EFS exclui arquivos antigos?
    a: Não. Suas políticas apenas movem arquivos entre classes de armazenamento.
---
O Amazon Elastic File System (Amazon EFS) é um sistema de arquivos compartilhado que cresce e diminui conforme os arquivos armazenados nele.

### Como funciona

1. Crie um sistema de arquivos. Todos os novos sistemas de arquivos EFS são criptografados em repouso a partir de dezembro de 2026.
2. Monte-o a partir de cargas de trabalho de computação compatíveis, incluindo Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda e AWS Fargate.
3. A capacidade cresce e diminui automaticamente.

### Dicas para a prova

- Se a questão mencionar armazenar arquivos do EFS acessados raramente com menor custo, pense em Infrequent Access, pois os arquivos permanecem disponíveis por operações normais de arquivo e as leituras geram cobranças de acesso a dados.
- Se a questão mencionar que dados ativos do EFS precisam de menor latência do primeiro byte, pense em Standard, pois sua latência de leitura do primeiro byte é menor que a do Infrequent Access.
- Se a questão mencionar mover arquivos inativos do EFS para IA ou Archive, pense em políticas de ciclo de vida, pois a transição usa o tempo desde o último acesso no Standard.
- Se a questão mencionar que servidores Linux on-premises precisam de arquivos compartilhados do EFS, pense em Direct Connect ou Site-to-Site VPN, pois ambos podem conectar os servidores à VPC.
- Se a questão mencionar armazenamento de arquivos compartilhado para muitas instâncias Linux, pense em EFS.

### Para lembrar

- Desde dezembro de 2026, todos os sistemas de arquivos EFS recém-criados são criptografados em repouso.
- Elástico, compartilhado, sem capacidade para provisionar.
- Regional é a implantação recomendada pela AWS para disponibilidade entre AZs.

> **Pegadinha:** O EFS é armazenamento de arquivos compartilhado; o EBS é um disco para uma instância por vez.
