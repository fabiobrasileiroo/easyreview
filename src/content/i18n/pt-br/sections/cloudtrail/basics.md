---
source: e3fd68db9b4f
title: Fundamentos do CloudTrail
facts:
  supported-data-events: O CloudTrail registra eventos de dados apenas para os tipos de recursos compatíveis, como objetos do Amazon S3, funções Lambda e tabelas do DynamoDB.
  records-actions: O AWS CloudTrail registra ações realizadas por usuários, perfis e serviços da AWS como eventos, sejam elas provenientes do console, da CLI, de SDKs ou de APIs, para dar suporte a auditoria, governança e conformidade.
  event-history-basic: O Event history exibe os últimos 90 dias de eventos de gerenciamento em uma Região, vem ativado por padrão e não tem custo para visualização.
  trail-basic: Uma trilha entrega eventos para um bucket do Amazon S3 para armazenamento mais prolongado e, opcionalmente, também para o CloudWatch Logs e o EventBridge.
  insights-baseline: O CloudTrail Insights aprende uma linha de base a partir da atividade anterior de API e emite eventos quando as taxas de chamada ou de erro se desviam dela.
  insights-write: O Insights de taxa de chamadas de API de gerenciamento exige eventos de gerenciamento de gravação e o Insights ativado na trilha ou no armazenamento de dados de eventos de origem.
  insights-errors: O Insights de taxa de erros de API de gerenciamento exige eventos de gerenciamento de leitura ou gravação, ou ambos, com o Insights ativado.
  insights-opt-in: O registro do Insights vem desativado por padrão e gera cobranças adicionais quando ativado.
  trail-regions: Uma trilha criada no console do CloudTrail é uma trilha multirregião e abrange todas as Regiões habilitadas.
  trail-management-cost: O CloudTrail entrega a primeira cópia dos eventos de gerenciamento em cada Região sem cobrança do CloudTrail.
  trail-data-opt-in: As trilhas do CloudTrail não registram eventos de dados por padrão.
cards:
  cloudtrail-060:
    q: O AWS CloudTrail registra eventos de dados para todos os tipos de recursos da AWS assim que uma trilha é criada?
    a: |-
      Não. Os eventos de dados cobrem apenas os tipos de recursos compatíveis com o CloudTrail, como objetos do S3 e funções Lambda.
      A trilha os registra apenas quando você os seleciona.
  cloudtrail-053:
    q: Um auditor pergunta quem excluiu um bucket do S3 ontem em uma conta da AWS. Qual serviço responde a isso?
    a: AWS CloudTrail, que registra chamadas de API com a identidade, o horário e a origem de cada ação.
  cloudtrail-054:
    q: Até quanto tempo atrás o AWS CloudTrail Event history pode exibir eventos de gerenciamento sem nenhuma configuração?
    a: 90 dias, por Região, sem custo. Manter eventos por mais tempo exige uma trilha para um bucket do S3.
  cloudtrail-055:
    q: É o Amazon CloudWatch ou o AWS CloudTrail que registra qual usuário do IAM chamou uma API da AWS?
    a: AWS CloudTrail. O CloudWatch monitora métricas e logs sobre o desempenho dos recursos.
  cloudtrail-019:
    q: O AWS CloudTrail registra apenas ações realizadas no AWS Management Console?
    a: Não. O CloudTrail registra ações do console, CLI, SDKs e APIs realizadas por usuários, perfis e serviços da AWS.
  cloudtrail-058:
    q: Uma equipe cria uma trilha do CloudTrail no console e precisa de eventos de dados de objetos do S3. O que ela deve configurar?
    a: O console cria uma trilha multirregião, mas os eventos de dados devem ser selecionados explicitamente.
  cloudtrail-059:
    q: Há cobrança do CloudTrail pela primeira cópia de eventos de gerenciamento entregue em cada Região?
    a: Não. O CloudTrail entrega a primeira cópia em cada Região sem cobrança do CloudTrail.
---
O AWS CloudTrail é o log de auditoria de uma conta da AWS: ele registra quem fez o quê, quando e de onde por meio do console, CLI, SDKs e APIs.

### Como funciona

1. Um usuário, perfil ou serviço da AWS chama uma API da AWS.
2. O CloudTrail registra a chamada como um evento com a identidade, o horário e a origem.
3. O Event history mantém 90 dias de eventos de gerenciamento; uma trilha armazena eventos em um bucket do S3 pelo tempo que você precisar.

### Dicas para a prova

- Se a questão mencionar registrar um evento de dados para um recurso, pense em verificar o suporte do CloudTrail e selecionar o evento, porque eventos de dados não vêm ativados por padrão.
- Se a questão mencionar registrar operações em objetos do S3, pense em selecionar eventos de dados do CloudTrail, porque as trilhas não os registram por padrão.
- Se a questão mencionar quem fez uma alteração ou qual chamada de API ocorreu, pense no CloudTrail, porque ele registra a atividade da conta.
- Se a questão mencionar manter o log de atividades por anos, pense em uma trilha do CloudTrail para o S3, porque o Event history mantém apenas 90 dias.

### Para lembrar

- Event history: 90 dias de eventos de gerenciamento, gratuito.
- Trilhas armazenam eventos no S3.

> **Pegadinha:** O CloudTrail responde quem fez o quê. O CloudWatch responde qual é o desempenho dos recursos, e o AWS Config responde como um recurso foi configurado ao longo do tempo.
