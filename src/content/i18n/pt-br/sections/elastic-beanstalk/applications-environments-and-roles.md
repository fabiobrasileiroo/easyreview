---
source: 9a5dce77171c
title: Aplicações, ambientes e funções
facts:
  version: Uma versão de aplicação identifica um código implantável armazenado como um objeto do S3.
  standard-platform: O Beanstalk Standard executa aplicações no EC2.
  platform-definition: Uma plataforma combina sistema operacional, runtime, servidores e componentes do Beanstalk.
  source-bundle: Um pacote de origem consiste em um único arquivo ZIP ou WAR.
  bundle-size: Um pacote de origem não pode exceder 500 MB.
  bundle-root: Um pacote de origem não deve incluir um diretório pai.
  service-role: O perfil de serviço permite que o Beanstalk gerencie e monitore os recursos do ambiente.
  instance-profile: Um perfil de instância passa um perfil do IAM às instâncias EC2 para que suas aplicações acessem os recursos permitidos da AWS.
  tier-policies: AWSElasticBeanstalkWebTier e AWSElasticBeanstalkWorkerTier fornecem permissões para instâncias web e worker, respectivamente.
  custom-health: Um perfil de instância personalizado precisa de elasticbeanstalk:PutInstanceStatistics quando a autorização de integridade aprimorada está habilitada; a falta da permissão pode gerar No Data.
  single-instance: Um ambiente de instância única em execução possui uma instância EC2 com um Elastic IP e nenhum balanceador de carga; pausá-lo reduz a contagem de instâncias para zero.
  single-asg: Um ambiente de instância única em execução tem capacidade mínima, máxima e desejada do Auto Scaling definida como 1; definir o mínimo e o máximo como 0 pausa o ambiente.
  scalable: Um ambiente com balanceamento de carga distribui requisições entre instâncias EC2.
  multi-az: Um ambiente escalável pode executar instâncias em várias Zonas de Disponibilidade.
  asg-replacement: Enquanto um ambiente está em execução, o Auto Scaling substitui instâncias encerradas, inclusive em ambientes de instância única.
  shared-alb: Vários ambientes podem usar um Application Load Balancer compartilhado existente.
  shared-creation: Escolha um balanceador de carga compartilhado ou dedicado durante a criação do ambiente; essa escolha não pode ser alterada depois.
  https-listener: Para terminação HTTPS em um Application Load Balancer, configure um listener HTTPS, normalmente na porta 443, e atribua um certificado, de preferência do ACM.
  backend-access: O grupo de segurança da instância deve permitir o tráfego do balanceador de carga na porta da aplicação; uma porta de backend não padrão exige uma regra de entrada apropriada.
  dockerfile: Um Dockerfile cria uma imagem localmente na plataforma Standard Docker sem Compose.
  dockerrun: O Dockerrun.aws.json v1 seleciona uma imagem de um repositório hospedado na plataforma Standard Docker sem Compose.
  docker-precedence: Se ambos os arquivos forem fornecidos, o Dockerfile determina a imagem.
  docker-root: Dockerfile e Dockerrun.aws.json devem ficar na raiz do pacote de origem.
  elastic-ip: Um endereço Elastic IP é um endereço IPv4 público estático.
  security-group: Um grupo de segurança controla o tráfego de entrada e saída permitido dos recursos.
  docker-platform: As plataformas Docker do Elastic Beanstalk executam aplicações em qualquer linguagem ou runtime empacotadas como uma imagem de contêiner.
  custom-platforms-retired: "Plataformas personalizadas do Elastic Beanstalk foram descontinuadas: em 18 de julho de 2022, todos os branches de plataforma Amazon Linux AMI, incluindo plataformas personalizadas, foram descontinuados."
  logs-s3: O Elastic Beanstalk envia logs tail e bundle solicitados das instâncias para o Amazon S3.
  logs-cloudwatch: O Elastic Beanstalk pode transmitir logs de instância continuamente para o Amazon CloudWatch Logs.
  file-format: Os arquivos de configuração .ebextensions usam YAML ou JSON e têm extensão .config.
  file-location: A AWS recomenda um único diretório .ebextensions na raiz do pacote de origem.
  file-order: Os arquivos de configuração são executados em ordem alfabética.
  unique-keys: Use cada chave de nível superior apenas uma vez por arquivo; chaves duplicadas podem fazer uma seção ser descartada.
  https-listener-config: O console do Elastic Beanstalk ou um arquivo de configuração pode definir um listener HTTPS do balanceador de carga e seu certificado.
  https-backend: A criptografia de ponta a ponta exige encaminhamento HTTPS para instâncias configuradas para terminar HTTPS.
  alb-redirect: Um Application Load Balancer pode redirecionar requisições HTTP para HTTPS sem configuração de redirecionamento na instância.
  lifecycle-source: Por padrão, a exclusão por ciclo de vida mantém o pacote de origem no S3; a política também pode excluí-lo.
  ecs-cluster: Na plataforma Docker baseada em ECS, o Elastic Beanstalk cria o cluster ECS e gerencia suas tasks.
  environment-stack: O Elastic Beanstalk usa uma stack do CloudFormation para iniciar recursos do ambiente e aplicar alterações de configuração.
  environment-monitoring: O Elastic Beanstalk usa o Amazon CloudWatch para monitorar recursos do ambiente, e alarmes do CloudWatch podem observar essas métricas.
  eb-resources-elasticache: Uma entrada Resources no .ebextensions do Elastic Beanstalk pode definir um cluster do ElastiCache para o ambiente.
  eb-terminate-resources: Encerrar um ambiente do Elastic Beanstalk remove seus recursos gerenciados, sujeito às políticas de exclusão aplicáveis.
  eb-in-place-deployment: O Elastic Beanstalk pode implantar versões de aplicação em instâncias existentes do ambiente.
