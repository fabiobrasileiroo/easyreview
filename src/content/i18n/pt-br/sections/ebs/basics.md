---
source: 8093afe546b0
title: Conceitos básicos do EBS
facts:
  block-storage: O Amazon EBS fornece volumes de armazenamento em bloco escaláveis e de alto desempenho para uso com instâncias do Amazon EC2.
  instance-store: Um instance store oferece a uma instância do EC2 armazenamento em bloco temporário em discos fisicamente conectados ao host, adequado para buffers, caches e dados temporários.
  snapshot: Um snapshot do EBS é um backup pontual (point-in-time); cada snapshot contém as informações necessárias para restaurar os dados capturados em um novo volume.
  incremental: O primeiro snapshot do EBS faz backup dos blocos de dados gravados no volume, não da capacidade não utilizada; snapshots posteriores armazenam apenas blocos novos ou alterados.
  deletion: Excluir um snapshot do EBS mais antigo preserva os blocos referenciados por outros snapshots.
  billed-stored: As cobranças de snapshots do EBS baseiam-se nos dados armazenados; como os snapshots são incrementais, apenas os blocos alterados adicionam armazenamento.
  stored-in-s3: Os snapshots do EBS são armazenados no Amazon S3, em buckets aos quais o cliente não tem acesso direto.
  hdd-boot: Nem st1 nem sc1 podem ser um volume de inicialização do EC2.
  ssd-boot: Volumes General Purpose SSD são adequados para volumes de inicialização.
  same-az: Um volume do EBS persiste independentemente do ciclo de execução de sua instância do EC2, e o volume e a instância devem estar na mesma Zona de Disponibilidade.
  detach-reattach: Um volume deve ser desanexado antes de poder ser anexado a outra instância; desanexar não afeta seus dados.
  pricing-dimensions: O armazenamento do EBS é cobrado por GB-mês de capacidade provisionada, exceto gp3a e io2a Adaptive Volumes, que cobram pelo armazenamento utilizado; o desempenho provisionado além da linha de base incluída e o armazenamento de snapshots são cobrados separadamente.
  root-volume: Uma instância do EC2 com respaldo em EBS usa um volume do EBS como seu volume raiz.
  snapshot-attached: Um volume do EBS pode ser utilizado enquanto um snapshot está sendo criado.
  snapshot-consistency: A AWS recomenda pausar as gravações antes de criar um snapshot do EBS para ajudar a garantir que ele seja consistente e completo.
  frequent-updates: Volumes do EBS podem servir como armazenamento primário para dados atualizados com frequência, incluindo dados de bancos de dados.
  low-latency-block: O EBS fornece armazenamento em bloco para cargas de trabalho que exigem acesso de baixa latência.
  encryption-scope: Um volume do EBS criptografado criptografa os dados em repouso nele contidos, os dados em trânsito entre o volume e a instância, seus snapshots e os volumes criados a partir desses snapshots.
  volume-one-instance-disk: Depois de anexar um volume do EBS a uma instância do EC2, você o utiliza como um disco rígido físico dessa instância.
  shared-file-storage: Várias instâncias do EC2 podem usar um único sistema de arquivos do Amazon EFS ao mesmo tempo, o que oferece a elas uma fonte comum de dados.
