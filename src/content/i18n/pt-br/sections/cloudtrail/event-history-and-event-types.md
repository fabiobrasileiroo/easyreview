---
source: 291a5352cf46
title: Event history e tipos de eventos
facts:
  account-activity: O CloudTrail registra atividades compatíveis de API e não API da conta provenientes do console, SDKs, ferramentas de linha de comando e serviços da AWS.
  event-fields: O CloudTrail registra a identidade, o nome do evento, o horário do evento, a Região da AWS e o endereço IP de origem de um evento.
  management-events: Eventos de gerenciamento descrevem a administração de recursos, incluindo configuração de segurança e eventos de login ConsoleLogin.
  data-events: Eventos de dados descrevem operações em recursos, incluindo GetObject, PutObject e DeleteObject do S3 e Invoke do Lambda.
  network-events: Eventos de atividade de rede registram atividades de API por meio de endpoints da VPC e exigem configuração explícita de registro.
  insights-events: Eventos do Insights descrevem taxas incomuns de chamadas de API ou de erros em relação a uma linha de base aprendida.
  history-window: O Event history retém automaticamente um registro imutável de eventos de gerenciamento dos últimos 90 dias em cada Região da AWS, sem necessidade de uma trilha.
  history-scope: As buscas no Event history abrangem uma conta e uma Região, permitem um filtro de atributo mais um intervalo de tempo e não agregam uma organização.
  history-exclusions: O console do Event history exclui eventos de dados, de atividade de rede e do Insights.
  history-lookup: LookupEvents recupera eventos recentes; um registro contínuo além da janela do Event history exige uma trilha ou um armazenamento de dados de eventos.
  trail-defaults: Uma trilha sem seletores de eventos específicos registra eventos de gerenciamento de leitura e gravação, mas nenhum evento de dados ou de atividade de rede.
  s3-query: O Amazon Athena pode consultar arquivos de log do CloudTrail armazenados no S3.
  insights-default: Trilhas do CloudTrail não registram eventos do Insights por padrão.
  iam-kms-api: O CloudTrail registra operações do AWS KMS, incluindo Decrypt, sujeitas à seleção de eventos.
  iam-api-calls: O CloudTrail registra chamadas de API do IAM para auditoria.
  parameter-store-api: O CloudTrail captura atividades da API do Parameter Store provenientes de ferramentas e SDKs do Systems Manager.
  ssm-management: O Systems Manager registra todas as suas operações do plano de controle no CloudTrail como eventos de gerenciamento, que o CloudTrail registra por padrão.
cards:
  cloudtrail-077:
    q: Como o AWS CloudTrail pode identificar quem acessou um parâmetro do Systems Manager e quando?
    a: Inspecione a identidade e o horário do evento da API do Parameter Store no CloudTrail.
  cloudtrail-001:
    q: Um grupo de segurança foi alterado fora de uma implantação do CloudFormation ontem. Como os investigadores podem identificar o autor da chamada?
    a: Busque a alteração nos eventos de gerenciamento do CloudTrail e, em seguida, inspecione a identidade e o horário do evento.
  cloudtrail-002:
    q: O que o Event history do CloudTrail retém sem configurar uma trilha?
    a: Os últimos 90 dias de eventos de gerenciamento em cada Região da conta atual. É um registro imutável.
  cloudtrail-003:
    q: Uma trilha padrão do CloudTrail registra leituras de objetos do S3 e atividades de API de endpoints da VPC?
    a: Não. Ela registra eventos de gerenciamento de leitura e gravação. O registro de eventos de dados e de atividade de rede exige configuração.
  cloudtrail-021:
    q: Investigadores precisam de uma alteração na configuração de segurança do CloudTrail de mais de 90 dias atrás. Onde devem buscar?
    a: Busque nos logs de trilha previamente retidos no S3 com o Athena ou em um armazenamento de dados de eventos retido. O Event history possui apenas 90 dias.
  cloudtrail-025:
    q: Qual categoria de eventos do CloudTrail registra GetObject do S3 e Invoke do Lambda?
    a: Eventos de dados. Eles registram operações em recursos.
  cloudtrail-026:
    q: Um auditor busca no Event history do CloudTrail na conta de gerenciamento, mas não encontra alterações de contas-membro. O que explica isso?
    a: O Event history busca em uma conta e uma Região. Ele não agrega eventos da organização.
  cloudtrail-072:
    q: Como o CloudTrail pode ajudar a auditar operações Decrypt do AWS KMS?
    a: Inspecione os eventos do CloudTrail para a operação Decrypt do AWS KMS, garantindo que eventos do KMS não tenham sido excluídos da trilha.
  cloudtrail-073:
    q: Como o AWS CloudTrail pode ajudar a auditar chamadas de API do IAM?
    a: Inspecione os eventos do CloudTrail para a atividade de API do IAM.
  cloudtrail-084:
    q: Um desenvolvedor quer saber quem alterou um parâmetro no Systems Manager Parameter Store. Os eventos de dados precisam ser ativados no AWS CloudTrail antes?
    a: Não. Operações do plano de controle do Systems Manager são eventos de gerenciamento, que o CloudTrail registra por padrão.
