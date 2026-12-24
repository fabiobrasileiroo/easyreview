---
source: 1d619cbc8e12
title: Controles de design do KMS
facts:
  data-key-caching: O AWS Encryption SDK normalmente cria uma nova chave de dados para cada operação de criptografia. O cache opcional de chaves de dados reutiliza chaves para reduzir solicitações ao KMS, latência e custos; use-o apenas quando o benefício justificar o custo de segurança da reutilização.
  signature-verification: Uma assinatura digital assimétrica do KMS usa a chave privada; a chave pública correspondente e o algoritmo de assinatura permitem que um verificador valide a integridade e a autenticidade da mensagem dentro ou fora do KMS.
  sdk-wrapping-keys: O AWS Encryption SDK pode encapsular chaves de dados com chaves do KMS ou outras chaves de encapsulamento compatíveis, incluindo chaves AES-GCM e RSA brutas; o AWS KMS não é obrigatório.
  sign-permission: Criar uma assinatura digital com uma chave de assinatura assimétrica do KMS exige a permissão kms:Sign.
  verify-permission: Verificar uma assinatura digital por meio da API Verify do KMS exige a permissão kms:Verify.
cards:
  kms-066:
    q: Uma aplicação com o AWS Encryption SDK é limitada por solicitações frequentes de chaves de dados ao AWS KMS. Qual design opcional pode reduzir essas chamadas e qual compensação de segurança ele introduz?
    a: Cache de chaves de dados. Ele pode reduzir chamadas ao KMS, latência e custos, mas reutiliza chaves de dados; portanto, limite a reutilização com limites de segurança de cache.
  kms-070:
    q: Um distribuidor de software assina lançamentos com uma chave assimétrica do AWS KMS. Como os clientes podem verificar a autenticidade e detectar lançamentos modificados sem chamar o KMS?
    a: Verificando a assinatura com a chave pública baixada e o algoritmo de assinatura correspondente. O KMS assina com a chave privada; a verificação com a chave pública valida a autenticidade e a integridade.
  kms-072:
    q: Uma aplicação precisa de criptografia do lado do cliente com o AWS Encryption SDK mantendo as chaves de encapsulamento fora do AWS KMS. Uma chave do KMS é obrigatória?
    a: Não. O SDK oferece suporte a outras chaves de encapsulamento, incluindo chaves AES-GCM e RSA brutas. A aplicação deve proteger e gerenciar essas chaves.
  kms-081:
    q: Um sistema de assinatura do AWS KMS separa os publicadores de lançamentos dos verificadores de assinatura baseados no KMS. Qual permissão os publicadores devem receber para criar assinaturas?
    a: "`kms:Sign` na chave de assinatura assimétrica. Conceda a permissão de verificação separadamente aos chamadores que apenas verificam assinaturas."
  kms-082:
    q: Um verificador de lançamentos precisa validar assinaturas digitais por meio do AWS KMS sem criar assinaturas. De qual permissão do KMS ele precisa?
    a: "`kms:Verify` na chave de assinatura assimétrica. A criação de assinaturas é autorizada separadamente."
---
O AWS KMS e o AWS Encryption SDK oferecem controles para reutilização de chaves de dados e assinaturas digitais. Escolha cada controle de acordo com a operação que ele precisa suportar.

### Como funciona

1. O AWS Encryption SDK normalmente cria uma chave de dados para cada operação de criptografia. O cache opcional reutiliza chaves de dados para reduzir solicitações ao KMS, latência e custos, ao custo de segurança da reutilização. O SDK também pode usar chaves de encapsulamento fora do KMS, incluindo chaves AES-GCM e RSA brutas.
2. Uma chave de assinatura assimétrica do KMS usa sua chave privada para assinar. Um verificador usa a chave pública correspondente e o algoritmo de assinatura para validar a autenticidade e a integridade, dentro ou fora do KMS. Assinar exige `kms:Sign`; verificar por meio do KMS exige `kms:Verify`.

### Dicas para a prova

- Se a questão mencionar que solicitações frequentes de chaves de dados estão deixando uma aplicação lenta, pense em cache de chaves de dados, pois a reutilização pode reduzir chamadas ao KMS com um custo de segurança.
- Se a questão mencionar que os clientes devem verificar um lançamento assinado sem chamar o KMS, pense na chave pública e no algoritmo de assinatura correspondente, pois a verificação pode ocorrer fora do KMS.

### Para lembrar

- `kms:Sign` autoriza a assinatura; `kms:Verify` autoriza a verificação por meio do KMS.
- O SDK pode usar chaves de encapsulamento compatíveis fora do KMS.

> **Pegadinha:** O AWS Encryption SDK não exige uma chave de encapsulamento do KMS. Ele também oferece suporte a chaves AES-GCM e RSA brutas.
