---
source: cef819db40b4
title: Conceitos básicos do Fargate
facts:
  serverless-containers: O AWS Fargate executa contêineres sem provisionar, configurar ou escalar clusters de instâncias EC2; você define a CPU e a memória por tarefa.
  eks-containers: O AWS Fargate também executa pods Kubernetes do Amazon EKS sem exigir que os clientes administrem as máquinas virtuais que hospedam esses contêineres.
cards:
  fargate-017:
    q: Uma equipe quer executar contêineres no ECS sem gerenciar nenhuma instância EC2. O que ela deve usar?
    a: AWS Fargate.
  fargate-003:
    q: Quais recursos uma equipe escolhe para uma tarefa do AWS Fargate?
    a: Define a CPU e a memória por tarefa.
  fargate-020:
    q: O AWS Fargate pode executar contêineres gerenciados pelo Amazon EKS além do Amazon ECS?
    a: Sim. O Fargate fornece computação para contêineres do ECS e pods do EKS sem que o cliente administre os hosts.
---
O AWS Fargate é um serviço de computação serverless para contêineres: você executa tarefas sem gerenciar servidores.

### Como funciona

1. Empacote a aplicação em um contêiner.
2. Defina a CPU e a memória da tarefa.
3. O Fargate executa a tarefa sem servidores para você gerenciar.

### Dicas para a prova

- Se a questão mencionar executar contêineres do ECS ou pods do EKS sem gerenciar hosts, pense no AWS Fargate, porque ele fornece a computação dos contêineres.
- Se a questão mencionar contêineres sem gerenciar servidores, pense no Fargate.

### Para lembrar

- Você escolhe a CPU e a memória por tarefa.

> **Pegadinha:** O Fargate não é um orquestrador separado; ele é a forma serverless de executar cargas de trabalho do ECS (ou do EKS).
