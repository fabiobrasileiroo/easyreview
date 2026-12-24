---
source: dc4d7c060aa0
title: Chaves de criptografia de objetos
facts:
  sse-s3-unique-key: O SSE-S3 criptografa cada objeto com sua própria chave exclusiva e criptografa essa chave com uma chave raiz que o S3 alterna regularmente.
  client-wrapping-key: O Amazon S3 Encryption Client oferece suporte a chaves de encapsulamento, incluindo chaves do AWS KMS e chaves brutas AES ou RSA, sujeito ao suporte da linguagem do cliente.
  client-unique-data-key: O Amazon S3 Encryption Client gera uma chave de dados simétrica exclusiva localmente para criptografar cada objeto antes do envio.
cards:
  s3-152:
    q: Com o SSE-S3, todos os objetos de um bucket compartilham uma única chave de criptografia?
    a: Não. Cada objeto recebe sua própria chave exclusiva, e o S3 criptografa essas chaves com uma chave raiz que alterna regularmente.
  s3-222:
    q: Quais chaves de encapsulamento o Amazon S3 Encryption Client pode usar?
    a: Chaves do AWS KMS ou chaves brutas AES ou RSA, sujeito ao suporte da linguagem do cliente.
  s3-243:
    q: Como o Amazon S3 Encryption Client criptografa cada objeto antes de enviá-lo ao Amazon S3?
    a: Ele gera uma chave de dados simétrica exclusiva localmente por objeto, criptografa os dados e encapsula essa chave de dados com a chave de encapsulamento configurada.
---
A criptografia no servidor do Amazon S3 com chaves gerenciadas pelo S3 (SSE-S3) e o Amazon S3 Encryption Client usam uma chave exclusiva para cada objeto. Ambos também protegem essa chave com outra chave.

### Como funciona

1. Com o SSE-S3, o S3 criptografa cada objeto com sua própria chave e, em seguida, criptografa essa chave com uma chave raiz que o S3 alterna regularmente.
2. Com o S3 Encryption Client, o cliente gera uma chave de dados simétrica exclusiva localmente e criptografa o objeto antes do envio.
3. O cliente criptografa a chave de dados com uma chave de encapsulamento. As chaves de encapsulamento compatíveis incluem chaves do AWS Key Management Service (KMS) e chaves brutas AES ou RSA, dependendo da linguagem do cliente.

### Dicas para a prova

- Se a questão perguntar se os objetos com SSE-S3 compartilham uma mesma chave de criptografia, pense em uma chave exclusiva por objeto, pois o S3 criptografa cada objeto com sua própria chave.
- Se a questão perguntar como criptografar um objeto antes do envio, pense no S3 Encryption Client, pois ele gera uma chave de dados local para cada objeto.
- Se a questão perguntar como o cliente protege sua chave de dados, pense em uma chave de encapsulamento, pois o cliente criptografa a chave de dados com ela.

### Para lembrar

- O S3 alterna a chave raiz do SSE-S3 regularmente.
- O S3 Encryption Client oferece suporte a chaves de encapsulamento do KMS, AES brutas e RSA brutas, sujeito ao suporte da linguagem do cliente.

> **Pegadinha:** A chave de encapsulamento protege a chave de dados; o cliente usa a chave de dados simétrica exclusiva para criptografar o objeto.
