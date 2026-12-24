---
source: 7111a26090c6
title: Conceitos básicos do FSx for Windows File Server
facts:
  windows-files: O Amazon FSx for Windows File Server oferece servidores de arquivos Microsoft Windows totalmente gerenciados que usam um sistema de arquivos nativo do Windows.
  smb: O FSx for Windows File Server fornece servidores de arquivos Windows gerenciados e oferece suporte às versões SMB 2.0 até 3.1.1.
  active-directory: Para autenticação e controle de acesso, o FSx for Windows File Server ingressa em um domínio do Microsoft Active Directory, seja o AWS Managed Microsoft AD ou um gerenciado pelo cliente.
cards:
  fsx-for-windows-010:
    q: Aplicações Windows precisam de um sistema de arquivos SMB compartilhado na AWS que funcione com recursos do Windows. Qual serviço se encaixa?
    a: Amazon FSx for Windows File Server.
  fsx-for-windows-001:
    q: Em quais tipos de Active Directory o FSx for Windows File Server pode ingressar para autenticação?
    a: No AWS Managed Microsoft AD ou em um domínio do Microsoft Active Directory executado pelo cliente.
  fsx-for-windows-004:
    q: Uma equipe precisa gerenciar o hardware ou aplicar patches de sistema operacional no servidor de arquivos Windows ao usar o Amazon FSx for Windows File Server?
    a: Não. O Amazon FSx for Windows File Server é um serviço totalmente gerenciado que executa servidores de arquivos Microsoft Windows com um sistema de arquivos nativo do Windows.
---
O Amazon FSx for Windows File Server fornece compartilhamentos de arquivos gerenciados para cargas de trabalho Windows.

### Como funciona

1. Crie o sistema de arquivos.
2. Clientes Windows conectam-se aos compartilhamentos.
3. A AWS gerencia os servidores de arquivos Windows.

### Dicas para a prova

- Se a questão mencionar compartilhamentos de arquivos Windows na AWS, pense em FSx for Windows File Server.

### Para lembrar

- Sistema de arquivos nativo do Windows.
- Há suporte às versões SMB 2.0 até 3.1.1.

> **Pegadinha:** Arquivos compartilhados no Linux usam o Amazon EFS; compartilhamentos do Windows usam o FSx for Windows File Server.
