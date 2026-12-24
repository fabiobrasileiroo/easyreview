---
source: afe9466bc767
title: Consultas de logs no S3 e permissões
facts:
  sql: O Athena SQL consulta dados diretamente no S3 sem exigir que os usuários gerenciem servidores de consulta.
  logs: O Athena pode consultar conjuntos de dados de logs de serviços da AWS, incluindo CloudTrail, CloudFront, VPC flow logs e logs do Classic, Application e Network Load Balancer.
  catalog: O Athena usa o Glue Data Catalog para metadados de tabelas no S3, como nomes de colunas e tabelas.
  schema: As definições de tabela do Athena podem ser criadas com CREATE TABLE ou inferidas a partir de dados no S3 por um Glue crawler.
  cloudtrail: Uma tabela externa do CloudTrail define campos de log e um LOCATION no S3 apontando para os arquivos de log.
  athena-access: A execução de consultas exige permissões para as ações da API do Athena.
  source-access: A execução de consultas sobre o S3 exige acesso aos locais dos dados subjacentes no S3.
  catalog-access: A execução de consultas com recursos do catálogo do Glue exige acesso aos metadados e recursos relevantes.
  s3-output: Com um bucket de resultados pertencente ao cliente, o Athena armazena os arquivos de resultado no S3 e os usuários precisam de permissões para gravá-los e recuperá-los.
  override: Habilitar Override client-side settings faz com que as configurações de resultado do workgroup do Athena tenham precedência sobre as configurações do cliente.
  managed: Os resultados gerenciados de consulta do Athena eliminam a necessidade de fornecer um bucket de resultados no S3 pertencente ao cliente.
  managed-date: O Athena introduziu os resultados gerenciados de consulta em junho de 2025.
  managed-retention: Os resultados gerenciados de consulta do Athena permanecem disponíveis por 24 horas.
  managed-deletion: O Athena exclui automaticamente os resultados gerenciados de consulta após o período de retenção.
  managed-access: O acesso aos resultados gerenciados exige permissões de workgroup para GetQueryResults ou para a ação de streaming do mecanismo. Workgroups DuckDB usam GetQueryResultStream (Result no singular); GetQueryResultsStream (Results no plural) não é suportado lá e é usado para streaming de resultados na versão 3 do mecanismo.
  kms-source: Ler um conjunto de dados no S3 criptografado com KMS exige a permissão kms:Decrypt além do acesso ao Athena e ao S3.
  kms-output: Para resultados de consulta no S3 criptografados com KMS, os usuários do Athena precisam de kms:GenerateDataKey e kms:Decrypt.
  encryption-separate: O Athena lê dados de tabela criptografados usando suas configurações de criptografia de dados, independentemente das configurações de criptografia de resultados.
  per-query: Um limite de verificação de dados por consulta no Athena cancela uma consulta que o exceda.
  canceled-charge: Consultas canceladas no Athena são cobradas de acordo com sua tabela de preços.
  aggregate: Alertas de verificação de dados em todo o workgroup do Athena usam alarmes do CloudWatch e SNS; atingir o limite não cancela consultas automaticamente.
  s3-bypass: Um usuário com acesso S3 GetObject aos arquivos de resultado pertencentes ao cliente pode lê-los diretamente, mesmo que Athena GetQueryResults seja negado.
  federated: O Athena Federated Query usa conectores para consultar fontes relacionais, não relacionais, de objetos e personalizadas fora do S3 diretamente no local.
  new-connectors: A partir de 21 de abril de 2026, certos conectores federados recém-criados do Glue Data Catalog são registrados automaticamente e não usam uma função Lambda na conta do cliente.
  athena-connectors: Conectores federados de catálogo de dados do Athena, incluindo conectores personalizados do Query Federation SDK, exigem uma função Lambda na conta do cliente.
  lake: A federação do repositório de dados de eventos do CloudTrail Lake expõe metadados por meio do Glue e gerencia o acesso por meio do Lake Formation para que o Athena possa consultar os eventos.
  lake-date: O CloudTrail Lake foi encerrado para novos clientes a partir de 31 de maio de 2026; clientes existentes podem continuar usando-o.
  on-demand: As consultas SQL da versão 3 do mecanismo do Athena usam preços por dados verificados ou Capacity Reservations. A prévia do mecanismo DuckDB cobra pelo tempo de computação por consulta, faturado por milissegundo com mínimo de 100 milissegundos.
  schema-fields: Uma tabela externa do CloudTrail declara os nomes dos campos de log e os tipos de dados.
  s3-access-logs: O Athena pode consultar logs de acesso ao servidor do S3 por meio de uma tabela externa definida sobre o bucket de log, por exemplo, para classificar objetos por número de solicitações.
  ctas: O CREATE TABLE AS SELECT (CTAS) do Amazon Athena grava a saída da consulta como arquivos de dados em um local especificado do Amazon S3 enquanto cria uma nova tabela.
  quicksight-encrypted-data: Para um conjunto de dados do Athena usado pelo Amazon QuickSight, autorize o acesso ao bucket do S3 e conceda ao perfil do IAM do QuickSight a permissão KMS Decrypt quando os arquivos de dados usarem uma chave do KMS.
  redshift-spectrum: O Amazon Redshift Spectrum executa consultas SQL do Redshift em dados externos no S3.
  redshift-serverless-lake: O Amazon Redshift Serverless pode consultar dados em um data lake no S3 sem um cluster do Redshift provisionado.
  error-fields: O CloudTrail preenche errorCode e errorMessage apenas quando a solicitação retorna um erro, e alguns serviços colocam o erro em responseElements.
  workgroup-iam: Um workgroup do Athena é um recurso com um ARN, portanto, uma política do IAM pode limitar os usuários a executarem consultas nos workgroups escolhidos.
  no-transactions: O Athena SQL não suporta as instruções START TRANSACTION, COMMIT e ROLLBACK.
  interactive-service: O Athena é um serviço de consulta interativo que usa SQL padrão para analisar dados diretamente no Amazon S3.
