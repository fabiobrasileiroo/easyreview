---
source: bb88b557731d
title: Conceitos básicos do Transfer Family
facts:
  managed-sftp: O AWS Transfer Family é um serviço totalmente gerenciado para transferir arquivos de e para o armazenamento da AWS por protocolos como SFTP.
  what: O AWS Transfer Family é um serviço totalmente gerenciado para transferir arquivos de e para o Amazon S3 ou Amazon EFS por SFTP, FTPS, FTP, AS2 e transferências via navegador web.
cards:
  transfer-family-009:
    q: Uma empresa está movendo arquivos para o armazenamento da AWS e quer um serviço gerenciado com suporte a SFTP. Qual serviço se encaixa?
    a: O AWS Transfer Family transfere arquivos de e para o armazenamento da AWS por protocolos como SFTP.
  transfer-family-004:
    q: Em quais serviços de armazenamento o AWS Transfer Family pode gravar?
    a: Amazon S3 e Amazon EFS.
---
O AWS Transfer Family oferece aos parceiros um endpoint SFTP gerenciado (e de protocolos semelhantes) apoiado pelo armazenamento da AWS.

### Como funciona

1. Crie um servidor do Transfer Family.
2. Os usuários se conectam usando SFTP ou outro protocolo compatível.
3. Os arquivos são gravados em um armazenamento da AWS, como o S3.

### Dicas para a prova

- Se a questão mencionar SFTP para o S3 sem servidores, pense no Transfer Family.

### Para lembrar

- Protocolos gerenciados de transferência de arquivos.
- Os protocolos incluem SFTP, FTPS, FTP e AS2; o armazenamento pode ser S3 ou EFS.

> **Pegadinha:** O Transfer Family atende parceiros usando protocolos de arquivo; o DataSync move grandes volumes de dados entre sistemas de armazenamento.
