---
source: 82f6a4cba80b
title: Escalonamento de capacidade e throttling
facts:
  on-demand: A capacidade sob demanda cobra por solicitação e escala sem provisionar unidades de leitura ou gravação.
  quotas: Solicitações sob demanda podem sofrer throttling ao atingir cotas ou a taxa de transferência máxima configurada.
  provisioned: O modo provisionado define unidades de capacidade; o Application Auto Scaling ajusta a capacidade da tabela e do GSI dentro dos limites mínimo e máximo em direção à utilização-alvo.
  target: A utilização-alvo do escalonamento automático pode variar de 20 a 90 por cento.
  delay: O scale-out é acionado após dois minutos consecutivos acima do alvo; os alarmes e o processamento de UpdateTable adicionam atraso, durante o qual solicitações excedentes podem sofrer throttling.
  flow: O DynamoDB publica a capacidade consumida no CloudWatch; um alarme aciona o Application Auto Scaling, que emite UpdateTable.
  reads: As leituras de itens arredondam para cima em blocos de 4 KB; uma leitura forte consome 1 unidade por bloco, uma eventual 0,5 e uma transacional 2.
  writes: As gravações de itens arredondam para cima em blocos de 1 KB; gravações padrão consomem 1 unidade por bloco e gravações transacionais consomem 2.
  gsi: Capacidade de gravação insuficiente no GSI pode causar throttling nas gravações da tabela base por contrapressão, identificada por IndexWriteProvisionedThroughputExceeded.
  metrics: WriteThrottleEvents conta eventos de throttling de gravação; ReadThrottleEvents distingue throttlings de leitura, e as métricas de índice usam TableName com GlobalSecondaryIndexName.
  classes: Standard é a classe de tabela padrão; Standard-IA é voltada para tabelas acessadas com pouca frequência em que o armazenamento domina os custos.
  example: A leitura de um item de 8 KB consome 2 unidades de leitura forte, 1 eventual ou 4 transacionais.
  three-az: O DynamoDB replica automaticamente os dados da tabela entre três Zonas de Disponibilidade em uma Região.
  reserved-capacity: A capacidade reservada do DynamoDB oferece desconto na capacidade provisionada de leitura e gravação por um prazo de um ano (três anos em algumas Regiões); não está disponível para o modo sob demanda.
  schemaless: "Além da chave primária, uma tabela do DynamoDB não tem esquema fixo: os itens podem ter atributos e tipos de dados diferentes."
  partition-key-uniform: O DynamoDB aplica hash aos valores da chave de partição para definir o posicionamento dos itens; muitos valores de chave distintos favorecem a distribuição uniforme entre partições.
  on-demand-default: O modo sob demanda é o modo de taxa de transferência padrão e recomendado para a maioria das cargas de trabalho do DynamoDB.
  mode-switch: Uma tabela pode mudar de capacidade provisionada para sob demanda no máximo quatro vezes por período contínuo de 24 horas; a mudança inversa é permitida a qualquer momento.
  burst-capacity: O DynamoDB retém a capacidade de leitura e gravação não utilizada por até cinco minutos (300 segundos), permitindo que rajadas curtas a consumam.
  encryption-default: O DynamoDB criptografa todos os dados da tabela em repouso; a chave pertencente à AWS padrão não tem custo adicional, enquanto chaves gerenciadas pela AWS e gerenciadas pelo cliente geram cobranças do KMS.
  query-scan-size: Cada Query soma os tamanhos de seus itens e arredonda esse total da solicitação para cima até 4 KB; consultas separadas arredondam separadamente. Um Scan contabiliza todos os itens avaliados antes da filtragem.
  cli-scaling: O tutorial de escalonamento automático via CLI do DynamoDB registra um destino escalável e cria uma política de escalonamento após criar a tabela.
  adaptive-hot: A capacidade adaptativa eleva a taxa de transferência para partições quentes dentro dos limites de capacidade da tabela e de partição.
  throttle-reason: Os erros de throttling do DynamoDB identificam o recurso afetado e o tipo de limite atingido.
  backoff: A AWS recomenda backoff exponencial para erros de taxa de transferência passíveis de nova tentativa no DynamoDB.
  unprocessed-keys: BatchGetItem retorna UnprocessedKeys em uma resposta parcial causada por limites, throttling ou falha interna.
  batch-retry: Tente novamente itens de lote não processados com backoff exponencial; clientes de baixo nível exigem que a aplicação trate essas novas tentativas.
  retry-jitter: Adicionar jitter aleatório aos atrasos entre tentativas reduz o tráfego sincronizado de novas tentativas.
  capacity-return: ReturnConsumedCapacity aceita INDEXES, TOTAL ou NONE; INDEXES inclui o total e os subtotais das tabelas e dos índices acessados.
  write-sharding: O write sharding distribui gravações entre chaves de partição derivadas; ler todos os shards exige combinar os resultados.
  gsi-write-sizing: A AWS recomenda capacidade de gravação provisionada no GSI pelo menos igual à capacidade de gravação da tabela base para reduzir o risco de throttling.
  provisioned-overload: A capacidade de rajada pode absorver picos breves de tráfego no DynamoDB, mas demanda sustentada acima da capacidade provisionada da tabela ou do índice causa throttling, mesmo com o escalonamento automático habilitado.
  unit-per-second: No modo provisionado, uma unidade de capacidade de leitura fornece uma leitura fortemente consistente por segundo, ou duas leituras eventualmente consistentes, de um item de até 4 KB; uma unidade de capacidade de gravação fornece uma gravação por segundo de um item de até 1 KB.
