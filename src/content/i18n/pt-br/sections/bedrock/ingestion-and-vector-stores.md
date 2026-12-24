---
source: 058529c96d79
title: Ingestão e armazenamentos de vetores para bases de conhecimento
facts:
  ingestion: Para preparar dados não estruturados para RAG, os documentos são convertidos em texto, divididos em fragmentos (chunks), transformados em embeddings por um modelo de embedding e gravados em um índice vetorial que mantém um link para o documento original.
  runtime: No momento da consulta, um modelo de embedding transforma a pergunta do usuário em um vetor, o índice vetorial retorna fragmentos semanticamente semelhantes e esses fragmentos são adicionados ao prompt.
  apis: A API Retrieve retorna os fragmentos de origem mais relevantes, e RetrieveAndGenerate recupera os fragmentos e chama o modelo para gerar uma resposta em uma única etapa.
  kb-types: O Amazon Bedrock oferece uma Managed Knowledge Base, na qual o Bedrock executa ingestão, indexação, armazenamento e recuperação, e uma base de conhecimento gerenciada pelo cliente, na qual você gerencia seu próprio armazenamento de vetores, como OpenSearch Serverless, Aurora ou Neptune.
  vector-stores: O Amazon OpenSearch Service é o banco de dados vetorial recomendado para o Amazon Bedrock; o Amazon Aurora PostgreSQL e o Amazon RDS for PostgreSQL armazenam embeddings com a extensão pgvector, e o Amazon DocumentDB e o Amazon MemoryDB também oferecem suporte à pesquisa vetorial.
  kb-vector-stores: Uma base de conhecimento do Bedrock gerenciada pelo cliente pode armazenar seus vetores no Amazon OpenSearch Serverless, em clusters gerenciados do OpenSearch Service, no Amazon S3 Vectors, no Amazon Aurora, no Amazon Neptune Analytics (para GraphRAG), no Pinecone, no Redis Enterprise Cloud ou no MongoDB Atlas.
  kb-data-sources: As fontes de dados de uma base de conhecimento incluem Amazon S3, Confluence, Microsoft SharePoint, Salesforce, um rastreador da web e fontes personalizadas; imagens, áudio e vídeo são ingeridos apenas a partir do Amazon S3 e de fontes personalizadas.
  kb-connector-change: A partir de 30 de setembro de 2026, não será mais possível criar novos conectores de Confluence, SharePoint, Salesforce e rastreador da web em bases de conhecimento gerenciadas pelo cliente; os existentes continuam funcionando, e a AWS recomenda o Bedrock Managed Knowledge Base para essas fontes.
  s3-vectors: O Amazon S3 Vectors é um armazenamento de vetores otimizado em custos em buckets de vetores, com durabilidade e disponibilidade do S3, sem infraestrutura para provisionar e latência de consulta abaixo de um segundo (a partir de 100 ms para consultas frequentes).
  kb-quick-create: Ao criar uma base de conhecimento, o Bedrock pode criar rapidamente o armazenamento de vetores para você no Amazon OpenSearch Serverless, no Amazon Aurora PostgreSQL Serverless ou no Amazon S3 Vectors, ou você pode conectar um armazenamento de vetores que configurou.
  dynamodb-vectors: "Em agosto de 2026, o Amazon DynamoDB ganhou pesquisa vetorial: índices vetoriais em itens de tabela para pesquisas de similaridade, inclusive para geração aumentada por recuperação (RAG)."
