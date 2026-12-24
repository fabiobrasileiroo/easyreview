---
source: 5ffee92495c1
title: Grupos de logs e retenção
facts:
  log-event: Um evento de log do CloudWatch contém um timestamp e uma mensagem que descreve uma atividade.
  log-stream: Um fluxo de logs é uma sequência de eventos da mesma origem.
  log-group: Um grupo de logs contém fluxos com controles compartilhados de retenção, monitoramento e acesso.
  stream-limit: Um grupo de logs não tem limite quanto ao número de fluxos de logs.
  retention-default: O CloudWatch Logs armazena dados indefinidamente por padrão, a menos que a retenção seja configurada ou que uma política de conta aplicável a substitua.
  account-retention: Uma política de retenção no nível da conta aplicável substitui a configuração de retenção de um grupo de logs.
  retention-modes: A retenção no nível da conta oferece suporte a RETROACTIVE para grupos existentes e futuros correspondentes ou NEW_ONLY para grupos criados após a política.
  retention-overlap: Quando políticas de retenção no nível da conta se sobrepõem, aplica-se a retenção mais longa; NEVER_EXPIRE é tratado como a mais longa.
  deletion-protection: A proteção contra exclusão do CloudWatch Logs fica desativada por padrão e impede a exclusão do grupo de logs até que a proteção seja desativada.
  log-classes: O CloudWatch Logs Standard oferece o conjunto completo de recursos; a classe Essentials (anteriormente Infrequent Access, observado em novembro de 2026) reduz o custo de ingestão, mas exclui o Live Tail e os filtros de assinatura. Os preços de armazenamento e de consultas no Logs Insights são os mesmos, e a classe de um grupo de logs é fixa na criação.
  private-ingestion: Um endpoint de VPC de interface com tecnologia AWS PrivateLink permite que recursos em uma VPC enviem logs ao CloudWatch Logs por endereços IP privados.
  logs-regional-endpoints: O CloudWatch Logs expõe endpoints de serviço HTTPS para Regiões da AWS individuais e também oferece suporte a endpoints de VPC.
  subscription-targets: Os filtros de assinatura do CloudWatch Logs encaminham eventos de log recebidos correspondentes para o Kinesis Data Streams, Amazon Data Firehose ou AWS Lambda para processamento posterior.
cards:
  cloudwatch-057:
    q: Qual é a diferença entre um fluxo de logs e um grupo de logs do CloudWatch Logs?
    a: Um fluxo contém eventos de uma única origem. Um grupo compartilha configurações de retenção, monitoramento e acesso entre seus fluxos. Um grupo não tem limite de número de fluxos.
  cloudwatch-058:
    q: Uma frota grava logs de aplicação em fluxos separados do CloudWatch, mas exige as mesmas configurações de retenção e acesso. Como os operadores devem organizar os fluxos?
    a: Coloque os fluxos em um único grupo de logs. As configurações de retenção, monitoramento e acesso são compartilhadas no nível do grupo.
  cloudwatch-059:
    q: Um grupo de logs do CloudWatch tem retenção longa, mas uma política aplicável no nível da conta especifica uma retenção mais curta. Qual configuração se aplica?
    a: A política de retenção no nível da conta substitui a configuração do grupo. Se várias políticas de conta se sobrepuserem, prevalece a política de conta aplicável mais longa.
  cloudwatch-061:
    q: Uma organização deseja que uma política de retenção do CloudWatch no nível da conta afete grupos de logs existentes correspondentes. Qual modo de aplicação é adequado?
    a: RETROACTIVE. NEW_ONLY aplica-se apenas a grupos de logs criados após a política.
  cloudwatch-117:
    q: Uma equipe deseja reduzir o custo de ingestão para logs mantidos apenas para análises ocasionais entre contas. Qual classe de log é adequada e um grupo de logs existente pode mudar para ela?
    a: A classe de log Essentials (anteriormente Infrequent Access), que tem preço de ingestão menor e menos recursos. A classe de um grupo de logs é fixa na criação, portanto é necessário um novo grupo de logs.
  cloudwatch-128:
    q: Uma arquitetura do CloudWatch Logs precisa de Live Tail e filtros de assinatura. Ela pode usar a classe de log Essentials, mais barata?
    a: Use Standard. Live Tail e filtros de assinatura não estão disponíveis na classe Essentials, anteriormente chamada Infrequent Access.
  cloudwatch-131:
    q: Instâncias EC2 em sub-redes privadas sem acesso à internet devem enviar logs ao Amazon CloudWatch Logs. O que deve ser adicionado à VPC?
    a: Um endpoint de VPC de interface para o CloudWatch Logs (AWS PrivateLink).
  cloudwatch-199:
    q: Uma aplicação envia logs ao Amazon CloudWatch Logs em uma Região da AWS escolhida. Qual endpoint ela usa e como uma aplicação em VPC pode manter esse tráfego fora da internet?
    a: Use o endpoint do CloudWatch Logs dessa Região. Para conectividade privada a partir de uma VPC, use um endpoint de VPC de interface com tecnologia AWS PrivateLink.
  cloudwatch-202:
    q: Uma aplicação deve processar eventos correspondentes do Amazon CloudWatch Logs à medida que chegam. Qual recurso os encaminha e quais serviços da AWS podem recebê-los?
    a: Um filtro de assinatura. Envie os eventos correspondentes para o Kinesis Data Streams, Amazon Data Firehose ou AWS Lambda.
