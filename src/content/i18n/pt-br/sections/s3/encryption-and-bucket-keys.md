---
source: f0815c7ab76a
title: Criptografia e Bucket Keys
facts:
  encryption-at-rest: A criptografia no lado do servidor protege os dados de objetos armazenados em disco; o S3 criptografa os uploads e descriptografa as leituras autorizadas.
  sse-base: Desde janeiro de 2023, todos os novos uploads no S3 recebem criptografia no lado do servidor.
  sse-base-default: SSE-S3 é o padrão base quando nenhuma outra criptografia é selecionada.
  sse-base-cost: A criptografia padrão SSE-S3 não adiciona nenhuma cobrança de criptografia.
  sse-aes: SSE-S3 usa AES-256 com chaves de criptografia gerenciadas pelo S3.
  sse-mandatory: A criptografia base para novos uploads não pode ser desabilitada.
  sse-existing: A criptografia automática de novos uploads não criptografa objetos não criptografados armazenados anteriormente.
  kms-control: As chaves KMS gerenciadas pelo cliente permitem controlar acesso, rotação, desabilitação e auditoria das chaves.
  kms-cross-account: O compartilhamento entre contas de objetos SSE-KMS exige uma chave gerenciada pelo cliente em vez da chave S3 gerenciada pela AWS.
  kms-upload-policy: Uma política de bucket pode negar PutObject quando s3:x-amz-server-side-encryption não for aws:kms.
  kms-specific-key: Uma política de bucket pode exigir uma chave KMS específica com s3:x-amz-server-side-encryption-aws-kms-key-id.
  kms-default-override: As configurações de criptografia da solicitação de upload podem substituir a configuração de criptografia padrão do bucket.
  bucket-key-cost: Bucket Keys usam chaves de curta duração no nível do bucket para reduzir as chamadas SSE-KMS ao KMS.
  bucket-key-cost-saving: Bucket Keys podem reduzir os custos de solicitação ao KMS em até 99%.
  bucket-key-existing: Ativar Bucket Keys em um bucket não altera os objetos existentes. Para objetos SSE-KMS elegíveis, UpdateObjectEncryption habilita uma Bucket Key sem copiar os dados do objeto.
  bucket-key-context: Bucket Keys usam o ARN do bucket como contexto de criptografia, portanto políticas que esperam um ARN de objeto precisam ser atualizadas.
  bucket-key-dsse: Bucket Keys não oferecem suporte a DSSE-KMS.
  ssec-keys: SSE-C exige a chave do chamador para uploads e leituras; o S3 não a armazena. Desde abril de 2026, novos buckets de uso geral normalmente bloqueiam SSE-C, assim como buckets existentes em contas sem objetos SSE-C. Habilite SSE-C explicitamente quando o bucket o bloquear.
  ssec-loss: Perder uma chave SSE-C significa perder o acesso ao objeto correspondente.
  ssec-https: Solicitações SSE-C exigem HTTPS.
  arn-definition: Um Amazon Resource Name (ARN) identifica exclusivamente um recurso da AWS.
  context-definition: Um contexto de criptografia fornece informações adicionais de identificação ao KMS e pode ser usado em políticas de acesso às chaves.
  kms-quota: Cada upload ou download de um objeto SSE-KMS chama o KMS e conta para a cota de solicitações do KMS da Região, portanto tráfego intenso pode sofrer limitação (throttling); SSE-S3 não faz chamadas ao KMS.
  sse-s3-unique-key: SSE-S3 criptografa cada objeto com sua própria chave exclusiva e criptografa essa chave com uma chave raiz que o S3 rotaciona regularmente.
  client-side: A criptografia no lado do cliente criptografa os dados antes do envio ao S3, por exemplo com o Amazon S3 Encryption Client, de modo que o S3 armazena apenas texto cifrado e nunca vê as chaves.
  sse-kms-permissions: "SSE-KMS adiciona autorização do KMS às permissões do S3: uploads exigem kms:GenerateDataKey e downloads exigem kms:Decrypt na chave."
  kms-same-region: SSE-KMS exige uma chave KMS de criptografia simétrica na mesma Região da AWS do bucket S3.
  bucket-key-audit: S3 Bucket Keys reduzem o número de registros do KMS no CloudTrail para objetos SSE-KMS porque o S3 reutiliza material de chave temporário em vez de contatar o KMS a cada solicitação.
  aws-managed-s3-key: Quando SSE-KMS precisa de uma chave gerenciada pela AWS e nenhuma existe, o S3 cria aws/s3 na conta que faz o upload no primeiro upload de objeto SSE-KMS.
  default-encryption-existing: Definir a criptografia padrão do bucket mantém inalterada a criptografia dos objetos já armazenados no bucket.
  sse-s3-header: Um upload no S3 pode solicitar explicitamente SSE-S3 com o cabeçalho x-amz-server-side-encryption definido como AES256.
  sse-c-headers: SSE-C usa os cabeçalhos de solicitação de algoritmo do cliente, chave do cliente e MD5 da chave do cliente.
  explicit-sse-s3-policy: Uma política de bucket S3 pode exigir um cabeçalho de solicitação SSE-S3 explícito, rejeitando uploads que o omitam mesmo quando a criptografia padrão do bucket estiver habilitada.
  aws-managed-key-rotation: O AWS KMS rotaciona automaticamente o material das chaves gerenciadas pela AWS todos os anos.
  batch-encryption-role: Um job do S3 Batch Operations usa um perfil do IAM para sua operação, leituras do manifesto e gravações do relatório de conclusão solicitado; processar objetos criptografados com KMS também exige acesso às respectivas chaves KMS.
  ssec-regional-exceptions: O bloqueio padrão de SSE-C de abril de 2026 para buckets de uso geral recém-criados exclui Oriente Médio (Bahrein) e Oriente Médio (Emirados Árabes Unidos).
  specific-key-policy: Uma política de bucket S3 pode exigir uma chave KMS específica para gravações de objetos enquanto permite que a criptografia padrão do bucket a forneça.
  tls-in-transit: HTTPS criptografa com TLS os dados em trânsito entre um cliente S3 e o S3; HTTP envia esses dados sem criptografia de transporte.
  kms-object-data-keys: SSE-KMS usa chaves de dados para criptografar dados de objetos; mesmo com S3 Bucket Keys, os objetos recebem chaves de dados exclusivas derivadas de uma chave temporária no nível do bucket.
  kms-transport-signing: Solicitações GET e PUT do SSE-KMS exigem TLS ou SSL e credenciais assinadas.
  kms-multipart-permissions: O upload multipart com SSE-KMS exige as permissões kms:GenerateDataKey e kms:Decrypt na chave KMS.
  kms-header-managed: Um upload no S3 que especifica aws:kms sem um ID de chave KMS usa a chave aws/s3 gerenciada pela AWS.
  ssec-validation-hmac: O S3 retém um HMAC com salt de uma chave SSE-C para validar solicitações; ele não consegue recuperar a chave nem descriptografar o objeto.
  kms-imported-material: Um cliente pode importar material de chave para uma chave KMS e permitir que o AWS KMS use uma cópia desse material.
  dsse-two-layers: DSSE-KMS criptografa um objeto duas vezes no lado do servidor com AES-256, para padrões de conformidade que exigem criptografia em várias camadas, enquanto SSE-KMS criptografa uma vez; DSSE-KMS custa mais.
  client-wrapping-key: "O Amazon S3 Encryption Client protege suas chaves de dados com uma chave de encapsulamento: uma chave do AWS KMS ou uma chave bruta AES-GCM ou RSA mantida pela aplicação. Nem todas as versões de linguagem oferecem suporte a chaves brutas."
