---
source: b55975aac03c
title: Essenciais da conta raiz
facts:
  tasks-account: As tarefas exclusivas do usuário-raiz incluem alterar o endereço de e-mail de uma conta autônoma, a senha raiz e as chaves de acesso raiz, encerrar uma conta autônoma, reabrir uma conta encerrada e restaurar permissões quando o único administrador do IAM revogou as próprias.
  group-email: A AWS recomenda um endereço de e-mail de grupo gerenciado pela empresa para o usuário-raiz, para que as mensagens da AWS cheguem a várias pessoas mesmo quando alguém estiver ausente.
  central-root: Com o AWS Organizations, o acesso raiz centralizado permite que a conta de gerenciamento remova as credenciais de usuário-raiz das contas-membro; novas contas-membro passam a não ter credenciais de usuário-raiz por padrão.
cards:
  iam-074:
    q: Qual identidade deve encerrar uma conta autônoma da AWS que não está no AWS Organizations?
    a: O usuário-raiz.
  iam-076:
    q: Que tipo de endereço de e-mail a AWS recomenda para o usuário-raiz de uma conta empresarial?
    a: Um endereço de e-mail de grupo gerenciado pela empresa para que as mensagens da AWS cheguem a várias pessoas.
  iam-103:
    q: Como o AWS Organizations pode remover centralmente as credenciais de usuário-raiz das contas-membro?
    a: Use o acesso raiz centralizado. Novas contas-membro passam a não ter credenciais de usuário-raiz por padrão.
---
Algumas tarefas de conta da AWS exigem o usuário-raiz. A AWS recomenda um endereço de e-mail de grupo gerenciado pela empresa para que as mensagens cheguem a várias pessoas, e o acesso raiz centralizado no AWS Organizations pode remover credenciais raiz das contas-membro.

### Como funciona

1. Use o usuário-raiz para tarefas exclusivas dele, como encerrar ou reabrir uma conta autônoma.
2. Use o endereço de e-mail de grupo gerenciado pela empresa recomendado pela AWS para o usuário-raiz, para que as mensagens cheguem a várias pessoas.
3. No AWS Organizations, use o acesso raiz centralizado para remover credenciais raiz das contas-membro. Novas contas-membro passam a não ter credenciais raiz por padrão.

### Dicas para a prova

- Se a questão perguntar quem pode encerrar uma conta autônoma fora do AWS Organizations, pense no usuário-raiz, porque essa é uma tarefa exclusiva dele.
- Se a questão perguntar qual endereço de e-mail usar para o usuário-raiz de uma conta empresarial, pense em um endereço de grupo gerenciado pela empresa, porque as mensagens da AWS podem chegar a várias pessoas.
- Se a questão perguntar como remover centralmente as credenciais raiz de contas-membro, pense em acesso raiz centralizado no AWS Organizations.

### Para lembrar

- A AWS recomenda um e-mail de grupo gerenciado pela empresa para o usuário-raiz.
- Novas contas-membro não têm credenciais de usuário-raiz por padrão quando o acesso raiz centralizado é usado.

> **Pegadinha:** Não presuma que uma nova conta-membro tenha credenciais de usuário-raiz quando o acesso raiz centralizado estiver habilitado.
