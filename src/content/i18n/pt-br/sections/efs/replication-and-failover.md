---
source: 1b1da2f71c33
title: Replicação e failover
facts:
  replica-scope: A replicação do EFS copia dados de arquivos e metadados para um sistema de arquivos de destino na Região selecionada.
  replica-new-existing: A replicação oferece suporte a um destino novo ou existente, incluindo um destino existente em outra conta.
  replica-async: A replicação transfere alterações de forma assíncrona em relação às gravações da aplicação; Last synced identifica o ponto até o qual as alterações da origem chegaram ao destino.
  replica-initial: Os dados da réplica ficam acessíveis somente após a conclusão da sincronização inicial, cuja duração depende do tamanho da origem e da quantidade de arquivos.
  replica-rpo: Após a sincronização inicial, o EFS mantém um RPO de 15 minutos para a maioria dos sistemas de arquivos; origens com alterações frequentes e mais de 100 milhões de arquivos ou arquivos maiores que 100 GB podem levar mais tempo.
  replica-metric: TimeSinceLastSync é a métrica do CloudWatch para o EFS usada para monitorar o tempo desde a última sincronização de replicação bem-sucedida.
  replica-readonly: Um destino no estado REPLICATING é somente leitura para clientes e é modificado apenas pela replicação do EFS.
  overwrite-protection: A proteção contra sobrescrita de replicação vem habilitada por padrão; desabilite-a antes de usar um sistema de arquivos existente como destino de replicação.
  replica-overwrites: A replicação para um destino existente aplica as diferenças da origem a esse destino, atualizando seu conteúdo para corresponder ao da origem.
  replica-promote: Excluir a configuração de replicação torna a réplica gravável para que a aplicação possa usá-la após o failover.
  failback-preserve: Para preservar as gravações feitas durante o failover, replique da antiga réplica de volta para o sistema primário original antes de restaurar a direção original.
  failback-discard: Recriar a configuração original de primário para réplica sobrescreve as alterações da réplica para corresponder ao primário, descartando as alterações do failover.
cards:
  efs-004:
    q: Como uma equipe deve manter uma cópia de recuperação de desastres do EFS em outra Região e monitorar o atraso?
    a: Configure a replicação do EFS e monitore TimeSinceLastSync. Após a sincronização inicial, o RPO é de 15 minutos para a maioria dos sistemas de arquivos, com exceções documentadas. O destino fica somente leitura durante a replicação.
  efs-005:
    q: Como uma equipe faz failover para uma réplica do EFS e preserva suas novas gravações durante o failback?
    a: Exclua a configuração de replicação para tornar a réplica gravável e, em seguida, direcione a aplicação para ela. Para preservar as gravações do site de recuperação, replique de volta para o primário original antes de restaurar a direção original.
  efs-018:
    q: Um destino de replicação do EFS já existe e rejeita o uso como réplica. Qual proteção a equipe deve verificar?
    a: A proteção contra sobrescrita de replicação. Ela vem habilitada por padrão e deve ser desabilitada antes de usar um destino existente.
  efs-019:
    q: Após o failover do EFS, uma equipe recria a configuração original de primário para réplica sem copiar de volta as gravações do site de recuperação. O que acontece com essas gravações?
    a: Elas são descartadas conforme a réplica é sincronizada para corresponder ao primário original. Inverta a replicação primeiro quando essas gravações precisarem ser preservadas.
  efs-021:
    q: Uma equipe espera acesso imediato a uma nova réplica do EFS com garantia estrita de 15 minutos de atraso para qualquer carga de trabalho. Quais premissas precisam de correção?
    a: Os dados ficam acessíveis somente após a sincronização inicial. Depois disso, o RPO de 15 minutos se aplica à maioria dos sistemas de arquivos; origens grandes e com alterações frequentes podem levar mais tempo.
diagrams:
  efs-replication-promotion:
    title: Replicar, promover e redirecionar clientes
    nodes:
      primary:
        label: EFS primário
      replica:
        label: EFS réplica
      client:
        label: Cliente de recuperação
    edges:
      primary>replica: replicar
      replica>client: usar réplica
    steps:
      - O EFS copia dados e metadados da origem para o destino; o destino permanece somente leitura enquanto a replicação estiver configurada.
      - Exclua a configuração de replicação para tornar o destino gravável e, em seguida, direcione a aplicação de recuperação para ele.
---
A replicação do EFS mantém um sistema de arquivos de recuperação copiando arquivos da origem e metadados, informações como propriedade de arquivos e estrutura de diretórios. O Recovery Point Objective (RPO) descreve o quão atrás da origem uma cópia de recuperação pode estar. A replicação é assíncrona, portanto as gravações na origem podem ser mais recentes do que na réplica.

### Como funciona

1. Escolha um destino novo ou existente na Região selecionada. Antes de reutilizar um sistema de arquivos existente, desabilite sua proteção padrão contra sobrescrita de replicação e planeje a atualização de seu conteúdo para corresponder à origem.
2. Aguarde a sincronização inicial. Os dados da réplica ficam acessíveis após a conclusão, e a duração depende do tamanho e da quantidade de arquivos.
3. Monitore `TimeSinceLastSync` e o horário da última sincronização. O destino permanece somente leitura para clientes enquanto a replicação estiver configurada.
4. Para failover, exclua a configuração de replicação. A réplica se torna gravável; direcione a aplicação de recuperação para ela.
5. Para failback, decida se deseja manter as gravações feitas no site de recuperação. Replique essas alterações de volta antes de restaurar a direção original caso precisem ser preservadas.

| Opção de recuperação | Ação | Resultado |
|---|---|---|
| Failover | Excluir configuração de replicação | Réplica fica gravável |
| Preservar alterações do site de recuperação | Replicar antiga réplica para o primário | Primário recebe alterações |
| Descartar alterações do site de recuperação | Recriar a configuração do primário para a réplica | A réplica é atualizada para corresponder ao primário |

### Dicas para a prova

- Se a questão mencionar que um sistema de arquivos compartilhado precisa de uma cópia de recuperação em outra Região, pense em replicação do EFS, pois ela copia dados de arquivos e metadados para o destino selecionado.
- Se a questão mencionar que a cópia de recuperação rejeita gravações, pense em excluir a configuração de replicação para failover, pois um destino de replicação ativo é somente leitura.
- Se a questão mencionar preservar gravações feitas durante o failover, pense em replicação reversa antes de restaurar a direção original, pois a sincronização de primário para réplica descarta alterações divergentes na réplica.

### Para lembrar

- RPO após sincronização inicial: 15 minutos para a maioria dos sistemas de arquivos, não é um máximo incondicional.
- Origens com alterações frequentes e mais de 100 milhões de arquivos ou arquivos maiores que 100 GB podem levar mais tempo.
- Monitore `TimeSinceLastSync`; alterações na origem após o horário da última sincronização podem não ter chegado à réplica.

> **Pegadinha:** A direção do failback determina quais alterações sobrevivem. Recriar a direção original de replicação pode descartar as gravações feitas no site de recuperação.
