---
source: 98b35928cc27
title: Análise de texto
facts:
  nlp: O Amazon Comprehend usa processamento de linguagem natural (NLP) para extrair insights de documentos, reconhecendo entidades, frases-chave, idioma, sentimento e outros elementos comuns.
  examples: O Amazon Comprehend pode pesquisar feeds de redes sociais em busca de menções a produtos ou analisar um repositório de documentos em busca de frases-chave.
  modes: O Amazon Comprehend analisa pequenas cargas de trabalho em tempo real e grandes conjuntos de documentos em jobs assíncronos, com modelos pré-treinados ou modelos personalizados para classificação e reconhecimento de entidades.
  comprehend-medical: O Amazon Comprehend Medical usa NLP para detectar informações médicas, como condições clínicas, medicamentos e resultados de exames, em textos clínicos não estruturados, como anotações médicas e resumos de alta.
  pii-detection: O Amazon Comprehend detecta entidades de PII em textos em inglês ou espanhol e pode localizá-las ou ocultá-las.
  medical-detect-phi: O Amazon Comprehend Medical DetectPHI identifica informações protegidas de saúde em textos clínicos.
  sentiment-values: O Comprehend retorna o sentimento mais provável de um texto (positivo, negativo, neutro ou misto) e uma pontuação para cada um dos quatro.
  topic-modeling: A modelagem de tópicos do Comprehend encontra os temas comuns de uma coleção de documentos em um job assíncrono, sem necessidade de anotações nos documentos.
  topic-modeling-closed: "Três recursos do Comprehend estão fechados para novos clientes: modelagem de tópicos, detecção de eventos e classificação de segurança de prompts. A AWS recomenda modelos do Amazon Bedrock para identificar tópicos e detectar eventos."
  medical-hipaa: O Amazon Comprehend Medical é um serviço elegível para HIPAA.
cards:
  comprehend-001:
    q: Uma empresa quer saber se as avaliações dos clientes são positivas ou negativas. Qual serviço da AWS é o mais adequado?
    a: Amazon Comprehend, que detecta sentimento em texto com processamento de linguagem natural.
  comprehend-002:
    q: Qual serviço da AWS extrai entidades e frases-chave de um grande conjunto de documentos de texto?
    a: Amazon Comprehend.
  comprehend-003:
    q: Uma equipe de marketing quer encontrar menções aos seus produtos em publicações de redes sociais. Qual serviço da AWS ajuda?
    a: Amazon Comprehend.
  comprehend-004:
    q: O Amazon Comprehend lê texto a partir de imagens digitalizadas de documentos?
    a: Não. O Comprehend analisa o texto fornecido; a extração de texto de documentos digitalizados é feita pelo Amazon Textract.
  comprehend-006:
    q: Qual serviço da AWS detecta entidades médicas, como condições clínicas e medicamentos, em textos clínicos não estruturados?
    a: Amazon Comprehend Medical, a versão do Comprehend para textos clínicos.
  comprehend-009:
    q: Qual serviço da AWS pode detectar e ocultar informações de identificação pessoal (PII) em texto?
    a: Amazon Comprehend, que detecta entidades de PII em textos em inglês ou espanhol e pode localizá-las ou ocultá-las.
  comprehend-010:
    q: Uma avaliação elogia um produto e também reclama do preço. Qual sentimento o Amazon Comprehend pode retornar para ela?
    a: |-
      Misto (mixed), o valor para texto com sentimento positivo e negativo.
      Ele também retorna uma pontuação para cada categoria: positivo, negativo, neutro e misto.
  comprehend-011:
    q: Uma empresa que nunca usou o Amazon Comprehend quer agrupar um conjunto de documentos não rotulados por tema. Qual é a limitação da modelagem de tópicos?
    a: |-
      A modelagem de tópicos faz esse trabalho, mas está fechada para novos clientes.
      A AWS sugere modelos do Amazon Bedrock para identificar tópicos.
---
O Amazon Comprehend usa processamento de linguagem natural para extrair insights de documentos, como entidades, frases-chave, idioma e sentimento.

### Como funciona

1. Envie texto para análise em tempo real ou submeta um grande conjunto de documentos para um job assíncrono.
2. O Comprehend retorna entidades, frases-chave, idioma e sentimento.
3. Para textos clínicos, use o Amazon Comprehend Medical para detectar informações médicas, como condições clínicas e medicamentos.

### Dicas para a prova

- Se a questão mencionar identificar informações protegidas de saúde em texto clínico, pense em Amazon Comprehend Medical DetectPHI, pois ele detecta essa categoria de informação.
- Se a questão mencionar sentimento, entidades ou frases-chave em texto, pense em Amazon Comprehend.
- Se a questão mencionar extrair informações médicas de anotações médicas, pense em Amazon Comprehend Medical, pois ele analisa texto clínico.
- Se a questão mencionar encontrar os temas em documentos não rotulados, pense em modelagem de tópicos do Comprehend em questões antigas e em um modelo do Amazon Bedrock hoje, pois a modelagem de tópicos está fechada para novos clientes.

### Para lembrar

- Tempo real para pequenas cargas de trabalho, jobs assíncronos para grandes conjuntos.
- Valores de sentimento: positivo, negativo, neutro e misto, cada um com uma pontuação.

> **Pegadinha:** Não confunda detecção geral de PII com DetectPHI. O Amazon Comprehend Medical DetectPHI identifica informações protegidas de saúde em textos clínicos.
