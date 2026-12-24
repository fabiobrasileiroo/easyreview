---
source: f7ad80b9afa9
title: Fundamentos de perfis do IAM
facts:
  sts-issues-credentials: O AWS Security Token Service (AWS STS) emite credenciais de segurança temporárias.
  role-basic: Um perfil do IAM é uma identidade com permissões que um chamador autorizado pode assumir para obter credenciais temporárias. Ele não é vinculado a uma única pessoa; entidades principais de serviço como Amazon EC2 e AWS Lambda podem assumir perfis para o código da aplicação sem chaves de longo prazo.
  prefer-federation: A AWS recomenda federação de identidades com credenciais temporárias para pessoas, e usuários do IAM com chaves de longo prazo apenas para casos de uso não suportados pela federação.
  ec2-profile: Um perfil de instância é o contêiner que passa um perfil do IAM para uma instância do EC2.
  ec2-credentials: As aplicações obtêm credenciais temporárias do perfil nos metadados da instância do EC2.
  third-party-role: Um perfil do IAM pode conceder a um terceiro acesso a recursos da sua conta sem compartilhar suas credenciais de segurança. A política de confiança nomeia a conta da AWS do terceiro.
cards:
  iam-129:
    q: Qual serviço da AWS emite credenciais de segurança temporárias?
    a: AWS Security Token Service (AWS STS).
  iam-110:
    q: Uma aplicação no EC2 precisa ler do S3. Qual é a forma recomendada de conceder permissões a ela?
    a: Anexar um perfil do IAM à instância, para que a aplicação receba credenciais temporárias em vez de chaves de acesso armazenadas.
  iam-111:
    q: Funcionários já fazem login em um provedor de identidade corporativo. Como eles devem obter acesso à AWS?
    a: Por meio de federação de identidades, que fornece credenciais temporárias ao assumir perfis, em vez de criar usuários do IAM.
  iam-201:
    q: Qual abordagem de credenciais do IAM se adequa a cargas de trabalho do AWS Lambda cujo número de execuções varia conforme a demanda?
    a: Perfis do IAM com credenciais temporárias. Os serviços de computação da AWS podem assumir perfis sem atribuir chaves de longo prazo a cada carga de trabalho.
  iam-253:
    q: Como uma empresa externa deve obter acesso a recursos na sua conta da AWS?
    a: |-
      Por meio de um perfil do IAM que ela assume a partir da própria conta.
      Você não compartilha senhas nem chaves de acesso.
---
Um perfil do IAM concede permissões temporárias a quem tem permissão para assumi-lo, como um serviço da AWS, uma aplicação ou um usuário federado.

### Como funciona

1. Crie um perfil com políticas de permissão.
2. Defina quem pode assumi-lo, como Amazon EC2, AWS Lambda ou um usuário federado.
3. A identidade assume o perfil e recebe credenciais temporárias.

### Dicas para a prova

- Se a questão mencionar emitir credenciais de segurança temporárias da AWS, pense em AWS STS, pois ele fornece credenciais com tempo de vida limitado.
- Se a questão mencionar conceder permissões a um serviço da AWS ou aplicação sem chaves armazenadas, pense em um perfil do IAM.
- Se a questão mencionar funcionários fazendo login com um diretório corporativo, pense em federação.

### Para lembrar

- Perfis usam credenciais temporárias.
- Federação é preferível a usuários do IAM para pessoas.

> **Pegadinha:** Um perfil não é vinculado a uma única pessoa e não possui senha nem chaves de longo prazo.