cards:
  bedrock-021:
    q: Qual é a ordem das etapas de ingestão de documentos para uma Amazon Bedrock Knowledge Base?
    a: Analisar documentos para texto, dividir em fragmentos, criar embeddings e armazená-los em um índice vetorial.
  bedrock-023:
    q: Quais serviços da AWS podem armazenar embeddings vetoriais para uma aplicação RAG?
    a: Amazon OpenSearch Service (recomendado para o Bedrock), Aurora PostgreSQL e RDS for PostgreSQL (pgvector), Amazon Neptune, Amazon DocumentDB, Amazon MemoryDB e Amazon DynamoDB (índices vetoriais, agosto de 2026).
  bedrock-024:
    q: Qual API do Amazon Bedrock Knowledge Bases recupera fragmentos relevantes e gera a resposta em uma única chamada?
    a: RetrieveAndGenerate. A API Retrieve sozinha retorna apenas os fragmentos.
  bedrock-056:
    q: Uma aplicação RAG no Amazon Bedrock Knowledge Bases precisa de armazenamento de vetores durável e otimizado em custos, com consultas abaixo de um segundo e sem infraestrutura para provisionar. Qual armazenamento de vetores se encaixa?
    a: Amazon S3 Vectors, um dos armazenamentos de vetores compatíveis com bases de conhecimento. O OpenSearch é indicado para pesquisa de alto desempenho, o Aurora para dados relacionais e o Neptune Analytics para GraphRAG.
  bedrock-057:
    q: Qual armazenamento de vetores você escolhe para uma base de conhecimento do Bedrock que deve usar GraphRAG sobre entidades conectadas?
    a: Amazon Neptune Analytics, a opção de grafos entre os armazenamentos de vetores compatíveis com bases de conhecimento.
  bedrock-066:
    q: Quais bancos de dados da AWS podem armazenar embeddings para uma base de conhecimento do Amazon Bedrock?
    a: Amazon Aurora e Amazon OpenSearch Service estão entre as opções compatíveis.
---
Uma base de conhecimento prepara os documentos uma vez e os pesquisa a cada pergunta. O armazenamento de vetores guarda as partes preparadas como embeddings, que são listas de números que posicionam significados semelhantes próximos entre si.

### Como funciona

1. **Analisar:** cada documento é convertido em texto.
2. **Fragmentar:** o texto é dividido em partes pequenas.
3. **Gerar embeddings:** um modelo de embedding transforma cada parte em um vetor.
4. **Indexar:** os vetores vão para um armazenamento de vetores, com um link para o documento original.
5. **Consultar:** a pergunta é transformada em embedding por um modelo de embedding, e o armazenamento retorna as partes com o significado mais próximo.

| Armazenamento de vetores | Quando usar |
|---|---|
| Amazon OpenSearch Service ou OpenSearch Serverless | Banco de dados vetorial recomendado para o Bedrock |
| Amazon Aurora PostgreSQL, Amazon RDS for PostgreSQL | Embeddings junto a dados relacionais, com pgvector |
| Amazon Neptune Analytics | GraphRAG sobre entidades conectadas |
| Amazon S3 Vectors | Armazenamento durável e de baixo custo, com consultas abaixo de um segundo |
| Amazon DocumentDB, Amazon MemoryDB | Pesquisa vetorial em dados já armazenados lá |

### Dicas para a prova

- Se a questão mencionar armazenar embeddings ou pesquisa vetorial, pense em OpenSearch Service, Aurora ou RDS for PostgreSQL com pgvector, ou Neptune, pois todos oferecem suporte a vetores.
- Se a questão mencionar armazenamento de vetores durável e otimizado em custos para uma base de conhecimento, pense em Amazon S3 Vectors, pois não exige infraestrutura.
- Se a questão mencionar GraphRAG, pense em Neptune Analytics, pois é a opção de grafos.
- Se a questão mencionar recuperar e responder em uma chamada, pense em RetrieveAndGenerate, pois Retrieve retorna apenas os fragmentos.

### Para lembrar

- Analisar, fragmentar, gerar embeddings e indexar na ingestão; gerar embedding da pergunta e pesquisar na consulta.
- Uma Managed Knowledge Base gerencia armazenamento e recuperação para você; uma base gerenciada pelo cliente usa seu próprio armazenamento de vetores.
- O Bedrock pode criar o armazenamento de vetores para você no OpenSearch Serverless, Aurora PostgreSQL Serverless ou S3 Vectors.

> **Pegadinha:** Amazon DocumentDB, Amazon MemoryDB e Amazon DynamoDB oferecem suporte à pesquisa vetorial, mas não estão na lista de armazenamentos de vetores para uma base de conhecimento do Bedrock gerenciada pelo cliente.