cards:
  dynamodb-007:
    q: Como uma equipe deve escolher e escalar a capacidade sob demanda ou provisionada do DynamoDB?
    a: O modo sob demanda evita provisionar unidades. O modo provisionado define a capacidade de leitura/gravação e pode usar o Application Auto Scaling dentro dos limites mínimo e máximo. O escalonamento tem atraso, portanto picos ainda podem sofrer throttling.
  dynamodb-010:
    q: Gravações na tabela base do DynamoDB falham com IndexWriteProvisionedThroughputExceeded. O que a equipe deve inspecionar?
    a: A capacidade de gravação e os limites de escalonamento do GSI. A contrapressão de gravação do índice pode causar throttling na tabela base.
  dynamodb-032:
    q: Quantas unidades de leitura a leitura de um item de 8 KB no DynamoDB consome para leituras forte, eventual e transacional?
    a: 2 fortes, 1 eventual ou 4 transacionais. Arredonde o tamanho em blocos de 4 KB e aplique o multiplicador de consistência.
  dynamodb-033:
    q: Como o DynamoDB calcula as unidades de gravação de itens padrão e transacionais?
    a: Arredonde o tamanho do item para cima em blocos de 1 KB. Uma gravação padrão consome 1 unidade por bloco; uma gravação transacional consome 2.
  dynamodb-036:
    q: O modo sob demanda do DynamoDB garante que as solicitações nunca sofrerão throttling?
    a: Não. Cotas e qualquer taxa de transferência máxima configurada ainda se aplicam.
  dynamodb-046:
    q: Uma tabela do DynamoDB sofre throttling nas gravações enquanto a maior parte de sua capacidade provisionada permanece ociosa. Qual alteração na chave de partição ajuda?
    a: Escolha uma chave de partição de alta cardinalidade, com muitos valores distintos, para que as solicitações se distribuam uniformemente entre as partições.
  dynamodb-051:
    q: Uma tabela provisionada do DynamoDB excede brevemente sua capacidade de gravação por alguns segundos sem sofrer throttling. Qual recurso explica isso?
    a: "**Capacidade de rajada (burst capacity)**: o DynamoDB retém até **300 segundos** de capacidade não utilizada para rajadas curtas. Ela não é garantida, pois trabalhos em segundo plano podem consumi-la."
  dynamodb-052:
    q: Uma carga de trabalho do DynamoDB tem tráfego de solicitações imprevisível e a equipe não quer provisionar unidades de capacidade. Qual modo de capacidade se encaixa?
    a: Use a capacidade sob demanda. Ela escala sem provisionar unidades de leitura ou gravação e cobra por solicitação.
  dynamodb-068:
    q: Um Scan do Amazon DynamoDB com filtro avalia 100 KB de itens, mas retorna apenas 10 KB. Qual tamanho determina sua capacidade de leitura?
    a: |-
      Os 100 KB avaliados.
      O Scan cobra pelos itens avaliados, portanto um filtro não reduz a capacidade de leitura.
  dynamodb-069:
    q: Uma Query do Amazon DynamoDB retorna dez itens de 1 KB com leituras fortemente consistentes. Quantas unidades de capacidade de leitura ela consome?
    a: 3. A Query soma os itens (10 KB) e arredonda para cima até 12 KB, três unidades de 4 KB.
  dynamodb-079:
    q: Como você ativa o escalonamento automático para uma tabela do DynamoDB existente com capacidade provisionada pela AWS CLI?
    a: Após criar a tabela, registre um destino escalável e crie uma política do Application Auto Scaling.
  dynamodb-099:
    q: Uma resposta de BatchGetItem do DynamoDB contém UnprocessedKeys. O que o cliente deve fazer?
    a: Tente novamente apenas essas chaves com backoff exponencial. Clientes de baixo nível precisam de lógica de nova tentativa na aplicação.
  dynamodb-100:
    q: Como uma aplicação do DynamoDB pode identificar se um throttling afeta uma tabela ou um índice?
    a: Inspecione o motivo do throttling e o ARN do recurso afetado.
  dynamodb-108:
    q: Como a AWS recomenda dimensionar a capacidade de gravação provisionada do GSI no DynamoDB para reduzir o risco de throttling?
    a: Defina-a pelo menos igual à capacidade de gravação da tabela base.
  dynamodb-117:
    q: Por que solicitações sustentadas no Amazon DynamoDB podem sofrer throttling mesmo com o escalonamento automático de capacidade provisionada habilitado?
    a: A demanda pode exceder a capacidade provisionada da tabela ou do índice. A capacidade de rajada lida com picos breves, e o escalonamento automático tem atrasos de resposta e limites máximos.
  dynamodb-150:
    q: Uma tabela provisionada do DynamoDB deve atender 100 leituras eventualmente consistentes por segundo de itens de 6 KB. De quantas unidades de capacidade de leitura ela precisa?
    a: |-
      100. Cada item de 6 KB arredonda para cima até 8 KB, dois blocos de 4 KB, e uma leitura eventualmente consistente consome meia unidade por bloco.
      Leituras fortemente consistentes precisariam de 200.
