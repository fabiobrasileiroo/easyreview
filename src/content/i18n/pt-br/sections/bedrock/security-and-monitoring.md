---
source: 003ec96fa918
title: Segurança e monitoramento do Bedrock
facts:
  shared: No modelo de responsabilidade compartilhada do Amazon Bedrock, a AWS protege a infraestrutura, e o cliente controla seu conteúdo, permissões de acesso e configurações de segurança.
  recommendations: A AWS recomenda usuários do IAM com privilégio mínimo ou IAM Identity Center, MFA, TLS 1.2 ou superior, registro de atividades no CloudTrail, criptografia e Amazon Macie para encontrar dados confidenciais no S3 ao usar o Amazon Bedrock.
  invocation-logging: O registro de invocação de modelos vem desativado por padrão. Para chamadas compatíveis pelo endpoint bedrock-runtime, ele pode coletar dados de solicitação e resposta e metadados no CloudWatch Logs ou no Amazon S3; chamadas pelo bedrock-mantle não são capturadas, e dados grandes ou binários exigem o S3.
  privatelink: Um endpoint de VPC de interface com o AWS PrivateLink fornece uma conexão privada de uma VPC para o Amazon Bedrock, de modo que o tráfego não atravessa a internet.
  compliance: O Amazon Bedrock está no escopo de padrões de conformidade como SOC e ISO e é elegível para HIPAA.
  provider-access: Os provedores de modelos não podem acessar contas de implantação de modelos do Bedrock nem seus logs e prompts. Quando o Bedrock Gateway roteia para um endpoint de terceiros, os prompts e as respostas saem da AWS e os termos do provedor se aplicam.
cards:
  bedrock-015:
    q: Um auditor precisa dos prompts e respostas de chamadas de modelo compatíveis do Amazon Bedrock feitas pelo endpoint bedrock-runtime. O que a empresa deve habilitar?
    a: Habilitar o registro de invocação de modelos e selecionar os tipos de dados necessários. Usar o Amazon S3 para dados grandes ou binários. O registro vem desativado por padrão.
  bedrock-016:
    q: Qual serviço registra quem chamou as APIs do Amazon Bedrock e quando, em vez do conteúdo dos prompts?
    a: AWS CloudTrail. Para chamadas compatíveis de bedrock-runtime, os corpos de prompt e resposta podem vir do registro de invocação de modelos.
  bedrock-017:
    q: A aplicação de um banco em uma VPC privada precisa acessar o Amazon Bedrock sem passar pela internet. O que ela deve usar?
    a: Um endpoint de VPC de interface (AWS PrivateLink) para o Amazon Bedrock.
  bedrock-018:
    q: No modelo de responsabilidade compartilhada, quem controla o acesso aos modelos e dados do Amazon Bedrock de uma empresa?
    a: O cliente, por meio de permissões do IAM e configurações. A AWS protege a infraestrutura subjacente.
  bedrock-019:
    q: Os prompts e as respostas geradas do Amazon Bedrock são registrados por padrão?
    a: Não. O registro de invocação de modelos vem desativado por padrão; você o ativa e escolhe CloudWatch Logs ou S3.
---
O Bedrock segue o modelo de responsabilidade compartilhada: a AWS opera a infraestrutura, e você decide quem pode chamar qual modelo, como o tráfego flui e o que é registrado.

### Como funciona

1. **Acesso:** políticas do IAM concedem privilégio mínimo a modelos e recursos específicos.
2. **Rede:** um endpoint de VPC de interface (AWS PrivateLink) mantém as chamadas fora da internet.
3. **Criptografia:** TLS em trânsito; chaves do AWS KMS para dados em repouso, como modelos personalizados e logs.
4. **Auditoria:** o AWS CloudTrail registra chamadas de API; o registro de invocação de modelos pode capturar prompts e respostas para chamadas compatíveis de bedrock-runtime no CloudWatch Logs ou no S3.
5. **Dados confidenciais:** o Amazon Macie encontra dados confidenciais em buckets do S3 de treinamento ou de bases de conhecimento.

### Dicas para a prova

- Se a questão mencionar registrar prompts e respostas para auditoria, pense em registro de invocação de modelos para chamadas compatíveis de bedrock-runtime.
- Se a questão mencionar quem chamou qual API, pense em AWS CloudTrail.
- Se a questão mencionar nenhum caminho pela internet a partir de uma VPC, pense em endpoint de interface do AWS PrivateLink.
- Se a questão mencionar encontrar PII em dados de treinamento armazenados no S3, pense em Amazon Macie.

### Para lembrar

- O registro de invocação vem desativado por padrão; os destinos são CloudWatch Logs e S3.
- O registro de invocação não captura chamadas pelo bedrock-mantle.
- Os provedores de modelos não podem acessar as contas de implantação do Bedrock.
- Solicitações do Bedrock Gateway roteadas para endpoints de terceiros enviam prompts e respostas para fora da AWS, sob os termos do provedor.

> **Pegadinha:** O CloudTrail não armazena o texto de prompts e respostas. O registro de invocação de modelos pode capturá-los para chamadas compatíveis de bedrock-runtime.
