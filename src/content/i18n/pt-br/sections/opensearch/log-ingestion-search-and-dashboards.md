---
source: a173e769e218
title: Ingestão de logs, pesquisa e painéis
facts:
  search-purpose: O OpenSearch Service gerencia clusters do OpenSearch para pesquisa e análise, incluindo análise de logs e monitoramento de aplicações.
  search-domain: Um domínio do OpenSearch Service é um cluster com configurações, tipos de instância, contagens de instâncias e armazenamento especificados.
  search-dashboards: O OpenSearch Dashboards visualiza dados no OpenSearch Service.
  search-index: Um índice do OpenSearch é comparável a uma tabela de banco de dados, com documentos como linhas e campos como colunas.
  search-subscription: Um filtro de assinatura do CloudWatch Logs pode enviar eventos de log correspondentes para um domínio do OpenSearch Service quase em tempo real.
  search-standard: As assinaturas do CloudWatch Logs oferecem suporte apenas a grupos de logs da classe Standard.
  search-role: A configuração de assinatura do OpenSearch no console do CloudWatch exige um perfil de execução do Lambda com acesso ao domínio; um domínio em VPC também exige a política AWSLambdaVPCAccessExecutionRole.
  search-network: Um domínio do OpenSearch Service pode usar acesso público ou por VPC, mas seu tipo de acesso não pode ser alterado após a criação.
  search-vpc: Uma VPC é uma rede virtual logicamente isolada na qual os recursos da AWS podem ser executados.
  search-cloudwatch-firehose: O Firehose não oferece suporte à entrega de CloudWatch Logs para um destino do OpenSearch Service porque o CloudWatch combina vários eventos de log em um único registro do Firehose.
  search-athena: O Athena executa consultas SQL interativas diretamente em dados armazenados no S3.
  serverless: As coleções do OpenSearch Serverless escalam computação automaticamente, são adequadas para cargas de trabalho infrequentes ou imprevisíveis e são sempre criptografadas.
  ddb-ingestion: Um pipeline do OpenSearch Ingestion pode transmitir alterações de tabelas do DynamoDB para o OpenSearch, com ou sem um snapshot completo inicial, para adicionar pesquisa sobre dados do DynamoDB.
  grafana-data-source: O Amazon Managed Grafana pode consultar e visualizar dados do OpenSearch adicionando o OpenSearch como fonte de dados.
  ism-delete: O OpenSearch Index State Management (ISM) permite definir uma política que exclui índices automaticamente quando atingem uma idade configurada.
  vpc-access-controls: Um domínio em VPC do Amazon OpenSearch Service exige conectividade de rede com sua VPC e acesso por grupo de segurança; sua política de acesso do domínio e quaisquer controles de acesso refinados também regem as solicitações.
  public-domain-policy: Domínios públicos do Amazon OpenSearch Service podem restringir o acesso por meio de políticas de domínio baseadas em IP; domínios em VPC usam grupos de segurança para restrições de IP.
  vpc-node-interfaces: Em um domínio em VPC sem nós coordenadores dedicados, o Amazon OpenSearch Service cria uma interface de rede elástica com um endereço IP de sub-rede privada para cada nó de dados; com coordenadores dedicados, as interfaces são anexadas a esses nós.
  sql-query: O Amazon OpenSearch Service oferece suporte a consultas SQL em dados indexados; o SQL Workbench no OpenSearch Dashboards permite que os usuários executem consultas interativamente e inspecionem seus resultados.
  kinesis-lambda-index: Uma função do Lambda pode ler novos registros de um fluxo de dados do Kinesis e indexá-los em um domínio do OpenSearch Service com seu próprio código.