---
O CloudTrail registra atividades compatíveis em uma conta da AWS para que investigadores identifiquem uma ação e seu autor. Uma API é a interface que uma ferramenta usa para solicitar que um serviço execute uma ação. Os eventos do CloudTrail incluem chamadas de API e algumas ações, como logins no console.

### Como funciona

1. Uma pessoa, aplicação ou serviço da AWS executa uma ação compatível. O CloudTrail registra campos como identidade, nome do evento, horário do evento, Região e endereço IP de origem.
2. Classifique o evento pelo que ele descreve. O plano de controle gerencia recursos; o plano de dados executa operações nesses recursos.
3. Busque no Event history atividades recentes de gerenciamento na conta e na Região relevantes. Use um filtro de atributo e um intervalo de tempo, ou chame `LookupEvents`.
4. Use uma trilha ou um armazenamento de dados de eventos para um registro contínuo além da janela do histórico. O Athena pode consultar arquivos de trilha retidos no S3. Event history · Consultas do Athena

| Categoria | O que registra | Cobertura padrão da trilha |
|---|---|---|
| Gerenciamento | Administração de recursos e logins no console | Eventos de leitura e gravação |
| Dados | Operações em recursos, como leituras no S3 e invocações do Lambda | Deve ser ativado |
| Atividade de rede | Chamadas de API via endpoints da VPC, pontos de entrada privados para serviços da AWS | Deve ser ativado |
| Insights | Desvios na taxa de chamadas ou de erros em relação à atividade normal | Deve ser ativado |

### Dicas para a prova

- Se a questão pedir para identificar o autor e o horário de uma chamada de API do Parameter Store, pense em eventos do CloudTrail, pois eles registram atividades e detalhes de eventos do Systems Manager.
- Se a questão mencionar auditar atividades de API do IAM, pense no CloudTrail, pois ele registra chamadas de API do IAM.
- Se a questão mencionar auditar chamadas Decrypt do KMS, pense em eventos de gerenciamento do CloudTrail, pois operações do KMS são registradas conforme a seleção de eventos.
- Se a questão mencionar que um grupo de segurança foi alterado fora de uma implantação, pense em eventos de gerenciamento do CloudTrail, pois o evento identifica o autor e a ação.
- Se a questão mencionar que a alteração ocorreu há mais de 90 dias, pense em logs de trilha previamente retidos ou em um armazenamento de dados de eventos, pois o Event history tem uma janela fixa.
- Se a questão mencionar que um objeto foi baixado, pense em eventos de dados, pois operações em objetos são atividades do plano de dados.

### Para lembrar

- Event history: 90 dias, eventos de gerenciamento, uma conta e uma Região por busca.
- Uma busca no Event history oferece um filtro de atributo mais um intervalo de tempo.
- Eventos de dados, de atividade de rede e do Insights não aparecem no console do Event history.

> **Pegadinha:** Uma trilha organizacional não transforma o Event history em uma busca em toda a organização. O Event history continua abrangendo apenas a conta pesquisada.
