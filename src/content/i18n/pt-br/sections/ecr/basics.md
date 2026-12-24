---
source: db433ad8d1ee
title: Conceitos básicos do ECR
facts:
  registry: O Amazon ECR é um registro gerenciado de imagens de contêiner da AWS com repositórios privados controlados pelo IAM e também repositórios públicos.
cards:
  ecr-026:
    q: Onde uma equipe pode armazenar suas imagens Docker privadas na AWS para que o ECS e o EKS façam pull?
    a: Amazon Elastic Container Registry (Amazon ECR).
---
O Amazon ECR armazena imagens de contêiner para que serviços como ECS e EKS possam fazer pull delas.

### Como funciona

1. Faça push de uma imagem para um repositório do ECR.
2. O IAM controla quem pode fazer push e pull.
3. Os serviços de contêiner fazem pull da imagem para executá-la.

### Dicas para a prova

- Se a questão mencionar armazenar imagens de contêiner, pense no ECR.

### Para lembrar

- Repositórios privados e públicos.

> **Pegadinha:** O ECR armazena imagens; ECS, EKS e Fargate as executam.
