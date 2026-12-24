---
source: 9852769d6c6d
title: Acesso ao EFS e a URLs de função
facts:
  efs-auth: Para autorização de cliente EFS via IAM, o EFS avalia a política de recurso do sistema de arquivos em conjunto com a política de identidade do cliente.
  efs-policy-allow: Para autorização de cliente EFS via IAM na mesma conta, uma permissão (allow) na política de identidade ou na política do sistema de arquivos pode conceder a ação; não é necessário permitir em ambas.
  efs-actions: No EFS, ClientMount concede acesso de leitura, ClientWrite concede acesso de gravação e ClientRootAccess concede acesso de usuário root.
  policy-explicit-deny: Uma negação explícita (deny) em uma política de identidade ou de recurso do IAM aplicável se sobrepõe a uma permissão (allow).
  lambda-url-scp-auth: Uma SCP pode usar lambda:FunctionUrlAuthType para negar a criação ou atualização de URLs de função do Lambda com um tipo de autenticação especificado.
  function-url-cross-account: Um chamador em outra conta que invoca uma URL de função do Lambda com AWS_IAM precisa tanto das ações de invocação em sua política de identidade quanto da permissão correspondente na política de recurso da função de destino.
  function-url-cors: As configurações de CORS da URL de função do Lambda especificam quais origens de navegador, métodos e cabeçalhos de solicitação podem acessar o endpoint.
  env-helpers: Além da criptografia em repouso, o console do Lambda pode ativar auxiliares de criptografia em trânsito, que criptografam as variáveis de ambiente escolhidas no lado do cliente com uma chave KMS antes de serem enviadas.
  env-helpers-decrypt: Os auxiliares de criptografia do console do Lambda exigem código na função e permissão no perfil de execução para descriptografar as variáveis de ambiente selecionadas.
  env-encryption: O Lambda criptografa variáveis de ambiente em repouso com uma chave KMS gerenciada pela AWS por padrão; é possível configurar uma chave gerenciada pelo cliente.
  env-key-permissions: Uma chave KMS gerenciada pelo cliente permite que o usuário controle quem pode descriptografar variáveis de ambiente do Lambda no console.
  env-secrets: A AWS recomenda o Secrets Manager para valores confidenciais, como credenciais de banco de dados e chaves de API, em vez de variáveis de ambiente.
  execution-environment-log-stream: Um ambiente de execução do Lambda grava em um único fluxo do CloudWatch Logs durante todo o seu ciclo de vida, portanto, invocações que reutilizam esse ambiente compartilham o mesmo fluxo.
  idempotent: Uma operação idempotente não produz efeitos colaterais extras quando repetida com a mesma entrada.
  stable-key: Uma chave de idempotência identifica uma operação de negócio usando campos de entrada estáveis; alterar timestamps ou campos aleatórios pode invalidar a desduplicação.
  persistent-result: A idempotência pode armazenar uma chave e um resultado em armazenamento durável, como o DynamoDB, e retornar o resultado existente em caso de duplicata.
  concurrent-lock: Um bloqueio (lock) de idempotência adquirido antes do processamento evita que invocações simultâneas tratem a mesma operação como nova.
  partial-side-effects: Se uma operação for bem-sucedida antes que o estado de idempotência seja salvo e a invocação falhar em seguida, uma nova tentativa pode repetir o efeito colateral.
  reuse-cache: Ativos estáticos armazenados em cache em /tmp podem ser reutilizados por invocações subsequentes no mesmo ambiente.
  env-not-evaluated: "O Lambda não avalia variáveis de ambiente antes da invocação: cada valor é uma string literal, portanto, qualquer expansão deve ocorrer no código da função."
