---
source: 86bb637f7c9b
title: Criptografia de envelope e contexto
facts:
  key-types: O AWS KMS oferece suporte a chaves assimétricas do KMS junto com suas chaves do KMS de criptografia simétrica.
  random-bytes: A operação GenerateRandom do KMS retorna uma sequência de bytes aleatórios criptograficamente segura.
  data-key: Uma chave de dados é uma chave simétrica usada fora do KMS para criptografar dados da aplicação.
  generate-copies: GenerateDataKey normalmente retorna uma chave de dados em texto simples e uma cópia criptografada sob uma chave do KMS de criptografia simétrica especificada.
  local-encrypt: A aplicação criptografa os dados localmente com a chave de dados em texto simples e remove essa chave da memória após o uso.
  store-wrapped: Armazene a chave de dados criptografada junto com os dados criptografados da aplicação.
  local-decrypt: Chame Decrypt do KMS na chave de dados criptografada, descriptografe os dados localmente com a chave em texto simples retornada e depois apague a chave em texto simples.
  kms-no-data-store: O KMS não armazena, gerencia nem rastreia as chaves de dados da aplicação que gera.
  encrypt-limit: Encrypt com SYMMETRIC_DEFAULT oferece suporte a no máximo 4096 bytes de texto simples.
  asymmetric-limit: O limite de texto simples de Encrypt para chaves de criptografia assimétricas depende do tipo de chave e do algoritmo selecionados.
  context-definition: O contexto de criptografia consiste em dados opcionais de chave-valor não secretos autenticados com o texto cifrado de chave simétrica.
  context-match: Descriptografar um texto cifrado ou uma chave de dados criptografada exige o mesmo contexto de criptografia usado durante a criptografia, com correspondência exata que diferencia maiúsculas de minúsculas.
  context-logs: O contexto de criptografia não é criptografado e aparece em texto simples nos logs do CloudTrail.
  context-policy: O contexto de criptografia pode restringir o acesso por meio de condições de política e restrições de concessão.
  context-key-types: Operações assimétricas e HMAC do KMS não oferecem suporte a contexto de criptografia.
  asymmetric-outside: Com uma chave assimétrica do KMS, a chave privada nunca sai do KMS, enquanto a chave pública pode ser baixada para que usuários que não podem chamar o KMS criptografem dados fora da AWS.
  service-encryption-key: Para criptografia de dados por meio de um serviço da AWS integrado ao KMS, selecione uma chave do KMS de criptografia simétrica; essas integrações não oferecem suporte a chaves assimétricas do KMS.
  shared-request-quota: A cota de solicitações criptográficas simétricas abrange as operações aplicáveis entre todas as chaves em uma conta e Região da AWS; adicionar chaves lá não cria cotas de solicitações separadas.
cards:
  kms-094:
    q: Quais tipos de chave o AWS KMS fornece para operações criptográficas compatíveis?
    a: Chaves do KMS de criptografia simétrica e chaves assimétricas do KMS.
  kms-091:
    q: O que a operação GenerateRandom do AWS KMS retorna?
    a: Uma sequência criptograficamente segura de bytes aleatórios.
  kms-005:
    q: Uma aplicação precisa criptografar um arquivo grande que excede a capacidade do Encrypt do AWS KMS. Qual arquitetura se encaixa?
    a: "Use criptografia de envelope: chame `GenerateDataKey`, criptografe localmente com a chave de dados em texto simples, apague essa chave e armazene a chave de dados criptografada com o texto cifrado. O `Encrypt` simétrico aceita apenas 4096 bytes em texto simples."
  kms-006:
    q: O que é o contexto de criptografia do AWS KMS e o que o chamador que descriptografa deve fornecer?
    a: Dados de chave-valor não secretos autenticados com o texto cifrado. Forneça exatamente o contexto original, incluindo maiúsculas e minúsculas. Ele pode restringir políticas e concessões e fica visível no CloudTrail.
  kms-019:
    q: Uma equipe quer colocar um valor identificador secreto no contexto de criptografia do AWS KMS para ocultá-lo dos logs. O que ela deve fazer?
    a: Manter valores confidenciais fora do contexto. Ele não é criptografado e aparece em texto simples nos logs do CloudTrail.
  kms-020:
    q: Quais etapas descriptografam dados da aplicação protegidos com criptografia de envelope do AWS KMS?
    a: Envie a chave de dados criptografada para o `Decrypt` do KMS, usando o contexto original caso um tenha sido fornecido. Use a chave de dados em texto simples retornada localmente e depois apague-a.
  kms-047:
    q: Parceiros sem credenciais da AWS precisam criptografar arquivos que apenas sua aplicação consiga descriptografar. Qual tipo de chave do KMS se encaixa?
    a: Uma chave assimétrica do KMS. Os parceiros criptografam com a chave pública baixada; a descriptografia ocorre no KMS com a chave privada, que nunca sai dele.
  kms-063:
    q: Uma aplicação armazena dados em um serviço da AWS integrado ao AWS KMS para criptografia em repouso. Ela deve escolher uma chave do KMS simétrica ou assimétrica?
    a: Uma chave do KMS de criptografia simétrica. As integrações de serviços da AWS para criptografia de dados não oferecem suporte a chaves assimétricas do KMS.
  kms-071:
    q: Uma aplicação atinge uma cota de solicitações criptográficas simétricas do AWS KMS. Distribuir suas chamadas entre mais chaves simétricas do KMS na mesma conta e Região removerá o gargalo?
    a: Não. As operações criptográficas simétricas aplicáveis compartilham a cota da conta e da Região entre as chaves. Reduza o volume de solicitações ou solicite um aumento de cota.
