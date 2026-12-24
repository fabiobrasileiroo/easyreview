---
source: b8feebfc0476
title: Fontes de dados e descobertas de ameaças
facts:
  finding: Uma descoberta do GuardDuty representa um possível problema de segurança detectado em contas, cargas de trabalho ou dados da AWS.
  cloudtrail-stream: O GuardDuty consome eventos de gerenciamento do CloudTrail por meio de um fluxo duplicado independente, sem alterar as configurações existentes do CloudTrail.
  flow-stream: O GuardDuty usa um fluxo duplicado independente de logs de fluxo da VPC do EC2, sem exigir que o cliente crie ou configure logs de fluxo.
  logs-retention: O GuardDuty extrai campos para criação de perfis e detecção de anomalias e descarta os logs de origem básicos.
  optional-s3: O S3 Protection analisa eventos de dados do S3 para detectar possíveis riscos, como exfiltração e destruição de dados.
  optional-eks: O EKS Audit Log Monitoring analisa logs de auditoria do Kubernetes em busca de atividades suspeitas.
  optional-malware: O Malware Protection for EC2 verifica volumes EBS associados, enquanto o Malware Protection for S3 verifica objetos recém-carregados no S3.
  s3-independent: O Malware Protection for S3 pode ser usado sem habilitar o GuardDuty, ao contrário dos outros planos de proteção.
  trial: O primeiro uso do GuardDuty em uma Região oferece um teste gratuito de 30 dias para a detecção básica.
  runtime-default: O Runtime Monitoring não é habilitado por padrão quando o GuardDuty é ativado.
  finding-retention: O GuardDuty retém descobertas por 90 dias e exporta descobertas ativas para o EventBridge; novas descobertas ativas são exportadas em cerca de 5 minutos.
  finding-export-permissions: A exportação de descobertas para o S3 exige uma política de bucket que permita ao GuardDuty fazer upload e uma política de chave do KMS que permita ao GuardDuty gerar uma chave de dados; a conta de origem e o ARN do detector podem restringir o acesso.
  global-events: O GuardDuty replica eventos de serviços globais relevantes do CloudTrail para processamento em cada Região onde o GuardDuty estiver habilitado.
  org-regional: O administrador delegado e os membros do GuardDuty devem ser configurados em cada Região desejada, usando a mesma conta de administrador delegado em todas as Regiões.
  s3-malware-role: O Malware Protection for S3 exige uma função de serviço com permissões para a regra gerenciada do EventBridge e para objetos do S3; o acesso ao KMS é necessário para objetos compatíveis criptografados com KMS.
  invited-members: As contas de administrador do Amazon GuardDuty podem gerenciar membros adicionados pelo AWS Organizations ou membros que aceitam um convite do administrador.
  extended-threat-detection: O GuardDuty Extended Threat Detection vem habilitado por padrão e correlaciona sinais entre fontes de dados, recursos e tempo em descobertas que descrevem sequências de ataque em vários estágios.
  root-credential-usage: O GuardDuty pode gerar a descoberta `Policy:IAMUser/RootCredentialUsage` quando uma solicitação de API usa uma credencial de login do usuário raiz da conta da AWS.
  remediate-ec2-isolate: Para conter uma instância EC2 possivelmente comprometida, a AWS recomenda movê-la para um grupo de segurança de isolamento dedicado, remover os demais grupos de segurança e, em seguida, investigá-la.
  remediate-credentials: Uma descoberta de credenciais do GuardDuty identifica o usuário ou perfil do IAM afetado nos detalhes do recurso.
  replace-compromised-keys: A AWS recomenda substituir uma chave de acesso do IAM possivelmente comprometida e excluir a chave antiga.
