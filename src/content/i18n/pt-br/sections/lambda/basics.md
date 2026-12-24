---
source: a5de82bcd5d3
title: Conceitos básicos do Lambda
facts:
  serverless: O AWS Lambda executa código sem provisionar nem gerenciar servidores; a AWS cuida da capacidade, do escalonamento e da aplicação de patches.
  triggers: Uma função Lambda é executada em resposta a eventos ou chamadas de API provenientes de gatilhos como API Gateway, Amazon S3, Amazon SQS e EventBridge.
  serverless-2: O AWS Lambda executa código sem servidores para provisionar ou gerenciar; a AWS cuida da manutenção dos servidores, do provisionamento de capacidade e do escalonamento, e você paga apenas pelos recursos utilizados.
  triggers-2: Outros serviços da AWS, como Amazon S3 e Amazon DynamoDB, podem invocar funções Lambda por meio de eventos.
  edge: O Lambda@Edge executa funções Lambda em locais da AWS mais próximos dos visualizadores do CloudFront.
  edge-events: O Lambda@Edge executa funções para eventos do CloudFront sem exigir que os clientes gerenciem servidores.
  image-ecr: Uma função Lambda pode usar uma imagem de contêiner armazenada em um repositório do Amazon ECR na mesma Região.
  five-minute-task: Uma tarefa de cinco minutos cabe no tempo limite configurável da função Lambda; defina o tempo limite alto o suficiente para o trabalho esperado.
  configured-runtime: Uma função Lambda usa um runtime selecionado para sua linguagem, e o Lambda a invoca dentro de um ambiente de execução isolado.
  billing-dimensions: As AWS Lambda Event Functions são cobradas pelo número de solicitações e pelo tempo de execução do código.
cards:
  lambda-081:
    q: Como funciona a cobrança para os recursos de computação do AWS Lambda?
    a: Você paga apenas pelos recursos de computação usados quando o código é executado, sem servidores para provisionar ou gerenciar.
  lambda-071:
    q: Um pequeno trecho de código precisa ser executado toda vez que um arquivo chega a um bucket do S3, sem servidores para gerenciar. Qual serviço se encaixa?
    a: AWS Lambda, acionado pelo evento do S3.
  lambda-072:
    q: Quem aplica patches e escala os servidores que executam funções do AWS Lambda?
    a: A AWS. O Lambda é serverless; você fornece apenas o código.
  lambda-057:
    q: Uma empresa deseja executar código em resposta a novos uploads em um bucket do Amazon S3, sem gerenciar servidores. Qual serviço se encaixa?
    a: |-
      AWS Lambda, acionado por eventos do S3.
      A AWS gerencia os servidores, a capacidade e o escalonamento.
  lambda-058:
    q: Quem aplica patches e escala os servidores que executam funções do AWS Lambda?
    a: A AWS. O Lambda é serverless; você gerencia apenas o seu código.
  lambda-100:
    q: Uma função do AWS Lambda pode lidar com uma tarefa agendada prevista para terminar em cinco minutos?
    a: Sim. Defina o tempo limite da função para permitir o tempo de execução esperado e uma margem para variação.
  lambda-240:
    q: Quais duas métricas de uso determinam o preço das AWS Lambda Event Functions?
    a: O número de solicitações e a duração da execução do código.
---
O AWS Lambda executa seu código quando um evento ocorre, sem servidores para você gerenciar.

### Como funciona

1. Escreva uma função e escolha um gatilho.
2. Quando o evento ocorre, o Lambda executa a função.
3. O Lambda escala o número de execuções conforme os eventos.

O Lambda@Edge executa funções para eventos do CloudFront perto dos visualizadores, sem servidores para gerenciar. O Lambda também oferece suporte à implantação de funções a partir de uma imagem de contêiner do Amazon ECR.

Escolha um runtime para a linguagem da função. O Lambda executa a função em um ambiente de execução isolado.

### Dicas para a prova

- Se a questão mencionar que uma tarefa agendada dura cinco minutos, pense em Lambda com um tempo limite adequado, pois esse tempo de execução está dentro do limite configurável.
- Se a questão mencionar executar código em um evento sem gerenciar servidores, pense em Lambda.
- Se a questão mencionar executar código perto dos visualizadores do CloudFront, pense em Lambda@Edge, pois suas funções são executadas em locais próximos da AWS.

### Para lembrar

- O runtime selecionado fornece o ambiente da linguagem da função.
- Serverless: sem servidores para provisionar ou aplicar patches.
- Você paga pelo número de solicitações e pelo tempo de execução do seu código.

> **Pegadinha:** O Lambda é computação serverless para código orientado a eventos; servidores de longa duração controlados por você são o EC2.
