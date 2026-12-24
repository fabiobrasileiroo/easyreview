---
source: fcd9885e6564
title: Remediação com Automation e novas tentativas
facts:
  remediation-runbook: A remediação do Config executa um documento gerenciado ou personalizado do Systems Manager Automation que define as ações corretivas.
  manual-remediation: A remediação manual exige que um operador selecione os recursos e inicie a ação de remediação configurada.
  automatic-remediation: A remediação automática inicia ações corretivas configuradas para recursos relatados como não conformes.
  automatic-role: A remediação automática do Config exige um valor para AutomationAssumeRole.
  resource-parameter: Um parâmetro de remediação pode usar um valor estático ou receber dinamicamente o ID do recurso não conforme.
  service-linked-remediation: PutRemediationConfigurations não pode adicionar remediação a regras vinculadas a serviços, incluindo regras da organização, regras de pacote e regras do Security Hub.
  pack-remediation: Adicione a remediação de uma regra de pacote vinculada a serviço ao modelo do conformance pack e atualize o pacote.
  retry-attempts: MaximumAutomaticAttempts é o máximo de tentativas com falha de remediação automática; tem padrão de 5 e aceita de 1 a 25.
  retry-window: RetryAttemptSeconds é a janela de tempo para contar as tentativas antes de adicionar uma exceção de remediação e tem padrão de 60 segundos.
  compliance-events: O EventBridge pode corresponder a eventos Config Rules Compliance Change de aws.config e mensagens ComplianceChangeNotification para reagir a alterações de conformidade.
  event-delivery: O Config emite eventos para o EventBridge com base no melhor esforço.
  sns-target: Uma regra do EventBridge pode enviar eventos correspondentes para um tópico do Amazon SNS.
  key-rotation-rule: A regra periódica access-keys-rotated verifica se as chaves de acesso ativas do IAM excedem maxAccessKeyAge, cujo padrão é 90 dias.
  root-key-exclusion: A regra access-keys-rotated não avalia chaves de acesso do usuário-raiz.
  ssh-rule: A regra restricted-ssh sinaliza acesso SSH de entrada irrestrito de 0.0.0.0/0 ou ::/0 como NON_COMPLIANT e usa acionadores por alteração de configuração e periódicos.
  organization-pack: Um organization conformance pack implanta regras do Config e ações de remediação em conjunto nas contas-membro.
  recording-flow: O AWS Config grava apenas os tipos de recursos compatíveis selecionados; a gravação contínua captura alterações à medida que ocorrem, enquanto a gravação diária mantém o estado mais recente em um período de 24 horas apenas se ele diferir do estado gravado anteriormente.
  rule-triggers: As avaliações de regras do Config podem seguir alterações de configuração, uma programação periódica ou ambos.
  aggregation-flow: Um aggregator fornece uma cópia somente leitura dos dados de configuração e conformidade das contas e Regiões de origem.
  runbook-definition: Um runbook do Automation define as ações que o Systems Manager executa em etapas sequenciais.
  role-definition: Um perfil do IAM é uma identidade assumível com permissões que regem as ações que ela pode executar.
  configure-passrole: PutRemediationConfigurations lista iam:PassRole para ssm.amazonaws.com como uma permissão dependente.
  passrole-definition: iam:PassRole permite que um chamador passe um perfil do IAM para um serviço da AWS para que esse serviço o assuma posteriormente.
  topic-definition: Um tópico do SNS é um canal de comunicação que entrega mensagens a endpoints inscritos.
  s3-logging-remediation: A regra gerenciada s3-bucket-logging-enabled sinaliza buckets sem registro de acesso ao servidor, e o runbook AWS-ConfigureS3BucketLogging pode remediá-los automaticamente.
  lambda-target: Uma regra do EventBridge pode invocar uma função do AWS Lambda como destino.
  list-key-metadata: ListAccessKeys do IAM retorna metadados da chave de acesso, incluindo status e data de criação.