cards:
  athena-027:
    q: Um operador precisa de análise SQL de VPC Flow Logs armazenados no Amazon S3 sem gerenciar servidores de consulta ou um data warehouse. Qual serviço da AWS o operador deve usar?
    a: Use o Amazon Athena para consultar o conjunto de dados de VPC Flow Logs no S3.
  athena-001:
    q: Uma equipe precisa de análise SQL de logs de trilha do CloudTrail armazenados no S3. Como ela pode usar o Athena?
    a: Defina uma tabela externa com os campos do CloudTrail e o local dos logs no S3 e, em seguida, execute consultas SQL. Clientes existentes do CloudTrail Lake também podem federar um armazenamento de dados de eventos por meio do Glue e do Lake Formation.
  athena-002:
    q: Uma equipe precisa de consultas SQL ad hoc em logs do ALB, do CloudTrail ou VPC Flow Logs no S3 sem gerenciar servidores. Qual serviço se aplica?
    a: Athena SQL, com definições de tabela de logs no Glue Data Catalog. A versão 3 do mecanismo oferece definição de preço por dados verificados ou Capacity Reservations; a prévia do DuckDB cobra pelo tempo de computação.
  athena-004:
    q: Um usuário do Athena consegue iniciar consultas, mas não consegue ler logs do S3 nem gravar resultados de consulta no S3. Quais permissões a equipe deve revisar?
    a: Revise o acesso ao S3 de origem, as permissões de gravação e leitura do bucket de resultados, o acesso ao catálogo do Glue e as permissões relevantes do KMS. A permissão da API do Athena por si só não concede acesso aos dados.
  athena-005:
    q: Uma equipe de segurança precisa de análise SQL de logs do CloudTrail armazenados no Amazon S3 sem gerenciar servidores de consulta. Qual serviço se aplica?
    a: Use o Amazon Athena para consultar os logs diretamente no S3.
  athena-006:
    q: Como uma equipe pode preparar logs do CloudTrail no Amazon S3 para análise com o Amazon Athena?
    a: Crie uma tabela externa com os campos de log e um LOCATION do S3 apontando para os arquivos de log.
  athena-007:
    q: Uma equipe quer classificar objetos do S3 por contagem de solicitações usando logs de acesso ao servidor. Como o Amazon Athena pode ajudar?
    a: Crie uma tabela externa sobre o bucket de logs e consulte os logs com o Athena.
  athena-008:
    q: Uma equipe nega GetQueryResults do Athena, mas os usuários ainda conseguem recuperar arquivos do bucket de resultados do S3. Por quê?
    a: O acesso S3 GetObject deles ainda permite a recuperação direta dos arquivos. Restrinja o local de resultados do S3, além do acesso à API do Athena.
  athena-009:
    q: Um usuário do Athena consegue chamar a API de consulta, mas não consegue analisar logs criptografados no Amazon S3. Qual acesso a equipe deve verificar?
    a: Verifique o acesso aos dados do S3 e aos recursos relevantes do catálogo do Glue, além de kms:Decrypt para o conjunto de dados criptografado.
  athena-010:
    q: Uma consulta do Athena lê dados criptografados com uma chave do KMS e grava resultados criptografados com outra. Quais chaves devem ser autorizadas?
    a: Autorize o acesso Decrypt à chave dos dados e os acessos necessários GenerateDataKey e Decrypt para a chave dos resultados. As configurações de criptografia dos dados e da saída são separadas.
  athena-018:
    q: Uma equipe quer a forma mais barata de descobrir quais objetos do S3 recebem mais solicitações, usando os logs de acesso ao servidor do bucket. O que se aplica?
    a: Athena com uma tabela externa sobre o bucket de logs de acesso e, em seguida, uma consulta SQL que conta as solicitações por chave de objeto.
  athena-025:
    q: Uma equipe de segurança usa CREATE TABLE AS SELECT do Amazon Athena para preparar um conjunto de dados de logs derivado. Essa operação cria apenas metadados?
    a: Não. O CTAS cria uma tabela e grava a saída da consulta como arquivos de dados no local do S3 especificado.
  athena-026:
    q: O Amazon QuickSight não consegue ler um conjunto de dados do Amazon Athena criptografado com KMS no S3. Qual acesso a equipe deve verificar?
    a: O acesso ao bucket do S3 e a permissão KMS Decrypt para o perfil do IAM do QuickSight. Os arquivos criptografados exigem autorização da chave, além do acesso aos dados.
  athena-028:
    q: O Amazon Redshift Serverless pode consultar um data lake no Amazon S3 sem um cluster provisionado?
    a: Sim. O Redshift Serverless pode consultar dados de um data lake no S3 sem um cluster provisionado.
  athena-029:
    q: Um desenvolvedor precisa investigar solicitações registradas em logs do Classic Load Balancer e do Network Load Balancer armazenados no Amazon S3. Qual recurso do Amazon Athena se aplica?
    a: Consultar os conjuntos de dados de logs do balanceador de carga com o Athena. A AWS documenta consultas tanto para logs do Classic Load Balancer quanto para logs do Network Load Balancer.
  athena-101:
    q: Uma consulta do Amazon Athena deve listar apenas as chamadas de API com falha em uma tabela de logs do CloudTrail. Qual filtro se aplica?
    a: Linhas em que `errorCode` não é nulo. O campo é preenchido apenas quando a solicitação retornou um erro.
  athena-102:
    q: Duas equipes usam o Amazon Athena em uma conta, e cada uma deve executar consultas apenas com suas próprias configurações e local de resultados. O que impõe isso?
    a: Um workgroup para cada equipe, além de políticas do IAM que permitem ações de consulta apenas no ARN do workgroup da equipe.
  athena-103:
    q: O SQL do Amazon Athena oferece suporte a transações com `COMMIT` e `ROLLBACK`?
    a: |-
      Não. O Athena analisa dados no Amazon S3 e não possui essas instruções.
      Use um banco de dados relacional, como o Amazon Aurora, para transações.
