---
source: 527b976a8047
title: Perfis de tarefa e de execução
facts:
  ecs-roles-task: A AWS recomenda perfis do IAM da tarefa para acesso às APIs da AWS pela aplicação em todos os tipos de execução do ECS; o perfil fornece credenciais temporárias ao código dentro da tarefa.
  ecs-roles-no-inherit: Chamadas de SDK que usam um perfil da tarefa não herdam as permissões do perfil da instância de contêiner do EC2.
  ecs-roles-audit: Sessões de credenciais do perfil da tarefa incluem o contexto taskArn para auditoria no CloudTrail.
  ecs-roles-execution: O perfil de execução da tarefa fornece permissões ao agente; suas credenciais não ficam diretamente disponíveis aos contêineres da aplicação.
  ecs-roles-execution-uses: O perfil de execução é usado para pulls de imagem do ECR e entrega via awslogs no Fargate, além de segredos referenciados.
  ecs-roles-managed-policy: AmazonECSTaskExecutionRolePolicy cobre operações comuns do perfil de execução; recursos adicionais podem exigir permissões extras.
  ecs-roles-secrets: Segredos injetados do Secrets Manager exigem secretsmanager:GetSecretValue no perfil de execução.
  ecs-roles-parameters: Parâmetros referenciados do Parameter Store exigem ssm:GetParameters no perfil de execução.
  ecs-roles-kms: A descriptografia de segredos com uma chave do KMS gerenciada pelo cliente exige kms:Decrypt.
  ecs-roles-trust: O perfil de execução da tarefa confia em ecs-tasks.amazonaws.com.
  ecs-roles-instance: O perfil da instância de contêiner do EC2 permite que o agente do ECS registre a instância e chame as APIs do ECS.
  ecs-roles-instance-policy: AmazonEC2ContainerServiceforEC2Role é a política gerenciada para o perfil da instância de contêiner do EC2.
  ecs-roles-instance-trust: O perfil da instância de contêiner do EC2 confia em ec2.amazonaws.com e é anexado por meio de um perfil de instância.
  ecs-roles-task-trust: O perfil do IAM da tarefa confia em ecs-tasks.amazonaws.com.
  ecs-roles-role-definition: Um perfil do IAM é uma identidade assumível com permissões e credenciais de segurança temporárias.
  ecs-roles-trust-definition: Uma política de confiança identifica as entidades principais autorizadas a assumir um perfil.
  ecs-roles-trust-scope: O ECS recomenda aws:SourceAccount ou aws:SourceArn na política de confiança do perfil da tarefa; SourceArn não pode ser restrito a um cluster específico e deve usar um curinga para clusters.
  ecs-roles-isolation: O Fargate isola cada tarefa; no EC2, contêineres podem potencialmente acessar credenciais de outras tarefas e metadados da instância no mesmo host.
  ecs-roles-registry: A autenticação em registro privado no Fargate usa repositoryCredentials na definição de tarefa; o perfil de execução precisa de secretsmanager:GetSecretValue para o segredo do registro.
  ecs-roles-registry-kms: Um segredo de registro privado criptografado com uma chave do KMS gerenciada pelo cliente também exige kms:Decrypt no perfil de execução.
  ecs-roles-secret-rotation: Um valor do Secrets Manager injetado como variável de ambiente é lido na inicialização do contêiner e não é atualizado na rotação; inicie uma nova tarefa ou force uma nova implantação do serviço.
  ecs-roles-secret-exposure: Aplicações, logs de contêiner e ferramentas de depuração podem acessar segredos injetados como variáveis de ambiente.
  ecs-roles-secret-version: Injetar uma chave JSON ou versão específica do Secrets Manager no Fargate exige a versão de plataforma Linux 1.4.0 ou posterior, ou a versão de plataforma Windows 1.0.0.
  ecs-roles-nitro: ECS Managed Instances suportam tarefas isoladas em Nitro Sandboxes separados na mesma instância do EC2, com isolamento de tarefa imposto por hardware.
  ecs-roles-nitro-date: A AWS anunciou os Nitro Sandboxes para tarefas do ECS em novembro de 2026.
  awslogs-role: Com o driver awslogs em instâncias de contêiner do EC2, logs:CreateLogStream e logs:PutLogEvents devem estar no perfil da instância de contêiner, ou no perfil de execução da tarefa quando a tarefa tiver um.
  ecs-roles-shared-task: O perfil do IAM da tarefa fornece credenciais aos contêineres em uma tarefa do ECS.
  ecs-roles-parameter-refresh: O Amazon ECS carrega um valor do Parameter Store em uma variável de ambiente do contêiner na inicialização; alterações posteriores do parâmetro exigem uma nova tarefa ou uma implantação forçada do serviço para chegar ao contêiner.