cards:
  guardduty-044:
    q: Uma equipe de segurança quer detectar solicitações de API feitas com credenciais de usuário raiz da conta da AWS. Qual serviço pode gerar uma descoberta para essa atividade?
    a: O Amazon GuardDuty pode gerar uma descoberta quando uma solicitação de API usa credenciais de login do usuário raiz.
  guardduty-007:
    q: Uma equipe não configurou uma trilha do CloudTrail nem a entrega de VPC Flow Logs. O GuardDuty consegue analisar eventos básicos?
    a: Sim. O GuardDuty consome fluxos independentes sem alterar a configuração do CloudTrail ou dos logs de fluxo do cliente.
  guardduty-009:
    q: Quais planos de proteção do GuardDuty tratam de atividades suspeitas em dados do S3 e malware em objetos recém-carregados no S3?
    a: O S3 Protection analisa eventos de dados; o Malware Protection for S3 verifica objetos recém-carregados.
  guardduty-023:
    q: Uma equipe de segurança precisa reter descobertas do GuardDuty além do período de retenção do serviço. O que ela deve configurar?
    a: Exportar as descobertas para o S3. O GuardDuty retém descobertas por 90 dias e envia descobertas ativas para o EventBridge.
  guardduty-025:
    q: Um bucket central do S3 recebe descobertas do GuardDuty criptografadas com uma chave do KMS. Quais permissões de recurso são necessárias?
    a: Permitir que o GuardDuty faça upload na política do bucket e gere uma chave de dados na política da chave do KMS. Restrinja o acesso com a conta de origem e o ARN do detector.
  guardduty-027:
    q: Uma empresa habilita o GuardDuty em uma Região e espera proteção centralizada em todas as Regiões do AWS Organizations. O que mais ela deve configurar?
    a: Configurar o mesmo administrador delegado e seus membros em cada Região desejada. O GuardDuty processa eventos de serviços globais relevantes em cada Região em que estiver habilitado.
  guardduty-031:
    q: O Malware Protection for S3 pode ser usado sem habilitar o Amazon GuardDuty?
    a: Sim. O Malware Protection for S3 pode ser usado independentemente do GuardDuty.
  guardduty-034:
    q: Um administrador do Amazon GuardDuty precisa estabelecer uma relação de membro com outra conta. A associação precisa usar o AWS Organizations?
    a: Não. Os membros podem ingressar pelo AWS Organizations ou aceitando o convite da conta de administrador do GuardDuty.
  guardduty-043:
    q: Uma equipe de segurança que usa o Amazon GuardDuty precisa que ações suspeitas relacionadas entre recursos sejam avaliadas como um ataque em vários estágios. Qual recurso atende a isso e ele precisa ser habilitado separadamente?
    a: Extended Threat Detection. Ele vem habilitado por padrão e correlaciona sinais em descobertas de sequências de ataque.
  guardduty-046:
    q: O Amazon GuardDuty relata uma instância EC2 possivelmente comprometida. Qual etapa de contenção a AWS recomenda?
    a: Mover a instância para um grupo de segurança de isolamento dedicado, remover seus outros grupos de segurança e, depois, investigar.
  guardduty-047:
    q: Uma descoberta do Amazon GuardDuty mostra que as chaves de acesso de um usuário do IAM estão sendo usadas por um invasor. O que o operador deve fazer?
    a: |-
      Alternar ou excluir as chaves de acesso afetadas para remover o acesso do invasor.
      Primeiro, identifique o usuário ou perfil indicado na descoberta.
---
As descobertas do GuardDuty relatam possíveis problemas de segurança em contas, cargas de trabalho ou dados.

### Como funciona

1. Habilite o GuardDuty em uma Região. Ele começa a analisar eventos de gerenciamento do CloudTrail e logs de fluxo da VPC do EC2.
2. O GuardDuty recebe fluxos independentes. Ele não precisa de uma trilha ou log de fluxo da VPC configurado pelo cliente. Ele extrai campos para análise e descarta os logs de origem; portanto, configure seu próprio registro de logs quando precisar de retenção.
3. O GuardDuty cria descobertas para possíveis problemas de segurança. O Extended Threat Detection vem habilitado por padrão e correlaciona sinais entre fontes de dados, recursos e tempo em descobertas para sequências de ataque em vários estágios.
4. Escolha planos de proteção para sinais adicionais, como eventos de dados do S3, logs de auditoria do EKS e malware.
5. Configure o mesmo administrador delegado e membros em cada Região desejada. O GuardDuty processa eventos de serviços globais relevantes em cada Região habilitada.
6. Encaminhe descobertas ativas pelo EventBridge ou configure a exportação para o S3 para maior retenção. A exportação para o S3 exige políticas de bucket e de chave do KMS; restrinja o acesso usando a conta de origem e o ARN do detector.

| Proteção | O que analisa |
| --- | --- |
| S3 Protection | Eventos de dados do S3 para riscos como exfiltração (movimentação não autorizada de dados) |
| EKS Audit Log Monitoring | Logs de auditoria do Kubernetes |
| Malware Protection | Volumes EBS do EC2 ou novos objetos do S3, conforme o plano |

### Dicas para a prova

- Se a questão mencionar que uma solicitação de API usou credenciais de login do usuário raiz, pense em `Policy:IAMUser/RootCredentialUsage`, pois o GuardDuty pode relatar essa atividade.
- Se a questão mencionar que não existe trilha nem entrega de logs de fluxo da VPC, pense que a detecção básica ainda funciona, pois o GuardDuty recebe fluxos independentes.
- Se a questão mencionar para verificar novos objetos do S3 em busca de malware, pense em Malware Protection for S3, pois o S3 Protection foca em atividade de dados, não na verificação de objetos.
- Se a verificação de malware no S3 não conseguir acessar uploads criptografados, verifique as permissões do perfil de serviço no EventBridge, no S3 e no KMS.
- Se a questão mencionar que uma descoberta do GuardDuty mostra uma instância EC2 comprometida, pense em um grupo de segurança de isolamento dedicado, pois ele contém a instância enquanto você investiga.

### Para lembrar

- O Extended Threat Detection vem habilitado por padrão e correlaciona sequências de ataque.
- A associação de várias contas pode usar o AWS Organizations ou convites aceitos do administrador do GuardDuty.
- A detecção básica na primeira utilização tem teste gratuito de 30 dias por Região.
- O Malware Protection for S3 pode ser usado sem habilitar o GuardDuty.
- As descobertas são retidas por 90 dias. Novas descobertas ativas são exportadas para o EventBridge em cerca de 5 minutos.

> **Pegadinha:** O acesso do GuardDuty a fluxos de log independentes não fornece logs retidos ao cliente. Configure o serviço de registro relevante quando precisar acessar ou reter esses logs.