cards:
  elastic-beanstalk-069:
    q: Como o Elastic Beanstalk pode criptografar o tráfego entre um balanceador de carga e suas instâncias?
    a: Encaminhe via HTTPS e configure as instâncias para terminar HTTPS.
  elastic-beanstalk-074:
    q: Como um Application Load Balancer do Elastic Beanstalk pode redirecionar requisições HTTP recebidas para HTTPS?
    a: Configure um redirecionamento no balanceador de carga. Regras de redirecionamento nas instâncias são desnecessárias.
  elastic-beanstalk-075:
    q: Como uma equipe pode configurar um listener seguro e um certificado para um balanceador de carga do Elastic Beanstalk?
    a: Use o console do Elastic Beanstalk ou um arquivo de configuração.
  elastic-beanstalk-076:
    q: O que acontece com os pacotes de origem do Elastic Beanstalk quando uma política de ciclo de vida de versão remove versões?
    a: Os pacotes permanecem no S3 por padrão. A política pode ser configurada para excluí-los.
  elastic-beanstalk-031:
    q: Quais funções distinguem as permissões do serviço Elastic Beanstalk das permissões das instâncias da aplicação?
    a: O perfil de serviço permite que o Beanstalk gerencie e monitore recursos. O perfil de instância do EC2 fornece o perfil usado pelas instâncias da aplicação.
  elastic-beanstalk-035:
    q: O que uma versão de aplicação do Elastic Beanstalk identifica?
    a: Um rótulo para código implantável armazenado como um objeto do S3.
  elastic-beanstalk-036:
    q: Um ambiente de instância única do Elastic Beanstalk usa Auto Scaling ou balanceador de carga?
    a: Ele usa um grupo do Auto Scaling com uma instância enquanto está em execução, um Elastic IP e nenhum balanceador de carga. O grupo substitui instâncias encerradas durante a execução; defina o mínimo e o máximo como 0 para pausar o ambiente.
  elastic-beanstalk-037:
    q: Uma aplicação do Elastic Beanstalk precisa distribuir requisições entre instâncias em várias Zonas de Disponibilidade. Qual ambiente se encaixa?
    a: Um ambiente com balanceamento de carga. Ele distribui requisições entre instâncias EC2 e pode executá-las em várias Zonas de Disponibilidade.
  elastic-beanstalk-038:
    q: Uma aplicação do Elastic Beanstalk precisa de HTTPS em seu ALB e de tráfego encaminhado para uma porta de backend personalizada. O que deve ser configurado?
    a: Atribua um certificado a um listener HTTPS e permita o tráfego do balanceador de carga para a porta da aplicação no grupo de segurança da instância.
  elastic-beanstalk-039:
    q: Uma equipe deseja implantar uma aplicação em contêiner com o AWS Elastic Beanstalk. Qual plataforma atende a esse caso de uso?
    a: Uma plataforma Docker do Elastic Beanstalk. Ela executa aplicações empacotadas como imagens de contêiner.
  elastic-beanstalk-040:
    q: Uma aplicação em instâncias EC2 do Elastic Beanstalk precisa acessar recursos permitidos da AWS. Como a equipe deve conceder esse acesso?
    a: Use um perfil de instância para passar um perfil do IAM às instâncias. A aplicação pode usar essa função para acessar os recursos permitidos.
  elastic-beanstalk-062:
    q: Uma equipe precisa executar uma aplicação no Elastic Beanstalk em uma linguagem para a qual o Beanstalk não tem plataforma gerenciada. O que deve usar?
    a: Uma plataforma Docker com a aplicação empacotada como imagem de contêiner. As plataformas personalizadas foram descontinuadas em 18 de julho de 2022.
  elastic-beanstalk-064:
    q: Onde uma equipe pode recuperar ou transmitir continuamente os logs das instâncias do Elastic Beanstalk?
    a: Recupere logs tail ou bundle solicitados no Amazon S3 ou transmita os logs para o Amazon CloudWatch Logs.
  elastic-beanstalk-023:
    q: Quais regras de formato, nomenclatura e ordenação se aplicam aos arquivos de configuração .ebextensions do Elastic Beanstalk?
    a: Use arquivos YAML ou JSON terminados em .config, de preferência em um diretório .ebextensions na raiz. Os arquivos são executados em ordem alfabética. Use cada chave de nível superior apenas uma vez.