diagrams:
  dynamodb-capacity-control:
    title: Ciclo de controle de capacidade provisionada
    nodes:
      table:
        label: Tabela do DynamoDB
    steps:
      - O DynamoDB publica a capacidade consumida; o CloudWatch avalia o alarme do alvo.
      - O alarme aciona o Application Auto Scaling, que emite UpdateTable para ajustar a capacidade.
---
A capacidade do DynamoDB controla quanto trabalho de leitura e gravação uma tabela pode aceitar. O modo sob demanda cobra por solicitações e escala automaticamente. A capacidade provisionada define as unidades de leitura e gravação disponíveis a cada segundo.

### Como funciona

1. Escolha o modo sob demanda para evitar provisionar unidades de capacidade. Cotas e qualquer taxa de transferência máxima configurada ainda se aplicam.
2. Com capacidade provisionada, calcule as unidades de capacidade de leitura (RCUs) e de gravação (WCUs) a partir do tamanho do item e do tipo de operação. Arredonde o tamanho antes de aplicar os multiplicadores.
3. Configure o Application Auto Scaling para a tabela e para os índices secundários globais (GSIs), que possuem capacidade separada. Defina mínimo, máximo e utilização-alvo, que é a parcela consumida desejada da capacidade provisionada.
4. O DynamoDB envia medições de capacidade para o CloudWatch. Um alarme aciona o Application Auto Scaling para emitir `UpdateTable`. Alterações de capacidade levam tempo.
5. Diagnostique throttling, trabalho rejeitado além de um limite de taxa de transferência, usando motivos de exceção e métricas. A capacidade de rajada absorve picos breves, mas solicitações sustentadas acima da capacidade provisionada podem sofrer throttling mesmo com escalonamento automático. A contrapressão de GSI significa que um índice não acompanha a carga e as gravações na tabela também sofrem throttling.

| Operação no item | Arredondamento | Unidades por bloco |
| --- | --- | --- |
| Leitura forte | 4 KB | 1 |
| Leitura eventual | 4 KB | 0,5 |
| Leitura transacional | 4 KB | 2 |
| Gravação padrão | 1 KB | 1 |
| Gravação transacional | 1 KB | 2 |

### Dicas para a prova

- Se a questão mencionar provisionar um GSI para gravações na tabela, pense em pelo menos a capacidade de gravação da tabela, porque capacidade insuficiente no índice pode causar throttling nas gravações da tabela base.

- Se a questão mencionar uma leitura em lote retornando chaves não processadas, pense em tentar novamente essas chaves com backoff exponencial, porque a resposta pode ser parcial.
- Se a questão mencionar identificar um throttling do DynamoDB, pense em motivo e ARN do recurso, porque eles identificam o limite e a tabela ou o índice afetado.
- Se a questão mencionar uma chave de partição recebendo gravações demais, pense em write sharding, porque chaves derivadas espalham a carga e as leituras precisam combinar os shards.

- Se a questão mencionar configurar o escalonamento automático do DynamoDB provisionado com a CLI, pense em registrar um destino escalável e criar uma política, porque apenas a etapa de criação da tabela não configura essa política do tutorial.

- Se a questão mencionar evitar provisionar unidades, pense no modo sob demanda, porque a capacidade escala conforme as solicitações.
- Se a questão mencionar gravações na tabela falhando por causa de um índice, pense em capacidade de gravação do GSI, porque a contrapressão do índice pode causar throttling nas gravações da tabela base.
- Se a questão mencionar distinguir gargalos de gravação dos de leitura, pense em WriteThrottleEvents, porque ele contabiliza throttlings de gravação.

### Para lembrar

- Meta de utilização do escalonamento automático: 20 a 90 por cento, dentro dos limites de capacidade.
- O scale-out é acionado após dois minutos consecutivos acima do alvo, seguido pelo atraso do alarme e da atualização.
- A leitura de um item de 8 KB consome 2 unidades de leitura forte, 1 eventual ou 4 transacionais.
- Uma RCU equivale a uma leitura forte por segundo, ou duas leituras eventuais, de até 4 KB. Uma WCU equivale a uma gravação por segundo de até 1 KB.
- Métricas de índice usam TableName e GlobalSecondaryIndexName.
- Cada Query arredonda o tamanho total dos itens para cima até 4 KB de forma independente. Várias consultas pequenas podem repetir esse arredondamento. O Scan contabiliza cada item avaliado, filtrado ou não.
- O DynamoDB aplica hash à chave de partição para localizar um item; muitos valores distintos de chave ajudam a distribuir os dados.

> **Pegadinha:** O escalonamento automático não reage instantaneamente a picos. O modo sob demanda também pode sofrer throttling ao atingir cotas ou máximos configurados.
