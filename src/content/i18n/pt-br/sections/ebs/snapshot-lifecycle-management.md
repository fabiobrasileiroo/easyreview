---
source: d238f1986549
title: Gerenciamento do ciclo de vida de snapshots
facts:
  responsibility: A AWS não faz backup automático de dados do EBS; crie snapshots ou configure a automação de snapshots.
  dlm: O Data Lifecycle Manager (DLM) automatiza o ciclo de vida de snapshots do EBS e AMIs com suporte ao EBS. Ele os cria em um agendamento, mantém pelo tempo definido na política e os exclui depois.
  tags: Uma política de snapshot personalizada do DLM seleciona volumes ou instâncias de origem usando pares chave-valor de tags correspondentes.
  target-instance: Uma política do DLM direcionada a uma instância cria um conjunto de snapshots multivolume; direcionada a um volume faz snapshot desse volume.
  retention: A retenção de snapshots do DLM pode usar contagem de snapshots ou idade; todos os agendamentos em uma política compartilham o tipo de retenção.
  schedule: Políticas personalizadas do DLM oferecem suporte a agendamentos diários, semanais, mensais, anuais ou cron; a primeira execução começa dentro de uma hora após o horário agendado em UTC.
  copy-fsr: Políticas de snapshot do DLM podem configurar cópias entre Regiões, compartilhamento entre contas e FSR em AZs selecionadas.
  owned-only: O DLM não consegue gerenciar snapshots ou AMIs criados por outros meios e não gerencia AMIs baseadas em instance store.
  fee: O DLM não tem cobrança adicional de serviço; o armazenamento e outros recursos habilitados ainda podem gerar custos.
  backup: O AWS Backup configura, agenda e monitora backups de forma centralizada para o EBS e outros serviços da AWS compatíveis.
  app-consistent: Os scripts pré e pós do DLM podem pausar a I/O da aplicação e descarregar dados em buffer antes dos snapshots, retomando a I/O normal após a criação.
  instance-scripts: Os scripts pré e pós do DLM consistentes com a aplicação exigem políticas de snapshot direcionadas a instâncias e são executados por meio de documentos de comando do Systems Manager.
  recycle-bin: O Recycle Bin mantém volumes do EBS, snapshots do EBS e AMIs com suporte ao EBS excluídos por um período de retenção definido por você, permitindo restaurá-los antes da exclusão permanente.
  snapshot-archive: O EBS Snapshots Archive custa até 75% menos para snapshots mantidos por 90 dias ou mais e raramente acessados; um snapshot arquivado precisa ser restaurado para a camada padrão antes de ser usado.
  volume-error: Um volume do EBS no estado error sofreu falha no hardware subjacente e seus dados são irrecuperáveis.
  restore-backup: Um snapshot do EBS pode ser usado para criar um volume substituto.
  dlm-copy-encryption: Uma regra de cópia entre Regiões do DLM pode criptografar cópias de snapshots não criptografados com uma chave do KMS escolhida por você para a Região de destino; a função do DLM precisa ter acesso a essa chave.
  dlm-min-interval: O menor intervalo de um agendamento de snapshot do DLM é de uma hora.
  archive-tier-place: Arquivar um snapshot do EBS o move para a camada EBS Snapshots Archive; para usá-lo novamente, você o restaura para a camada padrão.
  snapshot-buckets: Os snapshots do EBS são armazenados em buckets do S3 aos quais você não tem acesso direto, portanto o console e a API do S3 não os exibem.
