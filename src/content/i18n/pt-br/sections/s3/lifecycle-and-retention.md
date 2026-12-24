---
source: b92eafc87060
title: Ciclo de vida e retenção
facts:
  lifecycle-rules: As regras do S3 Lifecycle agendam transições ou expiração para todos os objetos de um bucket, ou selecionam um subconjunto com filtros como prefixo de chave ou tags de objeto.
  lifecycle-noncurrent: Versões atuais e não atuais têm ações separadas de transição e expiração.
  lifecycle-marker: A expiração em um bucket com versionamento habilitado adiciona um marcador de exclusão; NoncurrentVersionExpiration remove permanentemente versões mais antigas.
  lifecycle-small: Desde setembro de 2024, configurações de ciclo de vida novas ou modificadas bloqueiam por padrão a transição de objetos menores que 128 KB.
  lifecycle-legacy: Configurações criadas antes de setembro de 2024 mantêm o comportamento anterior para objetos pequenos até serem modificadas.
  lifecycle-size-override: Os filtros ObjectSizeGreaterThan ou ObjectSizeLessThan podem substituir o tamanho mínimo padrão de transição.
  lifecycle-ia-update: Em julho de 2026, o S3 removeu a espera de 30 dias antes das transições para Standard-IA e One Zone-IA; as regras podem usar 0 dias após a criação.
  lifecycle-ia-billing: Standard-IA e One Zone-IA têm, cada uma, uma duração mínima de cobrança de armazenamento de 30 dias.
  lifecycle-glacier-billing: Glacier Instant Retrieval cobra o armazenamento por pelo menos 90 dias.
  lifecycle-glacier-billing-flexible: Glacier Flexible Retrieval cobra o armazenamento por pelo menos 90 dias.
  lifecycle-glacier-billing-deep: Glacier Deep Archive cobra o armazenamento por pelo menos 180 dias.
  lifecycle-early: Excluir, sobrescrever ou fazer a transição de objetos para fora de uma classe antes de sua duração mínima de armazenamento pode gerar cobranças pelo período restante.
  lifecycle-abort: AbortIncompleteMultipartUpload remove partes de upload não concluídas após o número de dias configurado.
  lifecycle-restore: O Lifecycle não consegue fazer a transição de objetos do Deep Archive para outra classe; restaure uma cópia temporária e copie-a com a classe de armazenamento necessária.
  class-standard: O S3 Standard é adequado para objetos acessados com frequência e é o padrão do bucket, a menos que outra classe de armazenamento padrão seja configurada.
  class-ia: O Standard-IA armazena dados de forma redundante em várias Zonas de Disponibilidade.
  class-ia-one-zone: O One Zone-IA armazena dados em uma única Zona de Disponibilidade e não é resiliente à perda física dessa zona.
  class-tiering: O Intelligent-Tiering cobra uma taxa de monitoramento e automação para objetos elegíveis e move automaticamente dados não lidos para camadas de acesso mais baratas; portanto, o custo depende tanto dessa taxa quanto da economia entre camadas.
  tiering-days: O Intelligent-Tiering move objetos para Infrequent Access após 30 dias consecutivos sem acesso.
  tiering-days-instant: O Intelligent-Tiering move objetos para Archive Instant Access após 90 dias consecutivos sem acesso.
  tiering-archive: As camadas opcionais Archive Access e Deep Archive Access do Intelligent-Tiering exigem ativação; seus limites de inatividade podem ser definidos de 90 a 730 dias e de 180 a 730 dias, respectivamente.
  tiering-small: Objetos do Intelligent-Tiering menores que 128 KB não são monitorados nem movidos automaticamente entre camadas e permanecem em Frequent Access.
  lifecycle-lock: O Lifecycle não expira versões não atuais protegidas pelo Object Lock.
  lifecycle-pending: O Lifecycle não atua em versões atuais ou não atuais com status de replicação PENDING ou FAILED.
  tiering-restore: Objetos em Archive Access ou Deep Archive Access do Intelligent-Tiering precisam ser restaurados antes da leitura; a restauração os move para Frequent Access.
  storage-class-definition: Uma classe de armazenamento define características de armazenamento do objeto, incluindo tempo de acesso, posicionamento e termos mínimos de cobrança.
  lifecycle-existing: As regras de ciclo de vida se aplicam tanto a objetos existentes quanto aos recém-adicionados.
  lifecycle-policy-deny: Uma política de bucket não pode impedir exclusões ou transições executadas por uma regra do S3 Lifecycle.
  lifecycle-expiration-delay: O S3 pode remover um objeto após sua data de expiração do ciclo de vida, em vez de exatamente no horário de expiração.
  lifecycle-tag-filter: Um filtro de tag de regra do Lifecycle corresponde apenas a objetos cuja chave e valor da tag coincidam exatamente. Várias tags ficam dentro de And, e o objeto precisa ter todas elas; tags extras não impedem a correspondência.
  batch-tagging: O S3 Batch Operations aplica um conjunto de tags a todos os objetos de uma lista fornecida em um único trabalho, podendo abranger bilhões de objetos.
  transition-waterfall: O S3 Lifecycle pode mover objetos Standard para Standard-IA, Intelligent-Tiering, One Zone-IA ou classes Glacier. Standard-IA pode mover para Intelligent-Tiering, One Zone-IA ou classes Glacier. Glacier Instant Retrieval pode mover para Flexible Retrieval ou Deep Archive; One Zone-IA pode mover apenas para Flexible Retrieval ou Deep Archive. Flexible Retrieval pode mover para Deep Archive. Nenhuma classe faz transição de volta para Standard.
  transition-request-charge: Cada transição de ciclo de vida é cobrada como uma solicitação de transição por objeto, motivo pelo qual o S3 ignora por padrão a transição de objetos menores que 128 KB.
  transition-rule-duration: "Uma única regra do S3 Lifecycle deve manter um objeto em uma classe pela sua duração mínima de armazenamento antes de outra transição: 30 dias para as classes IA e 90 dias para Glacier Instant Retrieval. Regras separadas podem movê-lo antes, com cobranças pelo período restante."
  tiering-read-return: Ler um objeto na camada Infrequent Access ou Archive Instant Access do Intelligent-Tiering o retorna automaticamente para Frequent Access.
  upload-storage-class: Um upload para o S3 pode especificar sua classe de armazenamento, incluindo Standard-IA ou One Zone-IA; omitir essa escolha usa o padrão do bucket, que é Standard, salvo configuração em contrário.
