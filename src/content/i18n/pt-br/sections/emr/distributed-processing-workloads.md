---
source: 435b01da370b
title: Cargas de trabalho de processamento distribuído
facts:
  platform: O Amazon EMR é uma plataforma de cluster gerenciada para frameworks de processamento de dados, incluindo Apache Hadoop e Apache Spark.
  s3: As etapas de processamento do EMR podem usar entrada no Amazon S3 e gravar saída no S3.
  text-input: O formato de entrada padrão do Hadoop é arquivo de texto com linhas separadas por quebra de linha.
  ec2: Um cluster do EMR on EC2 é um conjunto de instâncias EC2 chamadas de nós.
  primary: O nó primário coordena as tarefas e monitora a integridade do cluster.
  core: Os nós principais (core) executam tarefas e armazenam dados no HDFS.
  task: Os nós de tarefa executam tarefas sem armazenar dados no HDFS e são opcionais.
  core-loss: Encerrar nós principais (core) gera risco de perda de dados no HDFS.
  task-loss: Os nós de tarefa não mantêm dados persistentes no HDFS, tornando-os adequados para capacidade Spot.
  spot-primary: O encerramento de um único nó primário encerra o cluster.
  ha: Clusters com três nós primários podem fazer failover e substituir um nó primário com falha.
  ha-versions: A alta disponibilidade para grupos de instâncias é compatível a partir do EMR 5.23.0; o suporte para frotas de instâncias começa em versões posteriores especificadas.
  ondemand: Para cargas de trabalho com dados críticos, a AWS sugere nós primários e principais (core) On-Demand com nós de tarefa Spot.
  spot: O EC2 pode interromper Spot Instances quando precisar recuperar a capacidade.
  yarn-six: A partir do EMR 6.x, os rótulos de nó do YARN vêm desabilitados por padrão e os processos primários da aplicação podem ser executados em nós principais (core) ou de tarefa.
  yarn-config: Habilitar os rótulos de nó do YARN e definir a expressão de rótulo primário da aplicação como CORE restringe esses processos aos nós principais (core).
  bootstrap: As ações de bootstrap são executadas após a inicialização da instância e antes da instalação das aplicações e do processamento de dados, inclusive em nós adicionados posteriormente.
  bootstrap-limit: Um cluster pode ter até 16 ações de bootstrap.
  steps: As etapas (steps) do EMR são unidades de trabalho enviadas a um cluster para processamento pelo software instalado.
  terminate: Um cluster pode ser configurado para ser encerrado automaticamente após sua última etapa.
  fleets: As frotas de instâncias suportam uma combinação de tipos de instância e capacidades de destino para instâncias On-Demand e Spot.
  s3a: O EMR 7.10.0 e versões posteriores usam S3A por padrão para esquemas de arquivos do S3; o EMRFS ainda pode ser configurado.
  emrfs: Antes do EMR 7.10.0, s3:// e s3n:// usavam o EMRFS.
  release-date: O EMR 7.10.0 foi lançado inicialmente em agosto de 2025.
  serverless: O EMR Serverless executa frameworks de big data sem configurar, gerenciar e escalar clusters ou servidores.
  eks: O EMR on EKS envia jobs do Spark no EKS sem provisionar clusters do EMR.
  hdfs-intermediate: O HDFS do EMR pode armazenar em cache resultados intermediários de jobs.
  hdfs-ephemeral: O armazenamento HDFS do EMR é recuperado quando o cluster é encerrado.
  emrfs-custom-key: A criptografia no lado do cliente do EMRFS pode usar um provedor de chaves Java personalizado para descriptografar objetos do S3 após o download.
  managed-scaling: O escalonamento gerenciado (managed scaling) do Amazon EMR adiciona ou remove instâncias do cluster automaticamente conforme a carga de trabalho muda, usando métricas do cluster para equilibrar custo e velocidade.
  kinesis-spark: O EMR 7.1.0 e versões posteriores incluem um conector do Spark Structured Streaming que lê o Kinesis Data Streams com consumidores de taxa de transferência compartilhada ou fan-out aprimorado.
  studio: O EMR Studio é um ambiente web com notebooks Jupyter gerenciados que rodam em clusters do EMR; os usuários entram via IAM ou IAM Identity Center.
  hdfs-aware: O HDFS é rápido e tem ciência da localização dos dados entre os nós do Hadoop que gerenciam o cluster e os que gerenciam as etapas individuais.
  notebook-storage: O EMR Studio salva células de notebook em intervalos regulares no local do Amazon S3 associado ao Studio.
