---
source: f9b8acff2903
title: Modelos de base por meio de uma única API
facts:
  what: O Amazon Bedrock é um serviço totalmente gerenciado que fornece acesso seguro e de nível empresarial a modelos de base das principais empresas de IA para criar e escalar aplicações de IA generativa.
  serverless: O Amazon Bedrock é serverless e oferece modelos da Amazon (Amazon Nova) e de outros provedores por meio de uma única API; com a inferência sob demanda, você paga pelo que usa e não paga nada enquanto a aplicação está ociosa.
  switch: Como o Amazon Bedrock oferece acesso por API independente de modelo, você pode avaliar, alternar e atualizar modelos com alterações mínimas de código.
  converse: A Converse API fornece uma interface consistente para aplicações conversacionais entre diferentes modelos, e o tool use (chamada de função) permite que um modelo chame ferramentas definidas por você, como APIs ou bancos de dados.
  marketplace: O Amazon Bedrock Marketplace oferece mais de 100 modelos especializados adicionais, que são executados em endpoints do SageMaker AI com instâncias à sua escolha, diferentemente dos modelos serverless do catálogo.
  playground: O Amazon Bedrock playground é uma interface no console para testar modelos, configurações e parâmetros de inferência nos seus prompts.
  not-shared: O Amazon Bedrock não compartilha suas entradas nem as saídas dos modelos com os provedores de modelos.
  private-copy: Quando você personaliza um modelo de base no Amazon Bedrock, o processo é feito em uma cópia privada do modelo; seus dados não são compartilhados com os provedores de modelos nem usados para aprimorar os modelos de base.
  stable-diffusion: O Bedrock oferece modelos de imagem da Stability AI, como o Stable Diffusion 3.5 Large, um modelo de 8 bilhões de parâmetros para geração de texto para imagem e imagem para imagem.
  partyrock: O PartyRock, um Amazon Bedrock Playground, permite que qualquer pessoa crie, compartilhe e remixe aplicações de IA generativa sem escrever código.
  partyrock-free: O PartyRock não exige conta da AWS nem cartão de crédito e, desde 2025, todo usuário recebe uma cota diária gratuita recorrente de uso.
cards:
  bedrock-001:
    q: Uma empresa quer testar modelos de vários provedores para um chatbot e alternar entre eles sem gerenciar servidores. Qual serviço da AWS é adequado?
    a: Amazon Bedrock, que oferece modelos de base de vários provedores por meio de uma única API serverless.
  bedrock-002:
    q: O Amazon Bedrock usa os prompts ou os dados de fine-tuning de um cliente para aprimorar os modelos de base originais?
    a: Não. Entradas e saídas não são compartilhadas com os provedores de modelos, e o fine-tuning é executado em uma cópia privada do modelo.
  bedrock-003:
    q: Qual API do Amazon Bedrock oferece um formato de requisição consistente para chat entre diferentes modelos?
    a: A Converse API.
  bedrock-004:
    q: Como um LLM no Amazon Bedrock consulta dados em tempo real, como o status de um pedido em um banco de dados, enquanto responde?
    a: Por meio de tool use (chamada de função). Você define as ferramentas, e o modelo solicita chamá-las para montar sua resposta.
  bedrock-005:
    q: Onde um desenvolvedor pode testar diferentes modelos e parâmetros de inferência do Amazon Bedrock no console, sem escrever código?
    a: No Amazon Bedrock playground.
  bedrock-006:
    q: Como o Amazon Bedrock ajuda uma equipe a escolher um modelo de base para uma aplicação de IA generativa?
    a: Ele fornece acesso a modelos da Amazon e de outros provedores, permitindo que as equipes avaliem e alternem entre modelos.
  bedrock-055:
    q: Uma aplicação precisa criar ilustrações a partir de textos de contos curtos usando um modelo no Amazon Bedrock. Qual tipo de modelo é adequado?
    a: Um modelo de texto para imagem, como o Stability AI Stable Diffusion 3.5 Large (ou o Amazon Nova Canvas).
  bedrock-062:
    q: Um professor quer que os alunos experimentem criar aplicações de IA generativa sem código, sem contas da AWS e sem cartões de crédito. O que é adequado?
    a: PartyRock, um Amazon Bedrock Playground. Ele não exige conta da AWS e oferece uma cota diária gratuita de uso.
---
O Amazon Bedrock é a forma gerenciada de usar modelos de base na AWS: uma única API, vários provedores de modelos, sem servidores. Seus dados continuam sendo seus: os provedores não veem seus prompts e saídas, e a personalização funciona em uma cópia privada do modelo.

### Como funciona

1. Escolha um modelo no catálogo do Bedrock (Amazon Nova, Anthropic Claude, Meta Llama, Mistral e outros).
2. Envie prompts com a API Converse ou InvokeModel; teste-os antes no playground do console.
3. Adicione recursos conforme necessário: Knowledge Bases para RAG, Guardrails para segurança, avaliação, personalização e agentes com o AgentCore.
4. Pague por token sob demanda ou escolha lote (batch), Provisioned Throughput ou outro nível de serviço.

### Dicas para a prova

- Se a questão mencionar usar modelos de base de vários provedores sem gerenciar infraestrutura, pense em Amazon Bedrock.
- Se a questão mencionar que a empresa teme que seus dados treinem o modelo do provedor, pense na privacidade de dados do Bedrock: os dados não são compartilhados nem usados para aprimorar os modelos de base.
- Se a questão mencionar que o modelo precisa chamar uma API ou um banco de dados, pense em tool use (chamada de função).
- Se a questão mencionar criar aplicações de IA generativa sem código ou sem conta da AWS, pense em PartyRock.

### Para lembrar

- Serverless, API única, modelos da Amazon e de outros provedores.
- Entradas e saídas não são compartilhadas com os provedores de modelos.
- Modelos da OpenAI também estão no catálogo do Bedrock.

> **Pegadinha:** O fine-tuning no Bedrock não altera o modelo de base compartilhado; ele cria um modelo personalizado privado na sua conta.