cards:
  ebs-056:
    q: Que tipo de volume raiz uma instância do EC2 com respaldo em EBS utiliza?
    a: Um volume do Amazon EBS.
  ebs-057:
    q: Volumes do Amazon EBS perdem seus dados quando a instância do Amazon EC2 anexada é interrompida?
    a: Não. Volumes do Amazon EBS persistem independentemente da instância do EC2, ao contrário dos volumes temporários de instance store.
  ebs-052:
    q: Uma instância do EC2 precisa de um disco persistente para seu sistema operacional e banco de dados. Qual serviço de armazenamento da AWS é adequado?
    a: Amazon EBS, volumes de armazenamento em bloco anexados a instâncias do EC2.
  ebs-053:
    q: Uma carga de trabalho do EC2 precisa de espaço em disco temporário muito rápido cujos dados podem ser perdidos. EBS ou instance store?
    a: Instance store, armazenamento em bloco temporário em discos conectados ao host. Dados que precisam persistir pertencem ao EBS.
  ebs-003:
    q: Snapshots incrementais do EBS exigem manter todos os snapshots anteriores para restaurar um volume completo?
    a: Não. Cada snapshot contém as informações necessárias para restaurar os dados capturados, e excluir um snapshot mais antigo preserva os blocos usados por outros snapshots.
  ebs-044:
    q: Um volume do EBS de 500 GiB teve 20 GiB de alterações desde seu último snapshot. O novo snapshot adiciona 500 GiB em cobranças de armazenamento?
    a: Não. Os snapshots são incrementais e cobrados pelos dados armazenados, portanto o novo snapshot adiciona apenas os blocos alterados.
  ebs-011:
    q: Uma instância do EC2 pode inicializar a partir de um volume HDD EBS st1 ou sc1?
    a: Não. Nenhum dos tipos de HDD oferece suporte a volumes de inicialização. O General Purpose SSD oferece suporte à inicialização.
  ebs-041:
    q: Um volume do EBS pode ser anexado a uma instância do EC2 em outra Zona de Disponibilidade?
    a: Não. Um volume do EBS pode ser anexado apenas a instâncias na mesma Zona de Disponibilidade. Use um snapshot para criar um volume na outra AZ.
  ebs-055:
    q: Quais fatores determinam a cobrança de um volume do Amazon EBS?
    a: "Armazenamento por GB-mês conforme o tipo de volume: capacidade utilizada para gp3a e io2a Adaptive Volumes, e capacidade provisionada para os demais tipos. Soma-se o desempenho provisionado além da linha de base incluída e o armazenamento de snapshots."
  ebs-078:
    q: Um banco de dados no EC2 precisa de armazenamento em bloco durável para dados atualizados com frequência que persista independentemente do ciclo de vida da instância. Qual serviço da AWS é adequado?
    a: Amazon EBS. Seus volumes servem como armazenamento primário para dados atualizados com frequência, incluindo bancos de dados.
  ebs-104:
    q: Uma aplicação no Amazon EC2 precisa manter seu volume de dados do Amazon EBS ao migrar para outra instância compatível na mesma Zona de Disponibilidade. Ela pode reutilizar o volume?
    a: Sim. Desanexe o volume preservado e anexe-o à instância substituta na mesma Zona de Disponibilidade.
  ebs-143:
    q: O que a criptografia do Amazon EBS abrange além dos dados armazenados no volume?
    a: Os dados em trânsito entre o volume e a instância do EC2, os snapshots do volume e os volumes criados a partir desses snapshots.
  ebs-144:
    q: Dois servidores web salvam arquivos enviados em seus próprios volumes do EBS, e os usuários às vezes não encontram um arquivo. Por quê, e o que resolve isso?
    a: |-
      Cada volume é um disco separado, portanto um arquivo salvo em um servidor não está no outro.
      Mantenha os arquivos em um armazenamento compartilhado, como o Amazon EFS ou o Amazon S3.
---
O Amazon Elastic Block Store (Amazon EBS) fornece às instâncias do EC2 discos conectados à rede (armazenamento em bloco) que mantêm os dados quando a instância é interrompida.

### Como funciona

1. Crie um volume na Zona de Disponibilidade em que a instância é executada e depois anexe-o. Um volume preservado pode posteriormente ser desanexado e anexado a outra instância compatível nessa zona.
2. A instância o utiliza como um disco local.
3. O primeiro snapshot faz backup dos blocos gravados, deixando de fora a capacidade não utilizada. Snapshots posteriores armazenam apenas blocos novos ou alterados.

### Dicas para a prova

- Se a questão mencionar um banco de dados no EC2 que atualiza dados com frequência e precisa de armazenamento em bloco de baixa latência, pense em Amazon EBS, pois seus volumes são adequados a esse padrão de acesso.
- Se a questão mencionar fazer backup de um volume que está em uso, pense em um snapshot do EBS, pois o volume pode permanecer em uso enquanto o snapshot é criado.
- Se a questão mencionar um disco para uma instância do EC2, pense em EBS.

- Se a questão mencionar que os dados em disco do EC2 devem ser criptografados em repouso e no trajeto até a instância, pense em criptografia do EBS, pois ela cobre ambos os casos, além dos snapshots.

### Para lembrar

- Armazenamento em bloco para EC2.
- Volumes preservados podem ser movidos entre instâncias compatíveis na mesma Zona de Disponibilidade.
- O armazenamento de snapshots acompanha os dados gravados e as alterações subsequentes, não a capacidade alocada do volume.
- Dois volumes do EBS são dois discos separados. Nada copia arquivos entre eles automaticamente.

> **Pegadinha:** O EBS é um disco para uma instância; o armazenamento de arquivos compartilhado entre várias instâncias é o Amazon EFS.
