---
source: f9253f795a9a
title: Perfis de execução e políticas de recurso
facts:
  execution-role: O Lambda assume o perfil de execução da função para acessar outros recursos da AWS.
  role-trust: A política de confiança de um perfil de execução deve confiar na entidade principal de serviço lambda.amazonaws.com.
  resource-policy: Uma política baseada em recurso do Lambda concede a entidades principais, como serviços da AWS e outras contas, acesso a uma função, versão ou alias.
  cross-account-invoke: A invocação entre contas requer uma concessão na política de recurso da função e a permissão correspondente da API do Lambda para o chamador.
  source-conditions: As condições SourceArn e SourceAccount podem restringir as permissões de invocação do serviço ao recurso e à conta de origem pretendidos.
  basic-logs: A AWSLambdaBasicExecutionRole fornece logs:CreateLogGroup, logs:CreateLogStream e logs:PutLogEvents para o registro de logs de funções do Lambda.
  default-log-group: O grupo de logs padrão do CloudWatch é /aws/lambda/<nome da função>, criado na primeira invocação.
  shared-log-group: Várias funções do Lambda podem enviar logs para o mesmo grupo de logs personalizado; fluxos personalizados identificam a função, a versão e o ambiente de execução.
  log-write: O perfil de execução precisa de logs:PutLogEvents para enviar logs da função ao CloudWatch Logs.
  rds-pg-invoke: O RDS for PostgreSQL pode invocar funções do Lambda por meio da extensão aws_lambda assim que a instância tiver um caminho de rede de saída para o Lambda e um perfil do IAM com permissão para invocar a função.
  s3-push-permission: Para notificações de eventos do S3, o bucket é configurado para enviar eventos e a política baseada em recurso da função concede permissão ao Amazon S3 para invocá-la.
  lambda-log-stream-permission: Um perfil de execução do Lambda precisa de logs:CreateLogStream para criar um fluxo do CloudWatch Logs.
  function-url-required-actions: Desde outubro de 2025, URLs de função do Lambda recém-criadas precisam de autorização tanto para lambda:InvokeFunctionUrl quanto para lambda:InvokeFunction.
  function-url-auth-modes: Escolher autenticação NONE para uma URL de função do Lambda permite chamadores anônimos somente depois que a política de recurso da função conceder invocação pública.
  insights-policy-scope: A CloudWatchLambdaInsightsExecutionRolePolicy concede criação de fluxos e gravação de logs para o grupo de logs do Lambda Insights, enquanto a criação de grupos de logs usa todos os recursos.
  ec2-instance-state-actions: As ações do IAM para EC2 ec2:StartInstances e ec2:StopInstances autorizam iniciar e parar instâncias, respectivamente.
  invoke-api-action: A operação Invoke da API do Lambda é autorizada pela ação lambda:InvokeFunction.
  qualified-arn-match: Uma política que referencia um ARN não qualificado de função do Lambda permite apenas solicitações não qualificadas; invocar uma versão ou alias requer esse ARN qualificado ou um curinga que o abranja na política, como o ARN da função com :*.