cards:
  opensearch-001:
    q: Uma equipe precisa de pesquisa interativa e painéis para logs de aplicação do CloudWatch. Qual serviço da AWS e caminho de ingestão são adequados?
    a: OpenSearch Service e OpenSearch Dashboards. Use um filtro de assinatura do CloudWatch Logs para um grupo de logs da classe Standard.
  opensearch-002:
    q: Uma equipe deseja enviar CloudWatch Logs pelo Firehose diretamente para um destino do OpenSearch Service. Isso é compatível?
    a: Não. O Firehose não oferece suporte a esse caminho de destino do CloudWatch Logs; use o filtro de assinatura do OpenSearch.
  opensearch-006:
    q: Uma equipe deseja consultar logs arquivados diretamente no S3 usando SQL em vez de operar um cluster de pesquisa. Qual serviço da AWS é adequado?
    a: Amazon Athena. Ele executa consultas SQL interativas diretamente em dados no S3.
  opensearch-007:
    q: Um domínio existente do OpenSearch Service pode alternar do acesso público para o acesso por VPC?
    a: Não. Escolha o tipo de acesso ao criar o domínio; ele não pode ser alterado depois.
  opensearch-008:
    q: Uma equipe deseja analisar eventos de log do CloudWatch no Amazon OpenSearch Service conforme chegam. O que pode enviar eventos correspondentes ao domínio?
    a: Um filtro de assinatura do CloudWatch Logs pode enviar eventos correspondentes para o domínio do OpenSearch Service quase em tempo real.
  opensearch-011:
    q: Como o Amazon Managed Grafana pode consultar e visualizar dados armazenados no OpenSearch?
    a: Adicione o OpenSearch como uma fonte de dados no espaço de trabalho do Grafana.
  opensearch-012:
    q: Como o Amazon OpenSearch Service pode excluir automaticamente índices de log após um período de retenção?
    a: Anexe uma política do Index State Management (ISM) que faz a transição dos índices para um estado de exclusão após a idade especificada.
  opensearch-013:
    q: Um cliente tem uma identidade do IAM permitida, mas não consegue acessar um domínio em VPC do Amazon OpenSearch Service. Quais camadas de acesso a equipe deve verificar?
    a: Conectividade da VPC e regras de grupo de segurança e, em seguida, a política de acesso do domínio e quaisquer controles de acesso refinados.
  opensearch-014:
    q: Um domínio público do Amazon OpenSearch Service deve aceitar solicitações apenas de intervalos de IP aprovados. Qual controle de acesso é adequado?
    a: Uma política de acesso do domínio baseada em IP. Para domínios em VPC, use grupos de segurança para restrições de IP.
  opensearch-015:
    q: Uma equipe precisa de pesquisa e análise de logs para uma carga de trabalho infrequente e imprevisível sem dimensionar nós de cluster manualmente. Qual opção do Amazon OpenSearch é adequada?
    a: |-
      Coleções do Amazon OpenSearch Serverless.
      Elas escalam computação automaticamente para cargas de trabalho infrequentes ou imprevisíveis e são sempre criptografadas.
  opensearch-016:
    q: Analistas de segurança já armazenam logs no Amazon OpenSearch Service e desejam investigá-los interativamente usando SQL. Qual interface é adequada?
    a: SQL Workbench no OpenSearch Dashboards. Ele executa consultas SQL sob demanda nos dados indexados e exibe os resultados.
  opensearch-106:
    q: Registros chegam em um fluxo de dados do Kinesis e devem ficar pesquisáveis no OpenSearch Service após uma transformação personalizada. O que conecta os dois?
    a: |-
      Uma função do Lambda com o fluxo como origem de eventos.
      Ela transforma cada lote e grava os documentos no domínio.
diagrams:
  opensearch-log-flow:
    title: Pesquisar logs do CloudWatch
    steps:
      - Um filtro de assinatura envia eventos de log correspondentes para o domínio.
      - O OpenSearch Dashboards visualiza os dados no domínio.
---
O Amazon OpenSearch Service gerencia clusters de pesquisa e análise para cargas de trabalho como análise de logs de aplicação. O OpenSearch Dashboards visualiza os dados.

### Como funciona

1. Crie um domínio, o cluster gerenciado que armazena e pesquisa dados. Escolha acesso público ou acesso por meio de uma nuvem privada virtual (VPC), uma rede virtual logicamente isolada.
2. Para o CloudWatch Logs, crie um filtro de assinatura do OpenSearch em um grupo de logs da classe Standard. O filtro seleciona eventos correspondentes para entrega quase em tempo real ao domínio. A configuração pelo console exige um perfil de execução do Lambda com acesso ao domínio; um domínio em VPC também precisa da política AWSLambdaVPCAccessExecutionRole.
3. Use o OpenSearch Dashboards para visualizar os dados. Um índice é como uma tabela de banco de dados, com documentos como linhas.
4. Use políticas do Index State Management (ISM) para automatizar ações do ciclo de vida do índice, como excluir índices após uma idade definida.

### Dicas para a prova


- Se a questão mencionar visualizar logs do OpenSearch no Managed Grafana, pense em uma fonte de dados do OpenSearch, porque o Grafana consulta a fonte de dados configurada.
- Se a questão mencionar excluir automaticamente índices antigos do OpenSearch após um período de retenção, pense em uma política do Index State Management (ISM), porque o ISM automatiza a exclusão de índices baseada em idade.
- Se a questão mencionar pesquisar logs de aplicação e criar painéis, pense no OpenSearch Service e no OpenSearch Dashboards, porque eles fornecem análise e visualização de logs.
- Se a questão mencionar transmitir um grupo de logs do CloudWatch para o OpenSearch, pense em um filtro de assinatura do OpenSearch, porque ele envia eventos correspondentes ao domínio.
- Se a questão mencionar consultar arquivos arquivados diretamente no S3 usando SQL, pense no Athena, porque ele consulta dados do S3 sem um domínio do OpenSearch.
- Se a questão mencionar entregar CloudWatch Logs para o OpenSearch pelo Firehose, pense no filtro de assinatura do OpenSearch, porque o Firehose não oferece suporte a esse caminho de destino do CloudWatch Logs.

### Para lembrar

- O OpenSearch Service oferece suporte a SQL sobre seus dados indexados; o SQL Workbench no OpenSearch Dashboards fornece uma interface de consulta interativa.

- O acesso a um domínio em VPC exige conectividade da VPC e acesso por grupo de segurança, com políticas de domínio e quaisquer controles refinados também aplicáveis.
- Domínios públicos podem usar políticas de domínio baseadas em IP; domínios em VPC usam grupos de segurança para restrições de IP.
- Cada nó de dados de um domínio em VPC tem uma interface de rede elástica com um IP de sub-rede privada.

- As assinaturas exigem a classe de log Standard.
- O acesso público ou por VPC do domínio não pode ser alterado após a criação do domínio.
- Kinesis Data Streams para OpenSearch Service: um consumidor do Lambda indexa os registros.

> **Pegadinha:** O Firehose não oferece suporte à entrega de CloudWatch Logs para um destino do OpenSearch Service porque o CloudWatch combina vários eventos de log em um único registro do Firehose.