---
O CloudWatch Logs armazena eventos com timestamp de aplicações e infraestrutura. Um fluxo de logs contém eventos de uma origem; um grupo de logs reúne fluxos que precisam das mesmas configurações de retenção, monitoramento e acesso.

### Como funciona

1. Crie um grupo de logs para fluxos com uma política compartilhada de armazenamento e acesso. Cada produtor grava seus eventos em um fluxo usando o endpoint HTTPS do CloudWatch Logs para essa Região. Produtores em VPC podem usar um endpoint de VPC de interface para enviar logs de forma privada.
2. Escolha por quanto tempo reter os eventos. Sem retenção configurada ou uma política de conta substitutiva, o armazenamento não expira.
3. Para processamento contínuo de novos eventos, anexe um filtro de assinatura a um grupo de logs Standard. Seu padrão seleciona eventos para o Kinesis Data Streams, Amazon Data Firehose ou AWS Lambda.
4. Para uma regra comum na conta, aplique uma política de retenção no nível da conta. RETROACTIVE inclui grupos existentes correspondentes; NEW_ONLY aplica-se a grupos criados após a política.

### Dicas para a prova

- Se a questão mencionar que muitas instâncias de aplicação precisam de retenção comum, pense em fluxos em um grupo compartilhado, pois a retenção pertence ao grupo.
- Se a questão mencionar que grupos existentes devem herdar uma política comum de retenção da conta, pense em RETROACTIVE, pois NEW_ONLY cobre grupos futuros.
- Se a questão mencionar proteger um grupo de logs contra exclusão acidental, pense em proteção contra exclusão, pois a exclusão permanece bloqueada até que a proteção seja desativada.
- Se a questão mencionar ingestão mais barata para logs raramente consultados, pense na classe de log Essentials (anteriormente Infrequent Access), escolhida na criação do grupo de logs. Escolha Standard quando Live Tail ou filtros de assinatura forem necessários.

### Para lembrar

- Retenção padrão: indefinida. Fluxos por grupo: sem limite.
- Uma política aplicável no nível da conta substitui a própria configuração de retenção do grupo.
- Entre políticas de conta sobrepostas, prevalece a retenção mais longa; NEVER_EXPIRE é a mais longa.
- A proteção contra exclusão vem desativada por padrão. Ela protege o grupo de logs; a retenção de eventos continua sendo uma configuração separada.
- Sub-redes privadas acessam o CloudWatch Logs por meio de um endpoint de VPC de interface.

> **Pegadinha:** Um valor de retenção de grupo mais longo não supera uma política de conta aplicável mais curta. A política da conta substitui o valor do grupo.
