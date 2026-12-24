---
source: 037f24a45833
title: Planos, cofres e pontos de recuperação
facts:
  plan-purpose: Um plano de backup define quando o AWS Backup faz backup dos recursos atribuídos e por quanto tempo os retém.
  rule-settings: Uma regra de backup especifica agendamento, janelas de início e de conclusão, cofre de destino, ciclo de vida e ações de cópia opcionais.
  resource-selection: As atribuições de recursos do plano de backup podem selecionar tipos de recursos ou usar tags e condições; atribuições locais podem direcionar ARNs de recursos individuais.
  vault-container: Um cofre de backup é um contêiner que armazena e organiza backups, também chamados de pontos de recuperação.
  vault-encryption: A chave KMS do cofre criptografa backups com criptografia independente do AWS Backup; os demais backups herdam a criptografia do serviço de origem.
  incremental-backups: Para tipos de recursos compatíveis, o primeiro backup é completo e os backups incrementais posteriores contêm as alterações; outros tipos de recursos usam backups completos.
  snapshot-pitr: Backups contínuos oferecem suporte a point-in-time recovery, que restaura para um horário escolhido; backups de snapshot restauram o estado capturado.
  continuous-retention: A retenção de backup contínuo varia de 1 a 35 dias.
  cold-minimum: Backups movidos para armazenamento frio devem permanecer lá por pelo menos 90 dias, portanto a exclusão deve ser agendada para pelo menos 90 dias após a transição.
  overlap-retention: Quando as janelas de início de regras de backup se sobrepõem, o AWS Backup otimiza os backups usando a regra com o maior período de retenção.
  on-demand: O AWS Backup cria backups automaticamente por meio de planos de backup ou manualmente como backups sob demanda.
  frequency: Uma regra de backup pode executar backups de snapshot a cada hora, 12 horas, dia, semana ou mês, ou por expressão cron com frequência mínima de uma hora.
  start-window-timing: O agendamento cron de uma regra de backup abre a janela de início do backup, e o AWS Backup pode iniciar o trabalho a qualquer momento durante essa janela.
  s3-versioning-required: O AWS Backup exige Versioning habilitado no bucket S3 de origem.
  s3-continuous: Backups contínuos do S3 oferecem recuperação para um horário selecionado dentro do período de retenção, de até 35 dias.
  s3-periodic: Backups periódicos do S3 capturam snapshots que podem ser retidos além da janela de recuperação contínua.
  s3-restore-selection: O AWS Backup pode restaurar um bucket S3 inteiro ou itens selecionados no bucket de origem, em outro bucket existente ou em um novo bucket.
  s3-restore-versioning: O bucket de destino para uma restauração do S3 pelo AWS Backup deve estar com Versioning habilitado.
  s3-restore-overwrite: O AWS Backup ignora objetos S3 existentes durante a restauração em vez de substituí-los.
  ec2-no-reboot: O AWS Backup não reinicia instâncias EC2 durante os backups.
  organization-policies: As políticas de backup do AWS Organizations criam planos de backup centralizadamente em contas de toda a organização.
  pitr-resources: O AWS Backup lista os tipos de recursos compatíveis com backup contínuo e point-in-time recovery, como Amazon S3, Amazon RDS e Aurora. O Amazon EFS não está na lista, portanto recebe backups periódicos.
  ec2-restore: "Um único ponto de recuperação do EC2 restaura toda a instância: uma AMI, os volumes EBS raiz e de dados e configurações como tipo de instância e par de chaves. O user data não sofre backup."
  snapshot-max: O AWS Backup pode armazenar backups de snapshot por até 100 anos.
cards:
  backup-002:
    q: O que um plano do AWS Backup define e como os recursos são selecionados?
    a: As regras definem agendamento, janelas, ciclo de vida, cofre e cópias opcionais. As atribuições de recursos selecionam tipos, tags ou ARNs de recursos individuais.
  backup-015:
    q: Um projeto com AWS Backup precisa de recuperação para um horário escolhido dentro do período de retenção. Qual tipo de backup deve usar?
    a: Backups contínuos para um tipo de recurso compatível. Backups de snapshot restauram apenas o estado capturado.
  backup-016:
    q: Todo ponto de recuperação do AWS Backup usa a chave de criptografia do seu cofre?
    a: Não. Backups criptografados de forma independente usam a chave do cofre; outros tipos de recursos herdam a criptografia do serviço de origem.
  backup-018:
    q: Qual é a permanência mínima em armazenamento frio e a retenção de backup contínuo que um plano do AWS Backup deve considerar?
    a: O armazenamento frio exige pelo menos 90 dias após a transição. A retenção de backup contínuo é de 1 a 35 dias.
  backup-035:
    q: Qual é o agendamento de snapshot mais frequente compatível com uma regra de plano do AWS Backup?
    a: A cada hora, definido por frequência ou expressão cron. Use um backup sob demanda para uma cópia avulsa.
  backup-036:
    q: Um trabalho do AWS Backup iniciou 20 minutos após o horário no agendamento cron da regra, dentro da janela de início. Esse atraso, por si só, indica erro de configuração?
    a: Não. O agendamento cron abre a janela de início, e o AWS Backup pode iniciar o trabalho a qualquer momento dentro dessa janela.
  backup-037:
    q: Um plano do AWS Backup deve recuperar um bucket S3 para um horário escolhido. Qual pré-requisito e tipo de backup se aplicam?
    a: Habilite o S3 Versioning e os backups contínuos. A recuperação chega a até 35 dias; snapshots periódicos permitem retenção maior.
  backup-038:
    q: O AWS Backup precisa recuperar objetos S3 selecionados sem substituir os objetos atuais. Quais opções de restauração se aplicam?
    a: Use a restauração em nível de item para o bucket de origem, outro existente ou um novo bucket com Versioning. Objetos existentes são ignorados.
  backup-039:
    q: Como o AWS Backup protege uma instância EC2 em execução sem interrompê-la para reinicialização?
    a: O AWS Backup realiza o backup sem reiniciar a instância.
  backup-040:
    q: Como uma organização pode definir centralizadamente planos do AWS Backup para múltiplas contas?
    a: Use políticas de backup do AWS Organizations para criar planos nas contas-membro.
  backup-065:
    q: Um projeto precisa restaurar um sistema de arquivos Amazon EFS para qualquer segundo da última semana com o AWS Backup. O backup contínuo atende a isso?
    a: |-
      Não. O EFS não é um tipo de recurso com point-in-time recovery no AWS Backup.
      Agende backups periódicos frequentes. O mínimo de 1 em 1 hora define o melhor RPO.
  backup-066:
    q: Uma instância EC2 com vários volumes de dados foi perdida. A equipe precisa restaurar cada snapshot EBS e reconstruir a instância se o AWS Backup protegia a instância?
    a: |-
      Não. Um único ponto de recuperação do EC2 restaura a instância com os volumes raiz e de dados e as configurações principais.
      Reaplique o user data, pois ele não é incluído no backup.
  backup-072:
    q: O backup de um banco de dados deve ser mantido por anos. Um backup contínuo do AWS Backup pode fazer isso?
    a: |-
      Não. Backups contínuos duram até 35 dias.
      Adicione uma regra para backups de snapshot, que podem ser mantidos por anos.