cards:
  emr-001:
    q: Uma equipe precisa de uma plataforma gerenciada para processar um grande conjunto de dados com Apache Spark. Qual serviço da AWS é o mais adequado?
    a: O Amazon EMR executa frameworks de processamento de dados, como Apache Spark e Hadoop.
  emr-002:
    q: Uma equipe quer processar dados armazenados no Amazon S3 usando um cluster gerenciado do Hadoop. Qual serviço da AWS é o mais adequado?
    a: O Amazon EMR pode executar etapas de processamento do Hadoop que leem entradas do S3 e gravam saídas no S3.
  emr-003:
    q: Uma carga de trabalho do Amazon EMR on EC2 usa o HDFS para armazenamento do cluster. Quais nós armazenam esses dados e executam tarefas de processamento?
    a: Nós principais (core). Encerrá-los gera risco de perda de dados no HDFS.
  emr-004:
    q: Um cluster do Amazon EMR com dados críticos precisa de capacidade de processamento mais barata, mantendo os dados do HDFS fora de instâncias interrompíveis. Qual combinação de capacidade é adequada?
    a: Use nós primários e principais (core) On-Demand com nós de tarefa Spot. Os nós de tarefa não armazenam dados persistentes no HDFS.
  emr-005:
    q: Um cluster do Amazon EMR precisa de capacidade de processamento extra sem adicionar armazenamento HDFS. Qual tipo de nó é o mais adequado?
    a: Os nós de tarefa executam tarefas de processamento sem armazenar dados no HDFS. Eles são opcionais.
  emr-006:
    q: Um cluster do Amazon EMR deve tolerar a falha de um nó primário. Qual configuração oferece suporte a failover?
    a: Use um cluster com três nós primários. Ele pode fazer failover e substituir um nó primário com falha.
  emr-007:
    q: Uma equipe quer adicionar computação interrompível a um cluster do Amazon EMR que armazena dados no HDFS. Por que os nós de tarefa são uma escolha adequada?
    a: Os nós de tarefa não mantêm dados persistentes no HDFS, portanto são adequados para capacidade Spot.
  emr-008:
    q: Um cluster do Amazon EMR precisa de configuração personalizada em cada nó antes do início do processamento de dados. Qual recurso é o mais adequado?
    a: Use ações de bootstrap. Elas são executadas após a inicialização da instância e antes da instalação das aplicações e do processamento, inclusive em nós adicionados posteriormente.
  emr-009:
    q: Um job noturno de processamento no Amazon EMR deve liberar seu cluster após a conclusão do trabalho. Qual opção é adequada?
    a: Configure o cluster para ser encerrado automaticamente após sua última etapa.
  emr-010:
    q: Um job de processamento do Amazon EMR precisa de entrada e saída duráveis fora do cluster. Qual serviço de armazenamento suas etapas podem usar?
    a: Amazon S3. As etapas de processamento do EMR podem ler entrada do S3 e gravar saída lá.
  emr-011:
    q: Uma equipe precisa de processamento Spark sem configurar ou escalar clusters ou servidores. Qual opção do Amazon EMR é adequada?
    a: O Amazon EMR Serverless executa frameworks de big data sem configurar, gerenciar ou escalar clusters ou servidores.
  emr-012:
    q: Uma equipe já executa o Amazon EKS e quer enviar jobs do Spark sem provisionar clusters do Amazon EMR. Qual opção do EMR é adequada?
    a: O Amazon EMR on EKS executa jobs do Spark no EKS sem provisionar clusters do EMR.
  emr-017:
    q: Um job do Amazon EMR armazena resultados intermediários em cache no HDFS. O que acontece com esses resultados quando o cluster termina?
    a: O armazenamento HDFS é recuperado.
  emr-018:
    q: Como o Amazon EMR pode descriptografar objetos do S3 criptografados no lado do cliente com uma chave fornecida pela aplicação?
    a: Configure a criptografia no lado do cliente do EMRFS com um provedor de chaves Java personalizado.
  emr-016:
    q: Um cluster do Amazon EMR executa jobs do Spark cuja carga varia ao longo do dia. Como o cluster pode adicionar e remover instâncias automaticamente para acompanhar a carga de trabalho?
    a: Ative o escalonamento gerenciado (managed scaling) do Amazon EMR. Ele redimensiona o cluster a partir de métricas do cluster para equilibrar custo e velocidade.
  emr-093:
    q: Uma aplicação Spark Structured Streaming no Amazon EMR lê do Apache Kafka e precisa ler do Amazon Kinesis Data Streams. É necessário migrar para outro framework?
    a: Não. A partir do EMR 7.1.0, a versão inclui um conector do Kinesis Data Streams para Spark; assim, apenas a origem muda e o framework permanece.
  emr-094:
    q: Cientistas de dados precisam de notebooks em clusters do Amazon EMR e devem entrar com suas identidades corporativas. Qual recurso é adequado?
    a: EMR Studio. Ele oferece notebooks Jupyter gerenciados em clusters do EMR e funciona com o IAM Identity Center.
  emr-100:
    q: Várias etapas de um único cluster do Amazon EMR reutilizam os mesmos dados intermediários. Por que escolher o HDFS em vez do Amazon S3 para isso?
    a: |-
      O HDFS é **rápido** e sabe quais nós mantêm os dados, permitindo que o trabalho rode perto deles.
      Mantenha os resultados finais no S3, pois o HDFS termina com o cluster.
  emr-101:
    q: Um cluster do Amazon EMR usado a partir do EMR Studio é encerrado. O notebook é perdido?
    a: |-
      Não. O EMR Studio salva notebooks no **Amazon S3**, separado do cluster.
      Anexe o Workspace a outro cluster.