cards:
  s3-014:
    q: Qual criptografia o S3 aplica a um novo upload sem configurações de criptografia?
    a: SSE-S3 usando AES-256 e chaves gerenciadas pelo S3. É aplicada a novos uploads desde janeiro de 2023 sem custo adicional e não pode ser desativada. Ela não criptografa retroativamente objetos mais antigos.
  s3-015:
    q: Um bucket do Amazon S3 usa SSE-KMS. O que as Bucket Keys alteram e como objetos existentes elegíveis podem usá-las?
    a: As Bucket Keys reduzem as chamadas ao KMS, com economia de até 99% nos custos de solicitação. O UpdateObjectEncryption pode ativá-las em objetos SSE-KMS existentes elegíveis sem copiá-los. O contexto passa a ser o ARN do bucket; DSSE-KMS não é suportado.
  s3-016:
    q: Um bucket do S3 deve rejeitar uploads que não solicitem explicitamente SSE-KMS. O que impõe isso?
    a: Uma negação na política de bucket para PutObject quando s3:x-amz-server-side-encryption não for aws:kms. A criptografia padrão sozinha pode ser substituída. Um requisito estrito de cabeçalho também rejeita uploads que omitam o cabeçalho.
  s3-059:
    q: Uma equipe de S3 quer que outra conta leia objetos SSE-KMS. A chave do S3 gerenciada pela AWS é suficiente?
    a: Não. Use uma chave do KMS gerenciada pelo cliente com acesso configurado para a outra conta.
  s3-060:
    q: O que um chamador deve manter para ler um objeto do S3 criptografado com SSE-C?
    a: A chave de criptografia original e o mapeamento para seu objeto ou versão. Forneça a chave via HTTPS na recuperação; o S3 não a armazena e perdê-la resulta na perda de acesso.
  s3-131:
    q: Solicitações ao S3 em um bucket SSE-KMS começam a falhar com throttling em altas taxas de solicitação. Por quê?
    a: Cada solicitação de objeto SSE-KMS chama o KMS e conta para a cota de solicitações do KMS. S3 Bucket Keys ou SSE-S3 reduzem essas chamadas.
  s3-151:
    q: Os dados devem ser criptografados com um algoritmo e chaves específicos da empresa antes de a AWS recebê-los. Qual opção de criptografia do S3 se encaixa?
    a: Criptografia no lado do cliente. O cliente criptografa os dados antes do upload, portanto o S3 armazena apenas texto cifrado. SSE-S3, SSE-KMS e SSE-C criptografam no lado do S3 com AES-256.
  s3-167:
    q: Administradores de S3 devem gerenciar um bucket de objetos SSE-KMS sem conseguir ler os dados. Como?
    a: Conceda permissões do S3, mas sem kms:Decrypt na chave do KMS. A leitura de um objeto SSE-KMS exige tanto acesso ao S3 quanto kms:Decrypt.
  s3-174:
    q: Um bucket em eu-west-1 deve usar SSE-KMS com uma chave gerenciada pelo cliente localizada em us-east-1. Isso funcionará?
    a: Não. A chave do KMS deve estar na **mesma Região que o bucket**. Use uma chave do KMS em eu-west-1.
  s3-175:
    q: Uma auditoria do Amazon S3 observa menos registros do AWS KMS no CloudTrail após a ativação das Bucket Keys para SSE-KMS. O que explica a mudança?
    a: As Bucket Keys reduzem as chamadas ao KMS, portanto menos eventos correspondentes do KMS aparecem no CloudTrail.
  s3-177:
    q: Uma aplicação do Amazon S3 precisa de SSE-KMS dentro de uma única conta sem criar uma chave gerenciada pelo cliente. Qual chave ela pode usar?
    a: A chave do KMS gerenciada pela AWS aws/s3. O S3 a cria na conta que faz o upload no primeiro upload SSE-KMS, se necessário.
  s3-178:
    q: Um bucket do Amazon S3 altera sua criptografia padrão para SSE-KMS. Isso altera os objetos já armazenados nele?
    a: Não. Objetos existentes mantêm suas configurações de criptografia; alterar o padrão não os atualiza.
  s3-226:
    q: Qual valor de cabeçalho de solicitação seleciona explicitamente SSE-S3 para um upload do Amazon S3?
    a: Defina x-amz-server-side-encryption como AES256.
  s3-227:
    q: Quais cabeçalhos de solicitação identificam uma chave SSE-C em uma solicitação do Amazon S3?
    a: Os cabeçalhos de algoritmo do cliente, chave do cliente e MD5 da chave do cliente.
  s3-228:
    q: Por que um upload do Amazon S3 pode falhar quando a criptografia padrão SSE-S3 está ativada?
    a: Uma política de bucket pode exigir um cabeçalho SSE-S3 explícito e negar solicitações que o omitam.
  s3-229:
    q: Com que frequência o AWS KMS rotaciona o material de chave gerenciada pela AWS usado com o Amazon S3?
    a: Todos os anos. O S3 descreve a rotação de sua chave raiz do SSE-S3 como regular.
  s3-259:
    q: Um novo bucket de uso geral do Amazon S3 rejeita uploads SSE-C mesmo quando o cliente fornece sua chave. Qual padrão o arquiteto deve verificar?
    a: O bloqueio de SSE-C do bucket. Desde abril de 2026, novos buckets bloqueiam SSE-C por padrão fora de Middle East (Bahrain) e Middle East (UAE); ative-o explicitamente quando necessário.
  s3-260:
    q: Um job de criptografia do Amazon S3 Batch Operations consegue ler seu manifesto, mas falha em objetos criptografados com KMS. Quais permissões devem ser revisadas?
    a: As permissões de objeto do perfil do IAM do job do Batch Operations e o acesso à chave do KMS. O acesso ao manifesto por si só não autoriza as operações de objeto do job.
  s3-282:
    q: Uploads do S3 devem usar uma única chave do KMS aprovada, incluindo uploads que herdam as configurações de criptografia do bucket. Quais configurações o operador deve alinhar?
    a: Configure a chave aprovada como o padrão do bucket e exija essa chave na política de bucket. Configurações de criptografia da solicitação podem substituir o padrão, portanto o padrão sozinho não impõe a chave.
  s3-306:
    q: Uma aplicação do Amazon S3 criptografa objetos armazenados com SSE-KMS. Como ela deve proteger os dados do objeto enquanto os envia ao S3?
    a: Use HTTPS com TLS. A criptografia no lado do servidor protege os dados armazenados; HTTPS criptografa a conexão.
  s3-307:
    q: Um bucket do Amazon S3 usa S3 Bucket Keys para SSE-KMS. Todos os objetos passam então a compartilhar uma única chave de dados de objeto?
    a: Não. Os objetos ainda recebem chaves de dados exclusivas; uma chave temporária no nível do bucket reduz as chamadas ao KMS.
  s3-310:
    q: Uma aplicação do Amazon S3 consegue ler um objeto criptografado com SSE-S3, mas não consegue ler um objeto SSE-KMS apesar de ter acesso de leitura no S3. Qual permissão extra ela deve verificar?
    a: kms:Decrypt na chave do KMS. O SSE-KMS adiciona autorização do KMS às permissões do S3.
  s3-311:
    q: Um upload do Amazon S3 solicita SSE-KMS sem uma chave gerenciada pelo cliente, e a conta que faz o upload não tem uma chave aws/s3. O que acontece?
    a: O S3 cria a chave aws/s3 gerenciada pela AWS no primeiro upload desse tipo e a utiliza.
  s3-312:
    q: Uma aplicação do Amazon S3 seleciona uma chave assimétrica do KMS na Região do bucket para SSE-KMS. Isso é suportado?
    a: Não. O SSE-KMS exige uma chave do KMS de criptografia simétrica na mesma Região que o bucket.
  s3-326:
    q: Qual transporte e autorização uma solicitação de objeto SSE-KMS do S3 precisa?
    a: Use TLS e credenciais assinadas, com as permissões necessárias do S3 e do KMS.
  s3-327:
    q: Quais permissões do KMS um upload multipart SSE-KMS do S3 precisa?
    a: kms:GenerateDataKey e kms:Decrypt na chave.
  s3-328:
    q: Qual chave protege um upload do S3 que especifica aws:kms sem um ID de chave?
    a: A chave do KMS aws/s3 gerenciada pela AWS.
  s3-329:
    q: O S3 pode recuperar uma chave SSE-C perdida a partir do seu valor de validação armazenado?
    a: Não. O HMAC com salt não pode recuperar a chave nem descriptografar o objeto.
  s3-330:
    q: O S3 SSE-KMS pode usar material de chave fornecido pelo cliente?
    a: Sim. Importe o material para uma chave do KMS gerenciada pelo cliente; o KMS usa uma cópia.
  s3-399:
    q: Uma norma exige duas camadas de criptografia para objetos em repouso no Amazon S3, com chaves no AWS KMS. Qual opção no lado do servidor se encaixa?
    a: DSSE-KMS. O SSE-KMS aplica uma única camada. O DSSE-KMS custa mais e não pode usar S3 Bucket Keys.
  s3-429:
    q: Com o Amazon S3 Encryption Client, qual tipo de chave de encapsulamento mantém a chave principal fora da AWS?
    a: Uma chave AES-GCM ou RSA bruta mantida pela aplicação.
