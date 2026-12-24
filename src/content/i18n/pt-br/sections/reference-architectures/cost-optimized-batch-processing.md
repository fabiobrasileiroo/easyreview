---
source: 7262f76e6a79
title: Processamento em lote otimizado para custos
facts:
  batch: O AWS Batch executa cargas de trabalho de computação em lote na AWS e elimina o trabalho pesado de configurar e gerenciar a infraestrutura, como ocorre em softwares tradicionais de computação em lote.
  batch-capacity: O AWS Batch executa jobs em contêineres no Amazon ECS ou Amazon EKS e escala a capacidade em instâncias EC2 (incluindo Spot), Fargate ou ECS Managed Instances.
  emr: O Amazon EMR é uma plataforma de clusters gerenciada para executar frameworks de big data, como Apache Hadoop e Apache Spark.
  fargate: O AWS Fargate executa contêineres sem provisionar, configurar ou escalar clusters de instâncias EC2; você define CPU e memória por tarefa.
  lambda-timeout: O tempo limite de uma função Lambda tem padrão de 3 segundos e pode ser configurado em incrementos de 1 segundo até 1.800 segundos (30 minutos).
  on-demand: As On-Demand Instances são pagas por segundo pelas instâncias iniciadas, sem compromisso.
  spot: As Spot Instances usam capacidade ociosa do EC2 com grandes descontos e são ideais para aplicações flexíveis quanto ao horário de execução e que podem ser interrompidas, como jobs em lote, análise de dados e processamento em segundo plano.
  spot-90: As Spot Instances estão disponíveis com até 90% de desconto em comparação aos preços On-Demand.
  spot-notice: "Os avisos de interrupção de EC2 Spot são de melhor esforço: os avisos de parada e encerramento dão dois minutos de antecedência, enquanto o aviso de hibernação chega no início da hibernação."
  savings-plans: Os Savings Plans podem economizar até 72% em computação; os Compute Savings Plans aplicam-se independentemente da família de instâncias, tamanho, SO, locação ou Região, além de cobrirem AWS Fargate e AWS Lambda.
  reserved: As Reserved Instances reduzem custos em troca do compromisso com uma configuração de instância consistente, incluindo tipo de instância e Região, por 1 ou 3 anos; são um desconto de faturamento, não instâncias físicas.
  prefer-sp: A AWS recomenda Savings Plans em vez de Reserved Instances; ambos oferecem até 72% de desconto sobre On-Demand, mas os Savings Plans não prendem você a uma configuração de instância.
  s3-eventbridge: Habilitar o EventBridge em um bucket do S3 envia todos os eventos suportados para o EventBridge, onde regras selecionam os eventos e os destinos.
  sns: "O Amazon SNS entrega mensagens de publicadores para assinantes: os publicadores enviam para um tópico, e cada assinante do tópico recebe a mensagem."
  intelligent-tiering: O S3 Intelligent-Tiering é indicado para dados com padrões de acesso desconhecidos, variáveis ou imprevisíveis; cobra taxas de monitoramento e automação por objeto, mas não cobra taxas de recuperação.
  deep-archive: O S3 Glacier Deep Archive é para arquivos acessados menos de uma vez por ano, com recuperação em horas e duração mínima de armazenamento de 180 dias; é a classe de menor custo.
  lifecycle-rules: As regras de S3 Lifecycle agendam transições ou expiração para todos os objetos de um bucket, ou selecionam um subconjunto com filtros como prefixo de chave ou tags de objeto.
  lifecycle-early: Excluir, sobrescrever ou fazer a transição de objetos para fora de uma classe antes da duração mínima de armazenamento pode gerar cobranças pelo período restante.
  eb-batch: Regras do EventBridge podem enviar eventos para uma fila de jobs do AWS Batch como destino.
  job-queue: Os jobs do Batch aguardam em uma fila de jobs até serem agendados em um ambiente de computação; por exemplo, uma fila pode usar On-Demand Instances para jobs de alta prioridade e outra usar Spot Instances.
  ce-order: Uma fila de jobs tenta alocar jobs em seus ambientes de computação em ordem crescente, portanto o ambiente com o menor valor de ordem é tentado primeiro.
  spot-allocation: A estratégia de alocação SPOT_PRICE_CAPACITY_OPTIMIZED escolhe os pools Spot com menor probabilidade de interrupção e menor preço; a AWS a recomenda em vez de SPOT_CAPACITY_OPTIMIZED na maioria dos casos.
  retry: Um job do Batch tem uma tentativa por padrão; uma estratégia de novas tentativas na definição de job ou no envio permite de 1 a 10 tentativas, para falhas como código de saída diferente de zero ou falha/encerramento de uma instância EC2.
  batch-events: O AWS Batch envia um evento ao EventBridge sempre que o status de um job enviado muda.
  standard-ia: O S3 Standard-IA é para dados de longa duração acessados com pouca frequência (cerca de uma vez por mês), com acesso em milissegundos, duração mínima de armazenamento de 30 dias e taxas de recuperação por GB.
  glacier-ir: O S3 Glacier Instant Retrieval é para dados arquivados acessados cerca de uma vez por trimestre que exigem acesso em milissegundos, com duração mínima de armazenamento de 90 dias.
  glacier-flexible: O S3 Glacier Flexible Retrieval é para arquivos acessados cerca de uma vez por ano, com recuperação de minutos a horas, duração mínima de 90 dias e objetos restaurados antes do acesso.