diagrams:
  emr-node-roles:
    title: Papéis dos nós no EMR on EC2
    nodes:
      primary:
        label: Nó primário
      core:
        label: Nó principal (core)
        sub: Tarefas e HDFS
      task:
        label: Nó de tarefa
        sub: Apenas tarefas
    steps:
      - O nó primário coordena os nós principais (core), que processam tarefas e armazenam dados no HDFS.
      - O nó primário coordena os nós de tarefa opcionais, que processam tarefas sem armazenamento HDFS.
---
O Amazon EMR é uma plataforma gerenciada para executar frameworks de processamento distribuído de dados, como Apache Spark e Hadoop. Os exemplos abaixo usam o EMR on EC2, em que um cluster é um grupo de máquinas trabalhando nos dados.

O EMR Serverless executa frameworks de big data sem gerenciar clusters ou servidores. O EMR on EKS executa jobs do Spark em um cluster EKS sem provisionar clusters do EMR.

### Como funciona

1. Escolha as aplicações de processamento e crie um cluster EC2. Cada instância EC2 é um nó.
2. As ações de bootstrap, scripts que personalizam os nós, são executadas antes de o EMR instalar as aplicações selecionadas. Elas também são executadas em nós adicionados depois.
3. O nó primário coordena o trabalho. Os nós principais (core) processam tarefas e armazenam dados no HDFS (Hadoop Distributed File System). Os nós de tarefa opcionais processam tarefas sem armazenamento HDFS.
4. Envie etapas (steps), unidades de trabalho para as aplicações instaladas. Entrada e saída podem ficar no Amazon S3.
5. Configure o cluster para aguardar mais trabalho ou encerrar após a última etapa.

