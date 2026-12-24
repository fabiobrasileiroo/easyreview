---
source: fe55dfca7f7c
title: Ciclo de vida do instance store
facts:
  local-storage: O instance store fornece armazenamento em disco temporário conectado fisicamente ao computador host do EC2.
  type-dependent: A disponibilidade e a capacidade do instance store dependem do tipo e do tamanho da instância do EC2.
  launch-only: Os volumes de instance store só podem ser anexados quando uma instância é iniciada.
  no-reattach: Um volume de instance store não pode ser desanexado e anexado a outra instância.
  reboot-persists: Os dados do instance store sobrevivem a uma reinicialização da instância.
  stop-loss: Interromper, hibernar ou encerrar uma instância apaga os dados do instance store.
  disk-loss: A falha de um disco subjacente do instance store causa a perda dos dados nesse disco.
  type-change-loss: Alterar o tipo de uma instância do EC2 não transfere os dados do instance store para a nova configuração da instância.
  ami-excludes-data: Criar uma AMI com suporte a EBS não inclui os dados do instance store da instância de origem.
  copy-durable: Para preservar os dados do instance store além do tempo de vida da instância, copie-os para um armazenamento persistente, como EBS, S3 ou EFS.
  recovery-loss: A recuperação do EC2 baseada em ação do CloudWatch perde os dados dos volumes de instance store anexados.
  recovery-reboot: Uma recuperação automática bem-sucedida do EC2 aparece para a instância como uma reinicialização não planejada.
  hibernation: A hibernação do EC2 salva a memória de trabalho da instância no volume raiz do EBS antes de interrompê-la.
  ebs-backed-image: Uma AMI com suporte a EBS usa snapshots do EBS para os dados da imagem de disco.
  replicated-fleet-data: O instance store também é adequado para dados temporários copiados entre instâncias de uma frota, por exemplo, servidores web em um pool com balanceamento de carga.
  nvme-iops: Em tipos otimizados para armazenamento, o instance store NVMe pode atingir milhões de IOPS de leitura aleatória no total, por exemplo, até 7,2 milhões em i7i.48xlarge.
  ebs-iops-max: O maior valor de IOPS que um único volume EBS pode atingir é 256.000, em um volume Provisioned IOPS SSD (io2a ou io2).
  no-charge: Os volumes de instance store não têm cobrança adicional; eles fazem parte do custo de uso da instância.
cards:
  ec2-013:
    q: Uma aplicação no EC2 mantém arquivos de cache descartáveis no instance store. Uma reinicialização normal da instância apaga esses arquivos?
    a: Não. Os dados do instance store sobrevivem a uma reinicialização. Interromper, hibernar ou encerrar a instância os apaga.
  ec2-014:
    q: Uma equipe cria uma AMI com suporte a EBS a partir de uma instância do EC2 com dados no instance store. Uma instância substituta iniciada a partir dessa AMI conterá esses dados?
    a: Não. A AMI exclui os dados do instance store. Copie os dados necessários para um armazenamento persistente antes de substituir a instância.
  ec2-015:
    q: Um operador pode desanexar um volume de instance store do EC2 e anexá-lo a uma instância substituta?
    a: Não. Os volumes de instance store são anexados apenas na inicialização e não podem ser movidos entre instâncias.
  ec2-016:
    q: Uma instância do EC2 muda para outro tipo de instância que também possui instance store. Os dados anteriores do disco local são transferidos?
    a: Não. Alterar o tipo de instância não transfere os dados do instance store. Copie os dados necessários para um armazenamento persistente primeiro.
  ec2-017:
    q: Uma instância do EC2 compatível com instance store passa por uma recuperação baseada em ação do CloudWatch. Os dados do disco local são mantidos?
    a: Não. A recuperação perde os dados do instance store, mesmo que uma reinicialização comum da instância os preserve.
  ec2-124:
    q: Uma frota web com balanceamento de carga mantém um cache que cada instância pode reconstruir a partir de seus pares. O instance store do EC2 é um lugar adequado para isso?
    a: Sim. O instance store é adequado para dados temporários replicados em uma frota; perder a cópia de uma instância não perde os dados.
  ec2-264:
    q: Um banco de dados distribuído autogerenciado no EC2 replica os próprios dados e precisa de mais de um milhão de IOPS de leitura aleatória em cada nó. Qual armazenamento atende?
    a: |-
      Instance store NVMe em um tipo de instância otimizado para armazenamento.
      Um único volume EBS para em 256.000 IOPS. As réplicas protegem os dados, pois o instance store é perdido quando uma instância é interrompida.
  ec2-265:
    q: Um tipo de instância do EC2 já inclui instance store, e seu trabalho grava apenas arquivos temporários de rascunho. Qual é o local de menor custo para eles?
    a: |-
      O instance store incluído. Ele não tem cobrança adicional, enquanto um volume EBS extra é cobrado.
      Isso vale apenas enquanto os arquivos puderem ser perdidos.