diagrams:
  kms-envelope-encryption:
    title: Criptografe localmente e mantenha apenas a chave de dados criptografada
    nodes:
      app:
        label: Aplicação
        sub: solicita uma chave de dados
      kms:
        sub: retorna ambas as cópias da chave
      encrypt:
        label: Aplicação
        sub: criptografa dados localmente
      stored:
        label: Dados armazenados
        sub: texto cifrado + chave protegida
    edges:
      app>kms: solicitação
      kms>encrypt: chave de dados
      encrypt>stored: armazenamento
    steps:
      - A aplicação chama GenerateDataKey sob uma chave do KMS de criptografia simétrica.
      - O KMS retorna as cópias em texto simples e criptografada; a aplicação criptografa localmente e apaga a chave em texto simples.
      - A aplicação armazena o texto cifrado junto com a chave de dados criptografada.
  kms-envelope-decryption:
    title: Recupere a chave de dados antes de descriptografar os dados locais
    nodes:
      key:
        label: Chave criptografada
        sub: armazenada ao lado do texto cifrado
      kms:
        sub: Decrypt com contexto
      app:
        label: Aplicação
        sub: descriptografa dados localmente
    steps:
      - A aplicação envia a chave de dados criptografada e o contexto de criptografia original para o Decrypt do KMS.
      - O KMS retorna a chave de dados em texto simples para descriptografia local; a aplicação a apaga após o uso.
---
A criptografia de envelope protege dados com uma chave de dados e protege essa chave de dados com uma chave do KMS. Uma chave de dados é uma chave simétrica, um único segredo usado tanto para criptografia quanto para descriptografia. O arquivo permanece na aplicação; o KMS protege a chave menor.

### Como funciona

1. Chame `GenerateDataKey` com uma chave do KMS de criptografia simétrica. A resposta normal inclui a chave de dados em texto simples, sua forma legível, e uma cópia criptografada.
2. Criptografe os dados da aplicação localmente com a chave de dados em texto simples. O resultado criptografado é o texto cifrado. Remova a chave em texto simples da memória após o uso.
3. Armazene a chave de dados criptografada junto com o texto cifrado. O KMS não armazena nem rastreia essas chaves de dados para a aplicação.
4. Para ler os dados, envie a chave de dados criptografada para o `Decrypt` do KMS. Se um contexto de criptografia tiver sido fornecido, informe exatamente os mesmos pares chave-valor, incluindo maiúsculas e minúsculas.
5. Use a chave de dados em texto simples retornada para descriptografar os dados da aplicação localmente e depois apague a chave da memória novamente.

O contexto de criptografia consiste em informações opcionais de chave-valor não secretas autenticadas com o texto cifrado de chave simétrica. Ele vincula significado ao valor criptografado: alterar ou omitir o contexto original impede a descriptografia. O contexto também pode limitar o acesso em políticas e concessões. Ele aparece em texto simples no CloudTrail, portanto mantenha segredos fora dele.

Escolha uma chave simétrica do KMS para criptografia de dados por meio de serviços integrados da AWS, pois essas integrações não oferecem suporte a chaves assimétricas do KMS.

As operações criptográficas simétricas aplicáveis compartilham uma cota de solicitações entre as chaves em cada conta e Região. Criar mais chaves na mesma conta e Região não fornece cotas separadas; reduza as chamadas ou solicite um aumento de cota.

### Dicas para a prova

- Se a questão mencionar escolher um tipo de chave do KMS, pense em simétrica ou assimétrica, pois o KMS oferece suporte a ambos para operações adequadas.
- Se a questão mencionar obter bytes aleatórios do KMS, pense em GenerateRandom, pois ele retorna uma sequência de bytes criptograficamente segura.
- Se a questão mencionar criptografar um arquivo grande, pense em criptografia de envelope, pois o `Encrypt` simétrico do KMS aceita apenas 4096 bytes em texto simples.
- Se a questão mencionar que a descriptografia está autorizada, mas falha após alterações de contexto, pense em uma incompatibilidade exata de contexto, pois o contexto é autenticado com o texto cifrado.
- Se a questão mencionar que parceiros não têm credenciais da AWS, mas precisam criptografar, pense em uma chave pública assimétrica, pois eles podem criptografar fora da AWS enquanto a chave privada permanece no KMS.

### Para lembrar

- `GenerateDataKey`: chave de dados em texto simples mais cópia criptografada em uma resposta normal.
- Mantenha a chave de dados criptografada; apague seu texto simples após o uso local.
- `Encrypt` simétrico: 4096 bytes; os limites assimétricos dependem do algoritmo e do tipo de chave.
- O contexto de criptografia funciona com chaves de criptografia simétricas, não com chaves assimétricas ou HMAC.

> **Pegadinha:** O contexto de criptografia não é um canal secreto. O CloudTrail o registra em texto simples.
