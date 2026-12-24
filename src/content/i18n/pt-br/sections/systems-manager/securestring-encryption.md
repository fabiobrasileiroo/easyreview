---
source: 173d72f6fc61
title: Criptografia de SecureString
facts:
  secure-value: O SecureString criptografa o valor do parâmetro.
  secure-value-plaintext: Os nomes e as descrições de parâmetros SecureString permanecem em texto simples.
  secure-key: O Parameter Store aceita chaves de criptografia simétricas do KMS, não chaves assimétricas.
  secure-default: O SecureString usa a chave gerenciada pela AWS aws/ssm se nenhuma chave do KMS for especificada.
  secure-read: GetParameter com WithDecryption definido como true retorna o valor descriptografado em texto simples.
  secure-read-permissions: A leitura de valores SecureString descriptografados exige permissão de recuperação do parâmetro e kms:Decrypt.
  secure-write: A criptografia de SecureString padrão exige kms:Encrypt.
  secure-write-advanced: A criptografia de SecureString avançado exige kms:GenerateDataKey.
  secure-custom: A política da chave aws/ssm não pode ser alterada; use uma chave gerenciada pelo cliente para controles de acesso personalizados da chave.
  secure-share: O compartilhamento de um SecureString entre contas exige um parâmetro avançado e uma chave do KMS gerenciada pelo cliente compartilhada separadamente com os consumidores.
  term-symmetric-key: "Chave simétrica: uma chave criptográfica que usa o mesmo material secreto para criptografar e descriptografar."
  term-envelope-encryption: "Criptografia de envelope: criptografia em que uma chave de dados protege o valor e uma chave do KMS protege essa chave de dados."
  history-not-audit: O histórico de parâmetros no Parameter Store mostra os detalhes e os valores de todas as versões de um parâmetro.
  decrypt-audit: O AWS CloudTrail registra chamadas ao AWS KMS, incluindo as chamadas Decrypt que os serviços da AWS fazem em seu nome.
  shared-read-only: As contas que recebem um parâmetro do Parameter Store compartilhado obtêm acesso somente leitura e não podem atualizá-lo nem excluí-lo.
  shared-full-arn: Para ler um parâmetro compartilhado de outra conta, GetParameter deve receber o ARN completo do parâmetro.
cards:
  systems-manager-006:
    q: Como um SecureString do Systems Manager Parameter Store é criptografado e de quais permissões um leitor precisa?
    a: Usa uma chave simétrica do KMS, tendo aws/ssm como padrão. O leitor solicita WithDecryption e precisa de permissão para recuperar o parâmetro e de kms:Decrypt. Use uma chave gerenciada pelo cliente para controles personalizados na política da chave.
  systems-manager-075:
    q: Uma aplicação consegue recuperar um SecureString do Systems Manager, mas recebe AccessDenied ao solicitar texto simples. O que a equipe deve verificar?
    a: Verificar o acesso a kms:Decrypt na chave de criptografia do parâmetro, além da permissão de recuperação do parâmetro.
  systems-manager-076:
    q: Uma equipe precisa compartilhar um SecureString do Systems Manager com outra conta. Ela pode usar a chave padrão aws/ssm?
    a: Não. Use um parâmetro avançado com uma chave do KMS gerenciada pelo cliente e conceda aos consumidores acesso a essa chave separadamente.
  systems-manager-168:
    q: Quem descriptografou um SecureString do Parameter Store na semana passada? O histórico do parâmetro mostra isso?
    a: |-
      Não. O histórico mostra as versões do parâmetro.
      Procure eventos `Decrypt` do AWS KMS no AWS CloudTrail.
  systems-manager-169:
    q: Uma aplicação lê um parâmetro do Parameter Store que outra conta compartilha com ela. Como ela referencia o parâmetro e pode alterar o valor?
    a: |-
      Ela passa o ARN completo do parâmetro para `GetParameter`.
      O acesso é somente leitura, portanto apenas a conta proprietária pode atualizar o valor.
diagrams:
  ssm-securestring-read:
    title: Uma leitura descriptografada também precisa de permissão para usar a chave do KMS
    nodes:
      n0:
        label: Chamador
      n2:
        sub: Autorização de Decrypt
    steps:
      - O chamador solicita o SecureString com WithDecryption e permissão de recuperação do parâmetro.
      - O Parameter Store usa a descriptografia do KMS em nome do chamador; kms:Decrypt também deve estar permitido.
---
Um SecureString é um valor do Parameter Store criptografado com uma chave simétrica do AWS KMS, uma chave que usa o mesmo material secreto para criptografar e descriptografar. O nome e a descrição do parâmetro permanecem legíveis.

### Como funciona

1. Escolha a chave padrão `aws/ssm` gerenciada pela AWS ou uma chave gerenciada pelo cliente, cuja política você controla.
2. Gravar um `SecureString` padrão exige `kms:Encrypt`; gravar um `SecureString` avançado exige `kms:GenerateDataKey`.
3. Recupere com `GetParameter` e `WithDecryption: true` quando precisar do texto simples. Autorize tanto a recuperação do parâmetro quanto `kms:Decrypt`.

### Dicas para a prova

- Se a questão mencionar que a recuperação do parâmetro funciona, mas a descriptografia falha, pense em permissões do KMS, pois recuperação e descriptografia são permissões separadas.
- Se a questão mencionar que uma política de chave personalizada ou o compartilhamento entre contas de SecureString é necessário, pense em uma chave gerenciada pelo cliente, pois a política da chave `aws/ssm` não pode ser alterada.

### Para lembrar

- Apenas chaves de criptografia simétricas do KMS são suportadas.
- Gravações padrão exigem `kms:Encrypt`; gravações avançadas exigem `kms:GenerateDataKey`; leituras descriptografadas exigem `kms:Decrypt`.
- O compartilhamento entre contas de SecureString exige um parâmetro avançado e acesso separado à chave gerenciada pelo cliente.
- Parâmetros compartilhados: somente leitura para o consumidor, endereçados pelo ARN completo.
- O histórico de parâmetros lista versões; o AWS CloudTrail lista chamadas `Decrypt`.

> **Pegadinha:** Criptografar um SecureString não oculta o nome nem a descrição do parâmetro.
