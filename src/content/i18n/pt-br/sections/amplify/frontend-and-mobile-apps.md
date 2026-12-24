---
source: dc74ef4d5574
title: Aplicações frontend e móveis
facts:
  cypress-tests: O Amplify Hosting pode executar testes ponta a ponta com Cypress na fase test de uma especificação de build amplify.yml.
  hosting: O AWS Amplify Hosting fornece um fluxo de trabalho baseado em Git para hospedar aplicações web serverless full-stack com implantação contínua.
  cdn: O Amplify implanta aplicações na rede de entrega de conteúdo (CDN) global da AWS.
  frameworks: O Amplify Hosting oferece suporte a frameworks SSR como Next.js e Nuxt, frameworks SPA como React, Angular e Vue.js, e geradores de sites estáticos como Hugo e Gatsby.
  ios-backend: O AWS Amplify oferece suporte à criação de uma aplicação iOS com um backend em nuvem serverless.
cards:
  amplify-005:
    q: Como o AWS Amplify Hosting pode executar testes ponta a ponta no navegador durante um build?
    a: Configure comandos do Cypress na fase test da especificação de build.
  amplify-001:
    q: Uma equipe de frontend quer implantar uma aplicação web React a partir do Git com implantação contínua e entrega global, sem gerenciar servidores. Qual serviço da AWS atende?
    a: AWS Amplify (Amplify Hosting).
  amplify-002:
    q: Qual serviço da AWS ajuda a criar e implantar aplicações web frontend e móveis?
    a: AWS Amplify.
  amplify-003:
    q: O AWS Amplify exige que a equipe configure seus próprios servidores web para hospedar uma aplicação?
    a: Não. O Amplify Hosting implanta a aplicação na CDN da AWS com um fluxo de trabalho baseado em Git.
  amplify-004:
    q: Qual conjunto de ferramentas da AWS pode ajudar um desenvolvedor a criar uma aplicação iOS com um backend em nuvem serverless?
    a: AWS Amplify.
---
O AWS Amplify é o conjunto de ferramentas da AWS para desenvolvedores web frontend e móveis. O Amplify Hosting implanta uma aplicação full-stack a partir de um repositório Git a cada push e a disponibiliza pela CDN global da AWS.

### Como funciona

1. Conecte um repositório Git.
2. O Amplify compila e implanta a cada commit (implantação contínua).
3. A aplicação é entregue pela CDN global da AWS.

O Amplify também oferece suporte a aplicações iOS com backends em nuvem serverless.

### Dicas para a prova

- Se a questão mencionar executar testes no navegador durante um build do Amplify Hosting, pense em Cypress na fase test, pois a especificação de build oferece suporte a isso.
- Se a questão mencionar criar e implantar aplicações web frontend ou móveis rapidamente, pense em AWS Amplify.

### Para lembrar

- Implantação contínua baseada em Git; CDN global; frameworks web comuns.

> **Pegadinha:** O Amplify serve para criar e hospedar frontends de aplicações; executar uma frota de servidores web por conta própria é função do Amazon EC2 ou do Elastic Beanstalk.
