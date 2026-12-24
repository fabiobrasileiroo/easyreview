---
source: 2e25b41ea1f4
title: Cópias entre contas
facts:
  copy-organization: Cópias padrão de backup entre contas exigem que as contas de origem e de destino pertençam à mesma organização do AWS Organizations.
  copy-enabled: Somente a conta de gerenciamento do AWS Organizations pode habilitar ou desabilitar o backup entre contas do AWS Backup.
  copy-role-permissions: O perfil de cópia de origem precisa de backup:CopyFromBackupVault e backup:CopyIntoBackupVault em sua política de identidade.
  copy-vault-policy: A política de recurso do cofre de destino deve permitir backup:CopyIntoBackupVault para o chamador de origem.
  source-key-sharing: Uma chave gerenciada pelo cliente que criptografa o recurso de origem deve permitir que a conta de destino a utilize para uma cópia entre contas.
  destination-key: Para tipos de recurso totalmente gerenciados, o destino pode usar aws/backup ou uma chave gerenciada pelo cliente; outros tipos de recurso exigem uma chave gerenciada pelo cliente para cópias entre contas.
  managed-key-policy: As políticas de chaves gerenciadas pela AWS não podem ser modificadas para compartilhar acesso entre contas.
  copy-restore-order: Com cofres padrão, copie o backup para a conta de destino antes de restaurá-lo nela.
  default-vault: O destino de uma cópia padrão entre contas não pode ser o cofre default.
  cold-copy-limit: O AWS Backup não oferece suporte a cópias entre contas de backups em armazenamento frio.
  organization-departure: Uma conta de destino mantém os backups se sair da organização; uma SCP que negue organizations:LeaveOrganization pode restringir essa saída.
  air-gap-exception: Um cofre logically air-gapped compartilhado com o AWS RAM permite restaurações em uma conta receptora sem precisar copiar o backup para essa conta primeiro.
  copy-support: O suporte a cópias entre contas depende do tipo de recurso e das Regiões da AWS envolvidas.
  separate-account-protection: Uma cópia de backup em outra conta pode proteger os dados de recuperação caso a conta de produção seja comprometida.
  ec2-ebs-key: O AWS Backup não gerencia totalmente os backups de EC2 e EBS. A cópia entre contas deles precisa de uma chave gerenciada pelo cliente no cofre de destino, e com a chave aws/backup o trabalho de cópia falha.
cards:
  backup-004:
    q: Quais pré-requisitos permitem uma cópia padrão entre contas do AWS Backup?
    a: Use contas na mesma organização, habilite o backup entre contas pela conta de gerenciamento, permita que o perfil de origem copie para fora e para dentro e permita CopyIntoBackupVault na política do cofre de destino. Use um cofre de destino que não seja o cofre default.
  backup-005:
    q: Uma cópia criptografada entre contas do AWS Backup falha mesmo com a política do cofre permitindo a cópia. Quais configurações de chave devem ser verificadas?
    a: Verifique o compartilhamento da chave de origem e o tipo de chave de destino. Políticas de chaves gerenciadas pela AWS não podem ser compartilhadas; tipos de recurso não totalmente gerenciados pelo AWS Backup exigem chaves gerenciadas pelo cliente para cópias entre contas.
  backup-006:
    q: O AWS Backup pode restaurar de um cofre padrão na conta A diretamente para a conta B?
    a: Não. Copie para a conta B primeiro e depois restaure lá. Um cofre logically air-gapped compartilhado oferece suporte a um caminho de restauração diferente.
  backup-009:
    q: Por que manter cópias do AWS Backup em uma conta separada e como uma organização pode restringir a saída dessa conta?
    a: Cópias entre contas podem proteger os dados de recuperação caso a conta de produção seja comprometida. Uma SCP que negue organizations:LeaveOrganization restringe a saída; uma conta que sai mantém seus backups.
  backup-022:
    q: Uma cópia entre contas do AWS Backup tem um Allow na política do cofre de destino, mas ainda recebe uma falha de autorização. Quais permissões de identidade devem ser verificadas?
    a: O perfil de cópia de origem precisa de backup:CopyFromBackupVault e backup:CopyIntoBackupVault. O Allow no destino não substitui a política de identidade de origem.
  backup-071:
    q: Um trabalho de cópia do AWS Backup para pontos de recuperação do EBS para outra conta falha, e o cofre de destino usa a chave `aws/backup`. Qual é a correção?
    a: |-
      Use um cofre de destino com uma chave gerenciada pelo cliente.
      Backups de EBS e EC2 não são totalmente gerenciados pelo AWS Backup, e a política de uma chave gerenciada pela AWS não pode ser alterada para compartilhá-la.
