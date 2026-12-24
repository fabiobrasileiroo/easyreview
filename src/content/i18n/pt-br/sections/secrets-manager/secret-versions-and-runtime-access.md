---
source: d2e65c0f8839
title: Versões de segredo e acesso em runtime
facts:
  values: Um segredo do Secrets Manager contém um valor em string ou binário e metadados; pares chave-valor JSON podem armazenar vários valores em string relacionados.
  encryption: O Secrets Manager criptografa os valores de segredo armazenados usando uma chave do KMS e criptografa segredos em trânsito.
  new-version: Alterar ou rotacionar o valor de um segredo cria uma nova versão criptografada do segredo.
  labels: AWSCURRENT identifica a versão atual do segredo, AWSPREVIOUS a versão anterior e AWSPENDING uma versão com rotação pendente.
  default-version: GetSecretValue retorna AWSCURRENT se nem VersionId nem VersionStage forem especificados.
  permission: GetSecretValue exige secretsmanager:GetSecretValue; uma chave do KMS gerenciada pelo cliente também exige kms:Decrypt.
  audit: Recuperar um segredo do Secrets Manager gera uma entrada de log no CloudTrail.
  ecs-injection: O ECS injeta um segredo referenciado quando um contêiner inicia; uma rotação posterior exige uma nova tarefa ou implantação forçada de serviço para atualizar o valor injetado.
  ecs-exposure: Código, logs e ferramentas de depuração dentro de um contêiner ECS podem acessar suas variáveis de ambiente.
  stored-vs-target: A rotação de credenciais atualiza tanto o segredo armazenado quanto a credencial no banco de dados ou serviço de destino.
  private-endpoint: Um endpoint da VPC de interface do Secrets Manager fornece conexão privada via AWS PrivateLink; habilitar o DNS privado permite que clientes continuem usando o nome DNS regional padrão do serviço.
  lambda-db-secret: A AWS recomenda o Secrets Manager em vez de variáveis de ambiente do Lambda para credenciais de banco de dados.
  lambda-runtime-secret: Uma função Lambda pode recuperar credenciais de banco de dados do Secrets Manager em runtime.
  deletion-recovery-window: "O Secrets Manager não exclui um segredo imediatamente: ele torna o segredo inacessível e agenda a exclusão após uma janela de recuperação de pelo menos sete dias, durante a qual restore-secret pode restaurá-lo."
  beanstalk-refresh: Variáveis de ambiente do Elastic Beanstalk que referenciam um segredo do Secrets Manager não são atualizadas automaticamente após a rotação.
  secret-policy: Uma leitura entre contas no Secrets Manager exige uma política de recurso do segredo permitindo o principal consumidor e uma política de identidade permitindo que esse principal leia o segredo.
  key-type: O acesso entre contas a segredos não pode usar aws/secretsmanager; criptografe com uma chave do KMS gerenciada pelo cliente.
  key-policy: Um leitor entre contas precisa de kms:Decrypt permitido tanto pela política da chave proprietária quanto por sua própria política de identidade.
  arn: GetSecretValue exige um ARN para segredos de outra conta; a AWS recomenda um ARN completo em vez de um ARN parcial.
  cache-hour: O componente de cache em Python do Secrets Manager atualiza os segredos a cada hora por padrão e permite configurar o intervalo de atualização.
  cache-invalidation: O componente de cache em Python do Secrets Manager não implementa invalidação de cache e não possui endurecimento de segurança.
  cache: A AWS recomenda o cache no lado do cliente dos valores de segredos para melhorar a velocidade de recuperação e reduzir custos de API.
  logs: Para falhas de rotação no Lambda, a AWS recomenda começar pelos logs do CloudWatch e verificar se todas as etapas de rotação foram tentadas.
  network: Uma função Lambda de rotação precisa de acesso de rede tanto ao Secrets Manager quanto ao banco de dados ou serviço de destino; verifique o acesso ao endpoint e as regras do grupo de segurança.
