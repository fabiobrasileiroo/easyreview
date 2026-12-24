---
source: 927b8e9af1b3
title: Conceitos básicos do ECS
facts:
  orchestration: O Amazon ECS é um serviço totalmente gerenciado de orquestração de contêineres para implantar, gerenciar e escalar aplicações conteinerizadas.
  self-managed-ec2: Com capacidade EC2 autogerenciada para o Amazon ECS, o cliente seleciona, configura e mantém as instâncias subjacentes.
  fargate-compute: O AWS Fargate executa tarefas do ECS sem que os clientes precisem gerenciar instâncias EC2.
  fargate-ecs-eks: O AWS Fargate fornece computação serverless para contêineres com o Amazon ECS e o Amazon EKS.
  eks-kubernetes: O Amazon EKS executa cargas de trabalho Kubernetes.
  cluster-grouping: Um cluster do Amazon ECS agrupa logicamente tarefas e serviços; os contêineres são executados na capacidade associada a esse cluster.
  compute-options: O Amazon ECS oferece suporte a AWS Fargate, instâncias EC2 autogerenciadas e ECS Managed Instances; a AWS provisiona, aplica patches e escala os hosts EC2 para Managed Instances.
cards:
  ecs-076:
    q: Uma equipe empacota sua aplicação como contêineres Docker e deseja que a AWS os execute e escale com um orquestrador nativo da AWS. Qual serviço se encaixa?
    a: Amazon Elastic Container Service (Amazon ECS).
  ecs-080:
    q: Quem mantém as instâncias subjacentes do Amazon ECS em capacidade EC2 autogerenciada?
    a: O cliente seleciona, configura e mantém as instâncias EC2.
  ecs-095:
    q: Qual opção de computação da AWS executa contêineres com Amazon ECS ou Amazon EKS sem gerenciar instâncias EC2?
    a: AWS Fargate. O Amazon EKS executa cargas de trabalho Kubernetes.
---
O Amazon ECS executa e escala contêineres para você. Um cluster agrupa tarefas e serviços; sua capacidade de computação associada executa os contêineres.

### Como funciona

1. Escolha AWS Fargate, EC2 autogerenciado ou ECS Managed Instances. O Fargate elimina o gerenciamento de hosts EC2; com Managed Instances, a AWS provisiona, aplica patches e escala os hosts EC2.
2. Descreva os contêineres a serem executados.
3. O ECS posiciona e executa os contêineres na capacidade do cluster.
4. O ECS mantém o número desejado em execução e os escala.

### Dicas para a prova

- Se a questão mencionar executar contêineres do ECS ou EKS sem gerenciar instâncias EC2, pense no AWS Fargate, pois ele fornece computação serverless para ambos.
- Se a questão mencionar ECS em EC2 autogerenciado, pense em instâncias gerenciadas pelo cliente, pois o cliente mantém essa capacidade.
- Se a questão mencionar executar contêineres com um orquestrador gerenciado pela AWS, pense no ECS.

### Para lembrar

- Orquestração de contêineres totalmente gerenciada.
- Um cluster é um grupo lógico; sua capacidade associada executa os contêineres.
- As opções de computação incluem Fargate, EC2 autogerenciado e ECS Managed Instances.

> **Pegadinha:** O ECS é o orquestrador da AWS; cargas de trabalho Kubernetes usam o Amazon EKS.