diagrams:
  backup-cross-account-restore:
    title: "Cofre padrão: copiar antes de restaurar"
    nodes:
      source:
        label: Cofre de origem
        sub: Conta A
        info: O perfil de cópia de origem precisa de permissões para copiar para fora e para dentro do cofre de destino.
      destination:
        label: Cofre de destino
        sub: Conta B
        info: Sua política de cofre permite que o chamador de origem copie para dentro. Configure o acesso necessário à chave.
      restore:
        label: Trabalho de restauração
        sub: Conta B
        info: Restaure o ponto de recuperação copiado na conta de destino com o perfil vinculado ao serviço necessário.
    edges:
      source>destination: copiar
      destination>restore: restaurar
    steps:
      - Copie um ponto de recuperação compatível entre cofres padrão em contas da mesma organização.
      - Inicie a restauração a partir da cópia na conta de destino.
---
Cópias entre contas colocam pontos de recuperação do AWS Backup, ou backups salvos, em outra conta da mesma organização. Elas podem proteger os dados de recuperação caso a conta de produção seja comprometida. Para cofres padrão, a recuperação segue uma sequência de copiar e depois restaurar.

### Como funciona

1. A conta de gerenciamento do AWS Organizations habilita o backup entre contas. Confirme se o tipo de recurso e as Regiões são compatíveis com a cópia.
2. Crie um cofre de destino que não seja o cofre default. Sua política de recurso, que controla o acesso a esse cofre, deve permitir que o chamador de origem use `backup:CopyIntoBackupVault`.
3. Conceda ao perfil do IAM de origem, uma identidade com permissões de backup, `backup:CopyFromBackupVault` e `backup:CopyIntoBackupVault` em sua política de identidade.
4. Permita o acesso da conta de destino à chave de criptografia gerenciada pelo cliente de origem, cuja política você controla. Para recursos totalmente gerenciados, o destino pode usar `aws/backup` ou uma chave gerenciada pelo cliente; outros tipos exigem uma chave gerenciada pelo cliente.
5. Copie o backup e, em seguida, restaure na conta de destino.

### Dicas para a prova

- Se a questão mencionar que uma política de cofre permite a cópia, mas a operação é negada, pense nas permissões do perfil de origem e no acesso à chave de criptografia, pois a política do cofre é apenas um dos requisitos de autorização.
- Se a questão pedir para restaurar um backup de um cofre padrão em outra conta, pense em copiar primeiro, pois cofres padrão não oferecem restauração direta entre contas.
- Se a questão mencionar que uma conta de destino pode sair da organização levando backups, pense em uma política de controle de serviços (SCP) negando `organizations:LeaveOrganization`, pois a conta mantém suas cópias após a saída.

### Para lembrar

- Mesma organização; backup entre contas habilitado pela conta de gerenciamento.
- O cofre default não pode ser o destino.
- Backups que já estão em armazenamento frio não podem ser copiados entre contas.
- Cópias de EC2 e EBS para outra conta: chave gerenciada pelo cliente no cofre de destino.

> **Pegadinha:** O requisito de cópia do cofre padrão não se aplica a todos os cofres. O compartilhamento via AWS RAM de um cofre logically air-gapped permite que a conta receptora restaure sem uma cópia prévia.
