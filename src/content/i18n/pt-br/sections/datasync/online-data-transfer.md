---
source: e95c236cf44a
title: Transferência de dados online
facts:
  what: O AWS DataSync transfere arquivos ou dados de objetos copiando-os. As transferências podem ir para, partir de ou ocorrer entre serviços de armazenamento da AWS.
  sources: O DataSync lê de armazenamento local (on-premises) NFS, SMB, HDFS e armazenamento de objetos, além de armazenamento em outras nuvens, como Google Cloud Storage e Azure Blob Storage.
  targets: O DataSync grava no Amazon S3, no Amazon EFS e em todos os tipos de sistema de arquivos do Amazon FSx (Windows File Server, Lustre, OpenZFS e NetApp ONTAP).
  use-cases: Os usos típicos do DataSync incluem migrar conjuntos de dados ativos, arquivar dados frios diretamente em classes de armazenamento do S3 Glacier, replicar dados para um sistema de arquivos em espera e mover dados para dentro ou fora da AWS para processamento.
  agent: Um agente do DataSync é uma máquina virtual que lê e grava no seu armazenamento durante uma transferência; ele é executado no VMware ESXi, KVM, Nutanix AHV ou Hyper-V, ou como uma instância EC2 para armazenamento em uma VPC.
  no-agent: Transferências entre serviços de armazenamento da AWS na mesma conta não exigem agente, e os dados permanecem na rede da AWS mesmo entre Regiões.
  tls: O DataSync criptografa os dados em trânsito com TLS e sempre verifica a integridade dos dados durante a transferência.
  task: Uma tarefa do DataSync define um local de origem e um de destino, além de opções como tratamento de metadados, filtros de arquivos e limite de largura de banda; cada execução é uma execução de tarefa.
  changed-only: Por padrão, uma tarefa do DataSync compara a origem e o destino e copia apenas o que mudou desde a última execução, e as tarefas podem rodar em um agendamento para transferências recorrentes.
  vpc-endpoint: Com um endpoint de serviço de VPC (AWS PrivateLink), o tráfego entre o agente do DataSync e o serviço permanece na sua VPC em vez de passar pela internet pública, por exemplo, via Direct Connect.
  region-cost: Copiar entre Regiões com o DataSync é cobrado como transferência de dados de saída da Região de origem.
  task-throughput: Uma tarefa do DataSync atinge até 10 Gbps quando usa um agente e até 5 Gbps sem agente.
  compression: O DataSync compacta os dados em linha durante a transferência, junto com cópias incrementais, validação e criptografia.
  pricing: O DataSync cobra uma taxa fixa por GB copiado, além de uma taxa por execução de tarefa para tarefas no modo Enhanced. Não há custo inicial nem cobrança mínima. Cobranças de solicitações e transferência de dados de outros serviços são aplicadas à parte.
  s3-versions: Quando o DataSync grava em um bucket do S3 com versionamento, um objeto de origem alterado vira uma nova versão, o que aumenta o custo de armazenamento; apenas a versão mais recente de cada objeto de origem é transferida.
  posix: Quando o DataSync copia de NFS para Amazon S3, ele mantém carimbos de data/hora, IDs de usuário e grupo e permissões POSIX como metadados de usuário do S3.
  ntfs: Entre compartilhamentos SMB e o FSx for Windows File Server, o DataSync copia os carimbos de data/hora dos arquivos, o proprietário do arquivo e as listas de controle de acesso NTFS.
  metrics: O DataSync envia métricas ao CloudWatch automaticamente a cada 5 minutos.