cards:
  secrets-manager-011:
    q: O que o Secrets Manager retorna quando GetSecretValue não tem VersionId nem VersionStage?
    a: A versão AWSCURRENT. AWSPREVIOUS seleciona a versão anterior e AWSPENDING identifica uma versão com rotação pendente.
  secrets-manager-013:
    q: Uma aplicação lê um segredo do Secrets Manager criptografado com uma chave do KMS gerenciada pelo cliente. Quais permissões são necessárias?
    a: secretsmanager:GetSecretValue no segredo e kms:Decrypt na chave.
  secrets-manager-014:
    q: Um serviço do ECS ainda usa uma senha antiga do Secrets Manager após a rotação. Como ele recebe um valor de ambiente atualizado?
    a: Inicie novas tarefas, por exemplo, por meio de uma implantação forçada de serviço. Segredos injetados na inicialização do contêiner não são atualizados automaticamente.
  secrets-manager-038:
    q: Uma função AWS Lambda conectada à VPC deve recuperar um valor do AWS Secrets Manager por conexão privada mantendo o nome regional padrão do serviço. O que a equipe deve configurar?
    a: Um endpoint da VPC de interface do Secrets Manager com DNS privado habilitado. O nome regional padrão passa a alcançar o serviço pelo endpoint privado.
  secrets-manager-039:
    q: Uma função AWS Lambda deve manter as credenciais de banco de dados necessárias em runtime em suas variáveis de ambiente?
    a: Não. A AWS recomenda o AWS Secrets Manager para credenciais de banco de dados em vez de variáveis de ambiente do Lambda.
  secrets-manager-040:
    q: Como uma função AWS Lambda pode obter credenciais de banco de dados sem incorporar os valores na sua configuração?
    a: Recupere um segredo do Secrets Manager em runtime, por exemplo, com a extensão do Lambda para parâmetros e segredos.
  secrets-manager-041:
    q: Um operador excluiu um segredo do AWS Secrets Manager ontem, e uma aplicação agora falha sem ele. O segredo pode ser recuperado?
    a: "Sim, enquanto durar a janela de recuperação (pelo menos sete dias): restaure o segredo antes da data de exclusão."
  secrets-manager-042:
    q: O AWS Elastic Beanstalk atualiza automaticamente as variáveis de ambiente após a rotação de um segredo do Secrets Manager?
    a: Não. Atualize o ambiente para recuperar o valor atualizado.
  secrets-manager-008:
    q: Uma aplicação deve ler um segredo do Secrets Manager em outra conta. Quais permissões e criptografia são necessárias?
    a: Permita o principal consumidor na política de recurso do segredo e em sua política de identidade. Use uma chave do KMS gerenciada pelo cliente, com kms:Decrypt permitido pela política da chave e pela política de identidade do consumidor. Recupere usando o ARN do segredo.
  secrets-manager-022:
    q: Qual é o intervalo de atualização padrão do componente de cache em Python do Secrets Manager?
    a: Uma hora. O intervalo de atualização é configurável; o componente não implementa invalidação de cache.
  secrets-manager-023:
    q: Uma aplicação usa o cache em Python do Secrets Manager e passa a rejeitar novas conexões de banco de dados após a rotação. O que a equipe deve inspecionar?
    a: Compare a credencial em cache com a versão atual e inspecione a configuração de atualização. Verifique também os logs de rotação e a conectividade com o destino antes de concluir que o cache é a causa.
---
O Secrets Manager armazena credenciais criptografadas separadamente do código da aplicação. Um segredo possui metadados e versões do seu valor; as aplicações recuperam a versão necessária em runtime, ou seja, enquanto a aplicação está em execução.

### Como funciona

1. Armazene um valor em string ou binário. Um objeto JSON, um conjunto de pares chave-valor nomeados, pode armazenar campos relacionados como nome de usuário e senha.
2. O Secrets Manager criptografa o valor armazenado com uma chave de criptografia do KMS. Uma alteração de valor cria uma nova versão, que é uma cópia salva do valor criptografado.
3. Use rótulos de preparo, nomes anexados às versões, para identificar seus papéis.

   | Rótulo | Significado |
   |---|---|
   | AWSCURRENT | Valor atual, retornado por padrão |
   | AWSPREVIOUS | Valor anterior |
   | AWSPENDING | Valor preparado durante a rotação |

4. Para acesso privado a partir de uma função Lambda conectada à VPC, crie um endpoint da VPC de interface do Secrets Manager. Habilite o DNS privado para manter o nome regional padrão do serviço. Chame GetSecretValue com permissão para ler o segredo e, para uma chave gerenciada pelo cliente, permissão para descriptografar com essa chave. A recuperação cria um evento de auditoria no CloudTrail.
5. Considere como o consumidor recebe atualizações. A injeção de ambiente no ECS ocorre na inicialização do contêiner, portanto valores rotacionados exigem novas tarefas. As variáveis de ambiente ficam disponíveis para código, logs e ferramentas de depuração dentro do contêiner.

### Dicas para a prova

- Se a questão mencionar que um ambiente do Elastic Beanstalk ainda possui um segredo rotacionado, pense em atualizar o ambiente, pois variáveis de ambiente baseadas em segredos não são atualizadas automaticamente.
- Se a questão mencionar evitar incorporar senhas de banco de dados na configuração do Lambda, pense em recuperação em runtime do Secrets Manager, pois a função pode recuperar o segredo armazenado.
- Se a questão mencionar que uma função Lambda precisa de credenciais de banco de dados, pense no Secrets Manager, pois a AWS o recomenda em vez de variáveis de ambiente para valores sensíveis.
- Se a questão mencionar ler a senha atual sem fixar uma versão, pense em GetSecretValue sem seletores de versão, pois AWSCURRENT é o padrão.
- Se a questão mencionar que o ECS manteve a senha antiga após a rotação, pense em novas tarefas, pois a injeção na inicialização não atualiza um contêiner em execução.
- Se a questão mencionar que um segredo foi excluído por engano, pense em restaurar durante a janela de recuperação, pois a exclusão aguarda pelo menos sete dias.
- Se a questão mencionar que uma aplicação lê um segredo com frequência e precisa reduzir latência e chamadas de API, pense em um componente de cache no lado do cliente, pois ele serve o segredo da memória e o atualiza em um intervalo (uma hora por padrão).

### Para lembrar

- Um endpoint da VPC de interface fornece uma conexão privada ao Secrets Manager; o DNS privado preserva o nome padrão do serviço.
- A recuperação exige secretsmanager:GetSecretValue e, para uma chave gerenciada pelo cliente, kms:Decrypt.
- GetSecretValue usa AWSCURRENT como padrão.
- AWSPREVIOUS é um rótulo de versão, não um comando que altera a senha do banco de dados.
- Leituras entre contas precisam da política de recurso do segredo, da política de identidade do chamador e de uma chave do KMS gerenciada pelo cliente que permita a descriptografia.

> **Pegadinha:** Atualizar uma versão no Secrets Manager não atualiza uma variável de ambiente já injetada em um contêiner ECS em execução.
