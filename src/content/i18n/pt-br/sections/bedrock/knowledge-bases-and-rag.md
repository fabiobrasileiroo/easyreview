---
source: e0bcec349265
title: Knowledge Bases e RAG
facts:
  rag: "A geração aumentada por recuperação (RAG) tem três etapas: recuperar informações de uma fonte de dados, aumentar o prompt com elas e obter uma resposta mais bem fundamentada do modelo de fundação."
  kb: O Amazon Bedrock Knowledge Bases traz informações proprietárias para aplicações de IA generativa com RAG, sem treinar o modelo novamente.
  citations: O Knowledge Bases pode incluir citações na resposta gerada, para que os leitores verifiquem a fonte original e sua precisão.
  ingestion: Para preparar dados não estruturados para RAG, os documentos são convertidos em texto, divididos em fragmentos (chunks), transformados em embeddings por um modelo de embedding e gravados em um índice vetorial que mantém um link para o documento original.
  runtime: No momento da consulta, um modelo de embedding transforma a pergunta do usuário em um vetor, o índice vetorial retorna fragmentos semanticamente semelhantes e esses fragmentos são adicionados ao prompt.
  chunking: A fragmentação (chunking) divide arquivos grandes em partes pequenas para que o modelo de fundação consiga ajustar os dados em sua janela de contexto.
  apis: A API Retrieve retorna os fragmentos de origem mais relevantes, e RetrieveAndGenerate recupera os fragmentos e chama o modelo para gerar uma resposta em uma única etapa.
cards:
  bedrock-020:
    q: Uma empresa quer que seu chatbot responda com base em documentos internos de RH que mudam mensalmente, sem treinar um modelo novamente. Qual abordagem e qual recurso do Amazon Bedrock se encaixam?
    a: Geração aumentada por recuperação (RAG) com Amazon Bedrock Knowledge Bases, que recupera fragmentos de documentos relevantes e os adiciona ao prompt.
  bedrock-022:
    q: Como os usuários de um chatbot RAG criado no Amazon Bedrock Knowledge Bases podem verificar de onde veio uma resposta?
    a: Usando as citações que a base de conhecimento retorna, as quais vinculam partes da resposta aos documentos de origem.
  bedrock-025:
    q: Por que os documentos são divididos em fragmentos antes de serem convertidos em embeddings para RAG?
    a: Para que as partes relevantes caibam na janela de contexto do modelo e a recuperação retorne trechos focados em vez de arquivos inteiros.
  bedrock-026:
    q: O RAG altera os pesos do modelo de fundação?
    a: Não. O RAG adiciona o contexto recuperado ao prompt no momento da consulta; o ajuste fino (fine-tuning) é o que altera os pesos.
  bedrock-058:
    q: Por que uma aplicação de IA generativa usaria o Amazon Bedrock Knowledge Bases?
    a: Ele traz informações proprietárias para as respostas usando geração aumentada por recuperação (RAG) sem treinar o modelo novamente.
---
A geração aumentada por recuperação (RAG) fornece ao modelo os fatos necessários no momento da pergunta: encontra os trechos relevantes nos seus dados e os coloca no prompt. O Amazon Bedrock Knowledge Bases executa esse pipeline para você, da ingestão às citações.

### Como funciona

1. **Ingerir:** documentos (muitas vezes no Amazon S3) são analisados, divididos em fragmentos, convertidos em embeddings e guardados em um armazenamento de vetores.
2. **Recuperar:** a pergunta do usuário é convertida em embedding, e o armazenamento de vetores retorna os fragmentos mais semelhantes.
3. **Aumentar:** os fragmentos são adicionados ao prompt como contexto.
4. **Gerar:** o modelo responde com base nesse contexto, com citações que apontam para as fontes.

### Dicas para a prova

- Se a questão mencionar respostas a partir de documentos privados ou que mudam com frequência sem novo treinamento, pense em RAG com Bedrock Knowledge Bases.
- Se a questão mencionar reduzir alucinações com dados da empresa, pense em fundamentação com RAG.
- Se a questão mencionar mostrar as fontes de cada resposta, pense em citações de RetrieveAndGenerate.

### Para lembrar

- RAG = recuperar, aumentar, gerar; os pesos do modelo não mudam.
- Fragmentar, gerar embeddings e indexar na ingestão; gerar embedding da consulta e pesquisar em tempo de execução.

> **Pegadinha:** RAG não é ajuste fino (fine-tuning). Quando os dados mudam com frequência, o RAG mantém as respostas atualizadas; o ajuste fino exigiria um novo treinamento a cada atualização.
