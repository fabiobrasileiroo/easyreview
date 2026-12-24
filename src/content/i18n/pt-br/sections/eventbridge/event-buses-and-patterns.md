---
source: 98207ff98214
title: Barramentos de eventos e padrões
facts:
  bus-routing: Uma regra em um barramento de eventos compara os eventos recebidos com um padrão e envia os eventos correspondentes aos seus destinos.
  bus-types: O barramento padrão recebe eventos de serviços da AWS; barramentos Classic personalizados recebem eventos de aplicações; barramentos de parceiros recebem eventos de parceiros SaaS.
  classic-scope: O Custom Event Bus - Classic usa regras e destinos, enquanto o Custom Event Bus usa assinantes.
  subscriber-target: Cada assinante do Custom Event Bus filtra eventos, opcionalmente os transforma e entrega os eventos correspondentes a um destino.
  five-targets: Cada regra oferece suporte a até cinco destinos.
  pattern-fields: Um evento deve conter todos os campos do padrão no mesmo nível de aninhamento; campos omitidos do padrão são ignorados.
  prefix: O operador prefix corresponde ao início de uma string.
  numeric: O operador numeric compara valores numéricos e intervalos.
  exists: O operador exists testa a presença ou ausência de um campo folha.
  anything-but: O operador anything-but exclui valores especificados.
  test-pattern: TestEventPattern testa se um evento fornecido corresponde a um padrão de evento.
  ec2-state: O EC2 envia eventos EC2 Instance State-change Notification com source aws.ec2 e o estado em detail.state.
  trail-required: Os eventos de API do CloudTrail usam detail-type AWS API Call via CloudTrail no barramento padrão e exigem uma trilha com registro em log habilitado.
  api-filter: Os eventos de API do CloudTrail expõem eventSource e eventName dentro de detail para correspondência de regras.
  s3-data: A correspondência de chamadas de API de objetos do S3 via CloudTrail exige uma trilha configurada para os eventos de dados relevantes.
  read-only: Eventos de gerenciamento somente leitura do CloudTrail exigem o estado de regra ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS; encaminhá-los exige esse estado tanto nas regras de encaminhamento quanto nas de recebimento.
  pipeline-failed: O CodePipeline emite eventos CodePipeline Pipeline Execution State Change, e as regras podem selecionar execuções FAILED e enviar notificações do SNS.
  guardduty-findings: O GuardDuty publica descobertas no EventBridge para processamento automatizado e notificação.
  securityhub-findings: As regras podem corresponder a source aws.securityhub e detail-type Security Hub Findings - Imported e filtrar atributos de descoberta.
  direct-targets: Os destinos de regra incluem SNS, Lambda, Step Functions, Systems Manager Automation, Run Command, tarefas do ECS e a API CreateSnapshot do EBS.
  run-command: Uma regra do EventBridge pode executar um documento do Systems Manager Command quando um grupo do Auto Scaling cria um nó gerenciado.
  target-permissions: O EventBridge precisa de permissão para invocar o recurso de destino.
  input-transform: Um transformador de entrada extrai valores do evento original usando JSONPath e os insere em um modelo enviado a um destino.
  schema-bindings: Um esquema descreve a estrutura do evento; o EventBridge pode inferir esquemas e gerar vinculações de código para download.
  schema-versions: A descoberta de esquemas cria uma nova versão do esquema quando a estrutura do evento muda.
  schema-original: A descoberta de esquemas infere o evento original, não o payload de destino produzido por um transformador de entrada.
  api-destination: Um destino de API é um endpoint HTTPS usado como destino de regra ou pipe; sua conexão define a autorização e a conectividade.
  api-timeout: As solicitações de destino de API atingem o tempo limite após cinco segundos, e as solicitações expiradas são repetidas de acordo com a política de novas tentativas.
  codedeploy-events: O CodeDeploy envia eventos CodeDeploy Deployment State-change Notification com source aws.codedeploy.
  beanstalk-events: O Elastic Beanstalk emite transições de integridade do ambiente e alterações de estado de operação para regras de resposta do EventBridge.
  asg-scaling: O Auto Scaling emite eventos de escalonamento bem-sucedidos e malsucedidos que as regras do EventBridge podem corresponder.
  ta-events: Alterações de status de verificação do Trusted Advisor podem acionar destinos do EventBridge, e esses eventos são emitidos em US East (N. Virginia).
  ta-weekly: As notificações integradas por e-mail do Trusted Advisor resumem os resultados semanalmente.
  ta-low-use: O Trusted Advisor possui uma verificação de instâncias EC2 de baixa utilização para identificar possíveis economias de custos.
  org-events: A atividade do Organizations pode acionar regras de notificação do EventBridge em US East (N. Virginia).
  s3-to-eventbridge: Quando as notificações do EventBridge estão ativadas para um bucket, o S3 envia eventos como Object Created para o EventBridge, onde uma regra pode iniciar um fluxo de trabalho do Step Functions.
  target-permission-types: O EventBridge acessa destinos do CloudWatch Logs por meio de políticas baseadas em recursos, destinos do Lambda, SNS e SQS por meio de uma política baseada em recursos ou de uma função de execução do IAM, e fluxos do Kinesis por meio de um perfil do IAM.
  event-envelope: Os eventos do Amazon EventBridge usam JSON com metadados comuns de nível superior, incluindo source, detail-type, account, Region e time; detail contém campos específicos do serviço de origem e do evento.
  default-bus-provided: O Amazon EventBridge fornece um barramento de eventos padrão em cada conta da AWS; as aplicações podem criar barramentos Custom Event Bus - Classic adicionais para seus eventos.
  firehose-target: Uma regra pode enviar eventos correspondentes para um fluxo do Firehose adicionando o fluxo como destino.
  firehose-s3: O Data Firehose entrega os registros que recebe a destinos como o Amazon S3.
  glue-workflow-target: Um evento do EventBridge, como a chegada de um novo objeto do S3, pode iniciar um fluxo de trabalho do AWS Glue.