cards:
  s3-021:
    q: Quais controles do S3 movem objetos antigos, excluem versões antigas e removem partes de upload abandonadas?
    a: Regras de transição e expiração do Lifecycle, ações NoncurrentVersion separadas e AbortIncompleteMultipartUpload. Configurações novas ou modificadas bloqueiam transições abaixo de 128 KB por padrão. Cobranças de duração mínima de armazenamento ainda se aplicam.
  s3-024:
    q: O S3 Lifecycle pode mover um objeto do Deep Archive de volta para o S3 Standard?
    a: Não. Restaure uma cópia temporária legível e depois copie o objeto definindo o S3 Standard como classe de armazenamento de destino.
  s3-047:
    q: Um bucket de logs do S3 com versionamento habilitado continua gerando custos de armazenamento depois que seus objetos atuais expiram. Qual regra está faltando?
    a: NoncurrentVersionExpiration. A expiração da versão atual adiciona marcadores de exclusão e mantém as versões mais antigas.
  s3-048:
    q: Uma equipe de S3 quer transições no dia zero do Standard para o Standard-IA. A antiga regra de espera de 30 dias ainda é obrigatória?
    a: Não. O S3 removeu essa espera em julho de 2026; uma regra pode usar 0 dias. O Standard-IA ainda cobra uma duração mínima de armazenamento de 30 dias.
  s3-049:
    q: Um backup do S3 pode ser recriado após a perda de uma Zona de Disponibilidade. Qual classe de acesso pouco frequente troca a resiliência entre zonas por menor custo?
    a: S3 One Zone-IA. Ela armazena dados em uma Zona de Disponibilidade; o Standard-IA armazena dados em várias zonas.
  s3-050:
    q: Um conjunto de dados do S3 tem padrões de acesso imprevisíveis. Qual classe de armazenamento move objetos elegíveis entre camadas de acesso automaticamente?
    a: S3 Intelligent-Tiering. Ele monitora o acesso e move objetos elegíveis mediante uma taxa de monitoramento e automação. Objetos menores que 128 KB permanecem em Frequent Access.
  s3-051:
    q: Uma equipe de S3 precisa que logs permaneçam imediatamente legíveis após 90 dias sem acesso no Intelligent-Tiering. Qual camada automática atende a isso e o que ela deve evitar habilitar?
    a: Archive Instant Access é automático após 90 dias sem acesso. Não confunda com a camada opcional Archive Access, que exige restauração de arquivamento.
  s3-092:
    q: Uma equipe adiciona uma regra de expiração do S3 Lifecycle a um bucket que contém logs antigos. Ela se aplica apenas aos logs novos?
    a: Não. As regras do Lifecycle se aplicam tanto aos objetos existentes quanto aos novos.
  s3-093:
    q: Uma negação em uma política de bucket do S3 pode impedir que uma regra do S3 Lifecycle exclua objetos?
    a: Não. Negações em políticas de bucket não impedem exclusões nem transições do Lifecycle.
  s3-097:
    q: O S3 Lifecycle garante que um objeto seja removido fisicamente no momento exato de sua expiração?
    a: Não. A remoção pode ocorrer após a data de expiração.
  s3-108:
    q: Uma regra do S3 Lifecycle deve expirar apenas objetos que um processo de verificação marcou com a tag status=processed. Como a regra os seleciona?
    a: Use um filtro de tag com a chave status e o valor processed. Ambos devem corresponder exatamente; outras tags no objeto não impedem a correspondência.
  s3-110:
    q: Uma equipe precisa adicionar a mesma tag a milhões de objetos existentes no S3 listados em um relatório de inventário. Qual recurso faz isso em um único trabalho gerenciado?
    a: S3 Batch Operations com uma operação replace-tags sobre a lista de objetos fornecida.
  s3-153:
    q: "Qual transição do S3 Lifecycle do Amazon S3 é suportada: One Zone-IA para Standard-IA, Intelligent-Tiering para Standard ou Standard-IA para One Zone-IA?"
    a: Standard-IA para One Zone-IA. As transições só ocorrem em direção a classes mais frias. O One Zone-IA só pode ir para Glacier Flexible Retrieval ou Deep Archive, e nenhuma classe faz transição de volta para Standard.
  s3-154:
    q: As transições do S3 Lifecycle têm algum custo por si só?
    a: Sim. Cada objeto transferido entre classes é cobrado como uma solicitação de transição, portanto mover muitos objetos minúsculos pode custar mais do que economiza. Dados enviados da internet, por outro lado, não têm cobrança de transferência.
  s3-180:
    q: Uma regra do Amazon S3 Lifecycle coloca objetos em Standard-IA no dia 0 e agenda outra transição para o dia 10. O que impede esse agendamento?
    a: Uma única regra precisa respeitar a duração mínima de armazenamento de 30 dias no Standard-IA antes de fazer uma nova transição. Regras separadas podem mover objetos antes, com cobranças pela duração restante.
  s3-181:
    q: Quais destinos do Amazon S3 Lifecycle estão disponíveis para um objeto no Glacier Instant Retrieval?
    a: S3 Glacier Flexible Retrieval ou S3 Glacier Deep Archive.
  s3-183:
    q: Um bucket do Amazon S3 armazena vários projetos, mas apenas as chaves que começam com logs/ devem expirar. Como o Lifecycle deve selecioná-las?
    a: Use um filtro de prefixo de chave para logs/. Um filtro vazio aplicaria a regra ao bucket inteiro.
  s3-184:
    q: Um GET do Amazon S3 lê um objeto do Intelligent-Tiering em Archive Instant Access. Em qual camada o objeto fica depois disso?
    a: Frequent Access. Ler um objeto em Archive Instant Access ou Infrequent Access o move de volta automaticamente.
  s3-185:
    q: Uma carga de trabalho do Amazon S3 tem padrões de acesso variáveis. A taxa de monitoramento do Intelligent-Tiering significa que ele sempre custa mais do que classes de armazenamento fixas?
    a: Não. Movimentações automáticas para camadas mais baratas podem compensar a taxa de monitoramento; compare os padrões de acesso esperados e a economia entre camadas.
  s3-186:
    q: Novos objetos do Amazon S3 serão raramente acessados desde o início. Eles precisam primeiro ser enviados ao Standard antes de usar Standard-IA ou One Zone-IA?
    a: Não. Selecione Standard-IA ou One Zone-IA durante o upload. Se nenhuma classe for especificada, o S3 usa o padrão do bucket, que é Standard, a menos que configurado de outra forma.
  s3-314:
    q: Uma aplicação do Amazon S3 não precisa mais que seus objetos do Glacier Flexible Retrieval sejam restaurados tão rapidamente. Para qual classe mais fria uma regra do Lifecycle pode transferi-los?
    a: S3 Glacier Deep Archive. O Lifecycle oferece suporte a essa transição.
  s3-315:
    q: Uma aplicação do Amazon S3 habilita as camadas opcionais de arquivamento do Intelligent-Tiering. Quais limites de inatividade ela pode configurar?
    a: De 90 a 730 dias para Archive Access, ou de 180 a 730 dias para Deep Archive Access.