| Nó | Função | Consequência da perda |
| --- | --- | --- |
| Primário | Coordena o trabalho e monitora a integridade. | Perder o único primário encerra o cluster; um cluster com três primários faz failover. |
| Principal (core) | Executa tarefas e armazena dados no HDFS. | O encerramento gera risco de perda de dados no HDFS. |
| Tarefa (task) | Executa tarefas sem armazenar dados no HDFS. | Dados persistentes do HDFS não ficam no nó. |

### Dicas para a prova

- Se a questão mencionar armazenamento mais rápido entre etapas, pense em HDFS, pois o processamento pode rodar perto dos dados.
- Se a questão mencionar cache de resultados intermediários para um único cluster, pense em HDFS, pois seu armazenamento é recuperado quando o cluster termina.
- Se a questão mencionar que o EMRFS precisa descriptografar dados do S3 com uma chave fornecida, pense em um provedor de chaves personalizado no lado do cliente, pois o cliente EMRFS descriptografa os objetos baixados.
- Se a questão mencionar processamento Spark gerenciado em grandes conjuntos de dados, pense em EMR, pois ele executa frameworks de processamento distribuído.
- Se a questão mencionar processamento Hadoop de arquivos de log separados por quebra de linha no S3, pense em EMR, pois ele pode ler entradas do S3 e o Hadoop aceita texto separado por quebra de linha por padrão.
- Se a questão mencionar HDFS com dados críticos e computação extra mais barata, pense em nós primários e principais (core) On-Demand mais nós de tarefa Spot, pois os nós de tarefa não armazenam dados no HDFS.
- Se a questão mencionar tolerar a falha de um nó primário, pense em três nós primários, pois o EMR pode fazer failover para um nó em espera e substituir o nó com falha.
- Se a questão mencionar instalar software personalizado antes das aplicações do EMR, pense em ação de bootstrap, pois ela roda antes da instalação das aplicações.
- Se a questão mencionar Spark no EMR precisando ler um stream do Kinesis, pense no conector integrado do EMR 7.1.0 e posterior, pois nenhum consumidor personalizado é necessário.
- Se a questão mencionar notebooks para uma equipe em clusters do EMR, pense em EMR Studio, pois ele fornece notebooks Jupyter gerenciados com login via IAM Identity Center.

### Para lembrar

- Com grupos de instâncias, o EMR 5.23.0 e posterior suportam três nós primários para alta disponibilidade. Frotas de instâncias exigem uma versão posterior compatível.
- Um cluster pode especificar até 16 ações de bootstrap.
- O EMR 7.10.0, lançado em agosto de 2025, tornou o S3A o conector padrão do S3. Versões anteriores usavam o EMRFS para `s3://` e `s3n://`; o EMRFS continua configurável.
- Spot Instances são capacidade EC2 interrompível. Um nó de tarefa Spot pode ser perdido sem perder dados persistentes do HDFS nesse nó, mas o trabalho em execução ainda pode ser afetado.
- No EMR 6.x, os rótulos de nó do YARN vêm desabilitados por padrão. O YARN gerencia recursos da aplicação; habilite os rótulos e use a expressão `CORE` para restringir processos primários da aplicação aos nós principais (core).
- Os notebooks do EMR Studio são armazenados no S3, não no cluster.
- As frotas de instâncias podem misturar tipos de instância e capacidade On-Demand e Spot.

> **Pegadinha:** Os nós de tarefa Spot não armazenam dados no HDFS, mas não presuma que os processos primários da aplicação sempre rodam em nós principais (core). O EMR 6.x desabilita rótulos de nó por padrão.
