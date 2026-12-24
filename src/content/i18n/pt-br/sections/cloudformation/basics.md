---
source: b06ec7453cbb
title: Conceitos básicos do CloudFormation
facts:
  templates: O CloudFormation modela e configura recursos da AWS a partir de um modelo que os descreve, além de provisioná-los e configurá-los para você.
  cdk-framework: O AWS CDK é um framework de desenvolvimento de software para definir infraestrutura em nuvem em código.
  resource-provider-pricing: O CloudFormation não tem cobrança adicional para provedores de recursos nos namespaces AWS e Alexa.
  resource-pricing: Recursos da AWS criados pelo CloudFormation incorrem em suas cobranças habituais.
cards:
  cloudformation-157:
    q: Uma equipe deseja criar o mesmo conjunto de recursos da AWS de forma repetível em várias Regiões a partir de um modelo. Qual serviço se encaixa?
    a: AWS CloudFormation.
  cloudformation-160:
    q: Uma equipe usa o AWS CDK para definir infraestrutura em código. Qual serviço da AWS a provisiona?
    a: O AWS CloudFormation provisiona os recursos definidos pelo AWS CDK.
  cloudformation-161:
    q: O AWS CloudFormation remove as cobranças normais das instâncias do EC2 que ele cria?
    a: Não. Os recursos incorrem em suas cobranças habituais. O CloudFormation não tem cobrança adicional para provedores de recursos do namespace AWS.
---
O AWS CloudFormation cria e atualiza recursos da AWS a partir de modelos, o que constitui infraestrutura como código.

### Como funciona

1. Escreva um modelo descrevendo os recursos.
2. O CloudFormation os cria como uma pilha (stack).
3. Atualize o modelo para alterar a pilha.

### Dicas para a prova

- Se a questão mencionar definir infraestrutura usando um framework de desenvolvimento de software, pense em AWS CDK, porque ele define infraestrutura em código.
- Se a questão mencionar que o CloudFormation criou instâncias do EC2, pense em cobranças normais do EC2, porque os recursos são cobrados como de costume.
- Se a questão mencionar infraestrutura como código ou ambientes repetíveis a partir de modelos, pense em CloudFormation.

### Para lembrar

- Modelos criam pilhas de recursos.

> **Pegadinha:** O CloudFormation provisiona infraestrutura; o Elastic Beanstalk implanta aplicações na infraestrutura que ele cria.
