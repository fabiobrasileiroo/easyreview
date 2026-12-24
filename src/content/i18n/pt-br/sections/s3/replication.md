---
source: 8ade5dc4e24e
title: Replicação
facts:
  replication-async: O S3 Replication copia objetos de forma assíncrona entre buckets na mesma conta ou em contas diferentes.
  crr-srr: O Cross-Region Replication copia objetos entre Regiões da AWS, incluindo cópias em Regiões mais próximas de leitores distribuídos geograficamente para reduzir a latência de acesso.
  crr-srr-srr: O Same-Region Replication copia objetos entre buckets em uma mesma Região da AWS, como para consolidar logs ou manter uma cópia dos dados em outra conta na mesma Região.
  replication-new: A replicação em tempo real abrange novos objetos correspondentes e não copia objetos anteriores à criação da regra.
  replication-versions: Tanto o bucket de origem quanto o de destino devem estar com o versionamento habilitado.
  replication-role: O S3 precisa de um perfil do IAM que conceda permissão para ler versões de origem e replicá-las para o destino.
  replication-account: Um destino entre contas exige uma política de bucket que conceda permissões de replicação à conta de origem.
  replication-owner: Na replicação do S3 entre contas, Bucket owner enforced no destino concede a propriedade à conta de destino sem exigir substituição de proprietário. Caso contrário, as réplicas mantêm a propriedade do objeto de origem, a menos que uma substituição de proprietário as atribua à conta de destino.
  replication-delete: Exclusões de versões específicas não são replicadas para o destino.
  replication-markers: Regras V2 com um elemento Filter não replicam marcadores de exclusão por padrão; a replicação de marcadores pode ser habilitada para regras sem filtros de tag.
  replication-v1: Regras V1 sem um elemento Filter replicam marcadores de exclusão causados por ações de usuários.
  replication-exclusions: A replicação em tempo real não copia réplicas criadas por outra regra.
  replication-archive: Objetos armazenados nas camadas de acesso de arquivamento do Glacier Flexible Retrieval, Glacier Deep Archive e Intelligent-Tiering não são copiados pela replicação em tempo real.
  replication-lifecycle: Ações de ciclo de vida e configurações em nível de bucket não são replicadas.
  replication-kms-opt-in: A replicação de objetos SSE-KMS e DSSE-KMS exige habilitação explícita (opt-in) e uma chave do KMS de destino na Região de destino.
  replication-kms-permissions: A replicação SSE-KMS exige a permissão kms:Decrypt na chave de origem.
  replication-kms-permissions-destination: A replicação SSE-KMS exige a permissão kms:Encrypt na chave de destino.
  replication-sse: A replicação de SSE-S3 e SSE-C não exige a habilitação explícita do SSE-KMS.
  replication-kms-types: O SSE-KMS usa chaves do AWS KMS para criptografia do lado do servidor; o DSSE-KMS aplica duas camadas de criptografia.
  replication-rtc: O S3 Replication Time Control replica em até 15 minutos 99,9% dos objetos enviados e habilita métricas de replicação.
  replication-batch-retry: O S3 Batch Replication usa uma configuração de replicação existente e um manifesto para tentar novamente objetos com falha ou copiar objetos existentes e replicados anteriormente.
  replication-cross-account-kms: Para replicação SSE-KMS entre contas, use uma chave gerenciada pelo cliente pertencente à conta de destino e conceda acesso ao perfil de replicação na respectiva política de chave.
  replication-two-way: Sincronizar buckets que recebem gravações em ambos os lados exige regras de replicação bidirecionais; uma regra de um bucket de origem para um destino não configura a direção inversa.
  replication-storage-class: Uma regra de replicação pode escolher uma classe de armazenamento para as réplicas de forma independente da origem; sem essa configuração, as réplicas usam a classe de armazenamento da origem.
  replication-filter: Uma regra de replicação do S3 pode abranger todos os objetos ou filtrá-los por prefixo de chave, tags ou ambos; filtros combinados de prefixo e tag devem corresponder simultaneamente.
  replication-metadata: O S3 Replication copia os metadados do objeto de origem para as réplicas.
  replication-tags-permission: O S3 Replication precisa de s3:GetObjectVersionTagging para ler as tags de origem; sem essa permissão, o objeto pode ser replicado sem suas tags.
  replication-source-owner-access: Se a conta do bucket de origem não for proprietária de um objeto, o proprietário do objeto deverá conceder a essa conta as permissões READ e READ_ACP por meio da ACL do objeto antes que o S3 possa replicá-lo.
  mrap-needs-crr: Um S3 Multi-Region Access Point roteia solicitações de um único endpoint global para o bucket ativo mais próximo; ele não copia dados, portanto o Cross-Region Replication deve estar configurado ou uma leitura poderá retornar erro 404.