---
O S3 Lifecycle aplica regras para mover objetos antigos entre classes de armazenamento ou removê-los. Uma classe de armazenamento é uma escolha de velocidade de acesso, posicionamento do armazenamento e termos de cobrança; defina-a antes de agendar transições.

### Como funciona

1. Escolha uma classe para o padrão de acesso; ela pode ser selecionada durante o upload. Sem uma escolha explícita, o S3 usa o padrão do bucket, que é Standard, salvo configuração em contrário. Standard é ideal para leituras frequentes. IA significa acesso pouco frequente: Standard-IA mantém resiliência entre zonas; One Zone-IA serve para dados que podem ser recriados após a perda de uma zona.
2. Use regras de ciclo de vida quando a idade determinar a movimentação. Selecione o bucket inteiro ou filtre por prefixo ou tags. Use Intelligent-Tiering quando padrões de acesso variáveis deverem determinar a camada de acesso; leituras das camadas Infrequent Access ou Archive Instant Access retornam objetos para Frequent Access.
3. Configure separadamente as ações para versão atual e versão não atual. Em um bucket com versionamento habilitado, a expiração da versão atual adiciona um marcador de exclusão; a expiração de versões não atuais remove versões antigas permanentemente.
4. Adicione `AbortIncompleteMultipartUpload` para uploads abandonados. Isso remove partes não concluídas após a idade configurada.
5. Respeite a duração mínima de armazenamento de cada classe antes de outra transição na mesma regra. Regras separadas podem mover objetos antes, mas ainda geram cobranças pelo período restante. Objetos no Glacier Instant Retrieval podem ir para Deep Archive ou Flexible Retrieval; Flexible Retrieval pode seguir para Deep Archive. Os destinos do Intelligent-Tiering dependem da camada de acesso. O Lifecycle não consegue mover objetos do Deep Archive de volta para Standard; restaure e copie os objetos.
6. As regras se aplicam tanto a objetos existentes quanto a novos.