cards:
  lambda-033:
    q: Um cliente Lambda na mesma conta usa autorização IAM para o EFS. Tanto a política de seu perfil quanto a política do sistema de arquivos EFS precisam conter um allow para cada ação?
    a: Não. O EFS avalia as políticas em conjunto; um allow em qualquer uma delas pode conceder uma ação. ClientMount concede acesso de leitura, enquanto ClientWrite concede acesso de gravação. Um deny explícito aplicável ainda se sobrepõe a um allow.
  lambda-086:
    q: Uma organização deseja controlar quais tipos de autenticação podem ser configurados para URLs de função do AWS Lambda em suas contas. Qual controle ela pode usar?
    a: Use uma política de controle de serviços (SCP) para negar a criação ou atualização de URLs de função com um tipo de autenticação especificado.
  lambda-089:
    q: Um perfil em outra conta da AWS possui ambas as ações de invocação de URL de função do Lambda em sua política de identidade. Qual permissão ainda é necessária no lado de destino para acesso via AWS_IAM?
    a: Uma política baseada em recurso na função permitindo que esse chamador use tanto lambda:InvokeFunctionUrl quanto lambda:InvokeFunction. O acesso entre contas à URL exige ambos os lados.
  lambda-091:
    q: Uma aplicação no navegador em outro domínio chama uma URL de função do AWS Lambda usando um cabeçalho de solicitação personalizado. Quais configurações do endpoint controlam a origem e o cabeçalho permitidos?
    a: Configure as opções `AllowOrigins` e `AllowHeaders` de CORS da URL de função, juntamente com os métodos necessários.
  lambda-082:
    q: O que uma função Lambda precisa ter para usar variáveis de ambiente criptografadas com os auxiliares de criptografia do console?
    a: Código para descriptografar os valores e permissão no perfil de execução para chamar kms:Decrypt.
  lambda-083:
    q: Como um administrador pode controlar quem pode descriptografar variáveis de ambiente do Lambda no console?
    a: Use uma chave KMS gerenciada pelo cliente e controle suas permissões de descriptografia.
  lambda-046:
    q: Quais opções de criptografia e armazenamento de segredos se aplicam às variáveis de ambiente do Lambda?
    a: O Lambda as criptografa em repouso usando uma chave KMS gerenciada pela AWS por padrão; uma chave gerenciada pelo cliente é opcional. A AWS recomenda o Secrets Manager para credenciais e chaves de API.
  lambda-068:
    q: Variáveis de ambiente do Lambda armazenam chaves de API de terceiros que também precisam ser protegidas em trânsito, não apenas em repouso. O que o Lambda oferece?
    a: "Auxiliares no console para criptografia em trânsito: eles criptografam as variáveis escolhidas no lado do cliente com uma chave KMS, e a função as descriptografa em runtime."
  lambda-090:
    q: Uma função do AWS Lambda grava vários IDs de solicitação de invocação em um único fluxo do CloudWatch Logs. Cada invocação precisa de um fluxo separado?
    a: Não. Um ambiente de execução mantém o mesmo fluxo durante todo o seu ciclo de vida; invocações que reutilizam esse ambiente o compartilham.
  lambda-017:
    q: Como uma automação do Lambda deve evitar que eventos duplicados repitam uma operação de negócio?
    a: Use uma chave de idempotência estável e estado persistente, como o DynamoDB, para reconhecer operações concluídas. Proteja tentativas simultâneas com um bloqueio; torne efeitos colaterais individuais seguros para novas tentativas.
  lambda-036:
    q: Uma automação do Lambda mantém os IDs de eventos processados apenas na memória ou em /tmp. Essa é uma proteção confiável contra processamento duplicado?
    a: Não. A reutilização local se aplica apenas dentro do mesmo ambiente de execução. Armazene o estado de idempotência em um armazenamento persistente, como o DynamoDB.
  lambda-236:
    q: Uma variável de ambiente do AWS Lambda é definida como uma expressão que faz referência a outra variável. O que o código da função lê?
    a: |-
      O texto literal da expressão. O Lambda não expande variáveis de ambiente antes da invocação.
      Resolva a referência no código da função.
---
Clientes do Lambda e URLs de função usam controles de acesso diferentes para sistemas de arquivos, chamadores e solicitações de navegador, e variáveis de ambiente têm suas próprias opções de criptografia. Saber qual política ou configuração se aplica ajuda a identificar a permissão ou definição ausente.

### Como funciona