---
A criptografia no lado do servidor do S3 protege os dados de objetos em repouso, ou seja, enquanto armazenados em disco. O S3 criptografa os dados durante o armazenamento e os descriptografa para leituras autorizadas; a opção de criptografia determina quem controla as chaves.

### Como funciona

1. Escolha chaves gerenciadas pelo S3 para o comportamento base de criptografia ou chaves do AWS Key Management Service (KMS) para controle de acesso às chaves e auditoria. A criptografia automática de novos uploads não criptografa objetos não criptografados armazenados anteriormente.
2. Use uma chave KMS gerenciada pelo cliente ao compartilhar objetos SSE-KMS entre contas. A chave S3 gerenciada pela AWS não pode fornecer esse compartilhamento entre contas.
3. Defina a criptografia padrão do bucket para uploads sem configurações explícitas de criptografia. Imponha requisitos estritos com um deny na política de bucket, pois as configurações da solicitação podem substituir o padrão.
4. Habilite Bucket Keys para economizar nas solicitações ao SSE-KMS. Objetos SSE-KMS existentes elegíveis podem usar `UpdateObjectEncryption` para habilitar Bucket Keys sem cópia de dados. Menos chamadas ao KMS também significam menos eventos do KMS no CloudTrail.
5. Se SSE-C for obrigatório, verifique o bloqueio de SSE-C do bucket e habilite-o explicitamente quando necessário. Desde abril de 2026, novos buckets de uso geral bloqueiam SSE-C por padrão fora do Oriente Médio (Bahrein) e Oriente Médio (Emirados Árabes Unidos); buckets existentes em contas sem objetos SSE-C também foram bloqueados. Forneça a chave via HTTPS e retenha-a por conta própria.
6. Use HTTPS para criptografia em trânsito com TLS. A criptografia no lado do servidor protege os dados de objetos armazenados.
7. Para tarefas de criptografia no Batch Operations, autorize o perfil do job para a operação de objetos, o manifesto, o relatório de conclusão opcional e as chaves KMS necessárias.

