---
source: e76f06978621
title: Conjuntos de dados, visuais e painéis
facts:
  sight-purpose: O AWS Quick Sight fornece visualização interativa de dados e business intelligence, incluindo painéis e análises incorporadas.
  sight-name: O Amazon QuickSight continua como AWS Quick Sight, um recurso do AWS Quick.
  sight-compatibility: As APIs, SDKs e integrações existentes do QuickSight continuam funcionando.
  sight-history: A AWS anunciou o Amazon Quick Suite incluindo o Quick Sight em outubro de 2025.
  sight-sources: As fontes de dados suportadas pelo Quick Sight incluem Amazon Athena, Amazon Redshift, Amazon OpenSearch Service e Amazon S3.
  sight-analysis: O Quick Sight usa conjuntos de dados em análises que podem conter gráficos e diagramas.
  sight-visual: Um visual é uma representação gráfica de dados; um autor pode selecionar campos e um tipo de visual em uma análise.
  sight-athena-permissions: O Quick Sight requer autorização para se conectar ao Athena e aos buckets do S3 associados, incluindo o bucket de resultados de consulta.
  sight-redshift: O Amazon Redshift é um data warehouse em nuvem gerenciado para SQL e ferramentas de business intelligence.
  sight-emr: O Amazon EMR é uma plataforma gerenciada para executar frameworks de big data, como o Spark, para processar e analisar dados.
  sight-manifest: Um conjunto de dados do S3 no Quick Sight usa um manifesto que identifica os arquivos a serem importados; o manifesto pode ser local ou estar no S3.
  sight-athena-files: O Athena pode consultar arquivos de texto no S3 como uma tabela sem listar cada arquivo individualmente em um manifesto.
  sight-spice: SPICE é o mecanismo em memória do Quick Sight para dados importados.
  sight-query-choice: Um conjunto de dados do Quick Sight pode usar dados importados no SPICE ou uma consulta direta, a menos que contenha arquivos carregados.
  sight-refresh: Uma fonte de dados que cobra por consulta pode gerar cobranças quando um conjunto de dados SPICE é criado e atualizado.
  sight-refresh-manual: Um conjunto de dados SPICE baseado no S3 ou em um banco de dados pode ser atualizado manualmente.
  sight-refresh-schedule: Um conjunto de dados SPICE pode ser atualizado de forma agendada.
  sight-publish: Publicar uma análise cria um painel.
  sight-sheets: Todas as planilhas são selecionadas por padrão para publicação, mas o autor pode escolher quais planilhas publicar.
  sight-sharing: Por padrão, um painel do Quick Sight é acessível apenas ao seu proprietário; após a publicação, ele pode ser compartilhado com usuários ou grupos.
  sight-data-access: Usuários com acesso ao painel podem ver os dados usados em sua análise associada.
  column-security: A edição Enterprise do Quick pode restringir colunas do conjunto de dados a usuários ou grupos escolhidos com segurança em nível de coluna.
  dashboard-read-only: "Um painel é um snapshot somente leitura da configuração de uma análise: os leitores podem filtrar e ordenar para si mesmos, mas nada do que alterarem é salvo."