cards:
  reference-architectures-109:
    q: Milhares de jobs em contêineres executam todas as noites, e a equipe não quer instalar um agendador nem dimensionar o cluster. Qual serviço se encaixa?
    a: "**AWS Batch**, que provisiona computação para jobs enviados e os executa no EC2 (incluindo Spot), Fargate ou ECS Managed Instances."
  reference-architectures-110:
    q: Jobs em lote podem ser interrompidos e reexecutados, e o custo importa mais do que terminar em um horário fixo. Qual opção de compra do EC2 se encaixa?
    a: "**Spot Instances**: capacidade ociosa com até 90% de desconto sobre On-Demand, ideal para cargas interrompíveis como jobs em lote."
  reference-architectures-111:
    q: Uma carga de trabalho mantém uma linha de base estável 24/7 em EC2, Fargate e Lambda, e as famílias de instâncias podem mudar no próximo ano. Qual compromisso se encaixa?
    a: "Um **Compute Savings Plan**: um compromisso em USD por hora por 1 ou 3 anos que se aplica a diferentes famílias de instâncias, Regiões, Fargate e Lambda."
  reference-architectures-112:
    q: Por que a AWS recomenda Savings Plans em vez de Reserved Instances para a maioria dos novos compromissos?
    a: Ambos oferecem até 72% de desconto, mas **Reserved Instances** vinculam o desconto a uma configuração de instância e Região, enquanto **Savings Plans** não.
  reference-architectures-113:
    q: Jobs em lote em Spot às vezes falham quando uma instância é recuperada. Como eles podem ser reexecutados automaticamente?
    a: "Defina uma **estratégia de novas tentativas** na definição de job ou no envio: de 1 a 10 tentativas, cobrindo falhas como o encerramento da instância."
  reference-architectures-114:
    q: Qual estratégia de alocação do AWS Batch a AWS recomenda para a maioria dos ambientes de computação Spot?
    a: "**SPOT_PRICE_CAPACITY_OPTIMIZED**, que escolhe os pools com menor probabilidade de interrupção e menor preço."
  reference-architectures-115:
    q: Um job leva 40 minutos por arquivo. Uma equipe propõe Lambda acionado por uploads no S3. Por que isso vai falhar e o que se encaixa?
    a: Uma função Lambda atinge o tempo limite após no máximo **1.800 segundos (30 minutos)**. Execute jobs longos no **AWS Batch** ou em contêineres.
  reference-architectures-116:
    q: O processamento noturno executa Apache Spark sobre terabytes de dados. Qual serviço gerenciado se encaixa melhor que o AWS Batch?
    a: "**Amazon EMR**, uma plataforma de clusters gerenciada para frameworks de big data como Hadoop e Spark."
  reference-architectures-117:
    q: Arquivos de saída são muito lidos para alguns clientes e nunca para outros, e ninguém consegue prever quais. Qual classe de armazenamento se encaixa?
    a: "**S3 Intelligent-Tiering**, feita para acesso desconhecido ou variável, com taxas de monitoramento, mas sem taxas de recuperação."
  reference-architectures-118:
    q: Arquivos de entrada brutos devem ser mantidos por 7 anos, quase nunca são lidos e a restauração pode levar horas. Como armazená-los com o menor custo?
    a: Uma regra de **S3 Lifecycle** que faz a transição deles para o **S3 Glacier Deep Archive**, a classe de menor custo.
  reference-architectures-119:
    q: Uma regra de ciclo de vida move arquivos para o Glacier Deep Archive e outra os exclui 30 dias depois. Por que a fatura veio maior que o esperado?
    a: A **duração mínima de armazenamento** do Deep Archive é de **180 dias**. Excluir antes disso ainda gera cobrança pelos dias restantes.
  reference-architectures-120:
    q: A equipe de operações precisa ser alertada quando um job do Batch falha definitivamente. O que se encaixa sem polling?
    a: O Batch envia **eventos de mudança de status de job ao EventBridge**; uma regra que corresponde a jobs FAILED envia o evento para um **tópico do SNS**.