cards:
  config-001:
    q: Uma equipe quer que o AWS Config detecte chaves de acesso ativas antigas de usuários do IAM, alerte os operadores e dê suporte a uma resposta automatizada. Quais componentes se adequam?
    a: Use access-keys-rotated com maxAccessKeyAge, uma regra de alteração de conformidade do EventBridge com destino ao SNS e um runbook de remediação do Automation adequado, caso seja necessária uma correção. A idade padrão é de 90 dias; chaves do usuário-raiz são excluídas.
  config-008:
    q: Como uma regra do AWS Config corrige automaticamente um recurso não conforme?
    a: Configure a remediação automática com um runbook do Systems Manager Automation, seus parâmetros e AutomationAssumeRole. Um parâmetro pode receber o ID do recurso dinamicamente.
  config-009:
    q: O que inicia a remediação manual em comparação com a remediação automática do AWS Config?
    a: Um operador inicia a remediação manual para recursos selecionados. A remediação automática inicia para não conformidades relatadas e pode repetir ações com falha dentro da janela configurada.
  config-020:
    q: Uma equipe de segurança precisa de regras do AWS Config e correções automáticas para acesso público indesejado ao S3 em contas-membro. Como ela deve empacotar a implantação?
    a: Use um organization conformance pack contendo a regra e a remediação do Automation adequada. Adicione a remediação da regra do pacote por meio do modelo do pacote, em vez de anexá-la diretamente a uma regra da organização.
  config-021:
    q: Uma equipe quer um alerta quando o AWS Config detectar SSH de entrada irrestrito em grupos de segurança, mas quer que uma pessoa decida sobre a correção. O que ela deve configurar?
    a: Use restricted-ssh e uma regra de alteração de conformidade do EventBridge com destino ao SNS. Mantenha a remediação manual para que um operador inicie qualquer correção configurada.
  config-043:
    q: Um alerta de conformidade do AWS Config precisa notificar um tópico do SNS sem corrigir recursos automaticamente. Qual caminho de evento se adequa?
    a: Corresponda eventos Config Rules Compliance Change de aws.config no EventBridge com destino ao SNS. A remediação automática é uma ação configurada separadamente; a entrega de eventos do Config é feita com base no melhor esforço.
  config-050:
    q: Uma empresa deve ativar automaticamente o registro de acesso ao servidor S3 para qualquer bucket que não o possua. O que se adequa?
    a: A regra s3-bucket-logging-enabled do AWS Config com remediação automática por meio do runbook AWS-ConfigureS3BucketLogging.
  config-054:
    q: Uma auditoria do AWS Config precisa de todas as alterações de configuração dos recursos compatíveis selecionados. A equipe deve escolher gravação diária ou contínua?
    a: Gravação contínua. A gravação diária retém apenas o estado alterado mais recente em um período de 24 horas.
  config-063:
    q: Como as alterações de conformidade do AWS Config podem invocar uma função do AWS Lambda?
    a: Corresponda eventos de alteração de conformidade do Config com uma regra do EventBridge que tenha a função do Lambda como destino.
  config-060:
    q: Como uma equipe pode identificar chaves de acesso inativas antigas de usuários do IAM que a regra access-keys-rotated do AWS Config não avalia?
    a: Liste as chaves de acesso do usuário e compare seus status e datas de criação de forma independente.
diagrams:
  config-compliance-flow:
    title: Gravar, avaliar, remediar e agregar
    nodes:
      resource:
        label: Instância EC2
        sub: alteração de configuração
        info: Um exemplo de recurso compatível selecionado para gravação.
      recorder:
        sub: itens de configuração
        info: Grava as configurações dos recursos selecionados. Avaliações de regras periódicas não dependem de itens de configuração.
      rule:
        label: Regra do Config
        sub: resultados da avaliação
        info: Avalia em alterações de configuração correspondentes, em uma programação periódica ou em ambos, dependendo da regra.
      remedy:
        sub: runbook corretivo
        info: A remediação automática usa um runbook, parâmetros e AutomationAssumeRole. A remediação manual aguarda um operador.
      agg:
        sub: conta central
        info: Lê dados replicados de configuração e conformidade. Não pode implantar regras nas contas de origem.
      bus:
        sub: alteração de conformidade
        info: Corresponde a eventos de alteração de conformidade para notificações ou outros fluxos de trabalho. A entrega de eventos do Config é feita com base no melhor esforço.
    edges:
      rule>remedy: não conformidade
      rule>agg: cópia somente leitura
      rule>bus: evento
    steps:
      - Uma alteração de configuração em um recurso selecionado produz um item de configuração na frequência de gravação.
      - Uma regra por alteração de configuração avalia alterações correspondentes; avaliações periódicas são executadas conforme a programação.
      - A remediação automática configurada inicia um runbook para não conformidades relatadas; a remediação manual aguarda um operador.
      - Um aggregator coleta de forma independente os dados de configuração e conformidade de origem em uma visualização central somente leitura.
      - Alterações de conformidade podem acionar de forma independente notificações do EventBridge ou outros fluxos de trabalho.
