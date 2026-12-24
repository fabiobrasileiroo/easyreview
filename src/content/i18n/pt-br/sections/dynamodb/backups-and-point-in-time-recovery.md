---
source: 1beecbfc416c
title: Backups e point-in-time recovery
facts:
  pitr: O PITR mantém pontos de recuperação contínuos por segundo de 1 a 35 dias; o padrão é 35 dias.
  restore: O PITR restaura um estado anterior da tabela em uma nova tabela, em vez de reverter a tabela de origem no local.
  latest: A janela de restauração do PITR termina cerca de cinco minutos antes do horário atual.
  reset: Desabilitar e reabilitar o PITR redefine o início da janela de recuperação.
  replica: O PITR é habilitado por réplica de tabela global, e uma restauração cria uma tabela independente; restaurações entre Regiões são compatíveis.
  writes: As tabelas globais replicam gravações da aplicação, incluindo modificações indesejadas, para outras réplicas.
  backup: Backups sob demanda são backups completos de tabela para retenção de longo prazo e não afetam o desempenho nem a disponibilidade da tabela.
  retention: Backups sob demanda do DynamoDB são retidos até serem excluídos explicitamente.
  export: A exportação para o S3 exige PITR, seleciona um ponto dentro dessa janela e não consome capacidade de leitura da tabela.
  formats: A exportação para o S3 oferece suporte aos formatos DynamoDB JSON e Amazon Ion.
  import: A importação do S3 cria uma nova tabela sem consumir capacidade de gravação e não oferece suporte à importação para tabelas existentes.
  import-options: A importação do S3 aceita CSV, DynamoDB JSON e Amazon Ion, e oferece suporte à criação de GSIs, mas não de LSIs.
  deletion-protection: A proteção contra exclusão do DynamoDB, desativada por padrão, impede que uma tabela seja excluída até que um administrador autorizado desative a propriedade.
  pitr-off-default: O point-in-time recovery vem desativado por padrão e deve ser habilitado em cada tabela antes que qualquer restauração para um segundo anterior seja possível.
  backup-key-retention: Alterar uma tabela do DynamoDB para outra chave gerenciada pelo cliente mantém os backups sob demanda existentes sob a chave original, que deve permanecer utilizável para restauração.
  inaccessible-key-recovery: Após mais de sete dias sem acesso a uma chave gerenciada pelo cliente, o DynamoDB arquiva a tabela e cria um backup sob demanda para recuperação em uma nova tabela.
  cross-account-export: Uma exportação do DynamoDB para um bucket em outra conta exige permissões de gravação no bucket e o ID da conta proprietária do bucket na solicitação de exportação.
  emr-export: O Hive no Amazon EMR pode exportar dados de tabela do DynamoDB para o Amazon S3.
  glue-export: O AWS Glue pode copiar dados de tabela do DynamoDB para o Amazon S3.
  backup-restore-table: Restaurar um backup sob demanda do DynamoDB cria uma nova tabela, na mesma Região ou em outra.
  emr-throughput: Operações do Hive no Amazon EMR que leem ou gravam em uma tabela do DynamoDB usam a taxa de transferência provisionada da tabela.
  aws-backup-extras: Com o AWS Backup, backups do DynamoDB podem ser copiados para outra conta ou Região e movidos para armazenamento frio.
cards:
  dynamodb-004:
    q: Uma implantação com defeito sobrescreveu itens do DynamoDB. Como a equipe deve recuperar os dados se o PITR estava habilitado?
    a: Restaurar um ponto anterior às gravações incorretas em uma nova tabela. O PITR mantém de 1 a 35 dias, com padrão de 35 e pontos de recuperação por segundo. A restauração entre Regiões é compatível.
  dynamodb-006:
    q: Uma tabela global do DynamoDB protege contra gravações da aplicação que corrompem dados?
    a: Não. Essas gravações são replicadas. Restaure um ponto anterior do PITR ou um backup em uma nova tabela. Uma réplica restaurada é independente da tabela global original.
  dynamodb-024:
    q: Uma equipe precisa de retenção de backup do DynamoDB além da janela do PITR. Qual opção se adequa?
    a: Backups completos de tabela sob demanda, retidos até serem excluídos explicitamente.
  dynamodb-025:
    q: Uma tabela do DynamoDB sofreu uma sobrescrita acidental que também atingiu suas réplicas de tabela global. Como a equipe pode recuperar um estado anterior?
    a: Restaurar um ponto anterior à sobrescrita com point-in-time recovery em uma nova tabela.
  dynamodb-026:
    q: Uma equipe precisa de um backup do DynamoDB retido além da janela do point-in-time recovery. O que ela deve usar?
    a: Usar um backup sob demanda. Ele é retido até ser excluído explicitamente.
  dynamodb-027:
    q: Reabilitar o PITR do DynamoDB traz de volta a janela de recuperação antiga?
    a: Não. Desabilitar e reabilitar o PITR redefine o início dessa janela.
  dynamodb-056:
    q: Uma tabela do DynamoDB foi criada com as configurações padrão. Ela pode ser restaurada para o estado de duas horas atrás?
    a: Não. **O PITR vem desativado por padrão**; habilite-o primeiro e, então, as restaurações serão possíveis dentro da janela de retenção.
  dynamodb-082:
    q: Uma tabela do Amazon DynamoDB muda da chave gerenciada pelo cliente A para a chave B. Qual chave deve permanecer disponível para restaurar um backup sob demanda criado antes da mudança?
    a: A chave A. Os backups existentes mantêm a chave usada na criação; portanto, mudar a tabela para a chave B não remove a dependência da chave A.
  dynamodb-083:
    q: Uma equipe quer analisar uma tabela do Amazon DynamoDB no Amazon S3 sem consumir capacidade de leitura da tabela. O que ela pode usar?
    a: Exportar um ponto dentro da janela de point-in-time recovery para o Amazon S3. A exportação não consome capacidade de leitura da tabela.
  dynamodb-093:
    q: Uma tabela do DynamoDB precisa ser recuperada para o estado anterior a uma alteração indesejada. Com o point-in-time recovery habilitado, como o operador deve restaurá-la?
    a: Restaurar o ponto no tempo necessário em uma nova tabela. O PITR não reverte a tabela de origem no local.
  dynamodb-174:
    q: Um backup sob demanda de uma tabela do DynamoDB pode ser lido como arquivos no Amazon S3?
    a: |-
      Não. Um backup só pode ser restaurado como uma nova tabela.
      Uma exportação para o S3 grava os dados da tabela em um bucket e exige point-in-time recovery.
  dynamodb-177:
    q: Uma cópia dos backups de uma tabela do DynamoDB precisa ser mantida em outra conta AWS. Qual serviço faz isso?
    a: |-
      AWS Backup.
      Ele copia backups entre contas e Regiões, e pode movê-los para armazenamento frio.