cards:
  ecs-084:
    q: Dois contêineres do ECS precisam de perfis do IAM da tarefa diferentes. Como eles devem ser implantados?
    a: Use tarefas separadas com perfis da tarefa diferentes. Contêineres na mesma tarefa recebem credenciais do perfil dessa tarefa.
  ecs-003:
    q: Uma aplicação do ECS precisa ler objetos do S3 usando suas próprias permissões da AWS. Qual perfil precisa de acesso?
    a: O perfil do IAM da tarefa. Ele fornece as credenciais da aplicação e usa ecs-tasks.amazonaws.com em sua política de confiança.
  ecs-004:
    q: Qual perfil do ECS autoriza o pull de imagem do ECR no Fargate e a entrega de logs via awslogs?
    a: O perfil de execução da tarefa. Comece com AmazonECSTaskExecutionRolePolicy; adicione as permissões necessárias para segredos referenciados ou outros recursos.
  ecs-005:
    q: Um contêiner do ECS Fargate inicia, mas sua aplicação recebe AccessDenied do S3. Qual perfil você deve inspecionar?
    a: Inspecione o perfil da tarefa e as políticas do S3 aplicáveis. A inicialização bem-sucedida não comprova que a aplicação tenha permissões no S3.
  ecs-018:
    q: Uma tarefa do ECS Fargate injeta um segredo do Secrets Manager na inicialização e lê o S3 em tempo de execução. Quais perfis precisam de permissões?
    a: "Perfil de execução: secretsmanager:GetSecretValue e kms:Decrypt se uma chave gerenciada pelo cliente for usada. Perfil da tarefa: as permissões da aplicação no S3."
  ecs-031:
    q: Uma instância do EC2 não consegue se registrar no seu cluster do ECS. Qual perfil do IAM deve ser verificado?
    a: Verifique o perfil da instância de contêiner e o perfil de instância. O agente do ECS os utiliza para o registro; o perfil da tarefa é para chamadas da aplicação.
  ecs-032:
    q: Em qual entidade principal um perfil da instância de contêiner do ECS no EC2 deve confiar e qual política gerenciada ele pode usar?
    a: Confiar em ec2.amazonaws.com e usar AmazonEC2ContainerServiceforEC2Role como política gerenciada. Já os perfis da tarefa confiam em ecs-tasks.amazonaws.com.
  ecs-033:
    q: Uma definição de tarefa do ECS injeta um parâmetro do Parameter Store criptografado com uma chave do KMS gerenciada pelo cliente. Quais permissões são necessárias no perfil de execução?
    a: ssm:GetParameters e kms:Decrypt. Adicione secretsmanager:GetSecretValue se o parâmetro referenciar um segredo do Secrets Manager.
  ecs-061:
    q: Uma tarefa do ECS Fargate precisa fazer pull de uma imagem privada fora da AWS usando credenciais armazenadas no Secrets Manager. Qual configuração e quais permissões são necessárias?
    a: Defina repositoryCredentials na definição de tarefa e conceda ao perfil de execução secretsmanager:GetSecretValue. Adicione kms:Decrypt para uma chave gerenciada pelo cliente.
  ecs-062:
    q: Uma equipe de segurança quer impedir que contêineres no mesmo host acessem as credenciais IAM de tarefa uns dos outros ou os metadados da instância do EC2. Qual tipo de execução do ECS oferece isolamento de credenciais em nível de tarefa por padrão?
    a: |-
      AWS Fargate.
      O Fargate isola cada tarefa, enquanto no EC2 contêineres no mesmo host podem potencialmente acessar credenciais de outras tarefas e metadados da instância.
  ecs-063:
    q: Uma aplicação em execução em uma tarefa do Amazon ECS precisa de permissões de API da AWS. Qual perfil deve carregá-las?
    a: Use o perfil do IAM da tarefa. Ele fornece credenciais temporárias da AWS ao código da aplicação na tarefa.
  ecs-064:
    q: Um serviço do ECS injeta um segredo do Secrets Manager nas variáveis de ambiente do contêiner. Como o serviço pode obter um segredo rotacionado?
    a: Force uma nova implantação do serviço para iniciar novas tarefas. Contêineres existentes não atualizam automaticamente o valor injetado.
  ecs-065:
    q: Uma tarefa do Amazon ECS injeta um segredo do Secrets Manager criptografado com uma chave do KMS gerenciada pelo cliente. Quais permissões são necessárias?
    a: O perfil de execução precisa de `secretsmanager:GetSecretValue` e `kms:Decrypt`.
  ecs-069:
    q: Qual perfil do IAM permite que o agente do Amazon ECS registre uma instância de contêiner do EC2 e chame as APIs do ECS?
    a: O perfil da instância de contêiner do EC2, anexado por meio de um perfil de instância.
  ecs-071:
    q: Uma tarefa do ECS em execução no EC2 tem um perfil do IAM da tarefa sem permissões de S3, enquanto o perfil da instância de contêiner do EC2 tem acesso ao S3. As chamadas do AWS SDK da aplicação podem usar o perfil da instância do EC2 para ler o S3?
    a: |-
      Não. Chamadas de SDK que usam um perfil da tarefa não herdam permissões do perfil da instância de contêiner do EC2.
      Adicione as permissões necessárias do S3 ao perfil do IAM da tarefa.
  ecs-079:
    q: Quem pode acessar um valor do Secrets Manager injetado em uma variável de ambiente de contêiner do Amazon ECS?
    a: Aplicações no contêiner, logs de contêiner e ferramentas de depuração podem acessar a variável de ambiente.
  ecs-085:
    q: Um serviço do Amazon ECS injeta um valor do Systems Manager Parameter Store nas variáveis de ambiente do contêiner. Como ele deve obter um parâmetro atualizado?
    a: Force uma nova implantação do serviço ou inicie tarefas substitutas. Contêineres em execução mantêm o valor injetado quando iniciaram.
  ecs-121:
    q: Qual mecanismo de credenciais a AWS recomenda para o código da aplicação em contêineres do Amazon ECS que chama APIs da AWS em todos os tipos de execução do ECS?
    a: Um perfil do IAM da tarefa. Ele entrega credenciais temporárias à aplicação em tempo de execução com as permissões atribuídas àquela tarefa.