cards:
  lambda-016:
    q: Qual é a diferença entre um perfil de execução do Lambda e uma política baseada em recurso da função?
    a: O perfil de execução concede à função acesso a outros recursos da AWS. Uma política baseada em recurso concede a chamadores, como serviços da AWS ou outras contas, acesso à função. A política de confiança do perfil permite que o Lambda o assuma.
  lambda-030:
    q: Uma função do Lambda é executada, mas recebe AccessDenied ao gravar no DynamoDB. Qual permissão a equipe deve inspecionar?
    a: Inspecionar as permissões do perfil de execução da função para o DynamoDB. A permissão de invocação na política de recurso da função não concede acesso aos recursos que o código usa.
  lambda-031:
    q: Um perfil em outra conta possui lambda:InvokeFunction, mas a invocação da função do Lambda compartilhada é negada. Qual outra permissão é necessária?
    a: A política de recurso da função de destino deve permitir esse chamador ou conta. A invocação entre contas precisa da permissão no chamador e da concessão no lado de destino.
  lambda-032:
    q: Uma função do AWS Lambda precisa de permissão para gravar logs no Amazon CloudWatch Logs. Qual identidade precisa dessa permissão?
    a: O perfil de execução da função do Lambda. A AWSLambdaBasicExecutionRole fornece logs:CreateLogGroup, logs:CreateLogStream e logs:PutLogEvents.
  lambda-070:
    q: Uma aplicação em uma conta da AWS deve invocar uma função do Lambda em outra conta. Quais permissões são necessárias?
    a: Conceder acesso na política baseada em recurso da função e dar ao chamador a permissão correspondente da API do Lambda.
  lambda-077:
    q: Um bucket do S3 deve invocar uma função do AWS Lambda a cada upload. Qual permissão permite que o S3 chame a função?
    a: Uma instrução na política baseada em recurso da função permitindo que o Amazon S3 a invoque. O perfil de execução só precisa de acesso de leitura ao S3 se a função ler o objeto.
  lambda-085:
    q: Uma função do Lambda não consegue criar um fluxo do CloudWatch Logs. Qual permissão do perfil de execução a equipe deve verificar?
    a: Verificar logs:CreateLogStream no perfil de execução.
  lambda-088:
    q: Uma URL de função do AWS Lambda usa autenticação NONE, mas solicitações não autenticadas recebem HTTP 403. Qual controle de acesso a equipe deve inspecionar?
    a: A política baseada em recurso da função. NONE ignora a autenticação, mas o acesso público ainda precisa de permissão para ambas as ações de invocação obrigatórias.
  lambda-143:
    q: Em quais recursos de log a CloudWatchLambdaInsightsExecutionRolePolicy pode gravar?
    a: A criação de fluxos e a gravação de logs têm como alvo o grupo de logs do Lambda Insights. A criação de grupos de logs é permitida em todos os recursos.
  lambda-156:
    q: Uma função do AWS Lambda deve iniciar e parar instâncias do Amazon EC2. Quais ações pertencem ao seu perfil de execução?
    a: ec2:StartInstances e ec2:StopInstances nas instâncias pretendidas. O Lambda usa seu perfil de execução para chamar o EC2.
  lambda-232:
    q: Uma aplicação chama a operação `Invoke` da API do AWS Lambda. De qual ação do IAM sua política precisa?
    a: "`lambda:InvokeFunction`. O nome da ação difere do nome da operação da API."
  lambda-233:
    q: Uma política permite `lambda:InvokeFunction` em um ARN de função do AWS Lambda sem qualificador, mas uma chamada pelo alias da função é negada. Por quê?
    a: |-
      O ARN não qualificado corresponde apenas a solicitações não qualificadas.
      Permita o ARN do alias ou o ARN da função com `:*` para todas as versões e aliases.
diagrams:
  lambda-permission-directions:
    title: Permissão de invocação e permissão de execução têm proprietários diferentes
    edges:
      source>function: política de recurso
      function>table: perfil de execução
    steps:
      - A política de recurso da função permite que o serviço de origem invoque o Lambda.
      - O Lambda assume seu perfil de execução para acessar o recurso downstream.
---
Um perfil de execução do Lambda é um perfil do AWS Identity and Access Management (IAM) que concede à função acesso aos recursos da AWS. Uma política baseada em recurso concede aos chamadores acesso à função. Uma entidade principal (principal) é a identidade ou o serviço que recebe a permissão; essas políticas controlam direções diferentes de acesso.

### Como funciona