diagrams:
  dynamodb-pitr-restore:
    title: O PITR restaura outra tabela
    nodes:
      source:
        label: Tabela de origem
      points:
        label: Pontos de recuperação
      target:
        label: Nova tabela
    steps:
      - O PITR faz backup contínuo dos dados enquanto habilitado.
      - Escolha um ponto anterior e restaure-o em uma nova tabela.
---
Os backups do DynamoDB preservam dados anteriores da tabela para recuperação contra gravações ou exclusões indesejadas. O point-in-time recovery (PITR) mantém pontos de recuperação contínuos. Backups sob demanda preservam backups completos da tabela para retenção mais longa.

### Como funciona

1. Habilite o PITR antes de um incidente e escolha o período de recuperação. Crie backups sob demanda para retenção de longo prazo.
2. Após gravações indesejadas, escolha um ponto de recuperação anterior ao dano. A replicação de tabela global também copia essas gravações.
3. Restaure em uma nova tabela, na Região de origem ou em outra Região. Uma réplica de tabela global restaurada é independente da tabela global original.
4. Para análise no S3, exporte um ponto dentro da janela do PITR. Para carregar dados do S3, importe para uma nova tabela do DynamoDB.

| Opção | Finalidade | Capacidade ou retenção |
| --- | --- | --- |
| PITR | Restaurar segundo anterior | 1 a 35 dias, padrão 35 |
| Backup sob demanda | Backup completo longo prazo | Retido até exclusão |
| Exportar para S3 | Enviar ponto PITR ao S3 | Sem capacidade de leitura |
| Importar do S3 | Carregar nova tabela | Sem capacidade de gravação |

Mantenha disponíveis as chaves de criptografia exigidas pelos backups retidos. Se uma chave gerenciada pelo cliente permanecer inacessível por mais de sete dias, o DynamoDB arquivará a tabela e criará um backup sob demanda; a recuperação cria uma nova tabela.

### Dicas para a prova

- Se a questão mencionar exportar uma tabela do DynamoDB para um bucket do S3 de outra conta, pense em política de bucket e ID do proprietário do bucket, pois a entidade principal da exportação precisa de acesso ao destino.

- Se a questão mencionar recuperar antes de uma sobrescrita acidental, pense em PITR em uma nova tabela, pois a replicação não preserva o estado anterior.
- Se a questão mencionar reter um backup além de 35 dias, pense em backup sob demanda, pois o PITR tem uma janela limitada.
- Se a questão mencionar analisar dados sem capacidade de leitura da tabela, pense em exportação para o S3 baseada em PITR, pois a exportação não consome RCUs, as unidades de capacidade de leitura da tabela.
- Se a questão mencionar carregar dados do S3 sem capacidade de gravação, pense em importação para uma nova tabela, pois não há suporte à importação em tabela existente.

### Para lembrar

- Alterar a chave da tabela não recriptografa backups sob demanda existentes. Mantenha as chaves originais utilizáveis.
- Janela do PITR: 1 a 35 dias, padrão 35, com pontos de recuperação de um segundo.
- O ponto restaurável mais recente fica cerca de cinco minutos atrás do horário atual.
- Desabilitar e reabilitar o PITR redefine sua janela de recuperação.
- Exportação: DynamoDB JSON ou Amazon Ion. A importação também aceita CSV.
- A importação do S3 oferece suporte a GSIs, ou índices secundários globais, mas não a LSIs, ou índices secundários locais.
- Um backup sob demanda é restaurado como uma nova tabela; ele não é um arquivo que você possa ler.

> **Pegadinha:** A restauração cria outra tabela. Ela não desfaz gravações no local nem reconecta automaticamente uma réplica restaurada à sua tabela global.