diagrams:
  beanstalk-https-request:
    title: Terminação HTTPS e acesso ao backend
    nodes:
      client:
        label: Cliente
      alb:
        sub: HTTPS e certificado
      ec2:
        label: Aplicação
        sub: porta de backend permitida
    edges:
      client>alb: HTTPS
      alb>ec2: requisição de backend
    steps:
      - O listener HTTPS do ALB aceita conexões usando o certificado atribuído.
      - O grupo de segurança da instância permite tráfego do balanceador de carga para a porta da aplicação.
---
O Elastic Beanstalk Standard implanta código de aplicação em ambientes EC2 gerenciados. Uma aplicação agrupa versões e ambientes relacionados; cada ambiente é uma implantação em execução configurada de forma independente. Uma plataforma é o sistema operacional, o runtime da linguagem e o software de servidor usados para executar esse código.

### Como funciona

1. Crie uma aplicação e faça upload de uma versão. Uma versão é um rótulo que aponta para o código no S3. Empacote um único ZIP ou WAR de no máximo 500 MB com os arquivos da aplicação na raiz, sem um diretório pai.
2. Crie um ambiente para essa versão e plataforma.
3. Forneça o perfil de serviço para as ações de gerenciamento do Beanstalk e um perfil de instância do EC2, o wrapper que entrega um perfil do IAM às instâncias da aplicação. Os perfis do IAM concedem permissão para chamar APIs da AWS. As políticas web e worker são `AWSElasticBeanstalkWebTier` e `AWSElasticBeanstalkWorkerTier`.
4. Escolha a capacidade e o ponto de entrada das requisições. Enquanto o ambiente estiver em execução, o Auto Scaling mantém a contagem de instâncias e substitui instâncias encerradas. Um balanceador de carga distribui as requisições recebidas entre as instâncias.
5. Para terminação HTTPS, em que o balanceador de carga descriptografa requisições de clientes, anexe um certificado a um listener HTTPS do ALB, normalmente na porta 443. O ACM fornece certificados. Libere a porta da aplicação de backend a partir do balanceador de carga no grupo de segurança da instância, onde ficam as regras que controlam o tráfego permitido.

| Opção de ambiente | Caminho da requisição | Comportamento da capacidade |
|---|---|---|
| Instância única | Elastic IP, um endereço IP público fixo, direto para o EC2 | Capacidades mínima, máxima e desejada do Auto Scaling iguais a 1 durante a execução; defina mínima e máxima como 0 para pausar; sem balanceador de carga |
| Com balanceamento | Balanceador de carga ao EC2 | Auto Scaling ajusta capacidade; pode abranger Zonas de Disponibilidade |
| ALB compartilhado | Application Load Balancer existente para os ambientes | Escolha compartilhado na criação; não pode mudar para dedicado ou vice-versa depois |

