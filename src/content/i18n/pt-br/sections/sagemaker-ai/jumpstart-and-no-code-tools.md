---
source: 44f155ff8482
title: JumpStart, Canvas e Unified Studio
facts:
  jumpstart: O Amazon SageMaker JumpStart é um hub de ML com centenas de foundation models proprietários e de pesos abertos que você pode implantar em poucas etapas e personalizar com técnicas como Parameter-Efficient Fine-Tuning (PEFT) e LoRA.
  implementations: Modelos pré-treinados do SageMaker JumpStart exigem menos esforço; algoritmos integrados exigem mais; e código personalizado ou uma imagem Docker personalizada exige o máximo de esforço.
  canvas: O Amazon SageMaker Canvas gera previsões com machine learning sem escrever código, para casos de uso como previsão de rotatividade de clientes (churn) ou planejamento de estoque.
  unified-studio: O Amazon SageMaker Unified Studio é uma experiência única de desenvolvimento que reúne serviços de dados, analytics, IA e ML da AWS para criar, implantar e monitorar fluxos de trabalho em uma só interface.
  bedrock-in-studio: O Amazon Bedrock no SageMaker Unified Studio (anteriormente Amazon Bedrock IDE) permite descobrir modelos, testar prompts em um playground e criar aplicações de IA generativa com bases de conhecimento e guardrails, com pouco ou nenhum código.
  canvas-ready-models: Os modelos prontos para uso (Ready-to-use) do SageMaker Canvas fazem previsões sobre seus dados sem precisar criar um modelo, usando Amazon Textract, Amazon Rekognition e Amazon Comprehend nos bastidores.
  solution-templates: As soluções do SageMaker JumpStart são modelos de um clique para casos de uso comuns de ML, do processamento de dados à implantação; elas existem apenas no Studio Classic, que não está mais aberto para novos usos.
  local-ide: O SageMaker Unified Studio se conecta a uma instalação local do Visual Studio Code ou Kiro, permitindo que os desenvolvedores mantenham seu próprio editor enquanto usam a computação e os dados do Unified Studio.
cards:
  sagemaker-ai-010:
    q: Uma equipe quer implantar e ajustar (fine-tune) um foundation model de pesos abertos de um catálogo de modelos pré-treinados, usando suas próprias instâncias. Qual recurso do SageMaker AI atende a isso?
    a: Amazon SageMaker JumpStart.
  sagemaker-ai-011:
    q: Um analista de negócios sem conhecimento de programação quer criar um modelo de previsão de churn. Qual ferramenta do SageMaker AI é adequada?
    a: Amazon SageMaker Canvas, que gera previsões de ML sem código.
  sagemaker-ai-012:
    q: Qual é a diferença entre o Amazon Bedrock e o SageMaker JumpStart para foundation models?
    a: |-
      O Bedrock disponibiliza FMs de forma serverless por meio de uma API.
      O JumpStart implanta modelos pré-treinados em endpoints do SageMaker AI que você gerencia e pode ajustar (fine-tune).
  sagemaker-ai-013:
    q: Qual abordagem exige menos esforço para colocar um modelo de ML em uso no SageMaker AI?
    a: Um modelo pré-treinado do SageMaker JumpStart, antes de algoritmos integrados e código personalizado.
  sagemaker-ai-014:
    q: Uma equipe de dados quer uma única interface para trabalho de dados, analytics e IA, incluindo prototipagem no Amazon Bedrock. Qual ferramenta atende?
    a: Amazon SageMaker Unified Studio.
  sagemaker-ai-155:
    q: O que os modelos de solução do SageMaker JumpStart oferecem e quem ainda pode usá-los?
    a: |-
      Um fluxo de trabalho completo de ML para um caso de uso comum, configurado com um clique.
      Eles existem apenas no Studio Classic, portanto apenas usuários existentes do Studio Classic têm acesso a eles.
---
O SageMaker AI abrange desde opções sem código (no-code) até código completo. O Canvas cria previsões sem código, o JumpStart implanta e ajusta modelos pré-treinados, e o Unified Studio reúne trabalho de dados, analytics e IA em um só lugar.

### Como funciona

| Ferramenta | Para quem | O que oferece |
|---|---|---|
| SageMaker Canvas | Analistas de negócios | Previsões de ML sem código |
| SageMaker JumpStart | Desenvolvedores | FMs e modelos pré-treinados para implantar e ajustar |
| SageMaker Unified Studio | Equipes de dados e IA | Interface única para dados, analytics, ML e Bedrock |

### Dicas para a prova

- Se a questão mencionar sem código, analista de negócios, previsões, pense em SageMaker Canvas.
- Se a questão mencionar modelos pré-treinados ou open-source para implantar ou ajustar no SageMaker AI, pense em SageMaker JumpStart.
- Se a questão mencionar um único ambiente para dados, analytics e IA, pense em SageMaker Unified Studio.

### Para lembrar

- O JumpStart oferece suporte a fine-tuning com PEFT e LoRA.
- O Unified Studio funciona no navegador ou a partir de uma instalação local do Visual Studio Code ou Kiro.
- Menor esforço: modelo pré-treinado; maior esforço: contêiner personalizado.

> **Pegadinha:** Modelos do JumpStart são executados em endpoints do SageMaker AI pelos quais você paga por hora, e não de forma serverless como no catálogo do Bedrock.