cards:
  ebs-004:
    q: A AWS cria backups automaticamente para um volume do EBS sem nenhuma política de backup configurada?
    a: Não. Crie os snapshots por conta própria ou configure o DLM ou o AWS Backup.
  ebs-006:
    q: O que o EBS Data Lifecycle Manager automatiza?
    a: A criação, manutenção e exclusão agendadas de snapshots do EBS e AMIs com suporte ao EBS. Políticas de snapshot podem selecionar recursos com tags, copiar entre Regiões, compartilhar entre contas e habilitar o FSR.
  ebs-007:
    q: O DLM pode aplicar sua política de ciclo de vida a snapshots do EBS criados manualmente ou pelo AWS Backup?
    a: Não. O DLM não consegue gerenciar snapshots criados por outros meios.
  ebs-015:
    q: Volumes do EBS com tags precisam de snapshots noturnos, um número fixo de snapshots retidos e uma cópia em outra Região. Qual ferramenta se adequa?
    a: Uma política de snapshot personalizada do DLM direcionada às tags dos recursos, com agendamento noturno, retenção baseada em contagem e uma regra de cópia entre Regiões.
  ebs-029:
    q: Um requisito de backup na AWS abrange EBS, EFS e bancos de dados sob um plano gerenciado centralmente. A equipe deve usar apenas o DLM?
    a: Use o AWS Backup para os serviços compatíveis. O DLM foca em snapshots do EBS e AMIs com suporte ao EBS.
  ebs-032:
    q: Um banco de dados precisa de snapshots agendados do EBS com gravações em buffer descarregadas antes da captura. Qual recurso do DLM se adequa?
    a: Scripts pré e pós para snapshots consistentes com a aplicação. Prepare a I/O da aplicação antes do snapshot e retome-a depois.
  ebs-045:
    q: Um administrador excluiu snapshots críticos do EBS por engano. Qual recurso, habilitado previamente, teria permitido restaurá-los?
    a: "**Recycle Bin** com uma regra de retenção para snapshots do EBS."
  ebs-046:
    q: Snapshots de conformidade devem ser mantidos por anos e quase nunca são restaurados. Como reduzir seu custo de armazenamento?
    a: Mova-os para a camada EBS Snapshots Archive, até 75% mais barata para snapshots mantidos por 90 dias ou mais; restaure um snapshot para a camada padrão antes de usá-lo.
  ebs-088:
    q: Um volume do EBS entra no estado error após uma falha de hardware. Como os dados podem ser recuperados?
    a: Os dados do volume são irrecuperáveis. Crie um volume substituto a partir de um snapshot adequado.
  ebs-145:
    q: Uma carga de trabalho no EBS pode perder no máximo cinco minutos de dados. Os snapshots do Amazon Data Lifecycle Manager atendem a esse ponto de recuperação?
    a: Não. O menor intervalo de agendamento é de uma hora, então um snapshot pode ser de uma hora atrás.
  ebs-146:
    q: Snapshots do EBS não criptografados precisam chegar a uma segunda Região criptografados com uma chave gerenciada pelo cliente. Como o Amazon Data Lifecycle Manager faz isso?
    a: |-
      Ative a criptografia na regra de cópia entre Regiões e escolha uma chave do KMS da Região de destino.
      A função do DLM precisa de acesso a essa chave.
  ebs-147:
    q: Após um snapshot do EBS ser arquivado, em qual bucket do S3 você pode encontrá-lo?
    a: Em nenhum que você possa abrir. Ele é movido para a camada EBS Snapshots Archive, e você o gerencia pelo Amazon EC2.
---
O Data Lifecycle Manager (DLM) automatiza o gerenciamento de snapshots do EBS e de Amazon Machine Images (AMIs) com suporte ao EBS. Uma AMI é a imagem de máquina usada para iniciar uma instância EC2. O DLM aplica um agendamento e regras de retenção, que definem por quanto tempo os backups permanecem armazenados.

### Como funciona

1. Selecione volumes ou instâncias de origem com tags, que são rótulos de recursos escritos como pares chave-valor. Um destino de instância cria um conjunto de snapshots multivolume; um destino de volume faz backup daquele volume.
2. Escolha um agendamento e a retenção por contagem ou idade. A primeira execução começa dentro de uma hora após o horário agendado em UTC, o fuso horário de referência usado pelo agendamento.
3. Para snapshots consistentes com a aplicação, use uma política direcionada a instâncias e scripts pré e pós do Systems Manager para pausar a I/O da aplicação, descarregar dados em buffer e retomar a I/O normal.
4. Configure cópias em outra Região, compartilhamento com outras contas ou Fast Snapshot Restore (FSR), que prepara restaurações de snapshots para desempenho imediato do volume.

| Necessidade | Mecanismo | Escopo |
|---|---|---|
| Snapshots do EBS agendados e limpeza | Política DLM | Recursos criados pelo DLM |
| Um plano de backup entre serviços compatíveis | AWS Backup | EBS e outros serviços compatíveis |

### Dicas para a prova

- Se a questão mencionar que um volume do EBS está em erro, pense em restaurar a partir de um backup, pois os dados do volume são irrecuperáveis.
- Se a questão mencionar que volumes do EBS com tags precisam de snapshots agendados, limpeza e cópias regionais, pense em DLM, pois sua política cobre esse ciclo de vida.
- Se a questão mencionar que um único plano de backup abrange armazenamento e bancos de dados, pense no AWS Backup, pois ele oferece suporte a múltiplos serviços.

### Para lembrar

- Configure backups; a replicação de volume não é uma política automática de snapshots.
- O DLM gerencia apenas recursos que ele criou, incluindo AMIs com suporte ao EBS.
- A retenção pode usar contagem ou idade, com um único tipo de retenção entre os agendamentos de uma política.
- O DLM não possui taxa adicional de serviço. Armazenamento de snapshots, cópias e FSR podem gerar cobranças.
- DLM: menor intervalo de uma hora.

> **Pegadinha:** Uma política do DLM não consegue limpar snapshots criados manualmente ou pelo AWS Backup. Gerencie-os por meio do mecanismo ao qual pertencem.
