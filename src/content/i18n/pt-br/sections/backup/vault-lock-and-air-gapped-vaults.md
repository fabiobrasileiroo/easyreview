---
source: bd1d14d08fcc
title: Vault Lock e cofres logicamente isolados
facts:
  lock-purpose: O AWS Backup Vault Lock impõe retenção de gravação única e leitura múltipla ao rejeitar a exclusão antecipada de pontos de recuperação e alterações no ciclo de vida.
  governance-removal: Um bloqueio de cofre no modo de governança pode ser removido por um usuário com permissões do IAM suficientes.
  compliance-lock: Após o término do período de carência do modo de conformidade, nenhum usuário nem a AWS podem remover o bloqueio; os pontos de recuperação permanecem até o término do ciclo de vida.
  grace-minimum: O Vault Lock no modo de conformidade exige pelo menos 3 dias de período de carência antes que o bloqueio se torne imutável.
  grace-configuration: ChangeableForDays seleciona o modo de conformidade; omiti-lo seleciona o modo de governança.
  empty-vault: Um cofre com bloqueio de conformidade pode ser excluído quando não contém pontos de recuperação.
  air-gap-lock: Um cofre logicamente isolado possui o Vault Lock no modo de conformidade integrado.
  air-gap-key: Cofres logicamente isolados usam uma chave de criptografia de propriedade da AWS por padrão e, opcionalmente, oferecem suporte a uma chave do KMS gerenciada pelo cliente.
  air-gap-sharing: O AWS RAM pode compartilhar um cofre logicamente isolado com outras contas, incluindo contas fora da organização, para restaurações diretas.
  air-gap-storage: Os backups de cofres logicamente isolados são armazenados em uma conta de propriedade do serviço AWS Backup.
  lock-retention-range: Um bloqueio de cofre pode definir um período de retenção mínimo e máximo. Trabalhos de backup e cópia cuja retenção esteja fora do intervalo falham, e os pontos de recuperação já presentes no cofre não são afetados.
cards:
  backup-007:
    q: Como os modos de governança e de conformidade diferem no AWS Backup Vault Lock?
    a: Usuários autorizados podem remover bloqueios de governança. Após um período de carência de pelo menos 3 dias, os bloqueios de conformidade se tornam imutáveis; os backups permanecem protegidos até o fim do ciclo de vida.
  backup-008:
    q: O que protege um cofre logicamente isolado do AWS Backup e como outra conta pode restaurar a partir dele?
    a: Vault Lock no modo de conformidade integrado e criptografia com uma chave de propriedade da AWS por padrão. O compartilhamento via AWS RAM permite que outra conta restaure diretamente; uma chave gerenciada pelo cliente é opcional.
  backup-012:
    q: Um projeto do AWS Backup deve rejeitar a exclusão antecipada de backups mesmo por usuários privilegiados. Qual modo do Vault Lock ele deve usar?
    a: Modo de conformidade após a expiração do período de carência. O modo de governança continua removível por usuários com permissões do IAM suficientes.
  backup-028:
    q: Uma equipe precisa restaurar dados do AWS Backup de uma conta fora de sua organização sem copiar primeiro os pontos de recuperação. Qual cofre pode oferecer isso?
    a: Um cofre logicamente isolado compartilhado via AWS RAM. Esse compartilhamento oferece suporte a contas receptoras fora da organização.
  backup-070:
    q: Um bloqueio de cofre do AWS Backup tem retenção máxima de 365 dias. O que essa configuração faz e ela torna o bloqueio permanente?
    a: |-
      Trabalhos de backup e cópia com retenção maior falham.
      Ela não escolhe o modo. `ChangeableForDays` seleciona o modo de conformidade, que se torna permanente após o período de carência.
diagrams:
  backup-air-gap-sharing:
    title: Compartilhar backups protegidos para restauração direta
    nodes:
      vault:
        label: Cofre logicamente isolado
        sub: Bloqueio de conformidade
        info: Os backups ficam em uma conta de propriedade do serviço e o cofre tem bloqueio no modo de conformidade integrado.
      share:
        label: Compartilhamento de recursos
        info: Conceda acesso a uma conta receptora, incluindo uma conta fora da organização.
      restore:
        label: Trabalho de restauração
        sub: Conta receptora
        info: Restaure a partir do cofre compartilhado sem copiar primeiro para a conta receptora.
    edges:
      vault>share: compartilhar
      share>restore: restaurar
    steps:
      - Compartilhe o cofre logicamente isolado via AWS RAM.
      - A conta receptora restaura a partir do ponto de recuperação compartilhado.
---
O Vault Lock protege os pontos de recuperação do AWS Backup contra exclusão antecipada ou alterações no ciclo de vida. Seu modelo de gravação única e leitura múltipla significa que os backups permanecem legíveis enquanto o período de retenção, o tempo pelo qual devem ser mantidos, é imposto.

### Como funciona

1. Selecione o modo de governança para um bloqueio que usuários autorizados possam remover, ou o modo de conformidade para um bloqueio imutável após o período de carência.
2. Para o modo de conformidade, defina `ChangeableForDays` para conceder pelo menos 3 dias para revisar a configuração. Omitir esse parâmetro seleciona o modo de governança.
3. Para backups protegidos com compartilhamento direto, use um cofre logicamente isolado. Ele inclui bloqueio no modo de conformidade e armazena backups em uma conta de propriedade do serviço AWS Backup.
4. Compartilhe esse cofre usando o AWS RAM, que concede a outras contas acesso ao recurso compartilhado. As contas receptoras podem restaurar diretamente, incluindo contas de outra organização.

| Proteção | Remoção do bloqueio | Caminho de recuperação |
|---|---|---|
| Cofre padrão, governança | Usuários autorizados podem remover o bloqueio | Fluxo padrão de restauração ou cópia |
| Cofre padrão, conformidade | Imutável após o período de carência | Fluxo padrão de restauração ou cópia |
| Cofre logicamente isolado | Modo de conformidade integrado | Restauração direta via AWS RAM |

### Dicas para a prova

- Se a questão mencionar que usuários privilegiados não devem excluir backups antecipadamente, pense no modo de conformidade após o período de carência, pois um bloqueio de governança pode ser removido.
- Se a questão mencionar que outra organização precisa restaurar diretamente, pense em um cofre logicamente isolado compartilhado via AWS RAM, pois ele oferece suporte a esse caminho de compartilhamento.

### Para lembrar

- O período de carência do modo de conformidade é de pelo menos 3 dias.
- Um cofre logicamente isolado usa por padrão uma chave de propriedade da AWS; uma chave gerenciada pelo cliente é opcional.
- Um cofre padrão com bloqueio de conformidade pode ser excluído quando estiver vazio.
- A retenção mínima e máxima limita novos trabalhos. O modo de bloqueio é uma escolha separada.

> **Pegadinha:** O modo de governança não impede que todo usuário privilegiado remova o bloqueio. O modo de conformidade se torna imutável após o período de carência.
