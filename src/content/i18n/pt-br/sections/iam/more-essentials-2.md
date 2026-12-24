---
source: 526a1e5b0bdd
title: Credenciais, atualização e upload no S3
facts:
  session-credential-parts: "As credenciais de segurança temporárias da AWS têm três partes: ID da chave de acesso, chave de acesso secreta e token de sessão."
  ec2-refresh: O EC2 atualiza as credenciais temporárias antes da expiração; provedores de credenciais de perfil de instância do SDK podem recuperá-las e atualizá-las.
  user-credentials: Um usuário do IAM é uma identidade em uma conta da AWS com nome e credenciais; você escolhe uma senha do console, chaves de acesso ou ambos, e um usuário criado pela CLI ou API começa sem credenciais.
cards:
  iam-130:
    q: Quais três valores compõem as credenciais temporárias de um perfil da AWS?
    a: Um token de sessão, além de um ID da chave de acesso e sua chave de acesso secreta.
  iam-017:
    q: Como as credenciais temporárias de perfil do IAM são atualizadas para uma aplicação no EC2?
    a: O EC2 atualiza as credenciais antes da expiração; provedores de credenciais de perfil de instância do SDK podem recuperá-las e atualizá-las.
  iam-126:
    q: Todo usuário do IAM precisa de uma senha do console?
    a: |-
      Não. Um usuário do IAM pode ter uma senha do console, chaves de acesso ou ambos.
      Um usuário criado pela CLI ou API começa sem credenciais.
---
Credenciais temporárias de perfil e credenciais de usuário do IAM funcionam de maneira diferente. Saber o que cada conjunto de credenciais inclui e como o EC2 atualiza as credenciais temporárias ajuda a manter aplicações e usuários funcionando sem chaves de longo prazo desnecessárias.

### Como funciona

1. As credenciais de segurança temporárias da AWS têm três partes: um token de sessão, além de um ID da chave de acesso e sua chave de acesso secreta.
2. No EC2, a instância atualiza as credenciais temporárias antes que expirem, e os provedores de credenciais de perfil de instância do SDK as recuperam e atualizam para sua aplicação.
3. Um usuário do IAM é uma identidade em uma conta da AWS e pode usar uma senha do console, chaves de acesso ou ambos; um usuário criado pela CLI ou API começa sem credenciais.

### Dicas para a prova

- Se a questão pedir para identificar as três partes das credenciais temporárias de perfil da AWS, pense em ID da chave de acesso, chave de acesso secreta e token de sessão, porque as credenciais de segurança temporárias incluem todos os três valores.
- Se a questão mencionar manter atualizadas as credenciais temporárias de perfil do IAM para uma aplicação no EC2, pense em atualizações de credenciais do EC2 e provedores de credenciais de perfil de instância do SDK, porque o EC2 atualiza as credenciais antes da expiração e o SDK as recupera e atualiza.
- Se a questão mencionar que um usuário do IAM é criado pela CLI ou API sem uma senha do console, pense em nenhuma credencial na criação, porque você escolhe uma senha do console, chaves de acesso ou ambos.

### Para lembrar

- As credenciais de segurança temporárias da AWS têm três partes: ID da chave de acesso, chave de acesso secreta e token de sessão.
- O EC2 atualiza as credenciais temporárias antes da expiração; provedores de credenciais de perfil de instância do SDK as recuperam e atualizam.
- Um usuário do IAM pertence a uma conta da AWS e pode ter uma senha do console, chaves de acesso ou ambos.
- Um usuário do IAM criado pela CLI ou API começa sem credenciais.

> **Pegadinha:** Nem todo usuário do IAM tem uma senha do console ou chaves de acesso por padrão. Um usuário do IAM criado pela CLI ou API começa sem credenciais até que você configure uma senha do console, chaves de acesso ou ambos.