cards:
  s3-006:
    q: O que deve ser configurado para replicação do S3 entre buckets em contas da AWS diferentes?
    a: Versionamento nos dois buckets, uma regra de replicação na origem e um perfil do IAM que o S3 possa assumir. A política do bucket de destino deve conceder acesso de replicação. CRR cruza Regiões; SRR permanece em uma mesma Região.
  s3-008:
    q: A replicação do S3 copia exclusões de versões de objetos e marcadores de exclusão?
    a: Exclusões de versões específicas não são replicadas. Por padrão, regras V2 não replicam marcadores de exclusão; habilite isso em regras sem filtros de tag. Regras V1 replicam marcadores de exclusões feitas por usuários. Ações de ciclo de vida não são replicadas.
  s3-009:
    q: Quais objetos ou configurações a replicação em tempo real do S3 deixa de fora?
    a: Objetos preexistentes, réplicas de outra regra, objetos de origem arquivados no Glacier Flexible Retrieval ou Deep Archive e nas camadas de acesso de arquivamento do Intelligent-Tiering, ações de ciclo de vida e configurações de bucket.
  s3-010:
    q: Como uma equipe replica objetos do S3 criptografados com SSE-KMS entre Regiões?
    a: Habilite a replicação de objetos criptografados e escolha uma chave do KMS na Região de destino. Conceda ao perfil as permissões kms:Decrypt na origem e kms:Encrypt no destino.
  s3-084:
    q: Uma carga de trabalho de replicação do S3 precisa de uma meta mensurável de tempo de replicação e de métricas do CloudWatch. O que a equipe deve habilitar?
    a: Habilite o S3 Replication Time Control. Ele replica em até 15 minutos 99,9% dos objetos enviados e habilita métricas de replicação.
  s3-086:
    q: Como uma equipe pode tentar novamente réplicas do S3 com falha ou replicar objetos que existiam antes de uma regra?
    a: Execute o S3 Batch Replication com uma configuração de replicação existente e um manifesto.
  s3-089:
    q: Uma equipe replica objetos do S3 criptografados com SSE-KMS para outra conta. Qual chave de destino ela deve usar?
    a: Use uma chave do KMS gerenciada pelo cliente pertencente à conta de destino e conceda acesso ao perfil de replicação na política de chave.
  s3-163:
    q: Usuários globais precisam de leituras mais rápidas de um site; separadamente, uma cópia de todos os dados deve existir em uma segunda Região. Qual recurso atende a cada necessidade?
    a: O CloudFront armazena conteúdo em cache nos locais de borda para as leituras. O Cross-Region Replication mantém uma cópia completa e assíncrona em outra Região; ele não faz cache perto dos usuários.
  s3-197:
    q: Uma aplicação do Amazon S3 grava novos objetos em buckets de duas Regiões e precisa que as gravações sejam copiadas para a outra Região. Qual configuração de replicação é necessária?
    a: Regras bidirecionais de Cross-Region Replication, com cada bucket configurado como origem para a direção oposta.
  s3-198:
    q: Uma origem do Amazon S3 usa Standard, mas suas réplicas de recuperação devem usar outra classe de armazenamento. Como a replicação deve ser configurada?
    a: Especifique a classe de armazenamento de destino na regra de replicação. Sem essa substituição, as réplicas usam a classe de armazenamento da origem.
  s3-199:
    q: Vários buckets do Amazon S3 armazenam logs em uma única Região da AWS. Qual opção de replicação pode consolidá-los para processamento em um único bucket?
    a: Same-Region Replication, com regras dos buckets de origem para o destino comum.
  s3-200:
    q: Um conjunto de dados do Amazon S3 atende leitores em duas localizações geográficas distantes. Como a arquitetura pode manter uma cópia regional mais próxima de cada grupo?
    a: Use o Cross-Region Replication para manter cópias em Regiões mais próximas dos leitores.
  s3-202:
    q: Uma regra de replicação do Amazon S3 deve copiar apenas chaves em reports/ com a tag approved=yes. Como ela deve selecionar os objetos?
    a: Combine o filtro de prefixo de chave reports/ e o filtro de tag approved=yes. O objeto deve corresponder a ambos.
  s3-322:
    q: Uma réplica do S3 está presente, mas suas tags de origem estão ausentes. Qual permissão do perfil de replicação deve ser verificada?
    a: Verifique s3:GetObjectVersionTagging no objeto de origem.
  s3-345:
    q: Duas aplicações em contas da AWS separadas precisam de cópias de um conjunto de dados compartilhado do Amazon S3 na mesma Região. Qual opção de replicação se encaixa?
    a: Same-Region Replication. Ele pode copiar objetos entre buckets pertencentes a contas diferentes em uma mesma Região.
diagrams:
  s3-cross-region-replication:
    title: Replicação entre contas para recuperação
    nodes:
      source:
        label: Bucket de origem
        sub: versionamento habilitado
        info: Uma regra de replicação em tempo real seleciona novas versões. Use o Batch Replication para objetos existentes, com falha ou replicados anteriormente.
      role:
        label: Perfil do IAM
        sub: permissões de replicação
        info: O S3 assume esse perfil para ler versões de origem e replicá-las. O SSE-KMS exige permissões de descriptografia na chave de origem e de criptografia na chave de destino.
      dest:
        label: Destino
        sub: versionamento habilitado
        info: Uma política de bucket de destino entre contas concede acesso de replicação. Bucket owner enforced em Object Ownership faz com que a conta de destino seja proprietária das réplicas.
    groups:
      - Conta / Região de origem
      - Conta / Região de destino
    steps:
      - Uma nova versão de objeto corresponde à regra de replicação e o S3 assume o perfil do IAM configurado.
      - O S3 copia a versão de forma assíncrona, sujeito às permissões de bucket e do KMS.