| Opção | Controle de chave |
|---|---|
| SSE-S3 | O S3 gerencia as chaves |
| SSE-KMS | O KMS gerencia as chaves com políticas de chave e auditoria |
| SSE-C | O chamador fornece e retém a chave |

### Dicas para a prova

- Se a questão mencionar que uma solicitação SSE-KMS não tem permissões, pense em autorização do S3 e do KMS, pois um cabeçalho de criptografia não concede acesso. Use TLS e credenciais assinadas.
- Se a questão mencionar que um upload multipart com SSE-KMS falha no acesso à chave, pense em kms:GenerateDataKey e kms:Decrypt, pois uploads multipart precisam de ambas.
- Se a questão mencionar que um upload especifica aws:kms sem um ID de chave, pense na chave aws/s3 gerenciada pela AWS.
- Se a questão mencionar recuperação de chave SSE-C, pense que o HMAC com salt retido não consegue recuperar a chave nem descriptografar o objeto.
- Se a questão mencionar usar material de chave fornecido com SSE-KMS, pense em uma chave KMS importada gerenciada pelo cliente, pois o KMS usa uma cópia desse material.
- Se a questão mencionar impor uma chave KMS específica sem exigir cabeçalhos de upload, pense em um padrão de bucket correspondente e uma política específica para a chave, pois uma política pode permitir que o padrão forneça a chave.
- Se a questão perguntar sobre rotação de chaves KMS gerenciadas pela AWS, pense em rotação anual, pois o KMS rotaciona o material dessas chaves todos os anos.
- Se a questão mencionar que uploads falham apesar da criptografia padrão SSE-S3, pense em uma política exigindo o cabeçalho explícito, pois uma solicitação sem ele é negada.
- Se a questão mencionar que uma solicitação S3 fornece sua própria chave de criptografia, pense nos cabeçalhos SSE-C de algoritmo do cliente, chave e MD5 da chave.
- Se a questão mencionar solicitar explicitamente SSE-S3 no upload, pense no cabeçalho de criptografia com AES256, pois esse valor seleciona SSE-S3.
- Se a questão mencionar criptografar dados antes de enviá-los ao S3, pense em criptografia no lado do cliente, pois o S3 recebe texto cifrado.
- Se a questão mencionar que os custos de solicitação ao KMS do S3 estão altos, pense em Bucket Keys, pois uma chave de curta duração no nível do bucket reduz chamadas ao KMS.
- Se a questão mencionar que uploads no S3 devem solicitar explicitamente criptografia KMS, pense em um deny na política de bucket para um cabeçalho de criptografia ausente ou diferente, pois um padrão pode ser substituído.
- Se a questão mencionar que objetos criptografados no S3 devem ser compartilhados entre contas, pense em uma chave KMS gerenciada pelo cliente, pois a chave S3 gerenciada pela AWS não suporta esse compartilhamento.
- Se a questão mencionar criptografia multicamada ou de camada dupla no lado do S3, pense em DSSE-KMS, pois as outras opções no lado do servidor não adicionam uma segunda camada.

### Para lembrar

- SSE-C precisa tanto de um bucket que o permita quanto da chave fornecida pelo chamador; o S3 não retém essa chave.
- Alterar a criptografia padrão do bucket mantém inalterados os objetos existentes.
- SSE-KMS exige uma chave KMS de criptografia simétrica na Região do bucket. Downloads exigem `kms:Decrypt`, além de acesso de leitura no S3.
- SSE-KMS pode usar a chave `aws/s3` gerenciada pela AWS, que o S3 cria no primeiro uso se necessário; o compartilhamento entre contas exige uma chave gerenciada pelo cliente.
- Novos uploads têm criptografia base SSE-S3 usando AES-256 desde janeiro de 2023; ela não pode ser desabilitada e não adiciona cobrança de criptografia.
- Bucket Keys podem reduzir os custos de solicitação ao KMS em até 99%; cada carga de trabalho pode observar economias diferentes.
- Bucket Keys não oferecem suporte a DSSE-KMS.

> **Pegadinha:** O SSE-KMS padrão não exige que todo chamador envie um cabeçalho KMS. Uma política que exija esse cabeçalho também rejeita um upload que, de outra forma, herdaria o padrão.