Para a plataforma Standard Docker sem Compose, use um `Dockerfile` para criar uma imagem localmente ou `Dockerrun.aws.json v1` para identificar uma imagem em um repositório hospedado. Uma imagem é o software empacotado do contêiner. Se ambos os arquivos forem fornecidos, coloque ambos na raiz do pacote; o Dockerfile determina a imagem.

Para vários contêineres, use Docker Compose ou a plataforma Docker baseada em ECS. Essa plataforma usa `Dockerrun.aws.json v2`; o Elastic Beanstalk cria o cluster ECS e gerencia suas tasks.

### Dicas para a prova

- Se a questão mencionar definir um cluster ElastiCache em um pacote de origem do Elastic Beanstalk, pense em .ebextensions Resources, pois ele adiciona o cluster ao ambiente.
- Se a questão mencionar implantar uma nova versão da aplicação, pense em manter os recursos existentes do ambiente, pois uma implantação pode atualizar as instâncias existentes.
- Se a questão mencionar criptografar a conexão do balanceador de carga com as instâncias, pense em encaminhamento HTTPS e terminação TLS nas instâncias, pois a conexão de backend também precisa de criptografia.
- Se a questão mencionar que a criação de versão falha ao atingir a cota, pense em exclusão manual, pois a política de ciclo de vida é executada após uma criação bem-sucedida.
- Se a questão mencionar implantar vários contêineres, pense em Docker Compose ou na plataforma Docker baseada em ECS, pois ambos suportam múltiplos contêineres.
- Se a questão mencionar redirecionar HTTP no balanceador de carga, pense em um redirecionamento no Application Load Balancer, pois as instâncias não precisam de regras de redirecionamento.
- Se a questão mencionar definir opções de criação de ambiente no pacote, pense em `env.yaml`, pois ele pode definir o nome, a stack de solução e os links.
- Se a questão mencionar implantar código da aplicação, pense em `eb deploy`, pois `update-application` altera propriedades da aplicação.
- Se a questão mencionar recuperar ou transmitir continuamente logs de instâncias do Elastic Beanstalk, pense no S3 para logs solicitados ou no CloudWatch Logs para streaming contínuo, pois o Beanstalk oferece suporte a ambos os caminhos.
- Se a questão mencionar que um arquivo enviado tem um diretório pai extra, pense em corrigir a raiz do pacote, pois o Beanstalk espera os arquivos da aplicação nela.
- Se a questão mencionar que um ambiente de instância única em execução perdeu sua instância, pense na substituição pelo Auto Scaling, pois o modo de instância única ainda usa um grupo do Auto Scaling.
- Se a questão mencionar balanceador de carga compartilhado entre ambientes, pense em escolher um ALB compartilhado na criação do ambiente, pois essa escolha não pode ser alterada depois.
- Se a questão mencionar que HTTPS funciona no ALB, mas uma porta de backend personalizada está bloqueada, pense na regra de entrada do grupo de segurança da instância, pois o balanceador de carga precisa alcançar a porta da aplicação.

### Para lembrar

- As configurações de ciclo de vida de versão podem remover versões elegíveis por idade ou quantidade. O pacote de origem no S3 permanece por padrão.
- O Elastic Beanstalk usa o CloudFormation para recursos do ambiente e o CloudWatch para monitoramento e alarmes.
- Pacote de origem: ZIP ou WAR, no máximo 500 MB, sem diretório pai.
- Instância única: Elastic IP, sem balanceador de carga, capacidade 1 enquanto ativo; mínimo e máximo 0 para pausar.
- Perfil de serviço: ações do Beanstalk. Perfil de instância: ações das instâncias da aplicação.
- Com a autorização de integridade aprimorada habilitada, perfis personalizados precisam de `elasticbeanstalk:PutInstanceStatistics` para enviar dados de integridade.

> **Pegadinha:** Um ambiente de instância única ainda usa o Auto Scaling. Enquanto está em execução, mantém uma instância sem adicionar outras para aumentos de tráfego; pausá-lo permite zero instâncias.