1. Para autorização de cliente Amazon EFS via IAM, o EFS avalia a política de identidade do cliente em conjunto com a política de recurso do sistema de arquivos. Na mesma conta, um allow em qualquer uma das políticas pode conceder uma ação; um deny explícito aplicável se sobrepõe a um allow.
2. Escolha as ações de cliente EFS para o acesso necessário: `ClientMount` concede acesso de leitura, `ClientWrite` concede acesso de gravação e `ClientRootAccess` concede acesso de usuário root.
3. Para acesso entre contas a uma URL de função do Lambda usando `AWS_IAM`, permita tanto `lambda:InvokeFunctionUrl` quanto `lambda:InvokeFunction` na política de identidade do chamador e conceda as permissões correspondentes na política de recurso da função.
4. Use uma política de controle de serviços (SCP) com `lambda:FunctionUrlAuthType` para negar a criação ou atualização de URLs de função com um tipo de autenticação especificado.
5. Configure o compartilhamento de recursos entre origens (CORS) na URL de função para especificar origens de navegador, métodos e cabeçalhos de solicitação permitidos.
6. O Lambda criptografa variáveis de ambiente em repouso com uma chave KMS gerenciada pela AWS por padrão. Escolha uma chave gerenciada pelo cliente para controlar quem pode descriptografá-las no console. Para credenciais e chaves de API, a AWS recomenda o Secrets Manager.
7. Para proteção em trânsito, ative os auxiliares de criptografia do console: eles criptografam as variáveis escolhidas no lado do cliente com uma chave KMS. O código da função então as descriptografa, e seu perfil de execução precisa de permissão para descriptografar.
8. Um ambiente de execução grava em um único fluxo do CloudWatch Logs durante todo o seu ciclo de vida, portanto, invocações que o reutilizam compartilham esse fluxo e um único fluxo pode conter vários IDs de solicitação.

### Dicas para a prova

- Se a questão mencionar que um cliente Lambda na mesma conta precisa de acesso de leitura ao EFS, pense em `ClientMount` permitido na política de identidade ou na política do sistema de arquivos, pois o EFS avalia ambas em conjunto.
- Se a questão mencionar que uma organização precisa impedir URLs de função sem `AWS_IAM`, pense em uma SCP usando `lambda:FunctionUrlAuthType`, pois ela pode negar configurações de URL indesejadas.
- Se a questão mencionar que um chamador entre contas possui ambas as ações de invocação de URL em sua política de identidade, pense na política de recurso da função de destino, pois ela também precisa conceder as permissões correspondentes.
- Se a questão mencionar que um navegador em outro domínio envia um cabeçalho personalizado para uma URL de função, pense nas configurações de CORS, pois elas especificam as origens e os cabeçalhos permitidos.
- Se a questão mencionar limitar quem pode descriptografar variáveis de ambiente do Lambda, pense em uma chave KMS gerenciada pelo cliente, pois suas permissões controlam a descriptografia.
- Se a questão mencionar que variáveis de ambiente também devem ser protegidas em trânsito, pense nos auxiliares de criptografia do console, pois eles criptografam valores no lado do cliente antes do envio.
- Se a questão mencionar que um único fluxo de log contém vários IDs de solicitação de invocação, pense em reutilização de ambiente de execução, pois um fluxo dura tanto quanto o seu ambiente.
- Se a questão mencionar que uma função Lambda não pode repetir uma operação para um evento duplicado, pense em uma chave de idempotência com estado em armazenamento durável, como o DynamoDB, pois memória e /tmp duram apenas enquanto durar um ambiente de execução.

### Para lembrar

- As ações de cliente EFS distinguem acesso de leitura, gravação e usuário root.
- O acesso entre contas à URL de função com `AWS_IAM` exige tanto as ações de invocação no chamador quanto as permissões correspondentes no destino.
- As configurações de CORS da URL de função especificam origens, métodos e cabeçalhos de solicitação.
- Variáveis de ambiente são criptografadas em repouso por padrão; auxiliares adicionam criptografia no lado do cliente, e a função precisa descriptografar.
- Valores de variáveis de ambiente são strings literais; o Lambda não os expande.

> **Pegadinha:** A autorização de cliente EFS via IAM na mesma conta não exige um allow em ambas as políticas. Um deny explícito aplicável ainda se sobrepõe a um allow.
