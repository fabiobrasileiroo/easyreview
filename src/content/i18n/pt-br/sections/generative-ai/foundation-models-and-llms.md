---
source: f3cd55b3eac1
title: Modelos de base (FMs) e LLMs
facts:
  fm: Um modelo de base (foundation model, FM) é um modelo de IA com um grande número de parâmetros, treinado em uma quantidade massiva de dados diversos, que pode atender a uma ampla variedade de casos de uso; FMs podem gerar texto ou imagens e converter entradas em embeddings.
  self-supervised: Modelos de base usam aprendizado autossupervisionado, criando seus próprios rótulos a partir dos dados de entrada e, em geral, aprendem a prever o próximo item em uma sequência.
  adaptability: Uma característica única dos modelos de base é a adaptabilidade; eles executam muitas tarefas diferentes, como resposta a perguntas, NLP e classificação de imagens, a partir de prompts, e servem como modelos base para aplicações mais especializadas.
  cost: Construir um modelo de base do zero custa milhões de dólares e pode levar meses, portanto usar um FM pré-treinado é mais rápido e mais barato do que treinar um modelo novo.
  llm: Modelos de linguagem grandes (large language models, LLMs) são uma classe de FMs focada em tarefas de linguagem, como resumo, geração de texto, classificação, conversação e extração de informações.
  multimodal-output: Modelos multimodais diferem no que recebem e no que retornam. Alguns modelos Amazon Nova leem texto, imagens e vídeo, mas respondem apenas em texto, enquanto o Nova Sonic recebe fala e retorna fala com uma transcrição em texto.
cards:
  generative-ai-001:
    q: O que diferencia um modelo de base (FM) de um modelo de ML tradicional criado para uma única tarefa?
    a: Ele é pré-treinado em dados massivos e diversos e se adapta a muitas tarefas por meio de prompts ou ajuste fino, em vez de ser treinado para uma única tarefa.
  generative-ai-002:
    q: Como os modelos de base são pré-treinados sem dados rotulados por humanos?
    a: Aprendizado autossupervisionado. O modelo cria seus próprios rótulos a partir da entrada, como prever a próxima palavra em uma sequência.
  generative-ai-006:
    q: Um LLM é a mesma coisa que um modelo de base (FM)?
    a: |-
      Um LLM é um tipo de FM, aquele focado em linguagem.
      FMs também incluem modelos de imagem, multimodais e de embeddings.
  generative-ai-007:
    q: Uma startup quer um modelo para resumos de atendimento ao cliente. Por que partir de um modelo de base pré-treinado em vez de treinar um do zero?
    a: Treinar um FM do zero custa milhões de dólares e meses de computação; adaptar um FM pré-treinado é mais rápido e barato.
  generative-ai-073:
    q: Um modelo de base multimodal sempre produz vários tipos de saída?
    a: |-
      Não. Multimodal significa que ele trabalha com mais de um tipo de dado, e a saída depende do modelo.
      Um modelo pode ler imagens e responder apenas em texto, enquanto outro retorna fala e texto. Verifique as modalidades de saída de cada modelo.
---
Um modelo de base (FM) é um modelo grande pré-treinado em dados amplos que você adapta para muitas tarefas, em vez de treinar um novo modelo por tarefa. Modelos de linguagem grandes (LLMs) são os FMs que trabalham com linguagem.

### Como funciona

1. **Pré-treinamento:** o modelo lê grandes quantidades de dados não rotulados e aprende a prever o próximo item, criando seus próprios rótulos (aprendizado autossupervisionado).
2. **Uso:** você envia prompts ao modelo para uma tarefa ou o personaliza ainda mais com seus dados.

### Dicas para a prova

- Se a questão mencionar um modelo, muitas tarefas, adaptado com prompts, pense em modelo de base (FM).
- Se a questão mencionar prazo curto e uma tarefa comum de linguagem, pense em modelo pré-treinado, pois treinar do zero leva meses e milhões de dólares.
- Se a questão mencionar apenas tarefas de linguagem, pense em LLM, pois modelos de base também abrangem imagens e embeddings.

### Para lembrar

- FMs aprendem com aprendizado autossupervisionado em dados não rotulados.
- LLMs são um subconjunto de FMs.
- Verifique as modalidades de entrada e saída separadamente ao comparar modelos.

> **Pegadinha:** O ajuste fino (fine-tuning) de um FM usa dados rotulados, mas o pré-treinamento não; não responda "aprendizado supervisionado" para como os FMs são pré-treinados.