diagrams:
  cost-optimized-batch-processing:
    title: Jobs em lote acionados por arquivo em Spot com fallback On-Demand e armazenamento em camadas
    nodes:
      producers:
        label: Produtores de dados
        sub: arquivos diários
      input:
        label: Bucket de entrada
      eb:
        sub: objeto criado
      archive:
        sub: regra de ciclo de vida
        info: Classe de menor custo, recuperação em horas, duração mínima de armazenamento de 180 dias.
      queue:
        label: Fila de jobs
        info: "Tenta seus ambientes de computação em ordem crescente: Spot primeiro, depois On-Demand."
      sns:
        label: Tópico do SNS
        sub: alerta de falha
      spot:
        label: Spot Instances
        sub: ambiente comp. 1
        info: Usa SPOT_PRICE_CAPACITY_OPTIMIZED. Os jobs têm estratégia de novas tentativas, pois a capacidade Spot pode ser recuperada com aviso de dois minutos.
      failrule:
        label: Regra de job com falha
      od:
        sub: ambiente comp. 2
      ecr:
        sub: imagens dos jobs
      output:
        label: Bucket de saída
        info: "Resultados com acesso imprevisível: sem taxas de recuperação, pequena taxa de monitoramento por objeto."
      sp:
        sub: linha de base estável
        info: Um Compute Savings Plan compromete um valor estável em USD por hora de uso e também se aplica ao Fargate e ao Lambda.
    groups:
      - Região
    steps:
      - Um Compute Savings Plan cobre a parte estável do uso On-Demand a uma tarifa menor.
      - Produtores enviam arquivos de entrada para um bucket do S3.
      - Com o EventBridge habilitado no bucket, uma regra corresponde aos novos objetos e envia um job para a fila de jobs do Batch.
      - A fila tenta o ambiente de computação Spot primeiro. O Batch inicia instâncias Spot nos pools com menor chance de interrupção e menor preço, e elas baixam a imagem do job do ECR.
      - Se o ambiente Spot não puder assumir os jobs, a fila tenta o ambiente On-Demand em seguida.
      - Os jobs gravam os resultados em um bucket no S3 Intelligent-Tiering, pois ninguém sabe com que frequência cada resultado será lido.
      - Uma regra de ciclo de vida move os arquivos de entrada brutos para o S3 Glacier Deep Archive após a conclusão do processamento.
      - Se o Spot recuperar uma instância, a estratégia de novas tentativas executa o job novamente. Quando um job ainda termina como FAILED, o evento de status do Batch corresponde a uma regra do EventBridge que alerta a equipe via SNS.
---
Questões de custo sobre trabalho em lote descrevem uma carga noturna ou orientada a eventos, informam que ela pode ser interrompida ou precisa terminar até a manhã e pedem o design mais barato. A resposta combina o serviço de computação adequado, a opção de compra certa para cada parte da carga e classes de armazenamento que acompanham o uso dos dados.

### Como funciona

1. Com o EventBridge habilitado no bucket de entrada, uma regra envia um job para uma fila de jobs do AWS Batch a cada novo arquivo.
2. A fila tenta primeiro um ambiente de computação Spot e depois um On-Demand. Uma estratégia de novas tentativas reexecuta os jobs que perdem sua instância Spot.
3. Um Compute Savings Plan cobre a linha de base estável On-Demand; o Spot cobre a parte flexível.
4. Os resultados vão para o S3 Intelligent-Tiering. Uma regra de ciclo de vida move a entrada bruta para o Glacier Deep Archive.
5. Eventos de status de job do Batch vão para o EventBridge, permitindo que uma regra alerte a equipe via SNS quando um job falha.

| Necessidade | Computação |
|---|---|
| Tarefas curtas, até 30 min | Lambda |
| Jobs em contêiner, agendador gerenciado | AWS Batch |
| Hadoop ou Spark em grandes conjuntos de dados | Amazon EMR |
| Contêineres sem gerenciar instâncias | Fargate |

| Carga | Opção de compra |
|---|---|
| Interrompível, início flexível | Spot Instances |
| Linha de base estável 24/7, a família de instâncias pode mudar | Compute Savings Plans |
| Curta, imprevisível, sem interrupção | On-Demand |

| Padrão de acesso | Classe de armazenamento |
|---|---|
| Desconhecido ou variável | S3 Intelligent-Tiering |
| Cerca de uma vez por mês, acesso em milissegundos | S3 Standard-IA |
| Menos de uma vez por ano, horas para restaurar | S3 Glacier Deep Archive |

### Dicas para a prova

- Se a questão mencionar jobs em lote que podem ser interrompidos com o menor custo, pense em Spot, pois é capacidade ociosa com grande desconto.
- Se a questão mencionar executar jobs em lote em contêineres sem gerenciar um agendador, pense em AWS Batch.
- Se a questão mencionar Spark ou Hadoop, pense em EMR.
- Se a questão mencionar uma linha de base estável entre EC2, Fargate e Lambda, pense em Compute Savings Plans.
- Se a questão mencionar que os padrões de acesso são desconhecidos, pense em S3 Intelligent-Tiering.
- Se a questão mencionar manter dados por anos e raramente lê-los, pense em uma regra de ciclo de vida para o Glacier Deep Archive.

### Para lembrar

- Tempo limite do Lambda: no máximo 1.800 segundos (30 minutos).
- Spot: até 90% de desconto, aviso de interrupção de dois minutos; projete jobs para tentar novamente.
- Savings Plans e Reserved Instances: até 72% de desconto; Savings Plans não são vinculados a uma configuração de instância.
- Durações mínimas de armazenamento: 30 dias para as classes IA, 90 para Glacier Instant e Flexible Retrieval, 180 para Deep Archive.

> **Pegadinha:** Spot é a computação mais barata, mas não serve para trabalhos que não podem ser interrompidos ou reexecutados. Coloque a parte estável e obrigatória em um Savings Plan ou On-Demand.
