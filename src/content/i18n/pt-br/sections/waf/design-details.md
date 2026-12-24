---
source: 05d984ea359e
title: Escopo e visibilidade de recursos do WAF
facts:
  global: Web ACLs do CloudFront e seus recursos do WAF são criados em us-east-1; uma ACL associada ao CloudFront não pode proteger outro tipo de recurso.
  regional: Recursos regionais do WAF incluem ALB, Elastic Load Balancing para proxy Envoy, API Gateway REST API, AppSync GraphQL API, grupo de usuários do Cognito, serviço do App Runner, Bedrock AgentCore Gateway e instância do Verified Access; aplicações Amplify exigem a Região Global do CloudFront.
  amplify: Aplicações Amplify exigem uma web ACL na Região Global do CloudFront, e não uma ACL regional existente.
  unsupported: O WAF não lista Network Load Balancers nem instâncias EC2 como tipos de recursos protegidos com suporte direto.
  same-region: Uma web ACL regional e seus recursos do WAF devem estar na mesma Região que o recurso regional protegido.
  log-destinations: Os logs de requisições do WAF podem ser enviados para o CloudWatch Logs, um bucket do S3 ou um fluxo de entrega do Data Firehose.
  origin-header: O CloudFront pode adicionar um cabeçalho de origem secreto que uma regra do WAF no ALB verifica para bloquear requisições que contornam o CloudFront.
  origin-rotation: Um fluxo de rotação do Secrets Manager pode atualizar tanto o cabeçalho de origem personalizado do CloudFront quanto a configuração da regra do WAF no ALB.
  log-best-effort: O AWS WAF entrega logs de requisições por melhor esforço e pode descartar registros durante limitação de tráfego, portanto os logs podem não incluir todas as requisições.
  waf-cloudwatch-metrics: O AWS WAF envia métricas de requisições de web ACL e regras para o Amazon CloudWatch no namespace AWS/WAFV2, e não para o CloudTrail.
  fraud-detector-closed: O Amazon Fraud Detector, que identifica atividades online suspeitas, como pagamentos não autorizados e contas falsas, está fechado para novos clientes desde 7 de novembro de 2025. A AWS indica o SageMaker, o AutoGluon e o AWS WAF.
cards:
  waf-001:
    q: Quais tipos de recursos o AWS WAF pode proteger com uma web ACL?
    a: CloudFront, ALB, Elastic Load Balancing para proxy Envoy, API Gateway REST API, AppSync GraphQL API, grupo de usuários do Cognito, App Runner, Bedrock AgentCore Gateway, Verified Access e Amplify. O Amplify exige a Região Global do CloudFront.
  waf-003:
    q: O AWS WAF pode ser anexado diretamente a uma instância EC2 ou a um Network Load Balancer?
    a: Não. Coloque a inspeção de requisições HTTP em um recurso com suporte, como um Application Load Balancer ou uma distribuição do CloudFront.
  waf-009:
    q: Uma equipe precisa de uma web ACL do AWS WAF para uma distribuição do CloudFront. Qual Região ela deve usar?
    a: us-east-1, também exibida como Global (CloudFront). Recursos regionais de aplicação normalmente precisam de uma web ACL em sua própria Região.
  waf-010:
    q: Para onde uma equipe pode enviar os logs de requisições web do AWS WAF?
    a: CloudWatch Logs, um bucket do S3 ou um fluxo de entrega do Data Firehose.
  waf-012:
    q: Uma distribuição do CloudFront envia um cabeçalho de origem secreto verificado por uma regra do WAF no ALB. O que a rotação de segredos deve atualizar?
    a: Tanto o cabeçalho de origem personalizado do CloudFront quanto a configuração da regra do WAF no ALB, para que o valor enviado pelo CloudFront seja aceito na origem.
  waf-031:
    q: Uma equipe de conformidade espera que os logs de requisições do AWS WAF garantam 100% de entrega de todas as requisições HTTP. Isso é garantido?
    a: Não. A entrega de logs do AWS WAF é por melhor esforço e pode descartar registros durante limitação de tráfego, porque o WAF prioriza o tratamento do tráfego da aplicação.
  waf-033:
    q: Onde o AWS WAF publica métricas de contagem de requisições para tráfego permitido, bloqueado e contado?
    a: No Amazon CloudWatch no namespace `AWS/WAFV2`, e não no AWS CloudTrail.
  waf-057:
    q: Um novo cliente pode usar o Amazon Fraud Detector?
    a: |-
      Não. Ele foi fechado para novos clientes em 7 de novembro de 2025.
      Ele identificava atividades online suspeitas, como pagamentos fraudulentos. Em vez dele, a AWS indica o SageMaker, o AutoGluon e o AWS WAF.