diagrams:
  athena-s3-query-results:
    title: Consulta de logs no S3 com um bucket de resultados do cliente
    nodes:
      logs:
        label: Objetos de log no S3
        sub: permissões de leitura da origem
      athena:
        sub: definição de tabela no catálogo
      results:
        label: Resultados de consulta no S3
        sub: permissões de gravação de resultados
    steps:
      - O Athena lê objetos de log usando a definição de tabela do catálogo.
      - O Athena grava a saída no local de resultados do S3 configurado pelo cliente.
---
O Athena executa SQL, a linguagem usada para selecionar e agregar dados em tabelas, diretamente sobre logs armazenados no S3. Ele é serverless: você não gerencia os servidores de consulta. Uma tabela fornece o esquema, ou seja, nomes e tipos de campos, enquanto os objetos de log permanecem no S3.

### Como funciona

1. Armazene logs suportados no S3. A documentação do Athena cobre CloudTrail, CloudFront, VPC flow logs e logs do Classic, Application e Network Load Balancer.
2. Defina uma tabela no Glue Data Catalog, o repositório de metadados para definições de tabela. Crie-a com SQL ou use um Glue crawler, que infere o esquema a partir dos dados. Para o CloudTrail, aponte o `LOCATION` da tabela externa para os arquivos de log.
3. Autorize chamadas de API do Athena, os dados de origem e os recursos do catálogo. Políticas do Identity and Access Management (IAM) governam essas permissões. Se chaves do KMS, o serviço de chaves de criptografia da AWS, protegerem os dados, autorize as chaves também.
4. Ao preparar um conjunto de dados derivado com CREATE TABLE AS SELECT (CTAS), considere os arquivos de dados de saída da consulta gravados no S3, bem como a nova tabela. Para um conjunto de dados do QuickSight, autorize o bucket do S3 correspondente e conceda ao perfil do IAM do QuickSight a permissão KMS Decrypt para arquivos criptografados.
5. Selecione o armazenamento de resultados por meio de um workgroup, o limite de configuração e acesso da consulta. Use um local de resultados do S3 pertencente ao cliente ou resultados gerenciados pelo Athena.
6. Execute SQL e escolha o modelo de preços do mecanismo. A versão 3 do mecanismo oferece preços por dados verificados ou Capacity Reservations. A prévia do DuckDB cobra pelo tempo de computação por consulta, faturado por milissegundo com mínimo de 100 milissegundos.