cards:
  eventbridge-001:
    q: Como uma regra de barramento de eventos do EventBridge seleciona eventos e quantos destinos ela pode invocar?
    a: Ela compara os campos do evento com um padrão de evento JSON e envia as correspondências para até cinco destinos.
  eventbridge-002:
    q: Uma equipe de operações deseja um fluxo de trabalho do EventBridge quando uma instância EC2 é interrompida. O que a regra deve corresponder?
    a: Corresponder à origem `aws.ec2`, ao detail-type `EC2 Instance State-change Notification` e a `detail.state` igual a `stopped`; selecionar um destino de resposta autorizado.
  eventbridge-003:
    q: Uma regra do EventBridge precisa detectar chamadas de API de objetos do S3 via CloudTrail. Quais registros e campos de evento são necessários?
    a: Habilitar uma trilha com os eventos de dados do S3 relevantes. Corresponder a `AWS API Call via CloudTrail`, `detail.eventSource` e `detail.eventName` no barramento padrão.
  eventbridge-014:
    q: Uma equipe deseja que o EventBridge roteie descobertas selecionadas do GuardDuty ou do Security Hub CSPM para automação de resposta. O que ela deve configurar?
    a: Criar um padrão de evento de descoberta e escolher um destino autorizado do Lambda, Step Functions ou Systems Manager Automation. Os atributos de descoberta do Security Hub CSPM podem restringir a regra.
  eventbridge-015:
    q: Uma equipe deseja uma notificação por e-mail quando uma execução do CodePipeline falhar. Como o EventBridge deve rotear o evento?
    a: Corresponder a `CodePipeline Pipeline Execution State Change` com estado `FAILED` e direcionar para o SNS.
  eventbridge-016:
    q: Quais barramentos do EventBridge recebem eventos de serviços da AWS, aplicações personalizadas e parceiros SaaS no modelo de regras Classic?
    a: Barramento padrão para eventos de serviços da AWS, barramento Classic personalizado para eventos de aplicações e barramento de parceiros para eventos de parceiros SaaS.
  eventbridge-019:
    q: Um destino do EventBridge precisa de uma mensagem curta contendo campos selecionados do evento original. O que evita uma função Lambda de formatação?
    a: Usar um transformador de entrada com variáveis JSONPath e um modelo de entrada.
  eventbridge-020:
    q: Uma equipe deseja que uma regra do Amazon EventBridge inicie um fluxo de trabalho quando um objeto do S3 for criado. O que ela deve configurar?
    a: Habilitar as notificações do EventBridge para o bucket e, em seguida, criar uma regra correspondente com um fluxo de trabalho do Step Functions como destino.
  eventbridge-021:
    q: Uma regra do EventBridge precisa chamar uma aplicação HTTPS com autorização configurada. Qual destino se aplica e qual prazo de resposta importa?
    a: Usar um destino de API com uma conexão. O endpoint deve responder em até cinco segundos ou o EventBridge atinge o tempo limite e aplica sua política de novas tentativas.
  eventbridge-022:
    q: Uma regra do EventBridge precisa iniciar uma tarefa do ECS ou executar um comando em um novo nó gerenciado do Auto Scaling. É necessário um intermediário do Lambda?
    a: Não. Tarefas do ECS e o Systems Manager Run Command são destinos diretos de regra. Configure as permissões e os parâmetros do destino.
  eventbridge-040:
    q: Uma equipe precisa de automação do EventBridge em alterações de status do Trusted Advisor mais rapidamente do que o resumo integrado por e-mail. O que ela deve configurar?
    a: Criar regras para alterações de status de verificação do Trusted Advisor em US East (N. Virginia). Os e-mails de resumo integrados são semanais; uma descoberta de EC2 com baixa utilização pode indicar um candidato à revisão de custos.
  eventbridge-050:
    q: Como cada novo objeto em um bucket do S3 pode iniciar um fluxo de trabalho do Step Functions sem uma função Lambda intermediária?
    a: Ativar as notificações do EventBridge para o bucket e adicionar uma regra do EventBridge em Object Created que tenha a máquina de estado como destino.
  eventbridge-051:
    q: Uma regra do EventBridge tem como destino um fluxo de dados do Kinesis. Você concede acesso com uma política baseada em recursos no fluxo?
    a: Não. Destinos do Kinesis usam um perfil do IAM assumida pelo EventBridge; políticas baseadas em recursos são o caminho para destinos como Lambda, SNS, SQS e CloudWatch Logs.
  eventbridge-055:
    q: Uma regra do Amazon EventBridge precisa selecionar um evento de serviço e inspecionar seu status específico do recurso. Onde o padrão de evento deve procurar?
    a: Usar metadados de nível superior como `source` e `detail-type` para identificar o evento e, em seguida, corresponder seus campos específicos do serviço dentro de `detail`.
  eventbridge-063:
    q: Uma aplicação que usa o Amazon EventBridge precisa de seu próprio barramento de eventos junto com os eventos de serviços da AWS. Ela deve primeiro criar o barramento padrão?
    a: Não. Toda conta já possui um barramento padrão. Crie um barramento Classic adicional para os eventos da aplicação.
  eventbridge-082:
    q: Cada evento correspondente do Amazon EventBridge deve ser armazenado no Amazon S3 sem código. A regra deve ter como destino um fluxo do Firehose ou um fluxo de trabalho do AWS Glue?
    a: |-
      Um **fluxo do Firehose**. Ele recebe os eventos e os entrega ao S3.
      Um destino de fluxo de trabalho do Glue apenas inicia o fluxo de trabalho.
