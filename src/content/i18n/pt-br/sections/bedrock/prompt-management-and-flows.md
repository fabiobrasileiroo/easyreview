---
source: 6b3ad7986bb5
title: Prompt Management e Flows
facts:
  prompt-management: O Prompt Management no Amazon Bedrock permite criar, editar e salvar prompts para reutilizar em fluxos de trabalho, com um modelo e parâmetros de inferência escolhidos.
  variables: Os prompts no Prompt Management podem incluir variáveis, para que um único prompt se adapte a diferentes entradas.
  variants: Você pode comparar variantes de um prompt para escolher a que gera as melhores saídas e salvar versões do prompt conforme itera.
  flows: O Amazon Bedrock Flows (anteriormente Prompt Flows) cria fluxos de trabalho de IA generativa visualmente, conectando prompts, modelos, bases de conhecimento, guardrails e serviços como o AWS Lambda.
  catalog: Um catálogo de prompts é um repositório central para armazenar, gerenciar e versionar os prompts usados por uma organização.
  prompt-tools: Um prompt salvo no Bedrock Prompt Management pode incluir uma configuração de ferramentas (tools), para modelos compatíveis, para que o modelo possa chamar uma ferramenta externa ou API ao gerar a resposta.
cards:
  bedrock-049:
    q: Uma equipe quer armazenar prompts reutilizáveis com marcadores de posição, testar variantes e manter versões. Qual recurso do Amazon Bedrock atende a isso?
    a: Amazon Bedrock Prompt Management, com variáveis, variantes e versões.
  bedrock-050:
    q: Como uma equipe pode gerenciar alterações em prompts com o Amazon Bedrock Prompt Management?
    a: Comparando variantes de prompt e salvando versões conforme a equipe os refina.
  bedrock-051:
    q: Por que versionar prompts em vez de editá-los no código da aplicação?
    a: As versões permitem que as equipes testem variantes, façam reversão e reutilizem prompts aprovados entre aplicações, como um catálogo de prompts.
  bedrock-052:
    q: No Amazon Bedrock Prompt Management, o que permite que um único prompt salvo atenda às solicitações de muitos clientes?
    a: Variáveis no prompt, preenchidas com os valores de cada solicitação.
  bedrock-054:
    q: Um prompt reutilizável no Bedrock Prompt Management precisa permitir que o modelo chame uma API externa. Do que o prompt precisa?
    a: Uma configuração de ferramentas (tools) no prompt salvo, para um modelo compatível com uso de ferramentas.
---
Prompts fazem parte do código de uma aplicação e merecem o mesmo cuidado: o Amazon Bedrock Prompt Management os armazena com variáveis, compara variantes e mantém versões, enquanto o Flows conecta prompts a fluxos de trabalho maiores.

### Como funciona

1. Crie um prompt com variáveis, como {{product}}, e escolha um modelo e parâmetros de inferência.
2. Teste variantes lado a lado e mantenha a melhor.
3. Salve uma versão para que as aplicações usem um prompt fixo e aprovado.
4. Chame-o na inferência ou adicione-o como um nó em um Flow.

### Dicas para a prova

- Se a questão mencionar reutilizar, versionar e gerenciar prompts centralmente, pense em Prompt Management.
- Se a questão mencionar fluxo de trabalho visual conectando prompts, bases de conhecimento e Lambda, pense em Bedrock Flows.

### Para lembrar

- Prompt Management: variáveis, variantes, versões.
- Flows era anteriormente chamado de Prompt Flows.

> **Pegadinha:** O Prompt Management não treina nem altera o modelo; ele gerencia os prompts enviados a ele.
