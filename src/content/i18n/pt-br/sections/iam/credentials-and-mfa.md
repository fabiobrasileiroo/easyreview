---
source: 1e35ede4539d
title: Credenciais e MFA
facts:
  mfa: A autenticação multifator (MFA) exige que o usuário forneça uma autenticação exclusiva a partir de um dispositivo, além de suas credenciais de login; ela pode proteger o usuário-raiz e os usuários do IAM.
  phishing-resistant: A AWS recomenda MFA resistente a phishing, como passkeys e chaves de segurança, autenticadores baseados em FIDO que resistem melhor a ataques de phishing, man-in-the-middle e replay do que as opções TOTP.
  password-policy: Uma política de senhas da conta define requisitos de complexidade e períodos obrigatórios de rotação para senhas de usuários do IAM; sem ela, aplica-se a política de senhas padrão da AWS.
  policy-scope: A política de senhas do IAM não se aplica à senha do usuário-raiz nem às chaves de acesso de usuários do IAM.
  access-keys: "Chaves de acesso são credenciais de longo prazo: um ID da chave de acesso mais uma chave de acesso secreta usadas em conjunto para autenticar solicitações programáticas assinadas para a AWS CLI ou API. Divulgar o par pode dar a terceiros não autorizados acesso com essa identidade."
  secret-once: A chave de acesso secreta só pode ser obtida no momento em que a chave é criada; se ela for perdida, exclua a chave e crie uma nova. Um usuário pode ter no máximo duas chaves de acesso.
  prefer-temporary: A AWS recomenda credenciais de segurança temporárias, como perfis do IAM, em vez de chaves de acesso de longo prazo.
  identity-center: O IAM Identity Center oferece aos usuários logon único (SSO) protegido por MFA para suas contas da AWS atribuídas, com identidades gerenciadas no Identity Center ou em um provedor de identidade SAML 2.0.
  secrets-manager: O AWS Secrets Manager gerencia, recupera e alterna credenciais de banco de dados, chaves de API e outros segredos, substituindo credenciais codificadas no código por uma chamada em tempo de execução.
  parameter-store: O AWS Systems Manager Parameter Store armazena, organiza e recupera com segurança dados de configuração como parâmetros nomeados, evitando que as aplicações codifiquem valores diretamente no código.
  mfa-types: "O IAM oferece suporte a três tipos de MFA: passkeys e chaves de segurança (FIDO), aplicações de MFA virtual em um telefone ou computador e tokens TOTP de hardware."
  mfa-devices: Uma chave de segurança FIDO é um dispositivo físico, como uma YubiKey, conectado ao computador; um token TOTP de hardware é um dispositivo separado que exibe um código de seis dígitos; um dispositivo de MFA virtual é uma aplicação em um telefone ou computador.
  codecommit-ssh: Um usuário do IAM pode associar uma chave pública SSH a si para autenticar conexões SSH com repositórios do CodeCommit.
  ec2-key-pair: Um par de chaves do EC2 ajuda a autenticar conexões com uma instância do EC2.
  deactivate-exposed-key: Uma chave de acesso de usuário do IAM desativada não pode mais ser usada em chamadas de API, e um administrador pode reativá-la posteriormente.
  mfa-scope: Habilitar a MFA para o usuário-raiz da conta da AWS não habilita a MFA para usuários do IAM, cujas credenciais têm configurações de MFA separadas.
  individual-identities: Conceda às pessoas identidades individuais e evite compartilhar credenciais.
  root-no-access-keys: A AWS recomenda não criar chaves de acesso para o usuário-raiz da conta.
  account-alias-unique: Um alias da conta da AWS é exclusivo dentro de sua partição e pertence a uma única conta.
  general-signin: Usuários do IAM podem inserir o ID ou alias da conta no endpoint geral de login do console da AWS.
  mfa-age-ifexists: Em uma instrução Deny do IAM, NumericGreaterThanIfExists em aws:MultiFactorAuthAge corresponde quando a chave está ausente ou seu valor excede o limite.