| Limite de acesso | O que autorizar |
|---|---|
| Athena | Ações de consulta e acesso ao workgroup |
| Objetos de origem no S3 | Acesso de leitura aos dados de log |
| Glue Data Catalog | Acesso aos metadados de banco e tabela |
| Bucket de resultados do cliente | Acesso de gravação e leitura aos arquivos de resultado |
| Dados e resultados do S3 com KMS | Decrypt para dados; GenerateDataKey e Decrypt para resultados |

A configuração `Override client-side settings` do workgroup impõe sua configuração de resultados. Um limite de verificação por consulta cancela uma consulta que exceda o limite, a qual ainda gera cobranças. Um alerta de verificação em todo o workgroup usa CloudWatch e SNS sem cancelar consultas automaticamente.

Os resultados gerenciados de consulta ficaram disponíveis em junho de 2025. Essa opção dispensa um bucket de resultados do cliente e exclui os resultados após 24 horas. Autorize `GetQueryResults` no workgroup para recuperação paginada. Para streaming, a versão 3 do mecanismo usa `GetQueryResultsStream` (Results no plural); workgroups DuckDB usam `GetQueryResultStream` (Result no singular) e não suportam a ação no plural.

Consultas federadas usam conectores para ler fontes suportadas fora do S3 diretamente no local. A partir de 21 de abril de 2026, certos conectores recém-criados do Glue Data Catalog não usam função Lambda na sua conta. Conectores de catálogo de dados do Athena, incluindo conectores personalizados, ainda exigem uma função Lambda. Para clientes existentes do CloudTrail Lake, a federação do repositório de dados de eventos usa metadados do Glue e controle de acesso do Lake Formation. O CloudTrail Lake foi encerrado para novos clientes em 31 de maio de 2026.

### Dicas para a prova

- Se a questão mencionar consultar um data lake no S3 com o Amazon Redshift sem provisionar um cluster, pense em Redshift Serverless, pois ele fornece capacidade de warehouse serverless.
- Se a questão mencionar consultar dados no S3 a partir do Amazon Redshift, pense em Redshift Spectrum, pois o SQL do Redshift pode consultar tabelas externas.
- Se a questão mencionar SQL ocasional sobre logs de serviço no S3 sem servidores, pense em Athena, pois ele consulta esses objetos por meio de definições de tabela.
- Se a questão mencionar acesso negado apesar de ter permissões do Athena, pense em permissões nos dados de origem, no catálogo, nos resultados e no KMS, pois a permissão de consulta sozinha não concede esses outros acessos.
- Se a questão mencionar consultar bancos de dados suportados fora do S3 diretamente no local, pense em Federated Query, pois seus conectores acessam fontes externas.
- Se a questão mencionar cancelar uma consulta que verifica dados em excesso, pense no limite por consulta, pois alertas agregados de workgroup apenas notificam.
- Se a questão mencionar encontrar chamadas de API com falha ou negadas em logs do CloudTrail com o Athena, pense em filtrar por `errorCode`, pois ele fica vazio para chamadas bem-sucedidas.

### Para lembrar

- CTAS cria uma nova tabela e grava arquivos de dados no S3.
- Dados de origem criptografados com KMS exigem `kms:Decrypt`.
- Resultados no S3 criptografados com KMS exigem `kms:GenerateDataKey` e `kms:Decrypt`.
- Resultados gerenciados expiram após 24 horas.
- O SQL da prévia do DuckDB é cobrado por tempo de computação; a versão 3 do mecanismo oferece preços por dados verificados ou Capacity Reservations.
- O streaming do DuckDB usa `GetQueryResultStream` (Result no singular), não `GetQueryResultsStream`.
- As configurações de resultado do workgroup substituem as do cliente apenas quando `Override client-side settings` está habilitado.
- O Athena não suporta `START TRANSACTION`, `COMMIT` ou `ROLLBACK`.

> **Pegadinha:** Negar `GetQueryResults` não bloqueia o acesso direto aos arquivos de resultado no S3 pertencentes ao cliente. Um usuário com `GetObject` no S3 ainda pode ler esses arquivos.