cards:
  quicksight-001:
    q: Analistas precisam de um visual compartilhado no Quick Sight de logs arquivados no S3 sem listar cada arquivo em um manifesto. Qual fluxo de trabalho podem usar?
    a: Consultar os arquivos do S3 como uma tabela do Athena, conectar um conjunto de dados do Quick Sight ao Athena, publicar a análise como um painel e compartilhá-lo.
  quicksight-002:
    q: Para que serve o AWS Quick Sight?
    a: Visualizações interativas de business intelligence, painéis e análises incorporadas.
  quicksight-003:
    q: Uma equipe precisa de painéis de business intelligence a partir de múltiplas fontes de dados. Qual recurso da AWS se encaixa?
    a: AWS Quick Sight, anteriormente Amazon QuickSight. Ele se conecta a fontes como Athena, Redshift e S3.
  quicksight-004:
    q: Uma equipe quer criar um gráfico a partir de um conjunto de dados no AWS Quick Sight. O que o autor deve configurar?
    a: Em uma análise, selecionar os campos do conjunto de dados e um tipo de visual para criar uma representação gráfica.
  quicksight-005:
    q: Um autor do Quick Sight publica um painel, mas colegas não conseguem vê-lo. O que o autor deve verificar?
    a: Compartilhá-lo com os usuários ou grupos desejados. Por padrão, apenas o proprietário pode acessá-lo.
  quicksight-006:
    q: Como o SPICE e as consultas diretas diferem no Quick Sight?
    a: O SPICE armazena dados importados em um mecanismo em memória; uma consulta direta usa a fonte de dados em vez de importar para o SPICE.
  quicksight-007:
    q: Publicar um painel do Quick Sight oculta automaticamente os dados da análise dos usuários do painel?
    a: Não. Usuários com acesso ao painel podem ver os dados usados pela análise associada.
  quicksight-008:
    q: Um conjunto de dados do Quick Sight não consegue consultar o Athena porque o acesso é negado. Qual acesso fundamental um administrador deve verificar?
    a: Verificar a autorização ao Athena e aos buckets do S3 associados, incluindo o bucket de resultados de consulta do Athena.
  quicksight-009:
    q: Um painel do Quick Sight com suporte no S3 usa SPICE e precisa dos dados adicionados desde a última importação. O que o autor deve fazer?
    a: Atualizar o conjunto de dados SPICE, manualmente ou de forma agendada.
  quicksight-010:
    q: Apenas usuários do setor financeiro podem ver a coluna de salário em um conjunto de dados de painel compartilhado. Qual recurso faz isso?
    a: Segurança em nível de coluna no conjunto de dados (edição Enterprise).
  quicksight-061:
    q: Um leitor de um painel do AWS Quick Sight pode alterá-lo para outras pessoas definindo um filtro?
    a: |-
      Não. Um painel é **somente leitura** para leitores.
      Seus filtros e ordenações duram apenas enquanto eles o visualizam. Um proprietário pode editá-lo.
---
O AWS Quick Sight, anteriormente Amazon QuickSight, cria visualizações interativas de business intelligence e painéis a partir de fontes de dados. Pense em um conjunto de dados como os dados usados por uma análise, e em um painel como a visualização publicada.

### Como funciona

1. Conecte o Quick Sight a uma fonte como Athena, Redshift, OpenSearch Service ou S3. Para o Athena, autorize o acesso ao Athena e aos buckets do S3 associados, incluindo o bucket de resultados. Para um conjunto de dados do S3, forneça um manifesto, um arquivo que identifica os arquivos a serem importados.
2. Crie um conjunto de dados. O SPICE é o mecanismo em memória do Quick Sight para dados importados; uma consulta direta acessa a fonte em vez de importar para o SPICE. Arquivos carregados usam o SPICE em vez de uma consulta direta.
3. Monte uma análise. Adicione um visual, uma representação gráfica dos dados, escolhendo campos e um tipo de visual.
4. Publique as planilhas da análise como um painel. Compartilhe o painel publicado com os usuários ou grupos desejados.

| Necessidade | Serviço |
| --- | --- |
| Painéis de BI interativos | Quick Sight |
| Data warehouse SQL | Amazon Redshift |
| Processar dados com Spark | Amazon EMR |

### Dicas para a prova

- Se a questão mencionar que analistas precisam de um painel de negócios, pense em Quick Sight, porque ele fornece visualizações interativas e painéis.
- Se a questão mencionar que arquivos de texto no S3 devem ser consultados sem listar cada arquivo em um manifesto, pense no Athena como fonte do Quick Sight, porque o Athena pode consultar os arquivos como uma tabela.
- Se a questão mencionar que um painel publicado não está visível para colegas, pense em compartilhamento do painel, porque apenas seu proprietário tem acesso por padrão.

### Para lembrar

- A publicação seleciona todas as planilhas da análise por padrão; o autor pode selecionar um subconjunto.
- A AWS anunciou o Quick Suite incluindo o Quick Sight em outubro de 2025. A AWS agora chama o serviço de AWS Quick e seu recurso de visualização de AWS Quick Sight.
- Uma fonte que cobra por consulta pode gerar cobranças quando um conjunto de dados SPICE é criado e atualizado.
- Atualize um conjunto de dados SPICE do S3 ou de banco de dados manualmente ou de forma agendada para atualizar os dados importados.
- Usuários do painel podem ver os dados usados na análise associada.
- Um painel é somente leitura para leitores e sempre mostra os dados atuais de seus conjuntos de dados.

> **Pegadinha:** Publicar um painel não o compartilha automaticamente com colegas. Conceda acesso após a publicação.
