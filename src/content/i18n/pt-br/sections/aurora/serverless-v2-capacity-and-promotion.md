---
source: d1f4b9d2c077
title: Capacidade e promoção do Serverless v2
facts:
  compute: O Aurora Serverless v2 escala a capacidade de computação de cada gravador (writer) ou leitor (reader) dentro de um intervalo de capacidade mínima e máxima no nível do cluster.
  acu: Uma unidade de capacidade do Aurora (ACU) representa aproximadamente 2 GiB de memória com recursos correspondentes de CPU e rede.
  range: Um cluster precisa definir ServerlessV2ScalingConfiguration antes que instâncias da classe db.serverless possam ser adicionadas.
  nondisruptive: O Aurora Serverless v2 pode escalar durante conexões abertas e transações ativas, sem aguardar um momento ocioso nem interromper as operações atuais do banco de dados.
  mixed: Clusters do Aurora podem combinar instâncias provisionadas e Serverless v2.
  provisioned-writer: Com um gravador (writer) provisionado, um leitor (reader) Serverless v2 de nível 0 ou 1 usa o equivalente em ACUs da memória do gravador como seu piso de capacidade.
  storage: O Serverless v2 usa o mesmo armazenamento Aurora de seis cópias e três Zonas de Disponibilidade da capacidade provisionada; o escalonamento de computação não redimensiona os dados armazenados.
  nonzero: Definir a capacidade mínima como 0.5 ACU ou superior desativa a pausa automática (auto-pause).
  pause-cost: A pausa automática (auto-pause) pode reduzir os custos de capacidade de instância durante períodos sem conexões de usuário; uma instância Serverless v2 pausada não gera cobrança de capacidade de instância, enquanto as cobranças de armazenamento e outras do cluster continuam.
  resume: Uma conexão a uma instância pausada automaticamente precisa aguardar sua retomada, portanto as aplicações devem tolerar a latência de retomada.
  reader-count: As políticas de contagem de leitores (readers) do Aurora Auto Scaling não são suportadas para o Serverless v2; crie os leitores antecipadamente e deixe que eles escalem a computação.
  convert-provisioned: Uma instância de banco de dados Aurora provisionada pode ser convertida para Serverless v2 modificando sua classe de instância; para manter baixo o tempo de inatividade do gravador (writer), converta ou adicione um leitor (reader) Serverless v2 e depois faça failover para ele.
  acu-per-second: O Aurora Serverless mede a capacidade em Aurora Capacity Units (ACUs) e as cobra por segundo.
  scaling-load: O Aurora Serverless v2 ajusta a capacidade de computação de cada instância usando sua utilização de CPU, memória e rede, incluindo a atividade da aplicação e o trabalho em segundo plano do banco de dados.
  use-cases: A AWS lista novas aplicações de tamanho de banco de dados desconhecido e aplicações multi-tenant como casos de uso para o Aurora Serverless, pois cada banco de dados obtém sua capacidade automaticamente.
cards:
  aurora-006:
    q: Uma carga de trabalho do Aurora tem picos imprevisíveis. O que o Serverless v2 escala, e o escalonamento comum de capacidade exige conexões ociosas?
    a: Ele escala a capacidade de computação de cada gravador (writer) ou leitor (reader) dentro do intervalo de ACUs do cluster. Uma ACU inclui cerca de 2 GiB de memória com CPU e rede. O escalonamento de capacidade pode ocorrer durante conexões abertas e transações ativas.
  aurora-029:
    q: Uma equipe quer capacidade do Aurora Serverless v2 para algumas instâncias enquanto mantém instâncias provisionadas no mesmo cluster. Isso é suportado?
    a: Sim. Um cluster do Aurora pode combinar instâncias provisionadas e Serverless v2.
  aurora-030:
    q: Pausar automaticamente uma instância do Aurora Serverless v2 interrompe todas as cobranças do cluster e permite conexões imediatas?
    a: Não. As cobranças de capacidade de instância são pausadas, mas o armazenamento e outras cobranças continuam. Novas conexões aguardam a retomada.
  aurora-041:
    q: Um cluster Aurora provisionado precisa migrar seu gravador (writer) para Serverless v2 devido a picos de tráfego, com pouco tempo de inatividade. Qual é o caminho usual?
    a: Adicione (ou converta) um leitor (reader) Serverless v2 e depois faça failover para que ele se torne o gravador. Nenhum novo cluster ou migração de dados é necessário.
  aurora-050:
    q: Como a computação do Amazon Aurora Serverless v2 é cobrada?
    a: Em Aurora Capacity Units (ACUs), cobradas por segundo conforme a capacidade escala.
  aurora-063:
    q: Quais sinais de recursos direcionam o escalonamento de computação de uma instância de banco de dados do Amazon Aurora Serverless v2?
    a: Utilização de CPU, memória e rede. A carga medida inclui consultas da aplicação e trabalho em segundo plano do banco de dados.
  aurora-064:
    q: Uma aplicação usa o Amazon Aurora Serverless v2 apenas durante janelas ocasionais de processamento e tolera latência de retomada. Como a pausa automática (auto-pause) pode reduzir o custo do período ocioso?
    a: Pausando instâncias não utilizadas para eliminar suas cobranças de capacidade de instância durante esses períodos. As cobranças de armazenamento e outras do cluster continuam.
  aurora-084:
    q: Um fornecedor de software executa um banco de dados Amazon Aurora por locatário (tenant), e ninguém consegue prever quais locatários estarão ocupados. O que evita dimensionar cada banco de dados manualmente?
    a: |-
      **Aurora Serverless v2 para cada banco de dados de locatário (tenant)**, com uma capacidade mínima e máxima.
      Cada um escala por conta própria. O mesmo motivo o torna adequado para uma nova aplicação de tamanho desconhecido.
