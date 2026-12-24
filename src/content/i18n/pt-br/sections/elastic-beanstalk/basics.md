---
source: ab2abcce6dd4
title: Conceitos básicos do Elastic Beanstalk
facts:
  paas: "O AWS Elastic Beanstalk implanta aplicações web: você faz o upload da aplicação e ele provisiona instâncias EC2 ou clusters EKS, balanceamento de carga, monitoramento de integridade e escalabilidade."
  application: Uma aplicação agrupa versões, ambientes e configurações de ambiente.
  environments: Uma aplicação pode ter ambientes independentes executando a mesma versão ou versões diferentes da aplicação.
  upload-code: Com o Elastic Beanstalk, você faz o upload de um pacote de código-fonte da aplicação e ele provisiona e executa os recursos da AWS, como instâncias EC2, um balanceador de carga e o Auto Scaling, enquanto você mantém o controle sobre eles.
  no-charge: O Elastic Beanstalk não tem custo adicional; você paga apenas pelos recursos da AWS que sua aplicação utiliza.
  basic-health: O relatório de integridade básico usa verificações de integridade do balanceador de carga (ou verificações de status do EC2 em um ambiente de instância única), verifica se o grupo do Auto Scaling tem pelo menos uma instância e não publica métricas no CloudWatch.
  go-platform: O Elastic Beanstalk oferece suporte à plataforma Go para implantar aplicações Go.
  dotnet-windows: O Elastic Beanstalk oferece suporte a aplicações web ASP.NET e .NET Core no Windows.
  runs-in-aws: "O Elastic Beanstalk executa aplicações em recursos que ele provisiona na sua conta da AWS: instâncias EC2 no modo Standard ou um cluster EKS no modo Cluster."
  codedeploy-on-prem: A plataforma de computação EC2/On-Premises do AWS CodeDeploy implanta aplicações em instâncias EC2, servidores locais ou ambos.
cards:
  elastic-beanstalk-063:
    q: Desenvolvedores querem fazer o upload do código da aplicação e deixar que a AWS crie os servidores, o balanceador de carga e a escalabilidade para eles. Qual serviço se encaixa?
    a: AWS Elastic Beanstalk.
  elastic-beanstalk-034:
    q: Uma equipe do Elastic Beanstalk precisa de implantações isoladas de teste e produção de uma única aplicação. Como ela deve organizá-las?
    a: Criar ambientes separados na mesma aplicação. Eles podem executar diferentes versões da aplicação de forma independente.
  elastic-beanstalk-060:
    q: Um desenvolvedor quer fazer o upload de uma aplicação web e deixar que a AWS provisione os servidores, o balanceamento de carga e a escalabilidade, sem taxa de serviço extra. Qual serviço se encaixa?
    a: |-
      AWS Elastic Beanstalk.
      Ele não tem custo adicional; você paga pelas instâncias EC2 e pelos demais recursos que ele cria.
  elastic-beanstalk-061:
    q: O AWS Elastic Beanstalk remove o controle do cliente sobre os recursos da AWS que ele cria?
    a: Não. O Elastic Beanstalk provisiona e executa recursos como instâncias EC2 e balanceadores de carga, enquanto você mantém o controle sobre eles.
  elastic-beanstalk-078:
    q: Uma equipe quer um serviço da AWS para enviar lançamentos para servidores que já rodam em seu próprio data center. O Elastic Beanstalk ou o CodeDeploy se encaixa?
    a: |-
      CodeDeploy. Sua plataforma EC2/On-Premises implanta em servidores locais.
      O Elastic Beanstalk cria suas próprias instâncias EC2 ou cluster EKS na sua conta da AWS.
---
O AWS Elastic Beanstalk recebe sua aplicação e cria o ambiente que a executa.

### Como funciona

1. Faça o upload da aplicação.
2. O Elastic Beanstalk provisiona computação, balanceamento de carga e monitoramento.
3. Ele escala o ambiente conforme a carga muda.

### Dicas para a prova

- Se a questão mencionar implantar uma aplicação web ASP.NET ou .NET Core no Windows, pense em Elastic Beanstalk, pois ele oferece suporte a essas aplicações no Windows.
- Se a questão mencionar implantar uma aplicação Go com Elastic Beanstalk, pense na plataforma Go, pois o Beanstalk oferece suporte a aplicações Go nela.
- Se a questão mencionar implantar uma aplicação sem configurar a infraestrutura por conta própria, pense em Elastic Beanstalk.
- Se a questão mencionar implantar em servidores locais existentes, pense em CodeDeploy, pois o Elastic Beanstalk executa aplicações em recursos que ele cria na sua conta da AWS.

### Para lembrar

- Gerencia provisionamento, balanceamento de carga, integridade e escalabilidade.
- Computação do Elastic Beanstalk: EC2 no modo Standard, EKS no modo Cluster.

> **Pegadinha:** Você ainda é o proprietário e pode ver os recursos que o Elastic Beanstalk cria; ele não é serverless.