| Opção | Padrão de acesso ou compromisso adequado |
|---|---|
| Standard | Acesso frequente; padrão do bucket salvo outra configuração |
| Standard-IA | Leituras pouco frequentes com dados entre zonas |
| One Zone-IA | Dados recriáveis em uma única zona |
| Intelligent-Tiering | Padrões de acesso variáveis ou desconhecidos |
| Classes Glacier | Acesso raro; restauração depende da classe |

| Camada de acesso do Intelligent-Tiering | Destinos do Lifecycle |
|---|---|
| Frequent Access ou Infrequent Access | One Zone-IA ou qualquer classe Glacier |
| Archive Instant Access | Qualquer classe Glacier |
| Archive Access | Glacier Flexible Retrieval ou Deep Archive |
| Deep Archive Access | Glacier Deep Archive |

### Dicas para a prova

- Se a questão mencionar que versões antigas permanecem após a expiração de logs do S3, pense em `NoncurrentVersionExpiration`, pois a expiração da versão atual mantém os dados mais antigos.
- Se a questão mencionar que os padrões de acesso no S3 são desconhecidos, pense em Intelligent-Tiering, pois ele monitora o acesso e altera as camadas automaticamente.
- Se a questão mencionar que logs do S3 devem ir para IA imediatamente, pense em uma regra de ciclo de vida no dia zero, pois julho de 2026 removeu a espera anterior de transição.
- Se uma política de bucket do S3 negar exclusão, avalie a configuração de ciclo de vida separadamente, pois políticas de bucket não impedem ações de ciclo de vida.
- Se a questão mencionar agir apenas em objetos do S3 marcados por outro processo, pense em um filtro de tag do Lifecycle, pois ele corresponde a uma chave e valor de tag exatos.

### Para lembrar

- Em uma única regra, aguarde 30 dias em uma classe IA ou 90 dias no Glacier Instant Retrieval antes da próxima transição. Regras separadas não evitam cobranças pela duração mínima.
- O custo do Intelligent-Tiering inclui taxas de monitoramento e a economia obtida ao mover objetos para camadas mais baratas.
- A partir de setembro de 2024, configurações novas ou modificadas bloqueiam por padrão transições abaixo de 128 KB; filtros de tamanho podem substituir isso. Configurações antigas mantêm o comportamento anterior até serem alteradas.
- Cobrança mínima: classes IA 30 dias; Glacier Instant e Flexible 90 dias; Deep Archive 180 dias. A saída antecipada ainda pode gerar cobranças.
- O Intelligent-Tiering move objetos sem acesso após 30 dias para Infrequent Access e após 90 dias para Archive Instant Access.
- Archive Access e Deep Archive Access opcionais exigem ativação, com períodos configuráveis sem acesso de 90 a 730 dias e de 180 a 730 dias, respectivamente. Objetos abaixo de 128 KB permanecem em Frequent Access. As camadas de arquivamento opcionais exigem restauração antes da leitura.
- O Lifecycle não expira versões não atuais bloqueadas nem atua em versões com replicação pendente ou com falha.
- A remoção física pode ocorrer após a expiração.

> **Pegadinha:** O mínimo de cobrança de 30 dias do IA não é uma espera de 30 dias no S3 Standard. A espera foi removida em julho de 2026.