---
O AWS Backup agenda e retém backups para os recursos AWS atribuídos. Um plano é o cronograma, um cofre é o contêiner de armazenamento e um ponto de recuperação é o backup salvo que você pode restaurar.

### Como funciona

1. Crie um plano com regras de backup. Cada regra define o agendamento, a janela de início, a janela de conclusão, o cofre de destino e o ciclo de vida. Ciclo de vida indica quando um backup muda de camada de armazenamento ou expira. O agendamento ou a expressão cron define quando a janela de início abre, e o trabalho pode começar a qualquer momento dentro dessa janela.
2. Atribua recursos por tipo, tags ou Amazon Resource Names (ARNs) individuais, que identificam recursos da AWS. Tags são rótulos de chave-valor.
3. Escolha snapshots para preservar o estado capturado em cada backup, ou backups contínuos para point-in-time recovery (PITR), que restaura para um horário escolhido dentro do período de retenção.
4. O AWS Backup armazena os pontos de recuperação no cofre. Para tipos de recursos compatíveis com backups incrementais, ele salva primeiro um backup completo e depois apenas as alterações. Outros tipos usam backups completos.

| Configuração da regra | Significado |
|---|---|
| Janela de início | Tempo permitido para o trabalho começar |
| Janela de conclusão | Tempo permitido para o trabalho terminar |
| Ciclo de vida | Prazos de transição de armazenamento e de exclusão |
| Ação de cópia | Backup adicional em cofre de destino |

### Dicas para a prova

- Se a questão mencionar fazer backup de uma instância EC2 em execução sem reiniciar, pense em AWS Backup, pois ele não reinicia a instância.
- Se a questão mencionar gerenciar planos de backup centralizadamente entre contas, pense em políticas de backup do AWS Organizations, pois elas criam planos nas contas abrangidas.

- Se a questão mencionar recuperação do S3 para um horário escolhido, pense em Versioning com backup contínuo do AWS Backup, pois a proteção do S3 exige Versioning. Use snapshots periódicos para retenção mais longa.
- Se a questão mencionar recuperar dados específicos do S3, pense em restauração em nível de item, pois o AWS Backup permite restaurar um subconjunto do bucket. Escolha um destino com Versioning; objetos existentes são ignorados.
- Se a questão mencionar point-in-time recovery para EFS, pense apenas em backups periódicos, pois o AWS Backup não oferece backup contínuo para ele.
- Se a questão mencionar recuperar um servidor inteiro com seus discos, pense em um ponto de recuperação do EC2, pois ele restaura a instância e seus volumes juntos.
- Se a questão mencionar duas regras de backup com janelas de início sobrepostas, pense em retenção mais longa, pois o AWS Backup otimiza backups sobrepostos sob essa regra.
- Se a questão mencionar um backup agendado que inicia após o minuto definido no cron, pense em janela de início, pois o agendamento define quando a janela abre, e não o minuto exato de execução.
- Se a questão mencionar restaurar para um horário escolhido, pense em backups contínuos, pois snapshots preservam apenas estados capturados.

### Para lembrar

- Retenção contínua: 1 a 35 dias.
- O S3 oferece suporte tanto a recuperação contínua quanto a snapshots periódicos. O destino da restauração também precisa de Versioning.
- Backups elegíveis em armazenamento frio devem permanecer nele por pelo menos 90 dias. Agende a exclusão para pelo menos 90 dias após a transição.
- Os backups vêm de planos ou são sob demanda. Agendamento mais frequente: a cada hora.

> **Pegadinha:** A chave do cofre não determina a criptografia de todos os backups. Backups criptografados de forma independente a utilizam; os demais recursos herdam a criptografia do serviço de origem.
