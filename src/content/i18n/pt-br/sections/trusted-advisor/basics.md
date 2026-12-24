---
source: 8bf4e720c8b7
title: Noções básicas do Trusted Advisor
facts:
  recommends: O AWS Trusted Advisor inspeciona um ambiente AWS e recomenda maneiras de economizar dinheiro, melhorar a disponibilidade e o desempenho e fechar lacunas de segurança.
  basic-checks: Com o Basic Support, o Trusted Advisor oferece todas as verificações de Service Limits e verificações selecionadas de Security e Fault Tolerance.
  categories: As verificações abrangem Security, Performance, Cost optimization, Service limits, Fault tolerance e Operational Excellence.
  eventbridge: Regras do EventBridge podem corresponder a alterações de status de verificações do Trusted Advisor e invocar destinos como Lambda ou SNS.
  event-region: Os eventos do Trusted Advisor são emitidos para o EventBridge em US East (N. Virginia), e a entrega é de melhor esforço.
  event-support: Criar uma regra do EventBridge para verificações do Trusted Advisor requer Business Support+, Enterprise Support ou Unified Operations.
  basic-security-examples: O Basic Support inclui verificações de permissões de buckets do S3, MFA na conta raiz e grupos de segurança com portas irrestritas específicas.
  cloudtrail-check: A verificação de segurança AWS CloudTrail Management Event Logging verifica se o CloudTrail está registrando eventos de gerenciamento na conta.
  ebs-underutilized: A verificação Underutilized Amazon EBS volumes sinaliza volumes que estão desanexados ou tiveram atividade de gravação muito baixa.
  idle-load-balancers: O Trusted Advisor identifica Classic Load Balancers ociosos como uma potencial oportunidade de otimização de custos.
  low-utilization-criteria: A verificação original de baixa utilização do EC2 sinaliza uma instância cujo uso diário de CPU foi de 10% ou menos e o tráfego de rede foi de 5 MB ou menos em pelo menos 4 dos últimos 14 dias.
  ec2-cost-check: A AWS chama essa verificação de legada e recomenda sua verificação de custos do EC2 mais recente, que exibe recomendações do Cost Optimization Hub e exige que o Compute Optimizer esteja ativado.
cards:
  trusted-advisor-016:
    q: Qual serviço da AWS recomenda economia de custos, correções de segurança e avisos de limites de serviço com base nas práticas recomendadas da AWS?
    a: AWS Trusted Advisor.
  trusted-advisor-017:
    q: Uma conta no Basic Support recebe todas as verificações do AWS Trusted Advisor?
    a: Não. O Basic Support recebe todas as verificações de Service Limits e verificações selecionadas de Security e Fault Tolerance; o conjunto completo exige um plano de suporte superior.
  trusted-advisor-001:
    q: O que o Trusted Advisor verifica e como seus eventos de verificação podem acionar automações?
    a: O Trusted Advisor recomenda melhorias em segurança, desempenho, custos, limites de serviço, tolerância a falhas e excelência operacional. Regras do EventBridge em us-east-1 podem invocar destinos como Lambda ou SNS; é necessário um plano de suporte elegível.
  trusted-advisor-013:
    q: Uma empresa quer identificar Classic Load Balancers ociosos que podem gerar custos desnecessários. Qual verificação do AWS Trusted Advisor ajuda?
    a: A verificação Idle Load Balancers identifica Classic Load Balancers ociosos para otimização de custos.
  trusted-advisor-015:
    q: O AWS Trusted Advisor sinaliza volumes do Amazon EBS desanexados e Classic Load Balancers ociosos. A qual categoria de verificação essas descobertas pertencem?
    a: Cost optimization. Essas verificações apontam para recursos que podem gerar custos sem realizar trabalho útil.
  trusted-advisor-014:
    q: Qual verificação do AWS Trusted Advisor encontra volumes do EBS que estão desanexados ou pouco utilizados?
    a: Underutilized Amazon EBS volumes, uma verificação de otimização de custos.
  trusted-advisor-028:
    q: O AWS Trusted Advisor sinaliza uma instância EC2 por baixa utilização, mas a aplicação nela usa a maior parte da memória. Como ambas as afirmações podem ser verdadeiras?
    a: |-
      A verificação de baixa utilização analisa o uso de CPU e rede, não a memória dentro da instância.
      Analise a memória separadamente antes de escolher um tipo menor.
---
O AWS Trusted Advisor verifica uma conta em relação às práticas recomendadas da AWS e recomenda melhorias em seis áreas: segurança, tolerância a falhas, custos, desempenho, excelência operacional e limites de serviço.

### Como funciona

1. O Trusted Advisor inspeciona os recursos na conta.
2. Cada verificação relata itens que precisam de atenção, com uma recomendação.
3. O plano de suporte define quantas verificações estão disponíveis.

### Dicas para a prova

- Se a questão mencionar recomendações de práticas recomendadas para reduzir custos ou fechar lacunas de segurança, pense em Trusted Advisor.

### Para lembrar

- Basic Support: verificações de Service Limits mais verificações selecionadas de Security e Fault Tolerance.
- A verificação de baixa utilização do EC2 usa CPU e rede, não memória.

> **Pegadinha:** O Trusted Advisor recomenda; ele não corrige recursos por conta própria.