1. Defina a política de confiança do perfil de execução, que declara quem pode assumir o perfil, para confiar em `lambda.amazonaws.com`. O Lambda assume esse perfil ao invocar a função.
2. Conceda ao perfil as ações de que a função precisa, como acessar uma tabela ou gravar logs. `AWSLambdaBasicExecutionRole` fornece `logs:CreateLogGroup`, `logs:CreateLogStream` e `logs:PutLogEvents`.
3. Para que um serviço da AWS ou outra conta invoque a função, adicione a concessão apropriada na política de recurso da função. Restrinja concessões de serviço com `SourceArn` e `SourceAccount`, o identificador do recurso de origem e a conta proprietária.
4. Para invocação entre contas, autorize também o chamador a invocar o destino por meio de suas próprias permissões. Um Amazon Resource Name (ARN) identifica a função, a versão, o alias ou o recurso de origem em uma política.
5. Configure os destinos de log e as permissões do perfil em conjunto. O grupo de logs padrão, um contêiner para fluxos de logs, é `/aws/lambda/<nome da função>` e é criado na primeira invocação. Várias funções podem compartilhar um grupo personalizado; seus fluxos identificam função, versão e ambiente de execução.
6. Para URLs de função, `NONE` permite acesso não autenticado somente quando a política de recurso da função concede invocação pública. URLs criadas a partir de outubro de 2025 exigem tanto `lambda:InvokeFunctionUrl` quanto `lambda:InvokeFunction`.


Para código que altera o estado de instâncias EC2, conceda `ec2:StartInstances` e `ec2:StopInstances` nas instâncias pretendidas por meio do perfil de execução.

### Dicas para a prova

- Se a questão mencionar que o Lambda recebe AccessDenied ao iniciar instâncias EC2, pense em ec2:StartInstances no perfil de execução, porque o perfil autoriza chamadas de API downstream.
- Se a questão mencionar inspecionar permissões de log do Lambda Insights, pense nos escopos de recursos da política gerenciada, porque gravações de fluxo são limitadas ao grupo de logs dele.
- Se a questão mencionar que uma URL do Lambda com `NONE` retorna HTTP 403, pense em permissões da política de recurso, porque ignorar a autenticação não concede acesso público.
- Se a questão mencionar que uma nova URL do Lambda permite apenas `lambda:InvokeFunctionUrl`, pense na concessão adicional de `lambda:InvokeFunction`, porque URLs criadas a partir de outubro de 2025 exigem ambas as ações.
- Se a questão mencionar que uma função do Lambda não consegue criar um fluxo de logs, pense em `logs:CreateLogStream` no perfil de execução, porque essa permissão permite a criação de fluxos.
- Se a questão mencionar que o Lambda consegue executar, mas não consegue gravar em uma tabela, pense no perfil de execução, porque ele controla o acesso da função aos recursos da AWS.
- Se a questão mencionar que outra conta não consegue invocar o Lambda, pense nas permissões do chamador mais a política de recurso da função, porque o acesso entre contas precisa dos dois lados.
- Se a questão mencionar coletar logs de várias funções em um único grupo, pense em uma configuração de log personalizada compartilhada e permissões de perfil, porque os fluxos de logs preservam a identidade da função.
- Se a questão mencionar que a invocação funciona na função, mas falha no alias, pense em um ARN qualificado na política, porque um ARN não qualificado não corresponde a solicitações de alias.

### Para lembrar

- Novas URLs de função exigem ambas as ações de invocação a partir de outubro de 2025.
- Confiança do perfil: `lambda.amazonaws.com`.
- Acesso do código: perfil de execução. Acesso do chamador: política de recurso, sendo também necessárias permissões do chamador para invocação entre contas.
- Logs precisam de `logs:PutLogEvents`; alterar o nome do grupo de logs por si só não concede essa permissão.
- Notificações do S3 exigem que a política baseada em recurso da função permita que o S3 a invoque.
- Operação `Invoke` da API: ação `lambda:InvokeFunction`.

> **Pegadinha:** Dar ao perfil de execução permissão para gravar em um serviço não concede a esse serviço permissão para invocar a função.