---
O instance store é um armazenamento em disco temporário no computador físico, ou host, que executa uma instância do EC2. Ele é indicado para caches, que guardam cópias substituíveis de dados, e arquivos temporários de rascunho, que guardam dados temporários de trabalho. Pense nele como armazenamento vinculado aos discos locais daquela instância.

### Como funciona

1. Escolha um tipo e tamanho de instância que ofereçam a capacidade necessária de instance store. Nem todo tipo inclui esse recurso.
2. Anexe os volumes de instance store na inicialização. Um volume é um dispositivo de disco que a instância pode usar; não é possível anexar esses volumes depois nem movê-los para outra instância.
3. Use os volumes para dados temporários. Uma reinicialização reinicia a instância sem apagar esses dados.
4. Copie os dados que precisam sobreviver para um armazenamento persistente, como EBS, S3 ou EFS, antes de interromper ou substituir a instância. Uma AMI com suporte a EBS, uma imagem de inicialização criada a partir de armazenamento EBS, não captura os dados do instance store.
5. Reconstrua os dados temporários após uma interrupção, hibernação, encerramento, falha de disco ou recuperação do CloudWatch. A hibernação salva a memória de trabalho no volume raiz do EBS antes de interromper; mesmo assim, ela apaga os dados do instance store. Alterar o tipo da instância também não transfere os dados.

| Evento | Dados do instance store |
|---|---|
| Reinicialização normal da instância | Mantidos |
| Interrupção, hibernação ou encerramento | Apagados |
| Falha no disco subjacente | Perdidos no disco com falha |
| Alteração do tipo de instância | Não são transferidos |
| Criação de AMI com suporte a EBS | Não incluídos na imagem |
| Recuperação baseada em ação do CloudWatch | Perdidos |

### Dicas para a prova

- Se a questão mencionar cache substituível ou arquivos temporários de trabalho, pense em instance store, pois seus discos fornecem armazenamento temporário no host da instância.
- Se a questão mencionar milhões de IOPS aleatórios em uma única instância, pense em instance store NVMe em um tipo otimizado para armazenamento, pois um único volume EBS atinge no máximo 256.000.
- Se a questão mencionar que arquivos locais devem sobreviver a uma interrupção ou substituição, pense em copiar para armazenamento persistente, pois o instance store não consegue preservá-los nesses eventos.
- Se a questão mencionar que uma AMI fará backup de todos os discos anexados, pense na exclusão do instance store, pois uma AMI com suporte a EBS não inclui dados locais do instance store.

### Para lembrar

- Anexe apenas na inicialização; não é possível desanexar e reanexar volumes de instance store em outra instância.
- A reinicialização preserva os dados. Interrupção, hibernação e encerramento os apagam.
- A capacidade do instance store depende do tipo e do tamanho da instância.
- Instance store: discos conectados ao host, incluídos no preço da instância.
- Instance store NVMe: até milhões de IOPS de leitura aleatória em tipos otimizados para armazenamento. Um volume EBS: no máximo 256.000.
- O instance store também serve para dados temporários replicados em uma frota.

> **Pegadinha:** A recuperação automática pode parecer uma reinicialização para o sistema operacional, mas a recuperação baseada em ação do CloudWatch perde os dados do instance store. A persistência em uma reinicialização comum não implica persistência na recuperação.
