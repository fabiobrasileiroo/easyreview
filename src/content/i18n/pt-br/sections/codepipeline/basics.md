---
source: b31bdf8a4f05
title: Noções básicas do CodePipeline
facts:
  cloudformation-deploy: Uma ação de implantação do CloudFormation no CodePipeline pode criar uma pilha ou atualizar uma pilha existente.
  release: O AWS CodePipeline modela, visualiza e automatiza estágios de lançamento de software como um serviço de entrega contínua.
cards:
  codepipeline-057:
    q: O AWS CodePipeline pode criar ou atualizar uma pilha do AWS CloudFormation como parte de um lançamento automatizado?
    a: Sim. O CodePipeline oferece suporte a uma ação de implantação do CloudFormation para criar ou atualizar pilhas.
  codepipeline-056:
    q: Uma equipe quer que cada alteração de código flua automaticamente pelos estágios de build, teste e implantação. Qual serviço se encaixa?
    a: AWS CodePipeline.
---
O AWS CodePipeline automatiza um processo de lançamento como uma série de estágios.

### Como funciona

1. Defina estágios como origem, build, teste e implantação.
2. Uma alteração aciona o pipeline.
3. Cada estágio é executado em ordem.

### Dicas para a prova

- Se a questão mencionar que um lançamento precisa implantar infraestrutura, pense em uma ação de implantação do CloudFormation no CodePipeline, pois ela pode criar ou atualizar uma pilha.
- Se a questão mencionar automatizar o processo de lançamento (CI/CD), pense em CodePipeline.

### Para lembrar

- Serviço de entrega contínua.

> **Pegadinha:** O CodePipeline orquestra; o build em si é executado em um serviço como o CodeBuild.