---
O ECS separa as permissões da aplicação das permissões necessárias para iniciar uma tarefa. Um perfil do IAM é uma identidade assumível com permissões e credenciais temporárias; sua política de confiança define quem pode assumi-la.

### Como funciona

1. No EC2, anexe um perfil da instância de contêiner por meio de um perfil de instância, o anexo usado para conceder um perfil a uma instância do EC2. O agente o utiliza para se registrar no ECS.
2. Configure um perfil de execução para operações do agente, como pull de imagens no Fargate, entrega de logs e injeção de segredos.
3. Conceda ao perfil da tarefa as permissões de que o código da aplicação precisa, como leituras no S3. A AWS recomenda perfis da tarefa para acesso às APIs da AWS pela aplicação em todos os tipos de execução. A aplicação recebe credenciais temporárias da tarefa em tempo de execução; as credenciais do perfil de execução são reservadas ao agente.

| Perfil | Usuário das credenciais | Finalidade típica |
| --- | --- | --- |
| Instância de contêiner | Agente do ECS no EC2 | Registrar-se e comunicar-se com o ECS |
| Execução da tarefa | Agente do ECS ou do Fargate | Baixar imagens, entregar logs, injetar segredos |
| Tarefa | Código da aplicação | Chamar APIs da AWS em tempo de execução |

