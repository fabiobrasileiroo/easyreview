---
source: 5faded332a1b
title: Criando agentes com Strands
facts:
  what: O Strands Agents é um SDK de código aberto, lançado inicialmente pela AWS, para criar agentes de IA autônomos com uma abordagem orientada a modelos, na qual o foundation model é o núcleo do raciocínio do agente.
  features: O Strands Agents possui padrões multiagente integrados (Swarm, Graph e Workflow), suporte nativo a MCP, integração com Amazon Bedrock, AWS Lambda e AWS Step Functions, e suporte a modelos como Anthropic Claude e Amazon Nova.
  with-agentcore: Para tarefas que exigem raciocínio, ferramentas ou várias etapas, a AWS recomenda executar o agente no AgentCore e definir sua lógica com um framework como o Strands.
  multimodal: O Strands Agents pode processar vários tipos de entrada, incluindo texto, imagens e fala.
  langchain: O LangChain é um framework de código aberto que encadeia etapas, da consulta do usuário até a saída do modelo, e conecta modelos a dados externos.
cards:
  strands-agents-001:
    q: Um desenvolvedor quer um SDK de código aberto, originado na AWS, para escrever a lógica do agente em código, com ferramentas MCP e padrões multiagente. Qual opção se encaixa?
    a: O SDK do Strands Agents.
  strands-agents-002:
    q: Como o Strands Agents e o Amazon Bedrock AgentCore se complementam?
    a: O Strands define a lógica do agente em código; o AgentCore o executa e opera (runtime, memória, identidade, observabilidade).
  strands-agents-003:
    q: O Strands Agents é um serviço gerenciado da AWS para hospedar agentes?
    a: Não. É um SDK de código aberto para escrever agentes; a hospedagem vem de serviços como o AgentCore Runtime.
---
O Strands Agents é um framework de código para agentes: você fornece um modelo, um prompt e ferramentas, e o modelo conduz o ciclo de raciocínio e chamadas de ferramentas. Ele executa em qualquer lugar e, na AWS, combina-se com modelos do Bedrock e com o AgentCore.

### Como funciona

1. Defina um agente com um modelo (por exemplo, no Amazon Bedrock), um prompt de sistema e ferramentas.
2. O modelo decide quais ferramentas chamar e quando parar (ciclo orientado ao modelo).
3. Combine agentes com os padrões Swarm, Graph ou Workflow; conecte ferramentas via MCP.
4. Faça a implantação em um runtime como o AgentCore Runtime.

### Dicas para a prova

- Se a questão mencionar um SDK de código aberto da AWS para criar agentes em código, pense no Strands Agents.

### Para lembrar

- Design centrado no modelo; MCP nativo; padrões Swarm, Graph e Workflow.
- A entrada pode incluir texto, imagens e fala, se o modelo escolhido suportar.
- O LangChain é outro framework de código aberto: você define a cadeia de etapas, enquanto o Strands deixa o modelo conduzir.

> **Pegadinha:** O Strands é um framework, não um runtime. Execute-o no AgentCore, no Lambda ou em sua própria infraestrutura computacional.
