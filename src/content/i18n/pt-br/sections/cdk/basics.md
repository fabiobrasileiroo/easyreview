---
source: 6cc9eb2692f8
title: Noções básicas do CDK
facts:
  init-template: O comando cdk init pode criar uma aplicação CDK a partir de um modelo de projeto.
  synth-on-deploy: A CDK CLI sintetiza uma aplicação antes da implantação ao implantar a partir da aplicação.
  build-before-synth: Uma aplicação CDK pode ser compilada antes da síntese para detectar erros de sintaxe e de tipo.
  iac-code: O AWS Cloud Development Kit (AWS CDK) é um framework de código aberto para definir infraestrutura em nuvem em código de linguagem de programação e provisioná-la por meio do AWS CloudFormation.
cards:
  cdk-046:
    q: Desenvolvedores querem definir a infraestrutura da AWS em TypeScript ou Python em vez de escrever templates manualmente. Qual ferramenta se encaixa?
    a: O AWS CDK, que transforma esse código em implantações do CloudFormation.
---
O AWS CDK permite que desenvolvedores descrevam a infraestrutura em uma linguagem de programação e a implantem com o CloudFormation.

### Como funciona

1. Escreva a infraestrutura em uma linguagem compatível.
2. O CDK sintetiza um template do CloudFormation.
3. O CloudFormation provisiona os recursos.

### Dicas para a prova

- Se a questão mencionar iniciar um projeto CDK a partir de um modelo, pense em `cdk init`, pois ele cria o projeto da aplicação.
- Se a questão mencionar implantar uma aplicação CDK sem um comando de síntese separado, pense em `cdk deploy`, pois ele sintetiza a aplicação antes da implantação. Compile a aplicação antes quando necessário.
- Se a questão mencionar infraestrutura como código em uma linguagem de programação, pense no AWS CDK.

### Para lembrar

- Implanta por meio do CloudFormation.

> **Pegadinha:** O CDK não substitui o CloudFormation; ele gera templates do CloudFormation.
