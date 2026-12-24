---
source: 3fc0738c2a26
title: Noções básicas do Directory Service
facts:
  managed-ad: O AWS Directory Service oferece várias formas de usar o Microsoft Active Directory com serviços da AWS; os diretórios armazenam usuários, grupos e dispositivos.
  ad-connector: O AD Connector é um proxy que conecta aplicações compatíveis da AWS a um Microsoft Active Directory local existente. Ele encaminha solicitações de login para os controladores de domínio desse diretório.
cards:
  directory-service-009:
    q: Para recursos da AWS que precisam do Microsoft Active Directory, qual capacidade de diretório o AWS Directory Service disponibiliza?
    a: Formas de usar o Microsoft Active Directory com serviços da AWS, fornecidas pelo AWS Directory Service.
  directory-service-029:
    q: Qual opção do AWS Directory Service permite que aplicações da AWS usem um Microsoft Active Directory local tal como está?
    a: |-
      AD Connector.
      Ele é um proxy que encaminha solicitações de login para o diretório existente.
---
O AWS Directory Service traz o Microsoft Active Directory para a AWS, como um diretório gerenciado ou uma conexão com um diretório existente.

### Como funciona

1. Escolha um tipo de diretório no AWS Directory Service.
2. Usuários e grupos ficam no diretório.
3. Serviços e aplicações da AWS o utilizam para login e acesso.

### Dicas para a prova

- Se a questão mencionar Microsoft Active Directory na AWS, pense em AWS Directory Service.

### Para lembrar

- Várias opções de diretório, todas baseadas no Active Directory.

> **Pegadinha:** O Directory Service é para Active Directory; o IAM gerencia identidades e permissões da AWS.