Para injeção, conceda `secretsmanager:GetSecretValue` para o Secrets Manager ou `ssm:GetParameters` para o Parameter Store. Adicione `kms:Decrypt` para uma chave de criptografia gerenciada pelo cliente. O código da aplicação que recupera um segredo por conta própria precisa das permissões correspondentes no seu perfil da tarefa.

Para um registro privado fora da AWS, defina `repositoryCredentials` e conceda ao perfil de execução acesso ao segredo do registro no Secrets Manager. Adicione `kms:Decrypt` se ele usar uma chave gerenciada pelo cliente.

Variáveis de ambiente injetadas do Secrets Manager e do Parameter Store são lidas na inicialização do contêiner. Após uma alteração de valor, inicie uma nova tarefa ou force uma nova implantação do serviço. Injetar uma chave JSON ou versão específica do Secrets Manager no Fargate exige a versão de plataforma Linux 1.4.0 ou posterior, ou a versão de plataforma Windows 1.0.0.

Aplicações, logs de contêiner e ferramentas de depuração podem acessar variáveis de ambiente injetadas.

### Dicas para a prova

- Se a questão mencionar que contêineres do ECS precisam de perfis da tarefa diferentes, pense em tarefas separadas, pois um perfil da tarefa fornece credenciais aos contêineres da sua tarefa.
- Se a questão mencionar que uma aplicação do ECS em execução teve acesso negado ao S3, pense no perfil da tarefa e nas políticas de recurso, pois a aplicação usa as credenciais da tarefa.
- Se a questão mencionar que uma tarefa do Fargate não consegue injetar um segredo na inicialização, pense nas permissões do perfil de execução, pois o agente recupera o segredo referenciado.
- Se a questão mencionar que um host EC2 não consegue ingressar em um cluster do ECS, pense no perfil da instância de contêiner, pois o registro é uma operação do agente.
- Se um contêiner do ECS continuar usando um segredo injetado antigo após a rotação, pense em uma nova implantação, pois o valor de ambiente é definido na inicialização.
- Se a questão exigir isolamento de tarefas, pense no Fargate ou em tarefas isoladas em ECS Managed Instances. Contêineres comuns compartilhando um host EC2 podem potencialmente acessar credenciais de outras tarefas e metadados da instância.

### Para lembrar

- Os perfis da tarefa e de execução confiam em `ecs-tasks.amazonaws.com`; os perfis de instância do EC2 confiam em `ec2.amazonaws.com`.
- `AmazonECSTaskExecutionRolePolicy` cobre operações comuns de execução, mas não todos os segredos ou recursos.
- Credenciais do SDK do perfil da tarefa não herdam as permissões do perfil da instância. O CloudTrail registra o contexto da tarefa com `taskArn`.
- Restrinja a confiança do perfil da tarefa com `aws:SourceAccount` ou `aws:SourceArn` para reduzir o risco de representante confuso (confused deputy), no qual um serviço é usado indevidamente para agir em nome de outra conta. Um ARN de cluster específico não é suportado; use um curinga para clusters.
- Os Nitro Sandboxes para tarefas do ECS foram lançados em novembro de 2026. Um Nitro Sandbox é uma máquina virtual isolada por hardware; tarefas isoladas em ECS Managed Instances recebem um cada.

> **Pegadinha:** Um pull de imagem bem-sucedido não comprova que a aplicação tenha permissão para acessar seus dados.