cards:
  iam-127:
    q: Habilitar a MFA para o usuário-raiz da conta da AWS também a habilita para usuários do IAM?
    a: Não. Cada identidade tem sua própria configuração de MFA.
  iam-128:
    q: Um par de chaves de instância do EC2 assina solicitações de API da AWS?
    a: Não. O par de chaves ajuda a conectar-se à instância. Chaves de acesso da AWS assinam solicitações programáticas de API.
  iam-085:
    q: O que a autenticação multifator (MFA) adiciona a um login na AWS?
    a: Uma segunda comprovação a partir de um dispositivo que o usuário possui, como uma passkey, chave de segurança ou aplicação autenticadora, além da senha.
  iam-086:
    q: Qual tipo de MFA a AWS recomenda como o mais seguro?
    a: MFA resistente a phishing, como passkeys e chaves de segurança (FIDO), que resistem a ataques de phishing, man-in-the-middle e replay.
  iam-087:
    q: Uma empresa quer que as senhas de usuários do IAM tenham pelo menos 14 caracteres e expirem a cada 90 dias. O que ela configura?
    a: Uma política de senhas da conta no IAM.
  iam-088:
    q: A política de senhas da conta do IAM também se aplica à senha do usuário-raiz?
    a: Não. Ela se aplica apenas às senhas de usuários do IAM, não à senha do usuário-raiz nem às chaves de acesso.
  iam-089:
    q: Para que servem as chaves de acesso da AWS e quais são suas duas partes?
    a: Elas assinam solicitações programáticas da AWS CLI, SDKs ou API. Cada uma consiste em uma chave de acesso secreta pareada com um ID da chave de acesso.
  iam-090:
    q: O que a AWS recomenda usar para acesso à AWS em vez de chaves de acesso de longo prazo?
    a: Credenciais de segurança temporárias, como perfis do IAM.
  iam-091:
    q: Uma empresa quer que os funcionários façam login uma vez e acessem várias contas da AWS com MFA. Qual serviço da AWS oferece isso?
    a: O AWS IAM Identity Center, que fornece logon único protegido por MFA para as contas atribuídas.
  iam-092:
    q: Onde uma aplicação deve armazenar senhas de banco de dados e chaves de API em vez de codificá-las diretamente no código?
    a: No AWS Secrets Manager, que também pode alterná-las, ou no AWS Systems Manager Parameter Store. A aplicação as lê em tempo de execução.
  iam-093:
    q: Quais tipos de MFA o IAM suporta e qual deles não precisa de hardware extra?
    a: Passkeys e chaves de segurança, aplicações de MFA virtual e tokens TOTP de hardware. Uma aplicação de MFA virtual é executada em um telefone ou computador existente.
  iam-157:
    q: Uma chave de acesso de usuário do IAM é encontrada em um repositório público. Qual é o passo imediato para impedir o uso contínuo durante a investigação?
    a: Desativar a chave de acesso. Uma chave inativa não pode ser usada em chamadas de API e, ao contrário de uma chave excluída, pode ser reativada se a investigação precisar.
  iam-174:
    q: Como uma equipe deve conceder acesso à AWS às pessoas sem compartilhar credenciais?
    a: Fornecendo a cada pessoa uma identidade individual e credenciais separadas.
  iam-183:
    q: Como um Deny do IAM com NumericGreaterThanIfExists avalia uma chave aws:MultiFactorAuthAge ausente?
    a: A condição corresponde quando a chave está ausente, bem como quando um valor presente excede o limite.
  iam-199:
    q: Por que o ID da chave de acesso do IAM e a chave de acesso secreta de uma aplicação devem ser protegidos juntos?
    a: O par autentica solicitações assinadas da API da AWS. Quem o obtiver pode usar o acesso da identidade associada.
---
Credenciais provam quem está chamando a AWS. Pessoas fazem login no console com senhas e MFA; programas usam chaves de acesso ou, melhor ainda, credenciais temporárias de perfis. Menos credenciais de longo prazo significam menos risco de vazamento.

### Como funciona

1. **Senhas** permitem o login de pessoas no console. Uma política de senhas da conta define complexidade e rotação para usuários do IAM.
2. **MFA** adiciona uma verificação por dispositivo ao login. Passkeys e chaves de segurança resistem melhor a phishing; aplicações autenticadoras geram códigos baseados em tempo.
3. **Chaves de acesso** assinam chamadas da CLI, SDK e API. O ID da chave e o segredo funcionam juntos; mantenha o par em sigilo, pois ele autentica solicitações como a identidade associada. Como são de longo prazo, a AWS prefere perfis, que fornecem credenciais temporárias.
4. **Segredos de aplicação**, como senhas de banco de dados, pertencem ao AWS Secrets Manager ou ao Systems Manager Parameter Store, não ao código.
5. **Logon único:** o IAM Identity Center autentica a pessoa uma vez, com MFA, em todas as contas atribuídas a ela.

| Credencial | Usada para | Proteger com |
|---|---|---|
| Senha | Login no console | Política de senhas, MFA |
| Chaves de acesso | Chamadas CLI, SDK, API | Preferir perfis; até duas por usuário; nunca compartilhar |
| Credenciais temporárias (perfis) | Pessoas e cargas de trabalho | Expiram automaticamente |
| Segredos de aplicação | Senhas de BD, chaves de API | Secrets Manager, Parameter Store |

### Dicas para a prova

- Se a questão mencionar negar uma solicitação do IAM quando a idade da MFA for muito alta ou estiver ausente, pense em `NumericGreaterThanIfExists`, pois a condição corresponde a ambos os casos.
- Se a questão mencionar que pessoas compartilham credenciais da AWS, pense em identidades individuais, pois cada pessoa precisa de acesso separado. Evite chaves de acesso do usuário-raiz.
- Se a questão mencionar login de usuário do IAM, pense no ID ou alias da conta no endpoint geral do console. Um alias é exclusivo dentro de sua partição.
- Se a questão mencionar exigir um segundo fator no login, pense em MFA.
- Se a questão mencionar regras de tamanho e rotação de senhas, pense em política de senhas da conta.
- Se a questão mencionar armazenar e alternar credenciais de banco de dados, pense no AWS Secrets Manager.
- Se a questão mencionar um único login para várias contas, pense no IAM Identity Center.
- Se a questão mencionar conectar ao CodeCommit via SSH, pense em uma chave pública SSH associada ao usuário do IAM, pois o CodeCommit usa o par de chaves correspondente para autenticação.
- Se a questão mencionar conectar a uma instância do EC2, pense em um par de chaves do EC2, pois chaves de acesso da AWS assinam solicitações de API.
- Se a questão mencionar que uma chave de acesso do IAM foi exposta, pense em desativar a chave primeiro, pois uma chave inativa não pode fazer chamadas de API e ainda pode ser reativada, enquanto a exclusão é irreversível.

### Para lembrar

- Até duas chaves de acesso por usuário; o segredo aparece apenas uma vez.
- A política de senhas ignora o usuário-raiz e as chaves de acesso.
- Tipos de MFA: passkeys e chaves de segurança, aplicação de MFA virtual, token TOTP de hardware.

> **Pegadinha:** Alternar uma senha não alterna as chaves de acesso. São credenciais separadas; desative ou alterne as chaves por conta própria.
