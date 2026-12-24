---
source: 65b39513f7c0
title: Vigência de senha, limites de MFA e PowerUserAccess
facts:
  password-policy-timing: Alterações nos requisitos de comprimento e caracteres da política de senha do IAM passam a valer na próxima vez que os usuários alterarem a senha; configurações de expiração entram em vigor imediatamente.
  power-user-access: A política gerenciada pela AWS PowerUserAccess concede acesso amplo nos serviços da AWS, excluindo a maioria das ações de gerenciamento do IAM, Organizations e Account.
  system-admin-passrole: SystemAdministrator permite iam:PassRole apenas para os nomes de função listados na política.
cards:
  iam-135:
    q: Quando alterações nos requisitos de comprimento e caracteres da senha do IAM afetam senhas de usuários existentes?
    a: Na próxima alteração de senha. As configurações de expiração de senha entram em vigor imediatamente.
  iam-148:
    q: Qual política gerenciada pela AWS concede acesso total aos serviços da AWS, excluindo a maioria das operações de gerenciamento de IAM, Organizations e Account?
    a: "`PowerUserAccess`. Ela usa `NotAction` para excluir esses namespaces de gerenciamento, permitindo ações limitadas de leitura e de funções vinculadas a serviço."
---
Questões de design do IAM podem abordar quando alterações na política de senha afetam os usuários e qual política gerenciada concede amplo acesso a serviços sem administração do IAM.

### Como funciona

1. **Alterações na política de senha.** Se um administrador alterar os requisitos de comprimento ou de caracteres, os usuários existentes ficam sujeitos a eles na próxima vez que alterarem a senha. As configurações de expiração entram em vigor imediatamente.
2. **PowerUserAccess.** Essa política gerenciada pela AWS concede acesso amplo aos serviços da AWS, mas deixa de fora a maioria das ações de gerenciamento de IAM, Organizations e Account.

### Dicas para a prova

- Se a questão mencionar que as regras de comprimento ou caracteres da senha ficaram mais rígidas, pense que elas se aplicam na próxima alteração de senha de cada usuário, pois as senhas existentes não são forçadas a mudar imediatamente.
- Se a questão mencionar que a expiração de senha foi alterada, pense em efeito imediato, pois as configurações de expiração se aplicam na hora.
- Se a questão mencionar acesso amplo a serviços sem gerenciamento de IAM, Organizations ou Account, pense em `PowerUserAccess`, pois ela exclui a maioria dessas ações.

### Para lembrar

- Alterações de comprimento e caracteres: aplicam-se na próxima alteração de senha.
- Alterações de expiração: aplicam-se imediatamente.
- `PowerUserAccess` exclui a maioria das ações de gerenciamento de IAM, Organizations e Account.

> **Pegadinha:** Uma política de senha mais rígida não bloqueia nem redefine usuários existentes imediatamente. Apenas as configurações de expiração agem na hora; regras de comprimento e caracteres aguardam a próxima alteração de senha.