diagrams:
  eventbridge-bus-routing:
    title: "Barramento Classic: selecione eventos antes de invocar um destino"
    nodes:
      producer:
        label: Aplicação
        sub: publica eventos
      bus:
        label: Barramento de eventos
        sub: recebe eventos
      rule:
        label: Regra
        sub: corresponde a um padrão
      target:
        sub: invocado na correspondência
    steps:
      - Um produtor envia um evento ao barramento.
      - A regra avalia seu padrão de evento.
      - O EventBridge invoca o destino autorizado quando o evento corresponde.
---
Um barramento de eventos do EventBridge roteia eventos JSON — mensagens que descrevem algo que aconteceu — para destinos correspondentes. Um destino é o recurso ou endpoint que recebe o evento. Pense em um barramento Classic como uma mesa de triagem: as regras selecionam os eventos e os enviam aos destinos configurados.

### Como funciona

1. Escolha o barramento para o produtor, o sistema que envia os eventos. Toda conta já possui um barramento padrão para eventos de serviços da AWS. Crie barramentos Classic adicionais para separar o tráfego das aplicações. Um barramento de parceiros recebe eventos de um provedor de software como serviço (SaaS).
2. Os eventos têm metadados comuns de nível superior para origem, conta, Região e horário. Seu objeto `detail` contém campos específicos do serviço. Crie uma regra com um padrão de evento, um filtro JSON sobre campos como `source`, `detail-type` e `detail.state`. Os campos obrigatórios devem existir no mesmo nível de aninhamento. Campos omitidos são ignorados.
3. Teste o padrão com `TestEventPattern`.
4. Conceda permissão para invocar cada destino. Uma regra pode enviar correspondências diretamente para SNS, Lambda, Step Functions, Systems Manager Automation ou Run Command, ou para uma tarefa do ECS.
5. Se o destino precisar de um formato de mensagem diferente, use um transformador de entrada. O JSONPath, uma expressão de caminho que seleciona um valor JSON, extrai campos do evento original para um modelo de destino.

