---
source: f44cc5a6e11e
title: Programas de conformidade
facts:
  categories: A AWS agrupa os padrões de TI com os quais está em conformidade em certificações e atestados; leis, regulamentos e privacidade; e alinhamentos e frameworks.
  third-party: Certificações e atestados de conformidade são avaliados por um auditor independente terceirizado e resultam em uma certificação, relatório de auditoria ou atestado de conformidade.
  customer-laws: Os clientes da AWS continuam responsáveis por cumprir as leis, os regulamentos e os programas de privacidade de conformidade aplicáveis a eles.
  frameworks: Alinhamentos e frameworks de conformidade são requisitos publicados de segurança ou conformidade para uma finalidade específica, como um setor ou uma função específica.
  examples: As certificações e atestados da AWS incluem ISO 27001, SOC 1, SOC 2, SOC 3, PCI DSS e FedRAMP; a HIPAA está listada em leis e regulamentos.
  in-scope: A página AWS Services in Scope by Compliance Program lista quais serviços cada programa de garantia cobre; recursos com disponibilidade geral de um serviço listado estão no escopo, salvo exclusão.
  not-listed: Um serviço ausente do escopo da avaliação mais recente ainda pode ser usado; o cliente decide se ele processará ou armazenará dados que afetam sua conformidade.
  hipaa-privacy: A HIPAA inclui regras para proteger a privacidade e a segurança de informações de saúde protegidas.
  hipaa-eligible: Clientes com um AWS Business Associate Addendum devem processar informações de saúde protegidas apenas nos serviços elegíveis definidos nesse contrato.
  pci-cardholder: O PCI DSS abrange qualquer organização cujos sistemas armazenam, processam ou transmitem dados de portadores de cartão ou dados confidenciais de autenticação.
  soc-financial: Os relatórios SOC 1 tratam de controles relevantes para a auditoria das demonstrações financeiras de um cliente.
  soc-trust: Os relatórios SOC 2 avaliam controles em relação aos critérios aplicáveis de serviços de confiança.
  audit-evidence: O AWS Audit Manager coleta evidências automaticamente para avaliações ativas.
  audit-closed: O AWS Audit Manager não aceita novos clientes, com novas configurações encerradas desde 30 de abril de 2026; os usuários atuais o mantêm.
cards:
  artifact-006:
    q: Quem audita a AWS para certificações de conformidade como ISO 27001 e SOC 2?
    a: Auditores independentes terceirizados. O resultado é uma certificação, relatório de auditoria ou atestado.
  artifact-007:
    q: Uma empresa precisa processar dados de cartão de crédito e quer saber quais serviços da AWS são cobertos pelo PCI DSS. Onde ela consulta?
    a: Na página AWS Services in Scope by Compliance Program. Os requisitos de conformidade variam entre os serviços da AWS.
  artifact-008:
    q: Por a AWS possuir muitas certificações de conformidade, uma empresa executando na AWS fica automaticamente em conformidade com as leis de seu país ou setor?
    a: Não. Os clientes continuam responsáveis por cumprir as leis, os regulamentos e os programas de privacidade aplicáveis a eles.
  artifact-009:
    q: Como um cliente pode verificar quais serviços da AWS são cobertos por um programa de conformidade?
    a: Consultando a página AWS Services in Scope by Compliance Program.
  artifact-010:
    q: Um serviço de que a empresa precisa ainda não está listado no escopo de um programa de conformidade. A empresa ainda pode usá-lo?
    a: Sim. O cliente decide se o serviço tocará em dados que afetam sua conformidade.
  artifact-011:
    q: Uma organização de saúde sujeita à HIPAA quer processar informações de saúde protegidas na AWS. O que ela deve verificar?
    a: Seu AWS Business Associate Addendum e os serviços elegíveis definidos nele.
  artifact-012:
    q: Qual padrão de conformidade trata da segurança de dados de cartões de pagamento processados na AWS?
    a: PCI DSS.
  artifact-013:
    q: Qual relatório SOC da AWS trata de controles relevantes para auditorias de demonstrações financeiras, e qual usa critérios de serviços de confiança?
    a: O SOC 1 trata de controles de relatórios financeiros. O SOC 2 avalia critérios aplicáveis de serviços de confiança.
  artifact-014:
    q: Qual serviço da AWS coleta evidências automaticamente para avaliações de conformidade ativas?
    a: AWS Audit Manager, que está fechado para novos clientes desde 30 de abril de 2026.
---
A AWS participa de muitos programas de conformidade: padrões globais, regras do setor e programas governamentais. Cada um cobre um conjunto específico de serviços. Os clientes herdam o lado da AWS desses programas e continuam responsáveis pelo seu próprio.

### Como funciona

1. Terceiros independentes auditam a AWS para certificações e atestados, como ISO 27001, relatórios SOC, PCI DSS e FedRAMP.
2. A AWS também se alinha a leis, como a HIPAA, e a frameworks publicados, como o NIST.
3. Cada programa cobre uma lista de serviços, portanto os requisitos variam por serviço. Verifique a página Services in Scope para o seu programa.
4. Os próprios relatórios de auditoria ficam no AWS Artifact.

| Grupo | Exemplos |
|---|---|
| Certificações e atestados | ISO 27001, SOC 1/2/3, PCI DSS, FedRAMP |
| Leis, regulamentos e privacidade | HIPAA |
| Alinhamentos e frameworks | Frameworks NIST |

### Dicas para a prova

- Se a questão mencionar informações de saúde protegidas, pense em HIPAA e serviços elegíveis sob o AWS Business Associate Addendum, pois a HIPAA protege essas informações.
- Se a questão mencionar dados de cartões de pagamento, pense em PCI DSS, pois ele se aplica a entidades que lidam com dados de portadores de cartão.
- Se a questão mencionar controles de relatórios financeiros, pense em SOC 1; para critérios de serviços de confiança, pense em SOC 2.
- Se a questão mencionar coletar evidências para uma avaliação, pense em AWS Audit Manager, pois avaliações ativas coletam evidências automaticamente.
- Se a questão mencionar quais serviços um programa de conformidade cobre, pense em Services in Scope by Compliance Program.
- Se a questão mencionar que os requisitos de conformidade dependem do setor ou do país, pense que o cliente verifica os programas e as leis aplicáveis a ele.
- Se a questão mencionar baixar o relatório de auditoria, pense em AWS Artifact.

### Para lembrar

- As certificações são auditadas por terceiros.
- Os requisitos de conformidade variam entre os serviços da AWS.
- O cliente continua responsável por sua própria conformidade.

> **Pegadinha:** O fato de a AWS ser certificada não torna certificada a carga de trabalho de um cliente. A AWS cobre a parte dela segundo o modelo de responsabilidade compartilhada.
