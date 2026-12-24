---
source: 0c897395b8aa
title: Relatórios e contratos
facts:
  reports: O AWS Artifact oferece downloads sob demanda de documentos de segurança e conformidade da AWS, como relatórios de conformidade ISO e PCI e relatórios System and Organization Controls (SOC).
  certifications: O AWS Artifact também fornece certificações de organismos de acreditação que validam a implementação e a eficácia operacional dos controles de segurança da AWS.
  auditors: Os clientes podem enviar documentos do AWS Artifact a auditores ou órgãos reguladores como artefatos de auditoria que demonstram a segurança e a conformidade da infraestrutura e dos serviços da AWS que utilizam.
  own-documents: Os clientes continuam responsáveis por desenvolver ou obter documentos que demonstrem a segurança e a conformidade de suas próprias empresas.
  agreements: O AWS Artifact permite que os clientes analisem, aceitem e acompanhem contratos com a AWS para uma conta ou para todas as contas de uma organização.
  baa: Empresas sujeitas à HIPAA normalmente precisam de um Business Associate Addendum (BAA) com a AWS, que pode ser analisado e aceito no AWS Artifact.
  org-agreement: Com o AWS Organizations, um contrato como o BAA pode ser aceito para todas as contas da organização, abrangendo contas-membro existentes e futuras.
  free: Os documentos e contratos do AWS Artifact são gratuitos.
  isv: O AWS Artifact também oferece documentos de segurança e conformidade para fornecedores independentes de software que vendem no AWS Marketplace.
  pci-responsibility: O AWS Artifact fornece sob demanda o PCI DSS Attestation of Compliance e o Responsibility Summary.
  third-party-tab: A página Reports do AWS Artifact possui guias separadas para relatórios da AWS e para relatórios de terceiros, que vêm de fornecedores independentes de software no AWS Marketplace.
cards:
  artifact-001:
    q: Um auditor solicita o relatório SOC 2 da AWS. Onde o cliente o obtém?
    a: No AWS Artifact, que oferece downloads sob demanda de relatórios de conformidade da AWS, como relatórios SOC, ISO e PCI.
  artifact-002:
    q: Uma empresa de saúde precisa assinar um Business Associate Addendum (BAA) com a AWS para conformidade com a HIPAA. Qual serviço ela utiliza?
    a: AWS Artifact. Ele analisa e aceita contratos como o BAA, para uma conta ou para toda uma organização.
  artifact-003:
    q: Onde uma empresa pode encontrar relatórios de conformidade da AWS para uma auditoria?
    a: Os documentos de segurança e conformidade da AWS estão disponíveis sob demanda por meio do AWS Artifact.
  artifact-004:
    q: Quais documentos de conformidade um cliente da AWS deve fornecer além dos relatórios do AWS Artifact?
    a: O cliente deve desenvolver ou obter documentos que demonstrem sua própria segurança e conformidade.
  artifact-005:
    q: Um relatório SOC da AWS obtido no AWS Artifact comprova que a aplicação do próprio cliente está em conformidade?
    a: Não. Ele cobre a infraestrutura e os serviços da AWS. O cliente deve demonstrar a conformidade de seus próprios sistemas.
  artifact-015:
    q: Onde um cliente pode encontrar o PCI DSS Responsibility Summary da AWS?
    a: Faça o download no AWS Artifact.
  artifact-018:
    q: Uma empresa avalia um produto de software vendido no AWS Marketplace e quer os relatórios de conformidade do fornecedor. Onde na AWS ela pode procurar primeiro?
    a: |-
      **Nos relatórios de terceiros no AWS Artifact.**
      Eles vêm de fornecedores independentes de software no AWS Marketplace. Os relatórios da AWS disponíveis lá cobrem apenas a própria AWS.
---
O AWS Artifact é um portal gratuito no console da AWS para documentos de conformidade. Ele fornece relatórios e certificações sobre os próprios controles da AWS, que os clientes entregam aos auditores. Ele também gerencia contratos legais com a AWS.

### Como funciona

1. **Artifact Reports:** faça o download de relatórios de conformidade e certificações da AWS, como SOC, ISO e PCI. Eles são auditados por terceiros.
2. Entregue-os a auditores ou órgãos reguladores como evidência sobre o lado da AWS, ou use-os para avaliar seus próprios controles.
3. **Artifact Agreements:** analise, aceite e acompanhe contratos com a AWS, como o HIPAA Business Associate Addendum. Aceite-os para uma conta ou para toda uma organização.

### Dicas para a prova

- Se a questão mencionar obter o PCI DSS Responsibility Summary, pense em AWS Artifact, pois ele fornece o pacote de conformidade sob demanda.

- Se a questão mencionar fazer download de um relatório SOC, ISO ou PCI sobre a AWS, pense em AWS Artifact.
- Se a questão mencionar assinar ou aceitar um BAA ou outro contrato com a AWS, pense em AWS Artifact.
- Se a questão mencionar evidências para um auditor sobre os controles da AWS, pense em AWS Artifact.
- Se a questão mencionar relatórios de conformidade de um fornecedor do AWS Marketplace, pense nos relatórios de terceiros no AWS Artifact, pois ele também armazena documentos de fornecedores independentes de software.

### Para lembrar

- Gratuito.
- Os relatórios da AWS cobrem a AWS, e os relatórios de terceiros cobrem fornecedores do AWS Marketplace; os clientes documentam sua própria conformidade.
- Contratos no nível da organização também abrangem contas-membro futuras.

> **Pegadinha:** O AWS Artifact não verifica a conformidade dos seus recursos. Verificações baseadas em regras da sua configuração são feitas pelo AWS Config; descobertas entre contas são reunidas no AWS Security Hub.
