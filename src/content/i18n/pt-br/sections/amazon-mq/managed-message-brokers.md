---
source: ede2e57aec43
title: Brokers de mensagens gerenciados
facts:
  what: O Amazon MQ é um serviço de broker de mensagens gerenciado para Apache ActiveMQ Classic e RabbitMQ que cuida da configuração, operação e manutenção do broker.
  migrate: Brokers de mensagens existentes podem ser migrados para o Amazon MQ sem reescrever o código de mensageria.
  activemq-protocols: Os brokers ActiveMQ no Amazon MQ aceitam AMQP, MQTT, MQTT over WebSocket, OpenWire e STOMP, todos sobre TLS.
  rabbitmq-protocol: Os brokers RabbitMQ no Amazon MQ aceitam AMQP 0-9-1 sobre TLS.
  active-standby: Um broker ActiveMQ ativo/em espera consiste em dois brokers em duas Zonas de Disponibilidade compartilhando armazenamento do Amazon EFS; se o ativo falhar ou estiver em manutenção, o em espera assume.
  single-instance: Um broker ActiveMQ de instância única é executado em uma Zona de Disponibilidade, com armazenamento do Amazon EBS nessa zona ou armazenamento do Amazon EFS distribuído entre zonas.
  rabbitmq-cluster: Uma implantação de cluster RabbitMQ no Amazon MQ consiste em três nós de broker entre Zonas de Disponibilidade atrás de um Network Load Balancer, compartilhando usuários, filas e estado.
  security: O Amazon MQ criptografa mensagens em repouso e em trânsito, e o acesso pode ser limitado a um endpoint privado na sua VPC.
  jms: O ActiveMQ fornece os recursos padrão do JMS, incluindo filas ponto a ponto e tópicos de publicação/assinatura no mesmo broker, além de transações JMS e distribuídas (XA).
  rabbitmq-routing: Os brokers RabbitMQ roteiam mensagens por meio de exchanges para filas, com tipos de exchange para padrões comuns de roteamento.
  mode-choice: A AWS recomenda um broker de instância única para avaliação e testes, e um broker ativo/em espera ou um cluster para produção.
  public-access: Um broker criado sem acessibilidade pública não pode ser alcançado de fora da sua VPC, e a AWS recomenda essa escolha em vez de um broker acessível publicamente.
cards:
  amazon-mq-001:
    q: Uma aplicação on-premises usa JMS sobre OpenWire e AMQP com um broker Apache ActiveMQ. A empresa quer um broker gerenciado na AWS sem alterar o código da aplicação. Qual serviço atende?
    a: |-
      **Amazon MQ** para ActiveMQ.
      Ele usa os mesmos protocolos, então o código não muda; SQS e SNS exigiriam reescrita.
  amazon-mq-002:
    q: Um broker do Amazon MQ para ActiveMQ precisa sobreviver à perda de uma Zona de Disponibilidade. Qual implantação atende?
    a: "Um broker ativo/em espera (active/standby): dois brokers em duas AZs com armazenamento compartilhado do Amazon EFS."
  amazon-mq-003:
    q: Quando o Amazon MQ fornece a camada de broker gerenciado, quais mecanismos de broker ele pode operar?
    a: O Amazon MQ gerencia Apache ActiveMQ Classic e RabbitMQ.
  amazon-mq-004:
    q: Uma carga de trabalho RabbitMQ no Amazon MQ precisa de alta disponibilidade entre Zonas de Disponibilidade. Qual implantação atende?
    a: "Uma implantação de cluster RabbitMQ: três nós entre AZs atrás de um Network Load Balancer."
  amazon-mq-005:
    q: Dispositivos IoT publicam com MQTT em um broker ActiveMQ autogerenciado que a empresa quer substituir por um serviço gerenciado. Qual serviço da AWS mantém o MQTT funcionando?
    a: Amazon MQ para ActiveMQ, que aceita MQTT (e MQTT over WebSocket).
  amazon-mq-017:
    q: Uma aplicação JMS usa filas e tópicos, além de transações distribuídas. Um único broker gerenciado da AWS consegue cobrir tudo isso?
    a: |-
      Sim, o Amazon MQ para ActiveMQ. Um único broker oferece filas JMS, tópicos e transações XA.
      A migração de um broker existente não exige reescrever o código de mensageria.
  amazon-mq-018:
    q: Um ambiente de testes precisa de um broker do Amazon MQ com o menor custo e tolera indisponibilidade. Qual modo de implantação atende?
    a: |-
      Um broker de instância única, recomendado pela AWS para avaliação e testes.
      Ele é executado em uma Zona de Disponibilidade, portanto a produção deve usar ativo/em espera ou um cluster.
  amazon-mq-019:
    q: Um broker do Amazon MQ é sempre privado a uma VPC?
    a: |-
      Não. Você escolhe a acessibilidade pública ao criá-lo.
      A AWS recomenda brokers sem ela, que não podem ser acessados de fora da VPC.
---
O Amazon MQ é a resposta para "migrar o broker sem alterações": aplicações criadas em ActiveMQ ou RabbitMQ mantêm seus protocolos e bibliotecas cliente, e a AWS executa, aplica patches e realiza failover dos brokers.

### Como funciona

1. Escolha o mecanismo (ActiveMQ Classic ou RabbitMQ) e o modo de implantação.
2. O Amazon MQ cria os brokers. Sem acessibilidade pública, o que a AWS recomenda, eles ficam acessíveis apenas dentro da sua VPC.
3. As aplicações se conectam com seu protocolo habitual sobre TLS.
4. O Amazon MQ aplica manutenção e atualizações na sua janela de manutenção e faz failover para um standby quando necessário.

| Mecanismo | Protocolos | Alta disponibilidade |
|---|---|---|
| ActiveMQ Classic | AMQP, MQTT, MQTT over WebSocket, OpenWire, STOMP | Ativo/em espera em duas AZs no EFS compartilhado |
| RabbitMQ | AMQP 0-9-1 | Cluster de três nós entre AZs atrás de um NLB |

### Dicas para a prova

- Se a questão mencionar migrar uma aplicação JMS, AMQP, MQTT, OpenWire ou STOMP existente sem alterações de código, pense em Amazon MQ.
- Se a questão mencionar que uma nova aplicação nativa em nuvem precisa de fila ou pub/sub, pense em Amazon SQS ou Amazon SNS.
- Se a questão mencionar que o broker deve sobreviver à falha de uma AZ, pense em ActiveMQ ativo/em espera ou cluster RabbitMQ.
- Se a questão mencionar filas JMS, tópicos e transações XA em um único broker, pense em Amazon MQ para ActiveMQ, pois ele fornece os recursos padrão do JMS.
- Se a questão mencionar um broker econômico para testes, pense em instância única, pois a AWS o recomenda para avaliação e testes.

### Para lembrar

- Mecanismos: ActiveMQ Classic e RabbitMQ.
- HA do ActiveMQ: ativo/em espera no EFS. HA do RabbitMQ: cluster de 3 nós.
- Instância única: avaliação e testes. Produção: ativo/em espera ou cluster.
- Criptografia em repouso e em trânsito; endpoint privado de VPC possível.

> **Pegadinha:** Amazon SQS e Amazon SNS têm suas próprias APIs. Mover uma aplicação baseada em broker para eles significa reescrever seu código de mensageria; portanto, quando o requisito for "sem alterações de código", escolha Amazon MQ.
