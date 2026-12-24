---
source: b4b95019d5bb
title: Trilhas e seletores de eventos
facts:
  trail-destination: Uma trilha configura a entrega contínua de eventos selecionados do CloudTrail para um bucket do S3.
  selector-default: Trilhas criadas sem seletores específicos registram todos os eventos de gerenciamento de leitura e gravação, sem eventos de dados nem de atividade de rede.
  data-opt-in: Eventos de dados de objetos do S3 e invocações do Lambda exigem seleção explícita e geram custos adicionais.
  s3-selector: Seletores avançados podem selecionar eventos de dados de objetos do S3 com eventCategory Data, resources.type AWS::S3::Object e resources.ARN StartsWith com um bucket ou prefixo de objeto.
  lambda-selector: Seletores avançados usam resources.type AWS::Lambda::Function para eventos de dados de funções Lambda.
  selector-fields: Seletores avançados de eventos de dados podem filtrar eventName e readOnly para incluir operações específicas ou atividades de leitura versus gravação.
  global-services: Eventos de serviços globais são incluídos por padrão em trilhas criadas no console; várias trilhas de Região única devem incluí-los apenas uma vez para evitar duplicatas.
  console-multi-region: Uma trilha criada no console do CloudTrail aplica-se a todas as Regiões habilitadas (uma trilha multi-Region); uma trilha de Região única só pode ser criada via CLI ou API.
  first-copy-free: A primeira cópia dos eventos de gerenciamento em cada Região de uma conta é entregue gratuitamente; trilhas adicionais entregando os mesmos eventos de gerenciamento, como uma trilha extra de Região única ao lado de uma trilha multi-Region, geram custos do CloudTrail.
  sns-delivery-notice: Uma trilha pode publicar uma notificação do Amazon SNS quando o CloudTrail entrega arquivos de log, o que ocorre aproximadamente a cada 5 minutos.
  update-multi-region: Uma trilha de Região única existente pode ser atualizada para se aplicar a todas as Regiões habilitadas usando update-trail com --is-multi-region-trail a partir de sua Região de origem.
  management-exclusions: Uma trilha do CloudTrail pode omitir eventos de gerenciamento do AWS KMS ou da Amazon RDS Data API; essas exclusões não afetam o Event history.
  org-admin: A conta de gerenciamento ou um administrador delegado do CloudTrail gerencia uma trilha da organização.
  org-members: Usuários com permissões do CloudTrail em contas-membro podem visualizar uma trilha da organização, mas não podem alterá-la nem interrompê-la.
  org-delivery: Uma trilha da organização entrega a atividade selecionada das contas da organização para um bucket compartilhado do S3.
  global-service-sources: IAM, AWS STS e Amazon CloudFront produzem eventos de serviços globais, que o CloudTrail entrega apenas às trilhas que os incluem. Para esses serviços, os eventos são registrados em us-east-1.
  kms-volume: Chamadas do AWS KMS como Encrypt, Decrypt e GenerateDataKey normalmente representam mais de 99% dos eventos do KMS e são registradas como eventos de leitura; chamadas raras como Disable, Delete e ScheduleKey são eventos de gravação.
  sns-data-events: Chamadas SNS Publish e PublishBatch em um tópico são eventos de dados do CloudTrail, portanto são registradas apenas quando o tipo de recurso AWS::SNS::Topic é selecionado.
cards:
  cloudtrail-004:
    q: Uma trilha do CloudTrail existia antes de um download do S3, mas os eventos de dados do S3 estavam desabilitados. Seus eventos de gerenciamento conseguem identificar o download?
    a: Não. O S3 GetObject é um evento de dados e precisava estar selecionado quando a solicitação ocorreu.
  cloudtrail-005:
    q: Como uma trilha do CloudTrail pode auditar leituras de um prefixo de objeto do S3 e invocações de uma função Lambda?
    a: Use seletores avançados de eventos de dados. Selecione AWS::S3::Object ou AWS::Lambda::Function e restrinja resources.ARN. Use readOnly ou eventName para filtrar a atividade.
  cloudtrail-024:
    q: Como uma trilha do CloudTrail captura S3 GetObject e DeleteObject para um bucket escolhido?
    a: Habilite eventos de dados de objetos do S3 para esse bucket. O registro de eventos de dados é opcional (opt-in) e gera custos adicionais.
  cloudtrail-051:
    q: Uma trilha é criada no console do CloudTrail. Quais Regiões ela registra?
    a: Todas as Regiões habilitadas. Trilhas do console são multi-Region; uma trilha de Região única requer a CLI ou a API.
  cloudtrail-056:
    q: Uma conta tem uma trilha multi-Region do CloudTrail para eventos de gerenciamento e adiciona uma segunda trilha, de Região única, com os mesmos eventos. A segunda trilha é gratuita?
    a: Não. Apenas a primeira cópia dos eventos de gerenciamento por Região é gratuita; a entrega duplicada gera custos do CloudTrail.
  cloudtrail-057:
    q: Uma equipe quer que um processo automatizado seja iniciado toda vez que o AWS CloudTrail entregar novos arquivos de log para o S3. O que a trilha pode enviar?
    a: Uma notificação do Amazon SNS a cada entrega de arquivo de log.
  cloudtrail-064:
    q: Uma trilha existente do AWS CloudTrail registra apenas uma única Região, e a equipe de segurança quer que ela cubra todas as Regiões habilitadas. É necessário criar uma nova trilha?
    a: Não. Atualize a trilha existente a partir de sua Região de origem com `update-trail --is-multi-region-trail` (ou no console) para que ela se aplique a todas as Regiões habilitadas.
  cloudtrail-069:
    q: Uma trilha do AWS CloudTrail exclui eventos de gerenciamento do AWS KMS. Esses eventos também são excluídos do CloudTrail Event history?
    a: Não. A exclusão na trilha não afeta o Event history. Trilhas podem excluir eventos de gerenciamento do AWS KMS ou da Amazon RDS Data API.
  cloudtrail-074:
    q: Quem pode gerenciar uma trilha da organização do AWS CloudTrail e o que as contas-membro podem fazer?
    a: A conta de gerenciamento ou um administrador delegado a gerencia. Usuários autorizados de contas-membro podem visualizar a trilha, mas não podem alterá-la nem interrompê-la.
  cloudtrail-075:
    q: Como o AWS CloudTrail pode coletar a atividade selecionada de contas-membro da organização em um único bucket do S3?
    a: Crie uma trilha da organização que entregue os eventos selecionados para o bucket compartilhado.
  cloudtrail-078:
    q: Uma trilha de Região única do CloudTrail em eu-west-1 registra alterações do EC2, mas nenhuma alteração do IAM. Por quê, e o que resolve isso?
    a: |-
      **O IAM é um serviço global e seus eventos são registrados em us-east-1.**
      Use uma trilha multi-Region, que inclui eventos de serviços globais.
  cloudtrail-079:
    q: O custo do CloudTrail aumenta porque um data lake descriptografa muitos objetos com o AWS KMS. Qual configuração da trilha reduz esse custo e quais eventos do KMS ainda é útil manter?
    a: Exclua os eventos do KMS da trilha. Para manter alterações raras como Disable, Delete e ScheduleKey, registre apenas eventos de gerenciamento de gravação, pois Decrypt e GenerateDataKey são eventos de leitura.
  cloudtrail-080:
    q: Uma trilha do AWS CloudTrail registra todos os eventos de gerenciamento, mas chamadas para Amazon SNS Publish estão ausentes. Por quê?
    a: Publish é um evento de dados. Selecione o tipo de recurso de tópico do SNS nas configurações de eventos de dados da trilha.
