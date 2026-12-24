---
source: b8f39a1da305
title: Formas de acessar a AWS
facts:
  console: O AWS Management Console é uma aplicação baseada na web que fornece acesso centralizado a todos os consoles individuais de serviços da AWS, com busca, notificações, AWS CloudShell e informações de conta e faturamento.
  access-keys: Chaves de acesso assinam solicitações programáticas feitas com a AWS CLI ou a AWS API, diretamente ou por meio de um AWS SDK.
  iac: Com o AWS CloudFormation, você descreve os recursos da AWS desejados em um template, e o CloudFormation os provisiona e configura, gerenciando as dependências entre eles.
  repeatable: Um template do CloudFormation pode ser reutilizado para criar os mesmos recursos de forma consistente e repetível, por exemplo, em várias Regiões.
  multi-session: Após ativar o suporte a múltiplas sessões, um navegador pode permanecer conectado a até cinco identidades simultaneamente no AWS Management Console, combinando conta root, perfis do IAM e perfis federados da mesma conta ou de contas diferentes.
cards:
  management-console-004:
    q: Uma empresa precisa criar o mesmo ambiente em três Regiões, de forma idêntica, repetidas vezes. Qual abordagem se aplica?
    a: Infraestrutura como código com um template do AWS CloudFormation, reutilizado em cada Região.
  management-console-006:
    q: Clicar manualmente pelo AWS Management Console é uma boa forma de criar ambientes que precisam ser repetidos exatamente iguais?
    a: Não. Etapas manuais não são repetíveis; use infraestrutura como código, como o CloudFormation, para processos repetíveis.
  management-console-007:
    q: O que é o AWS Management Console e o que você pode acessar a partir dele?
    a: Uma aplicação baseada na web que oferece acesso centralizado a todos os consoles de serviços da AWS, além de busca, notificações, AWS CloudShell e informações de conta e faturamento.
---
Templates do AWS CloudFormation ajudam a criar recursos de forma consistente entre Regiões. O AWS Management Console também oferece suporte ao login em múltiplas identidades em um mesmo navegador. CloudFormation | Suporte a múltiplas sessões

### Como funciona

1. Descreva os recursos desejados em um template do CloudFormation. O CloudFormation os provisiona e configura, gerenciando suas dependências.
2. Reutilize o template para criar os mesmos recursos de forma consistente em várias Regiões.
3. Ative o suporte a múltiplas sessões para fazer login em múltiplas identidades do console no mesmo navegador.

### Dicas para a prova

- Se a questão mencionar que o mesmo ambiente deve ser criado repetidamente em várias Regiões, pense em CloudFormation, pois seu template pode ser reutilizado.
- Se a questão mencionar que múltiplas contas precisam ficar abertas em um navegador, pense em suporte a múltiplas sessões, pois permite identidades simultâneas no console.

### Para lembrar

- Um template do CloudFormation pode ser reutilizado para criar recursos de forma consistente entre Regiões.
- Após ativar o recurso, um navegador pode manter até cinco identidades de console da mesma conta ou de contas diferentes.

> **Pegadinha:** Clicar pelo console é um processo manual. Use um template do CloudFormation quando os recursos precisarem ser criados de forma consistente e repetida.
