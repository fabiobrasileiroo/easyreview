---
source: 2c863ad09d99
title: Clusters Kafka gerenciados
facts:
  what: O Amazon MSK é um serviço totalmente gerenciado para criar e executar aplicações que usam Apache Kafka para processar dados em streaming.
  data-plane: O Amazon MSK executa o plano de controle (criar, atualizar e excluir clusters), enquanto as aplicações continuam usando operações padrão do Apache Kafka para criar tópicos e produzir e consumir dados.
  brokers-per-az: Um cluster MSK Provisioned tem pelo menos um nó broker em cada Zona de Disponibilidade escolhida.
  recovery: O Amazon MSK detecta falhas de brokers e substitui brokers com problemas automaticamente para que produtores e consumidores continuem funcionando.
  serverless: O MSK Serverless executa o Apache Kafka sem gerenciar nem escalar a capacidade do cluster; ele provisiona e escala a capacidade e gerencia as partições de tópicos automaticamente.
  serverless-iam: O MSK Serverless exige controle de acesso do IAM e não oferece suporte a ACLs do Apache Kafka.
  connect-replicator: O MSK Connect transmite dados entre clusters Kafka e outros sistemas, e o MSK Replicator copia dados entre clusters MSK Provisioned na mesma Região ou em Regiões diferentes.
  three-az: Para alta disponibilidade, a AWS recomenda um cluster em três Zonas de Disponibilidade e um fator de replicação de tópico de pelo menos 3; com fator 1, as partições podem ficar offline durante uma atualização contínua.
  min-isr: Defina min.insync.replicas para no máximo o fator de replicação menos 1; com três réplicas, o valor 2 mantém o tópico disponível quando uma réplica está offline.
  replicator-managed: O MSK Replicator é serverless e escala sozinho, enquanto você configura e executa a ferramenta open source Apache MirrorMaker 2.0 por conta própria, com mais controle e suporte para qualquer cluster Kafka e para outras contas da AWS.
  replicator-two-way: Para dois clusters MSK que aceitam gravações, crie um Replicator em cada direção; nomes de tópicos com prefixo evitam a cobrança extra de processamento de dados gerada por nomes idênticos.
cards:
  msk-001:
    q: Uma empresa executa Apache Kafka autogerenciado no EC2 e quer que a AWS gerencie os brokers mantendo seus produtores e consumidores Kafka inalterados. Qual serviço se encaixa?
    a: |-
      **Amazon MSK**.
      As aplicações mantêm as APIs do Kafka; a AWS executa os brokers e substitui os que falham.
  msk-002:
    q: Uma equipe quer Apache Kafka na AWS sem dimensionar nem escalar brokers. Qual opção se encaixa?
    a: MSK Serverless, que provisiona e escala a capacidade e gerencia partições automaticamente.
  msk-003:
    q: Um cluster MSK Serverless pode ser protegido com ACLs do Apache Kafka?
    a: Não. O MSK Serverless exige controle de acesso do IAM; ACLs do Kafka não são suportadas.
  msk-004:
    q: Tópicos Kafka no Amazon MSK precisam ser copiados para um cluster em outra Região para recuperação de desastres. Qual recurso gerenciado se encaixa?
    a: MSK Replicator, que replica dados entre clusters MSK Provisioned entre Regiões.
  msk-005:
    q: Uma nova aplicação de streaming precisa de ingestão gerenciada e a equipe não tem código nem conhecimento de Kafka. Outra equipe baseada em Kafka já tem código Kafka existente. Qual serviço da AWS se encaixa em cada caso?
    a: |-
      - Sem código Kafka: **Amazon Kinesis Data Streams**.
      - Com código Kafka existente: **Amazon MSK**, que mantém as APIs do Kafka.
  msk-080:
    q: Qual quantidade de Zonas de Disponibilidade, fator de replicação e `min.insync.replicas` a AWS recomenda para um tópico do Amazon MSK durável e altamente disponível?
    a: |-
      **Três** Zonas de Disponibilidade, fator de replicação de pelo menos **3** e `min.insync.replicas` igual a **2** para três réplicas.
      Assim, o tópico permanece disponível quando uma réplica fica offline.
  msk-081:
    q: Uma equipe copia tópicos entre clusters Amazon MSK na mesma conta e não quer executar nem escalar a ferramenta de cópia. MSK Replicator ou Apache MirrorMaker 2.0?
    a: |-
      **MSK Replicator**. Ele é gerenciado e escala sozinho.
      O MirrorMaker 2.0 exige configuração e monitoramento próprios. Escolha-o para regras personalizadas ou clusters em contas diferentes.
  msk-082:
    q: Dois clusters Amazon MSK em Regiões diferentes devem receber cada um as gravações do outro. Um único MSK Replicator é suficiente?
    a: |-
      Não. Crie **um Replicator para cada direção**.
      Use nomes de tópicos com prefixo, porque nomes idênticos fazem cada Replicator processar os dados duas vezes.
---
O Amazon MSK é Apache Kafka gerenciado. Escolha-o quando a aplicação ou a equipe já usa Kafka; para um novo stream nativo da AWS, o Amazon Kinesis Data Streams costuma ser mais simples.

### Como funciona

1. Crie um cluster MSK Provisioned (escolha a quantidade de brokers por Zona de Disponibilidade e o tipo) ou um cluster MSK Serverless.
2. Produtores e consumidores se conectam com clientes Kafka padrão para criar tópicos e transmitir dados.
3. O MSK monitora os brokers e substitui os que falham.
4. O MSK Connect move dados de e para outros sistemas; o MSK Replicator copia tópicos entre clusters e Regiões.
5. Para tópicos duráveis, distribua três réplicas por três Zonas de Disponibilidade e defina `min.insync.replicas` como 2.

### Dicas para a prova

- Se a questão mencionar aplicações Apache Kafka existentes ou APIs do Kafka, pense em Amazon MSK.
- Se a questão mencionar Kafka sem gerenciar capacidade, pense em MSK Serverless.
- Se a questão mencionar stream em tempo real sem requisito de Kafka, pense em Kinesis Data Streams.
- Se a questão mencionar copiar tópicos MSK com o menor esforço operacional, pense em MSK Replicator, porque o MirrorMaker 2.0 é executado em infraestrutura que você gerencia.
- Se a questão mencionar que um tópico Kafka precisa sobreviver à perda de um broker, pense em fator de replicação 3 com `min.insync.replicas` 2, porque o tópico permanece disponível com uma réplica offline.

### Para lembrar

- Pelo menos um broker por Zona de Disponibilidade escolhida em um cluster provisionado.
- MSK Serverless: capacidade e partições automáticas; apenas controle de acesso do IAM.
- MSK Connect para conectores; MSK Replicator para cópias entre clusters e entre Regiões.
- Tópico durável: 3 Zonas de Disponibilidade, fator de replicação 3, `min.insync.replicas` 2.

> **Pegadinha:** O MSK mantém as APIs do Kafka. Migrar uma aplicação Kafka para o Kinesis Data Streams exige reescrever produtores e consumidores; portanto, "sem alterações de código" aponta para o MSK.