---
Uma trilha é a configuração do CloudTrail que envia eventos selecionados para o S3 para um registro contínuo de auditoria. Um seletor de eventos é um filtro que decide qual atividade a trilha registra.

### Como funciona

1. Escolha o bucket de destino e a cobertura de Regiões. Uma trilha multi-Region cobre as Regiões habilitadas; o console cria esse tipo de trilha.
2. Escolha os eventos. Sem seletores específicos, a trilha registra eventos de gerenciamento de leitura e gravação. Adicione eventos de dados explicitamente para operações em objetos ou invocações de funções.
3. Restrinja a coleta de dados com seletores avançados. Um ARN (Amazon Resource Name) identifica um recurso. Use os campos abaixo para selecionar sua atividade.

| Campo do seletor | Significado | Exemplo de seleção |
|---|---|---|
| `eventCategory` | Categoria coletada | `Data` |
| `resources.type` | Tipo de recurso | `AWS::S3::Object` ou `AWS::Lambda::Function` |
| `resources.ARN` | ID ou prefixo do recurso | `StartsWith` prefixo S3 escolhido |
| `eventName` | Operação da API | Operações de objeto selecionadas |
| `readOnly` | Leitura ou gravação | Apenas operações de leitura |

Seleção de eventos de dados da AWS · Campos do seletor avançado

### Dicas para a prova

- Se a questão mencionar coletar centralmente a atividade das contas-membro, pense em uma trilha da organização, porque ela entrega os eventos selecionados para um bucket compartilhado do S3.
- Se a questão mencionar que um membro quer interromper uma trilha da organização, pense em conta de gerenciamento ou administrador delegado, porque membros podem visualizar a trilha, mas não podem alterá-la.
- Se a questão mencionar auditar um prefixo do S3, pense em seletores avançados de eventos de dados, porque um filtro de ARN do recurso limita a coleta a esse prefixo.
- Se a questão mencionar auditar uma invocação do Lambda, pense em seletores de eventos de dados, porque invocações de funções exigem seleção explícita.
- Se a questão mencionar que uma trilha foi criada no console, pense em todas as Regiões habilitadas, porque trilhas criadas no console são multi-Region.
- Se a questão mencionar que atividades do IAM, STS ou CloudFront estão faltando em uma trilha, pense em eventos de serviços globais, porque uma trilha precisa incluí-los.
- Se a questão mencionar que o custo do CloudTrail disparou com o uso intenso de chaves do KMS, pense em excluir eventos do KMS, porque chamadas como Decrypt são eventos de gerenciamento em volume muito alto.
- Se a questão mencionar quem publicou em um tópico do SNS, pense em eventos de dados, porque Publish não é um evento de gerenciamento.

### Para lembrar

- Trilhas podem excluir eventos de gerenciamento do KMS ou da RDS Data API; o Event history não herda essas exclusões.

- Eventos de dados exigem habilitação explícita (opt-in) e geram custos adicionais.
- Trilhas criadas no console cobrem todas as Regiões habilitadas.
- Trilhas de Região única podem ser atualizadas localmente a partir de sua Região de origem para se aplicar a todas as Regiões habilitadas (`--is-multi-region-trail`).
- Primeira cópia dos eventos de gerenciamento por Região: gratuita. Trilhas duplicadas para os mesmos eventos: cobradas.
- O SNS pode notificar a cada entrega de arquivo de log (cerca de a cada 5 minutos).
- Eventos do IAM, STS e CloudFront são eventos de serviços globais, registrados em `us-east-1`.

> **Pegadinha:** Uma trilha existente não comprova que um download do S3 foi registrado. A seleção de eventos de dados dela precisava ter incluído essa operação quando ela ocorreu.
