---
source: e6cc721bfee1
title: Snapshots e recuperação entre AZs
facts:
  regional: Os dados de um snapshot do EBS são replicados entre as AZs da sua Região e podem restaurar um volume em qualquer AZ dessa Região.
  az-attach: Um volume EBS deve ser criado na mesma AZ da instância EC2 à qual será anexado.
  cached-data: Snapshots do EBS incluem dados gravados no volume no momento da solicitação, excluindo caches da aplicação e do sistema operacional.
  pause: A AWS recomenda pausar gravações ou desmontar um volume antes da criação do snapshot; para um volume raiz, interrompa a instância primeiro.
  pending: A criação de snapshot é assíncrona; os dados são transferidos enquanto o snapshot está pendente, e o uso do volume pode ser retomado após a solicitação.
  restore: A recuperação a partir de um snapshot do EBS cria um volume substituto; anexe-o e monte-o na instância de destino.
  cross-region: Copie um snapshot do EBS concluído para outra Região antes de usar essa cópia para recuperação lá.
  initialize: Volumes restaurados de snapshots devem baixar blocos antes do desempenho total; use FSR, uma taxa de inicialização provisionada ou inicialização manual para gerenciar isso.
  fsr-placement: O FSR deve ser habilitado no snapshot específico na AZ usada para criar o volume restaurado.
  attached-check: As verificações de status de EBS anexado detectam se um volume está acessível ou com I/O prejudicado; StatusCheckFailed_AttachedEBS indica que um volume anexado não consegue concluir I/O.
  multi-volume: O EBS oferece suporte à criação de snapshots multivolume de volumes anexados a uma instância EC2.
  host-recovery: Interromper e iniciar uma instância EC2 respaldada por EBS geralmente a migra para outro host ao lidar com um problema no sistema subjacente.
cards:
  ebs-001:
    q: Um volume EBS pode ser anexado a uma instância EC2 em uma Zona de Disponibilidade diferente?
    a: Não. Crie um snapshot, restaure um novo volume na AZ da instância de destino e anexe esse novo volume.
  ebs-005:
    q: Como uma equipe deve preparar um snapshot do EBS quando a consistência da aplicação é importante?
    a: Pause as gravações ou desmonte o volume antes de solicitar o snapshot. Dados ainda em caches da aplicação ou do sistema operacional não são incluídos; interrompa a instância primeiro para um snapshot do volume raiz.
  ebs-026:
    q: Uma AZ falha e uma carga de trabalho EC2 precisa recuperar seus dados do EBS em uma AZ diferente na mesma Região. É necessária uma cópia de snapshot entre Regiões?
    a: Não. Restaure um novo volume a partir do snapshot regional na AZ da instância de destino.
  ebs-027:
    q: Um snapshot do EBS foi solicitado enquanto dados recentes do banco de dados permaneciam na memória. O snapshot incluirá essas alterações não gravadas?
    a: Não. O snapshot inclui dados já gravados no volume no momento da solicitação, não os caches da aplicação ou do sistema operacional.
  ebs-028:
    q: Uma instância EC2 precisa restaurar dados de um snapshot do EBS em outra Zona de Disponibilidade na mesma Região. O que a equipe deve fazer?
    a: Restaure o snapshot como um novo volume na Zona de Disponibilidade de destino e, em seguida, anexe-o e monte-o na instância.
  ebs-043:
    q: Um plano de recuperação de desastres precisa de um snapshot do EBS disponível em outra Região da AWS. O que deve acontecer antes da recuperação lá?
    a: Copie o snapshot concluído para a Região de recuperação e, em seguida, restaure um volume a partir dessa cópia.
diagrams:
  ebs-cross-az-recovery:
    title: Recuperar um volume EBS em outra AZ
    nodes:
      volume:
        label: Volume EBS
        sub: origem
        info: Um volume EBS reside em **uma AZ**. Você não pode anexá-lo a uma instância em outra AZ.
      snapshot:
        label: Snapshot do EBS
        sub: backup regional
        info: Snapshots são **incrementais** e armazenados regionalmente, portanto qualquer AZ da Região pode restaurá-los. Copie o snapshot para alcançar outra Região.
      restored:
        label: Novo volume
        sub: restaurar na AZ B
        info: Restaure na AZ da instância de destino. O desempenho total pode exigir inicialização. O FSR deve estar habilitado para este snapshot e AZ de destino.
    groups:
      - Zona de Disponibilidade A
      - Zona de Disponibilidade B
    edges:
      volume>snapshot: snapshot
      snapshot>restored: restaurar
    steps:
      - Crie um snapshot do volume de origem. Pause as gravações primeiro quando a consistência da aplicação for importante.
      - Restaure o snapshot como um novo volume na AZ de destino e anexe-o a uma instância lá.
---
Um snapshot do EBS é um backup pontual usado para criar um disco substituto. O volume deve compartilhar a Zona de Disponibilidade (AZ) da sua instância, mas o snapshot pode restaurar volumes entre AZs na mesma Região.

### Como funciona

1. Prepare a aplicação para o snapshot. Pause as gravações ou desmonte o volume, tornando seu sistema de arquivos indisponível para o sistema operacional. A AWS recomenda interromper a instância para um snapshot do volume raiz, que faz backup do disco de inicialização.
2. Solicite o snapshot. Ele captura dados já gravados no disco, não dados ainda em caches da aplicação ou do sistema operacional. Você pode retomar o uso enquanto a transferência de dados estiver pendente.
3. O EBS armazena dados de snapshot incrementais: apenas os blocos alterados desde o snapshot anterior. Cada snapshot ainda contém as informações necessárias para restaurar seu estado capturado.
4. Na AZ de recuperação, crie um novo volume a partir do snapshot e anexe-o a uma instância nessa AZ. Monte-o, tornando seu sistema de arquivos acessível ao sistema operacional.
5. Considere a inicialização do volume, o carregamento dos blocos do snapshot no novo volume, antes de esperar desempenho total. Para recuperação regional, copie primeiro o snapshot concluído para a Região de destino.

Para um disco anexado que não consegue concluir I/O, inspecione a verificação de status de EBS anexado do EC2. Sua métrica é `StatusCheckFailed_AttachedEBS`. Para um problema subjacente no sistema EC2, interromper e iniciar uma instância respaldada por EBS geralmente a move para outro host; isso não move o volume para outra AZ.

### Dicas para a prova

- Se a questão mencionar recuperar um disco EBS em outra AZ, pense em snapshot e depois em um novo volume, pois um volume só pode ser anexado dentro da sua AZ.
- Se a questão mencionar excluir snapshots antigos sem danificar pontos de recuperação recentes, pense em referências de blocos incrementais, pois o EBS preserva os blocos usados pelos snapshots restantes.
- Se a questão mencionar que dados da aplicação ainda estavam em cache no momento do snapshot, pense em ausência de dados não gravados, pois um snapshot captura os dados armazenados no volume.

### Para lembrar

- A anexação de volumes tem escopo restrito a uma AZ; a recuperação regional de snapshots pode escolher qualquer AZ nessa Região.
- Excluir um snapshot não exclui os dados referenciados por outros snapshots.
- O EBS pode criar snapshots de múltiplos volumes anexados a uma instância.
- Um volume restaurado pode precisar de inicialização antes de entregar desempenho total.

> **Pegadinha:** Um snapshot incremental ainda é um ponto de recuperação completo. Você não combina arquivos de snapshot manualmente para restaurar um volume.