diagrams:
  aurora-serverless-promotion-tiers:
    title: Níveis de promoção escolhem capacidade compartilhada ou independente
    nodes:
      writer:
        label: Gravador (Writer)
        sub: capacidade de computação atual
      ready:
        label: Nível 0 ou 1
        sub: piso acompanha o gravador
      independent:
        label: Nível 2 a 15
        sub: escala de forma independente
        info: Leitores independentes permanecem dentro do intervalo do cluster e podem precisar escalar para cima após a promoção.
    edges:
      writer>ready: piso de capacidade
    steps:
      - Um leitor de nível 0 ou 1 mantém seu mínimo vinculado à capacidade do gravador dentro do máximo configurado.
---
O Aurora Serverless v2 altera a capacidade de computação do banco de dados conforme a carga varia. Cada gravador (writer) ou leitor (reader) usa Aurora Capacity Units (ACUs), que combinam cerca de 2 GiB de memória com os recursos correspondentes de CPU e rede. Os dados armazenados do cluster permanecem separados do escalonamento de computação.

### Como funciona

1. Defina o intervalo de capacidade mínima e máxima do cluster antes de adicionar instâncias Serverless. Cada instância tem sua própria capacidade atual dentro desse intervalo.
2. O Aurora monitora a utilização de CPU, memória e rede proveniente da atividade da aplicação e do trabalho em segundo plano do banco de dados. Ele ajusta a capacidade durante conexões e transações ativas, sem aguardar o banco de dados ficar ocioso.
3. Instâncias provisionadas e Serverless podem coexistir. Um leitor Serverless no nível de promoção 0 ou 1 usa o equivalente em ACUs da memória de um gravador provisionado como seu piso de capacidade.
4. Para mover um gravador provisionado para o Serverless v2, adicione ou converta um leitor Serverless e faça failover para promovê-lo. O cluster e os dados existentes permanecem no lugar.
5. Quando uma instância entra em pausa automática (auto-pause), a cobrança de capacidade de computação é interrompida, mas o armazenamento e outras cobranças do cluster continuam. Uma nova conexão aguarda a retomada da instância.

### Dicas para a prova

- Se a questão mencionar carga de banco de dados imprevisível com transações ativas, pense em Serverless v2, pois ele escala a computação da instância sem aguardar conexões ociosas.
- Se a questão mencionar atividade ocasional de banco de dados com períodos ociosos e latência de retomada aceitável, pense em auto-pause, pois ele remove as cobranças de capacidade de instância enquanto a instância está pausada.
- Se a questão mencionar que um gravador provisionado precisa migrar para Serverless com pouco tempo de inatividade, pense em adicionar ou converter um leitor Serverless e promovê-lo por meio de failover, pois o cluster e os dados permanecem no lugar.
- Se a questão mencionar que um leitor Serverless precisa estar pronto para substituir um gravador provisionado, pense no nível 0 ou 1, pois seu piso de capacidade usa o equivalente em ACUs da memória do gravador.
- Se a questão mencionar uma nova aplicação de tamanho desconhecido, ou muitos bancos de dados de locatários (tenants) com cargas diferentes, pense em Aurora Serverless v2, pois a capacidade acompanha cada banco de dados.

### Para lembrar

- Uma ACU inclui cerca de 2 GiB de memória com CPU e rede correspondentes.
- Instâncias provisionadas e Serverless podem coexistir em um cluster.
- Instâncias pausadas não têm cobrança de capacidade de computação; o armazenamento e outras cobranças do cluster continuam.
- O escalonamento usa a utilização de CPU, memória e rede, incluindo trabalho em segundo plano do banco de dados.
- Capacidade Serverless: ACUs cobradas por segundo.

> **Pegadinha:** O escalonamento normal de capacidade pode ocorrer durante transações ativas, mas uma conexão a uma instância pausada precisa aguardar sua retomada.
