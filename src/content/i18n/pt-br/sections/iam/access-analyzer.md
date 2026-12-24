---
source: 6400507d7234
title: Access Analyzer
facts:
  analyzer-purpose: O IAM Access Analyzer avalia políticas de acesso e fornece análise de acesso externo, interno e não utilizado.
  internal-analysis: A análise de acesso interno identifica entidades principais na conta ou organização que podem acessar recursos compatíveis selecionados.
  unused-analysis: As descobertas de acesso não utilizado identificam perfis, chaves de acesso de usuários, senhas, serviços e ações sem uso.
  policy-validation: A validação de políticas verifica a gramática e as práticas recomendadas da AWS, retornando erros, avisos de segurança, avisos e sugestões.
  custom-policy-checks: As verificações de políticas personalizadas podem comparar com uma política de referência para identificar novos acessos, verificar ações ou recursos especificados ou verificar acesso público.
  policy-generation: A geração de políticas cria um modelo de política a partir da atividade no CloudTrail de um usuário ou perfil, que o autor revisa e personaliza.
  generation-window: A geração de políticas pode analisar um período especificado de até noventa dias de eventos do CloudTrail.
  generation-trail: A geração de políticas exige uma trilha do CloudTrail e um perfil de serviço que permita acesso aos logs e às informações de acesso necessárias.
  generation-data-gap: A geração de políticas não identifica atividades em nível de ação para eventos de dados, como eventos de dados de objetos do S3.
  generation-passrole-gap: As políticas geradas omitem iam:PassRole porque ela não é uma ação de API do CloudTrail.
  external-finding-not-use: As descobertas externas descrevem o acesso concedido por política; elas não comprovam que uma entidade principal realmente exerceu esse acesso.
  eventbridge-findings: O IAM Access Analyzer envia eventos de alteração de estado de descobertas e visualizações de acesso para o Amazon EventBridge (origem aws.access-analyzer) para acionar notificações ou remediação automatizada.
  audit-with-cloudtrail: Use o AWS CloudTrail em vez da geração de políticas do IAM Access Analyzer para auditar a atividade real de acesso; a geração de políticas apenas lê o CloudTrail para criar modelos de política.
  access-preview: O IAM Access Analyzer pré-visualiza o acesso público e entre contas a partir de permissões de recursos propostas antes da implantação.
  finding-details: Uma descoberta de acesso externo do IAM Access Analyzer identifica o recurso, a entidade principal externa e as ações concedidas.
  unused-role-window: Uma descoberta de perfil não utilizado do IAM Access Analyzer identifica um perfil sem atividade de acesso durante a janela de uso selecionada.
  external-s3-buckets: O IAM Access Analyzer identifica buckets do S3 compatíveis que podem ser acessados publicamente ou a partir de outra conta da AWS.
cards:
  iam-022:
    q: Quais recursos do IAM Access Analyzer ajudam a revisar e reduzir permissões?
    a: Análise de acesso externo, interno e não utilizado; validação de políticas; verificações de políticas personalizadas; e geração de políticas a partir da atividade no CloudTrail.
  iam-062:
    q: Uma equipe quer uma política do IAM mais restrita com base na atividade observada da aplicação. Como ela deve usar o Access Analyzer?
    a: Gerar um modelo a partir de uma trilha do CloudTrail em um período de até noventa dias e, em seguida, revisá-lo e personalizá-lo. Adicionar as permissões necessárias que a atividade ou o suporte à geração não capturarem.
  iam-151:
    q: Como uma equipe de segurança pode remediar ou gerar alertas automaticamente para novas descobertas do IAM Access Analyzer?
    a: Criar uma regra do EventBridge correspondente à origem `aws.access-analyzer` com destino para SNS ou Lambda.
  iam-152:
    q: Uma equipe deve usar a geração de políticas do IAM Access Analyzer para auditar quem acessou recursos durante um incidente?
    a: Não. Use o CloudTrail para auditar a atividade de acesso; a geração de políticas apenas cria modelos de política a partir dos logs do CloudTrail.
  iam-177:
    q: Como o IAM Access Analyzer pode verificar uma política de recurso proposta antes da implantação?
    a: Criar uma visualização de acesso para inspecionar possíveis acessos públicos e entre contas.
  iam-181:
    q: O que indica uma descoberta de perfil não utilizado do IAM Access Analyzer?
    a: O perfil não teve atividade de acesso durante a janela de uso selecionada.
  iam-182:
    q: Qual descoberta do IAM Access Analyzer ajuda a identificar buckets do S3 compartilhados fora de uma conta?
    a: Uma descoberta de acesso externo identifica buckets compatíveis acessíveis publicamente ou a partir de outra conta.
---
O IAM Access Analyzer ajuda a identificar quem pode acessar recursos, qual acesso não está sendo utilizado e como uma política altera as permissões. Suas descobertas orientam a revisão de permissões; descobertas externas descrevem o que a política permite, não uma prova de que alguém utilizou essa permissão.

### Como funciona

1. Escolha o escopo da análise. Uma zona de confiança é a conta ou organização considerada confiável para a análise externa. As descobertas descrevem recursos compatíveis compartilhados fora dessa zona.
2. Escolha análise externa, interna ou de acesso não utilizado conforme a pergunta abaixo.
3. Durante a criação da política, execute a validação de gramática e práticas recomendadas da AWS.
4. Para reduzir uma política existente de usuário ou perfil, selecione uma trilha do CloudTrail e uma janela de análise. Forneça um perfil de serviço para acesso aos logs, gere um modelo e revise seus recursos, condições e permissões ausentes antes de anexá-lo.

| Análise | Pergunta respondida |
|---|---|
| Externa | Quais recursos compatíveis são compartilhados fora da conta ou organização confiável? |
| Interna | Quais entidades principais internas podem acessar recursos compatíveis selecionados? |
| Não utilizado | Quais perfis, credenciais, serviços ou ações têm acesso sem uso? |

### Dicas para a prova

- Se a questão pedir para encontrar perfis do IAM sem atividade recente de acesso, pense em um analisador de acesso não utilizado, pois ele avalia a janela de uso selecionada.
- Se a questão pedir para identificar buckets do S3 compartilhados fora da conta, pense em descobertas externas do IAM Access Analyzer, pois elas identificam acesso público e entre contas.
- Se a questão pedir para inspecionar uma política de recurso proposta antes da implantação, pense na visualização de acesso do Access Analyzer, pois ela identifica possíveis acessos públicos e entre contas. As descobertas identificam o recurso, a entidade principal e as ações permitidas.
- Se a questão pedir para encontrar recursos compartilhados fora de uma organização, pense em um analisador externo com zona de confiança na organização, pois suas descobertas descrevem concessões de política externas.
- Se a questão pedir para criar uma política mais restrita a partir da atividade da aplicação, pense na geração de políticas a partir do CloudTrail, pois o modelo utiliza serviços e ações observados.
- Se a questão pedir para reagir automaticamente a novas descobertas do Access Analyzer, pense em uma regra do EventBridge em `aws.access-analyzer`, pois o Access Analyzer publica eventos de descobertas lá.
- Se a questão pedir para auditar a atividade real de API, pense no CloudTrail, pois a geração de políticas do Access Analyzer cria modelos de política em vez de trilhas de auditoria.

### Para lembrar

- A geração de políticas pode analisar até noventa dias de eventos.
- A geração exige uma trilha e um perfil de serviço com acesso aos logs.

> **Pegadinha:** Uma política gerada é um modelo para revisão. Ações ausentes podem refletir limites da geração ou uma operação não observada.
