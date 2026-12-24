---
source: db5efda3bec8
title: Padrões de criptografia e propriedade de chaves
facts:
  s3-default: Desde 5 de janeiro de 2023, o Amazon S3 criptografa automaticamente todos os novos uploads de objetos com SSE-S3 (AES-256), sem custo adicional e sem impacto no desempenho.
  cloudtrail-default: Os arquivos de log do CloudTrail entregues ao S3 são criptografados por padrão com SSE-S3, ou com SSE-KMS se você escolher uma chave do KMS.
  storage-gateway-default: O AWS Storage Gateway criptografa dados em trânsito com TLS e, por padrão, criptografa com SSE-S3 os dados armazenados no Amazon S3.
  efs-at-create: A partir de dezembro de 2026, novos sistemas de arquivos do Amazon EFS são criptografados por padrão. A criptografia é fixa na criação do sistema de arquivos, portanto um não criptografado deve ser replicado para um criptografado.
  redshift-default: Desde 10 de janeiro de 2025, novos clusters provisionados do Amazon Redshift são criptografados por padrão; clusters restaurados de snapshots não são afetados.
  key-types: As chaves do KMS são chaves gerenciadas pelo cliente (você cria e controla), chaves gerenciadas pela AWS (criadas na sua conta por um serviço, um tipo legado) e chaves de propriedade da AWS (pertencentes a um serviço, usadas para criptografia por padrão).
  managed-policy-read-only: Clientes podem inspecionar a política de uma chave gerenciada pela AWS, mas não podem editá-la; o serviço integrado controla essa política.
  key-charges: Chaves do KMS gerenciadas pelo cliente têm cobranças de armazenamento e uso; chaves gerenciadas pela AWS não têm cobrança de armazenamento de chave, mas suas requisições de API ainda podem gerar cobranças.
cards:
  kms-041:
    q: Uma empresa faz upload de novos objetos para o Amazon S3 sem configurar criptografia. Eles são armazenados sem criptografia?
    a: Não. Desde 5 de janeiro de 2023, o S3 criptografa automaticamente todos os novos uploads com SSE-S3 (AES-256), sem custo extra.
  kms-044:
    q: "Quais destes criptografam dados por padrão: arquivos de log do CloudTrail, dados do Storage Gateway no S3 ou um novo sistema de arquivos do Amazon EFS criado via API?"
    a: Arquivos de log do CloudTrail (SSE-S3), dados do Storage Gateway (SSE-S3, além de TLS em trânsito) e todos os novos sistemas de arquivos do EFS (a partir de dezembro de 2026). A criptografia do EFS não pode ser alterada após a criação.
  kms-045:
    q: Novos clusters provisionados do Amazon Redshift são criptografados por padrão?
    a: Sim, desde 10 de janeiro de 2025, a menos que sejam restaurados de um snapshot.
  kms-046:
    q: Quais três tipos de chaves do KMS existem e qual deles o cliente controla totalmente?
    a: Chaves gerenciadas pelo cliente (controle total), chaves gerenciadas pela AWS (criadas por um serviço na sua conta) e chaves de propriedade da AWS (pertencentes ao serviço).
  kms-075:
    q: Uma equipe precisa personalizar a política de chave de uma chave do KMS gerenciada pela AWS usada por um serviço de armazenamento. Ela pode editar essa política?
    a: Não. Clientes podem visualizar a política, mas o serviço a gerencia. Use uma chave gerenciada pelo cliente quando precisar controlar a política.
  kms-076:
    q: Uma equipe compara chaves do AWS KMS gerenciadas pela AWS e gerenciadas pelo cliente. Uma chave gerenciada pela AWS elimina todas as cobranças do KMS?
    a: Não. Chaves gerenciadas pela AWS evitam cobranças de armazenamento de chave, mas requisições ainda podem ser cobradas. Chaves gerenciadas pelo cliente têm cobranças de armazenamento e uso.
---
Os serviços da AWS oferecem padrões e configurações de criptografia para dados armazenados. Saber qual serviço aplica um padrão e quem controla a chave ajuda a escolher a configuração certa. Padrões do S3 · Chaves do KMS

### Como funciona

1. O Amazon S3 criptografa automaticamente novos uploads de objetos com criptografia do lado do servidor usando chaves gerenciadas pelo S3 (SSE-S3). Arquivos de log do CloudTrail entregues ao S3 usam SSE-S3 por padrão, ou criptografia do lado do servidor com uma chave do KMS (SSE-KMS) quando você escolhe uma chave. S3 · CloudTrail
2. O AWS Storage Gateway usa TLS para dados em trânsito e SSE-S3 por padrão para dados armazenados no S3. Novos clusters provisionados do Amazon Redshift são criptografados por padrão, exceto que a mudança não afeta clusters restaurados de snapshots. Storage Gateway · Redshift
3. A partir de dezembro de 2026, novos sistemas de arquivos do EFS são criptografados por padrão. A criptografia não pode ser alterada após a criação; replique um sistema de arquivos não criptografado para um criptografado.
4. Escolha o tipo de chave do KMS de acordo com quem a controla. Você cria e controla chaves gerenciadas pelo cliente; um serviço da AWS cria chaves gerenciadas pela AWS na sua conta e detém chaves de propriedade da AWS.

Você pode visualizar a política de uma chave gerenciada pela AWS, mas não pode alterá-la. Chaves gerenciadas pela AWS não têm cobrança de armazenamento de chave, embora requisições de API ainda possam ser cobradas; chaves gerenciadas pelo cliente têm cobranças de armazenamento e uso.

### Dicas para a prova

- Se a questão mencionar novos uploads no S3 sem configuração de criptografia, pense em SSE-S3, porque o S3 criptografa novos uploads automaticamente.
- Se a questão mencionar controle total de uma chave do KMS, pense em chave gerenciada pelo cliente, porque você a cria e controla.
- Se a questão mencionar criptografar um sistema de arquivos do EFS existente sem criptografia, pense em replicação para um novo sistema de arquivos criptografado, porque sua configuração de criptografia não pode ser alterada após a criação.

### Para lembrar

- Desde 5 de janeiro de 2023, o S3 criptografa novos uploads com SSE-S3 usando AES-256, sem custo extra nem impacto no desempenho.
- Desde 10 de janeiro de 2025, novos clusters provisionados do Redshift são criptografados por padrão; a mudança não afeta clusters restaurados de snapshots.
- Chaves gerenciadas pela AWS são um tipo legado; chaves de propriedade da AWS são usadas pelos serviços para criptografia por padrão.

> **Pegadinha:** Novos sistemas de arquivos do EFS são criptografados por padrão, mas um sistema de arquivos existente sem criptografia precisa ser replicado para adicionar criptografia.