---
O S3 Replication cria cópias em outros buckets sem fazer com que a aplicação envie cada cópia manualmente. Ele é assíncrono: a gravação original pode ser concluída antes que sua réplica esteja disponível.

### Como funciona

1. Habilite o versionamento em ambos os buckets. Escolha Cross-Region Replication (CRR) para outra Região, incluindo cópias mais próximas de leitores distantes, ou Same-Region Replication (SRR) para a mesma Região, como para consolidar logs.
2. Crie uma regra na origem selecionando os objetos e um destino. Selecione todos os objetos de origem ou filtre por prefixo, tags ou ambos. Escolha uma classe de armazenamento para a réplica se ela precisar ser diferente da origem. Configure regras em ambas as direções quando os dois buckets aceitarem gravações. Forneça ao S3 um perfil do IAM, uma identidade de permissão que ele possa assumir para ler as versões de origem e gravar réplicas.
3. Para uma conta de destino diferente, conceda acesso de replicação na política de bucket correspondente. Use Bucket owner enforced em Object Ownership no destino quando essa conta precisar ser proprietária das réplicas.
4. Para criptografia do lado do servidor usando chaves do KMS (SSE-KMS), ou sua forma em dupla camada (DSSE-KMS), habilite explicitamente a replicação de objetos criptografados e especifique uma chave do KMS na Região de destino. Conceda acesso de descriptografia na origem e de criptografia no destino.
5. O S3 copia as novas versões correspondentes. Configure separadamente o ciclo de vida e outras definições do bucket de destino.
6. Para preencher objetos existentes ou tentar novamente falhas, execute o S3 Batch Replication com um manifesto e uma configuração de replicação existente.

Quando outra conta for proprietária de um objeto no bucket de origem, obtenha `READ` e `READ_ACP` desse proprietário por meio da ACL do objeto. Para a propriedade das réplicas, Bucket owner enforced no destino tem precedência: torna a conta de destino a proprietária sem exigir substituição de proprietário. Com propriedade baseada em ACL, o proprietário do objeto de origem mantém a posse da réplica, a menos que uma substituição de proprietário a transfira.

### Dicas para a prova

- Se a questão mencionar que os objetos de origem pertencem a outra conta e não são replicados, pense que o proprietário do objeto deve conceder READ e READ_ACP, pois a propriedade do bucket por si só não fornece essas concessões.
- Se a questão mencionar que as réplicas não têm as tags de origem, pense nas permissões do perfil de replicação, pois o S3 precisa de permissão para ler as tags de origem.
- Se a questão mencionar que novas gravações no S3 precisam de cópias em outra Região, pense em CRR, pois ele copia versões correspondentes de forma assíncrona entre Regiões.
- Se a questão mencionar que as réplicas do S3 devem sobreviver a exclusões de versões específicas na origem, pense em replicação, pois essas exclusões não são propagadas.
- Se a questão mencionar que são necessários uma meta de tempo de replicação e visibilidade no CloudWatch, pense em S3 Replication Time Control, pois ele habilita métricas de replicação e replica em até 15 minutos 99,9% dos objetos enviados.
- Se a questão mencionar que uma réplica SSE-KMS precisa ser legível em outra conta, pense em uma chave do KMS gerenciada pelo cliente pertencente ao destino e no acesso pela política de chave para o perfil de replicação.
- Se a questão mencionar copiar todo novo objeto para buckets em várias Regiões, pense em S3 Replication para múltiplos destinos, pois um único bucket de origem pode replicar para vários.
- Se a questão mencionar um único endpoint para buckets em várias Regiões com os mesmos dados, pense em Multi-Region Access Point mais CRR, pois o ponto de acesso apenas roteia solicitações.

### Para lembrar

- O SRR pode manter uma cópia de objetos em um bucket pertencente a outra conta na mesma Região.
- A replicação é direcional; buckets em que ambos aceitam gravações precisam de regras bidirecionais.
- Uma configuração de classe de armazenamento no destino substitui a classe da origem para as réplicas.
- Ambos os buckets precisam de versionamento. Objetos existentes precisam do Batch Replication.
- A replicação de marcadores de exclusão na V2 vem desativada por padrão e não pode ser habilitada para regras filtradas por tag. Regras V1 replicam marcadores de exclusões feitas por usuários.
- Ações de ciclo de vida, configurações de bucket e objetos de origem arquivados são excluídos.
- SSE-S3 e SSE-C não precisam da habilitação explícita do SSE-KMS.

> **Pegadinha:** Um bucket de destino não herda automaticamente a configuração de ciclo de vida da origem. Uma exclusão de versão específica na origem também não remove a réplica.