---
A **remediação** do AWS Config corrige um recurso que uma regra relata como não conforme. A regra detecta o problema; um **runbook** do Systems Manager Automation, um documento que lista ações corretivas, executa a correção.

### Como funciona

1. Associe um runbook do Automation gerenciado ou personalizado a uma regra do Config compatível. Para regras criadas por um conformance pack, coloque a remediação no modelo do pacote e atualize o pacote. O `PutRemediationConfigurations` direto não oferece suporte a regras vinculadas a serviços, incluindo regras da organização.
2. Forneça os parâmetros do runbook. Um **parâmetro estático** permanece fixo; um **parâmetro dinâmico** recebe o ID do recurso não conforme em tempo de execução.
3. Escolha remediação manual ou automática. A manual aguarda um operador selecionar os recursos e iniciar a ação. A automática inicia para não conformidades relatadas e exige `AutomationAssumeRole`, o perfil do IAM cujas permissões o Automation usa.
4. Configure novas tentativas para ações automáticas com falha dentro de uma janela de tempo.
5. Para notificações, corresponda eventos `aws.config` do tipo `Config Rules Compliance Change` no EventBridge e direcione para um tópico do SNS, um canal para publicar mensagens aos assinantes. Esse caminho de notificação é separado da remediação automática.

### Dicas para a prova

- Se a questão mencionar invocar o Lambda após uma alteração de conformidade do AWS Config, pense em uma regra do EventBridge, pois ela pode corresponder ao evento e ter a função como destino.
- Se a questão mencionar corrigir automaticamente recursos não conformes, pense em remediação do Config mais um runbook do Automation, pois a avaliação e a ação corretiva têm responsabilidades separadas.
- Se a questão mencionar alertar sobre SSH de entrada irrestrito, mas deixar uma pessoa decidir a correção, pense em `restricted-ssh`, EventBridge, SNS e remediação manual, pois a correção automática não é necessária para notificação.
- Se a questão mencionar detectar chaves de acesso ativas antigas de usuários do IAM, pense na regra periódica `access-keys-rotated` com `maxAccessKeyAge`, pois ela compara a idade da chave com o limite configurado.
- Se a questão mencionar implantar verificações e correções em contas-membro, pense em um organization conformance pack, pois ele empacota ambos no modelo de implantação.
- Se a questão mencionar habilitar o registro de acesso ao servidor S3 para buckets sem ele, pense em `s3-bucket-logging-enabled` e `AWS-ConfigureS3BucketLogging`, pois a regra detecta a ausência de registro e o runbook pode remediá-la automaticamente.

### Para lembrar

- A gravação abrange os tipos de recursos compatíveis selecionados. A gravação contínua captura alterações à medida que ocorrem; a gravação diária retém apenas o estado alterado mais recente em 24 horas.
- `access-keys-rotated` tem padrão de 90 dias e exclui chaves do usuário-raiz.
- `restricted-ssh` verifica SSH irrestrito de `0.0.0.0/0` ou `::/0`, ou seja, qualquer endereço IPv4 ou IPv6. Possui acionadores por alteração e periódicos.
- A remediação automática exige `AutomationAssumeRole`.
- A entrega de eventos do Config para o EventBridge é feita com base no melhor esforço.

> **Pegadinha:** Uma notificação do EventBridge não corrige o recurso automaticamente. A remediação automática é configurada separadamente.