---
As web ACLs do AWS WAF protegem recursos de aplicação com suporte. O tipo de recurso determina o uso do escopo do CloudFront ou de um escopo regional, enquanto logs e métricas mostram a atividade das requisições.

### Como funciona

1. Para uma distribuição do CloudFront, crie a web ACL e seus recursos do WAF em `us-east-1`.
2. Para um recurso regional, crie a web ACL e seus recursos do WAF na mesma Região desse recurso. Os tipos com suporte incluem ALB, Elastic Load Balancing para proxy Envoy, API Gateway REST API, AppSync GraphQL API, grupo de usuários do Cognito, serviço do App Runner, Bedrock AgentCore Gateway e instância do Verified Access.
3. Aplicações Amplify precisam de uma web ACL na Região Global do CloudFront, e não de uma ACL regional existente. Network Load Balancers e instâncias EC2 não são listados como tipos de recursos protegidos com suporte direto.
4. Envie os logs de requisições do WAF para o CloudWatch Logs, um bucket do S3 ou um fluxo de entrega do Data Firehose. O WAF também envia métricas de requisições de web ACL e regras para o CloudWatch em `AWS/WAFV2`, e não para o CloudTrail.
5. Para bloquear requisições que contornam o CloudFront e chegam a um ALB, o CloudFront pode adicionar um cabeçalho de origem secreto que uma regra do WAF no ALB verifica. Um fluxo de rotação do Secrets Manager pode atualizar tanto o cabeçalho de origem personalizado do CloudFront quanto a configuração da regra do WAF no ALB.

### Dicas para a prova

- Se a questão mencionar que uma web ACL protege uma distribuição do CloudFront, pense em `us-east-1`, pois as web ACLs do CloudFront e seus recursos do WAF são criados lá.
- Se a questão mencionar que um recurso regional precisa de uma web ACL, pense na Região do recurso, pois a ACL e os recursos do WAF devem estar nessa mesma Região.
- Se a questão mencionar que uma aplicação Amplify deve usar uma ACL regional existente, pense na Região Global do CloudFront, pois o Amplify exige esse escopo.
- Se a questão mencionar que os logs de requisições do WAF devem comprovar que cada requisição foi registrada, pense em entrega por melhor esforço, pois a limitação de tráfego pode causar o descarte de registros.
- Se a questão mencionar para onde enviar logs de requisições, pense em CloudWatch Logs, S3 ou Data Firehose; se mencionar onde o WAF publica métricas de requisições, pense no CloudWatch em `AWS/WAFV2`, e não no CloudTrail.
- Se a questão mencionar que requisições diretas não podem contornar o CloudFront para chegar a um ALB, pense em um cabeçalho de origem secreto verificado pela regra do WAF no ALB, pois a rotação pode atualizar tanto o cabeçalho quanto a configuração da regra.

### Para lembrar

- Web ACLs e recursos do WAF do CloudFront: `us-east-1`.
- Web ACLs e recursos do WAF regionais: a Região do recurso protegido.
- Amplify: Região Global do CloudFront.
- Destinos de log: CloudWatch Logs, S3 ou Data Firehose. A entrega é por melhor esforço.
- Métricas de requisições do WAF: CloudWatch (`AWS/WAFV2`), não CloudTrail.
- Faça a rotação conjunta do cabeçalho de origem personalizado do CloudFront e da configuração da regra do WAF no ALB.

> **Pegadinha:** Os logs de requisições do WAF são entregues por melhor esforço, portanto podem não conter todas as requisições.
