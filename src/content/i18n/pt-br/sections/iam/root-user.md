---
source: a229073b20c9
title: O usuário-raiz
facts:
  definition: O usuário-raiz da conta da AWS é a identidade de login única criada com a conta, com acesso completo a todos os serviços e recursos da AWS; o login é feito com o endereço de e-mail e a senha usados para criar a conta.
  not-daily: A AWS recomenda fortemente não usar o usuário-raiz para tarefas diárias, utilizando-o apenas para tarefas que exigem credenciais do usuário-raiz.
  admin-instead: Em vez do usuário-raiz, crie um usuário administrativo para tarefas diárias, como um usuário administrativo no IAM Identity Center.
  mfa-enforced: O MFA é obrigatório para o usuário-raiz de todos os tipos de conta; o cliente adiciona o dispositivo de MFA na criação da conta ou quando solicitado no login.
  protections: As práticas recomendadas para o usuário-raiz incluem uma senha forte, MFA no login, não criar chaves de acesso para o usuário-raiz e proteger os mecanismos de recuperação da conta.
  tasks-account: As tarefas da conta exclusivas do usuário-raiz incluem alterar o endereço de e-mail, a senha e as chaves de acesso do usuário-raiz de uma conta autônoma, fechar uma conta autônoma, reabrir uma conta fechada e restaurar permissões quando o único administrador do IAM revogou as próprias permissões.
  tasks-other: As tarefas exclusivas do usuário-raiz também incluem ativar o acesso do IAM ao console Billing and Cost Management, registrar-se como vendedor no Reserved Instance Marketplace, habilitar MFA delete em um bucket do S3, editar uma política de bucket do S3 que nega todas as entidades principais e inscrever-se no AWS GovCloud (US).
  monitor-root: A AWS recomenda gerar alertas sobre o login e o uso do usuário-raiz, por exemplo, com uma regra do Amazon EventBridge que detecta atividades do usuário-raiz e notifica os administradores por meio do Amazon SNS.
  cloudwatch-events-rule: As práticas recomendadas do usuário-raiz descrevem o alerta de login tanto como uma regra do Amazon CloudWatch Events que notifica o administrador de segurança quanto como uma regra do Amazon EventBridge com Amazon SNS.
  alternate-contacts: Cada conta pode ter até três contatos alternativos, para faturamento, operações e segurança, que podem ser listas de distribuição; o e-mail do usuário-raiz continua recebendo todas as mensagens.
  root-identity-policy: Políticas baseadas em identidade do IAM não podem ser anexadas ao usuário-raiz da conta da AWS.
  root-organization-policies: As SCPs e RCPs do AWS Organizations afetam o usuário-raiz de uma conta-membro.
cards:
  iam-071:
    q: O que é o usuário-raiz da conta da AWS e quando ele deve ser usado?
    a: A identidade criada com a conta, com acesso completo a tudo nela. Use-o apenas para as poucas tarefas que exigem credenciais do usuário-raiz, nunca para o trabalho diário.
  iam-072:
    q: Cite quatro formas de proteger o usuário-raiz da conta da AWS.
    a: |-
      - Uma senha forte
      - MFA no login
      - Nenhuma chave de acesso para o usuário-raiz
      - Trabalho diário realizado por um usuário administrativo
  iam-073:
    q: O único administrador do IAM em uma conta autônoma da AWS removeu as próprias permissões por engano. Quem pode restaurá-las?
    a: O usuário-raiz. Restaurar as permissões de usuário do IAM nesse caso é uma tarefa exclusiva do usuário-raiz.
  iam-075:
    q: "Qual destas tarefas exige o usuário-raiz da conta da AWS: criar um usuário do IAM, habilitar MFA delete em um bucket do S3 ou iniciar uma instância EC2?"
    a: Habilitar MFA delete em um bucket do S3. As outras funcionam com permissões do IAM.
  iam-077:
    q: Uma equipe deve criar chaves de acesso para o usuário-raiz da conta da AWS para que scripts rodem com acesso total?
    a: Não. A AWS recomenda nunca criar chaves de acesso do usuário-raiz; scripts devem usar perfis com permissões de menor privilégio.
  iam-097:
    q: Uma equipe de segurança quer receber uma notificação sempre que alguém fizer login como usuário-raiz da conta da AWS. O que ela pode configurar?
    a: Uma regra do Amazon EventBridge sobre atividades do usuário-raiz registradas pelo CloudTrail, enviando o alerta pelo Amazon SNS.
  iam-098:
    q: A autenticação multifator (MFA) é opcional para o usuário-raiz da conta da AWS?
    a: Não. O MFA é obrigatório para o usuário-raiz em todos os tipos de conta, adicionado na criação da conta ou quando solicitado no login.
---
Toda conta da AWS começa com um usuário-raiz: o endereço de e-mail e a senha usados para criá-la, com acesso completo a tudo na conta. Esse poder a torna a credencial mais valiosa a proteger, e a AWS recomenda mantê-la guardada apenas para as poucas tarefas que só ela pode fazer.

### Como funciona

1. Crie a conta: o usuário-raiz passa a existir, e o MFA é obrigatório para ele.
2. Crie um usuário administrativo para o trabalho diário, por exemplo no IAM Identity Center.
3. Proteja o usuário-raiz: senha forte, MFA, sem chaves de acesso e dados de recuperação seguros.
4. Faça login como usuário-raiz apenas para tarefas exclusivas dele.

Tarefas que exigem o usuário-raiz:

| Área | Tarefa exclusiva do usuário-raiz |
|---|---|
| IAM | Restaurar permissões quando o único administrador removeu as próprias |
| Billing | Ativar acesso do IAM ao console Billing and Cost Management |
| Amazon EC2 | Registrar-se como vendedor no Reserved Instance Marketplace |
| Amazon S3 | Habilitar MFA delete; editar política de bucket que nega todas as entidades principais |
| AWS GovCloud (US) | Fazer a inscrição |

### Dicas para a prova

- Se a questão mencionar primeiros passos após criar uma conta, pense em habilitar MFA no usuário-raiz e criar um usuário administrativo.
- Se a questão mencionar que o único administrador removeu as próprias permissões, pense no usuário-raiz, pois restaurá-las é uma tarefa exclusiva dele.
- Se a questão mencionar administração diária, pense em um usuário administrativo, nunca no usuário-raiz.

### Para lembrar

- Políticas baseadas em identidade do IAM não podem ser anexadas ao usuário-raiz. SCPs e RCPs aplicáveis do Organizations podem afetar o usuário-raiz.
- O MFA é obrigatório para usuários-raiz.
- Nunca crie chaves de acesso para o usuário-raiz.

> **Pegadinha:** Não use o usuário-raiz para tarefas diárias. A AWS recomenda um usuário administrativo para o trabalho diário.