As chamadas de API da AWS chegam ao barramento padrão como eventos `AWS API Call via CloudTrail` apenas quando uma trilha com registro em log está habilitada. Corresponda a `detail.eventSource` e `detail.eventName`. As chamadas de objetos do S3 também precisam dos eventos de dados da trilha, e os eventos de gerenciamento somente leitura precisam do estado de regra `ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS`.

Um esquema descreve a estrutura de um evento. A descoberta de esquemas infere esquemas a partir dos eventos originais, cria uma nova versão quando a estrutura muda e oferece vinculações de código para download. Um destino de API envia eventos para um endpoint HTTPS, com uma conexão que armazena sua autorização.

O modelo Custom Event Bus usa assinantes em vez de regras. Cada assinante filtra eventos, pode transformá-los e realiza a entrega a um destino.

### Dicas para a prova

- Se a questão mencionar reagir quando uma instância EC2 for interrompida, pense em uma regra em `aws.ec2` com `EC2 Instance State-change Notification` e `detail.state`, porque o EC2 publica esse estado nos detalhes do evento.
- Se a questão mencionar capturar uma chamada de API específica, pense em `AWS API Call via CloudTrail` com `eventSource` e `eventName`, porque esses campos ficam dentro de `detail` e exigem uma trilha habilitada.
- Se a questão mencionar enviar um e-mail à equipe quando um pipeline falhar, pense em uma regra em `CodePipeline Pipeline Execution State Change` com estado `FAILED` e um destino SNS.
- Se a questão mencionar rotear descobertas do GuardDuty ou do Security Hub para remediação, pense em um padrão de descoberta com um destino Lambda, Step Functions ou Systems Manager Automation.
- Se a questão mencionar reformatar um evento para um destino sem código, pense em um transformador de entrada, porque variáveis JSONPath preenchem um modelo de destino.
- Se a questão mencionar chamar uma API HTTPS de terceiros com credenciais, pense em um destino de API com uma conexão, porque ela armazena a autorização.
- Se a questão mencionar arquivar eventos correspondentes no S3 sem código, pense em um fluxo do Firehose como destino da regra, porque o Firehose entrega os próprios dados do evento.

### Para lembrar

- O barramento padrão é fornecido em toda conta; barramentos Classic adicionais podem separar eventos de aplicações.
- Os metadados do evento ficam no nível superior; os dados específicos do serviço ficam dentro de `detail`.
- No máximo cinco destinos por regra.
- As solicitações de destino de API atingem o tempo limite após cinco segundos e, em seguida, seguem a política de novas tentativas.
- Os eventos do Trusted Advisor e do Organizations chegam em US East (N. Virginia). Os e-mails integrados do Trusted Advisor são semanais.

> **Pegadinha:** Uma regra que corresponde a chamadas de API do CloudTrail não recebe nada sem uma trilha com registro em log habilitado, e chamadas de objetos do S3 também precisam dos eventos de dados da trilha.

> **Pegadinha:** A descoberta de esquemas enxerga o evento original, não o payload que um transformador de entrada envia ao destino.