cards:
  datasync-001:
    q: Uma empresa precisa copiar 200 TB de um servidor NFS local para o Amazon EFS pelo link de rede existente, com criptografia em trânsito e verificação de integridade, e depois continuar sincronizando alterações toda noite. Qual serviço se encaixa?
    a: |-
      **AWS DataSync** com um agente no ambiente local e uma tarefa agendada.
      Ele copia apenas os arquivos alterados a cada execução e verifica a integridade.
  datasync-002:
    q: Em quais destinos de armazenamento da AWS o AWS DataSync pode gravar?
    a: Amazon S3 (incluindo classes de armazenamento Glacier), Amazon EFS e todos os sistemas de arquivos Amazon FSx.
  datasync-003:
    q: Uma equipe usa o AWS DataSync para copiar dados de um compartilhamento SMB local para o Amazon S3 via AWS Direct Connect e deve manter o tráfego fora da internet pública. O que ela deve configurar?
    a: Um **endpoint de serviço de VPC** para o DataSync (AWS PrivateLink) e ativar o agente nele.
  datasync-004:
    q: O AWS DataSync precisa de um agente para copiar dados de um bucket do S3 para um sistema de arquivos EFS na mesma conta da AWS?
    a: Não. Transferências entre serviços de armazenamento da AWS na mesma conta não exigem agente, e os dados permanecem na rede da AWS.
  datasync-005:
    q: Uma empresa quer mover arquivos locais raramente usados diretamente para o S3 Glacier Deep Archive para liberar capacidade local. Qual serviço da AWS os copia online?
    a: AWS DataSync, que pode gravar diretamente nas classes de armazenamento do S3 Glacier.
  datasync-006:
    q: Onde um agente do AWS DataSync é executado?
    a: Em uma VM no VMware ESXi, KVM, Nutanix AHV ou Hyper-V, ou em uma instância EC2 quando o armazenamento está em uma VPC.
  datasync-029:
    q: Como o AWS DataSync é cobrado, e uma cópia recorrente pequena exige compromisso inicial?
    a: |-
      Por **GB copiado**, mais uma taxa por execução de tarefa no modo Enhanced. Não há custo inicial nem cobrança mínima.
      Solicitações do S3 e transferência de dados podem gerar cobranças próprias.
  datasync-030:
    q: Um link de rede é lento e os arquivos a copiar compactam bem. O AWS DataSync precisa de um script que os compacte antes?
    a: Não. O DataSync compacta os dados em linha durante a transferência e envia apenas o que mudou desde a última execução.
  datasync-031:
    q: Um compartilhamento de arquivos Windows é migrado para o Amazon FSx for Windows File Server com o AWS DataSync. As permissões NTFS precisam ser configuradas novamente?
    a: |-
      Não. O DataSync copia as **listas de controle de acesso NTFS**, o proprietário e os carimbos de data/hora.
      O usuário do Windows usado pelo DataSync precisa de permissão para lê-los.
  datasync-032:
    q: Arquivos são movidos de um compartilhamento NFS local para o Amazon S3 com o AWS DataSync. As permissões POSIX são perdidas?
    a: Não. O DataSync as armazena como **metadados de usuário do S3**, junto com os carimbos de data/hora e os IDs de usuário e grupo.
  datasync-033:
    q: Uma tarefa recorrente do AWS DataSync grava em um bucket do S3 com versionamento, e o armazenamento cresce mais rápido que a origem. Por quê?
    a: Cada objeto de origem alterado cria uma nova versão, e cada versão adiciona custo de armazenamento.
---
O AWS DataSync copia arquivos e objetos pela rede, de forma rápida e com verificações, evitando que você precise criar scripts `rsync` e validá-los manualmente.

### Como funciona

1. Para armazenamento local (on-premises) ou em outra nuvem, implante um agente do DataSync próximo aos dados e ative-o em um endpoint de serviço público ou de VPC.
2. Crie um local de origem e um de destino, como um compartilhamento NFS e um bucket do S3.
3. Crie uma tarefa com opções: quais metadados manter, filtros, limite de largura de banda e agendamento.
4. Cada execução da tarefa analisa ambos os lados, copia o que mudou via TLS e verifica a integridade.

| Necessidade | Serviço |
|---|---|
| Cópia online única ou recorrente de arquivos ou objetos para a AWS | AWS DataSync |
| Apps locais seguem usando NFS ou SMB enquanto os dados vão para S3 ou FSx | AWS Storage Gateway |
| Parceiros enviam arquivos com SFTP, FTPS, FTP ou AS2 | AWS Transfer Family |
| Migração de banco de dados com captura contínua de alterações | AWS DMS |

### Dicas para a prova

- Se a questão mencionar migrar ou sincronizar grandes compartilhamentos de arquivos para S3, EFS ou FSx online, com agendamento e verificação de integridade, pense em AWS DataSync.
- Se a questão mencionar que a transferência não pode usar a internet pública, pense em DataSync com um endpoint de serviço de VPC sobre Direct Connect ou VPN.
- Se a questão mencionar em copiar entre dois serviços de armazenamento da AWS, pense em DataSync sem agente.

### Para lembrar

- Origens: NFS, SMB, HDFS, armazenamento de objetos e outras nuvens. Destinos: S3, EFS e todos os tipos de FSx.
- Agente necessário no ambiente local e em outras nuvens; dispensado entre serviços da AWS na mesma conta.
- TLS em trânsito, verificação de integridade, execuções incrementais, agendamentos e limites de largura de banda.
- Compactação em trânsito integrada. Preço: por GB copiado, mais taxa por execução no modo Enhanced.
- Permissões de arquivos: metadados POSIX de NFS para S3; listas de controle de acesso NTFS entre SMB e FSx for Windows File Server.
- Métricas do CloudWatch chegam a cada 5 minutos.

> **Pegadinha:** O DataSync é um trabalho de cópia, não um compartilhamento de arquivos. Quando aplicações locais precisarem continuar lendo e gravando via NFS ou SMB após a movimentação, adicione o Storage Gateway.
