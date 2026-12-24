---
source: 685c32eea72f
title: Padrões de design de armazenamento
facts:
  magnetic-previous: Volumes Magnetic de geração anterior atendem a conjuntos de dados pequenos acessados com pouca frequência quando o desempenho não é a principal prioridade.
  sc1: Cold HDD (sc1) destina-se a grandes volumes de dados sequenciais acessados com pouca frequência, com custo menor que o st1.
  transaction-queue: Cargas de trabalho do EBS com uso intenso de transações podem manter a latência baixa e altas IOPS com tamanho de fila reduzido e IOPS disponíveis suficientes.
  eks-driver: O driver EBS Container Storage Interface (CSI) gerencia o ciclo de vida de volumes EBS para armazenamento no Kubernetes e precisa de permissões do IAM para chamar APIs da AWS.
  eks-identity: Configure as permissões do driver EBS CSI com EKS Pod Identity ou IAM roles for service accounts, associando o perfil à identidade do controlador.
  eks-fargate: Volumes do Amazon EBS não podem ser montados em Pods do EKS Fargate.
  raid0: "O RAID 0 distribui E/S entre volumes EBS, somando suas IOPS e taxa de transferência; a AWS desaconselha usar EBS para RAID 5 ou 6: as gravações de paridade consomem de 20 a 30% das IOPS utilizáveis."
  sc1-throughput: "O sc1 tem menor taxa de transferência que o st1: linha de base de 12 MiB/s por TiB, burst de 80 MiB/s por TiB e limite de 250 MiB/s por volume, contra o limite de 500 MiB/s do st1."
cards:
  ebs-061:
    q: Qual tipo de volume EBS pode atender a um conjunto de dados pequeno e acessado com pouca frequência quando o desempenho não é prioridade?
    a: Volumes Magnetic de geração anterior. Cold HDD é outra opção para dados sequenciais acessados com pouca frequência.
  ebs-062:
    q: O que mantém a latência baixa em um volume EBS que atende a muitas solicitações pequenas e aleatórias de E/S?
    a: Manter o tamanho da fila baixo e fornecer IOPS suficientes ao volume.
  ebs-020:
    q: Uma aplicação no EKS não consegue provisionar armazenamento EBS e retorna UnauthorizedOperation. O que a equipe deve verificar?
    a: O controlador EBS CSI precisa de um perfil do IAM com permissões de API do EBS, conectado por meio do EKS Pod Identity ou do IAM roles for service accounts.
  ebs-021:
    q: Um Pod do EKS Fargate pode montar um volume EBS por meio do driver EBS CSI?
    a: Não. Volumes EBS não podem ser montados em Pods do Fargate.
  ebs-050:
    q: Um banco de dados precisa de mais IOPS do que um único volume EBS oferece. Qual abordagem em nível de bloco soma o desempenho entre volumes?
    a: Um striping RAID 0 entre vários volumes EBS, até o limite de largura de banda EBS da instância. Evite RAID 5 ou 6, pois desperdiçam IOPS com paridade.
  ebs-141:
    q: Um arquivo de logs é varrido por completo uma vez por mês e precisa de 400 MiB/s de um único volume EBS baseado em HDD. Pode ser sc1?
    a: |-
      **Não.** O sc1 tem limite de 250 MiB/s por volume.
      O st1 alcança 500 MiB/s. O sc1 é indicado quando o menor custo importa mais que a velocidade.
---
As escolhas de design do Amazon EBS incluem alinhar o armazenamento HDD aos padrões de acesso, manter curtas as filas de E/S transacional e conectar o armazenamento de contêineres com a identidade correta do driver no EKS. O RAID 0 permite combinar o desempenho entre volumes.

### Como funciona

1. Para um conjunto de dados pequeno acessado com pouca frequência quando o desempenho não é a prioridade, volumes Magnetic de geração anterior podem atender. O Cold HDD (sc1) é voltado para grandes volumes de dados sequenciais acessados com pouca frequência, a um custo menor que o st1.
2. Para E/S com uso intenso de transações, mantenha o tamanho da fila baixo e forneça IOPS disponíveis suficientes para manter altas IOPS com baixa latência.
3. O driver EBS CSI gerencia o ciclo de vida de volumes EBS para armazenamento no Kubernetes e precisa de permissões do IAM para chamar APIs da AWS. Configure essas permissões com EKS Pod Identity ou IAM roles for service accounts, associando o perfil à identidade do controlador. Volumes EBS não podem ser montados em Pods do EKS Fargate.
4. O RAID 0 distribui E/S entre volumes EBS, somando suas IOPS e taxa de transferência. A AWS desaconselha RAID 5 ou 6 porque as gravações de paridade consomem de 20 a 30% das IOPS utilizáveis.

### Dicas para a prova

- Se a questão mencionar que um conjunto de dados pequeno é acessado com pouca frequência e o desempenho não é prioridade, pense em volumes Magnetic de geração anterior, pois são adequados para esse uso.
- Se a questão mencionar que grandes dados sequenciais são acessados com pouca frequência, pense em Cold HDD (sc1), pois atende a essa carga de trabalho com custo menor que o st1.
- Se a questão mencionar que E/S transacional intensa no EBS precisa de baixa latência mantendo altas IOPS, pense em tamanho de fila baixo e IOPS disponíveis suficientes, pois ambos são necessários.
- Se a questão mencionar que uma aplicação no EKS não consegue provisionar armazenamento EBS com `UnauthorizedOperation`, pense no perfil do IAM do controlador CSI e em sua associação via EKS Pod Identity ou IAM roles for service accounts, pois o driver chama APIs da AWS.
- Se a questão mencionar que um Pod do EKS Fargate precisa de um volume EBS, lembre que volumes EBS não podem ser montados em Pods do Fargate.
- Se a questão mencionar que o desempenho deve ser combinado entre volumes EBS, pense em RAID 0, pois ele distribui E/S e soma IOPS e taxa de transferência.

### Para lembrar

- O RAID 0 distribui E/S entre volumes, somando suas IOPS e taxa de transferência.
- Evite RAID 5 ou 6 no EBS porque gravações de paridade consomem de 20 a 30% das IOPS utilizáveis.
- Limite de taxa de transferência por volume: 250 MiB/s para sc1 e 500 MiB/s para st1.

> **Pegadinha:** RAID 5 ou 6 pode parecer uma opção para combinar volumes EBS, mas gravações de paridade consomem de 20 a 30% das IOPS utilizáveis.
