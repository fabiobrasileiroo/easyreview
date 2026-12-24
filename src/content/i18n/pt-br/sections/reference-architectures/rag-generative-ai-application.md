---
source: 52ff552478b4
title: Um assistente de IA generativa com RAG
facts:
  token: Um token é uma sequência de caracteres que um modelo lê ou prevê como uma unidade de significado, como uma palavra, parte de uma palavra ("-ed"), um sinal de pontuação ou uma expressão comum.
  embedding: Um embedding transforma uma entrada em um vetor numérico para que objetos possam ser comparados por similaridade, como duas frases com significado semelhante ou uma imagem e uma legenda.
  context-window: A janela de contexto é a quantidade máxima de texto, medida em tokens, que um LLM pode processar em uma única chamada de inferência; excedê-la causa falhas de inferência.
  rag: "A geração aumentada por recuperação (RAG) tem três etapas: recuperar informações de uma fonte de dados, aumentar o prompt com elas e obter uma resposta melhor fundamentada do modelo de base."
  kb: O Amazon Bedrock Knowledge Bases traz informações proprietárias para aplicações de IA generativa com RAG, sem retreinar o modelo.
  citations: O Knowledge Bases pode incluir citações na resposta gerada, para que os leitores possam verificar a fonte original e sua precisão.
  ingestion: Para preparar dados não estruturados para RAG, os documentos são convertidos em texto, divididos em fragmentos, transformados em embeddings por um modelo de embedding e gravados em um índice vetorial que mantém um vínculo com o documento original.
  runtime: No momento da consulta, um modelo de embedding transforma a pergunta do usuário em um vetor, o índice vetorial retorna os fragmentos semanticamente semelhantes e esses fragmentos são adicionados ao prompt.
  chunking: A fragmentação (chunking) divide arquivos grandes em partes pequenas para que o modelo de base consiga encaixar os dados em sua janela de contexto.
  apis: A API Retrieve retorna os fragmentos de origem mais relevantes, e a RetrieveAndGenerate recupera os fragmentos e chama o modelo para gerar uma resposta em uma única etapa.
  vector-stores: O Amazon OpenSearch Service é o banco de dados vetorial recomendado para o Amazon Bedrock; o Amazon Aurora PostgreSQL e o Amazon RDS for PostgreSQL armazenam embeddings com a extensão pgvector, e o Amazon DocumentDB e o Amazon MemoryDB também oferecem suporte à busca vetorial.
  s3-vectors: O Amazon S3 Vectors é um armazenamento vetorial otimizado para custos em buckets vetoriais, com a durabilidade e a disponibilidade do S3, sem infraestrutura para provisionar e com latência de consulta abaixo de um segundo (tão baixa quanto 100 ms para consultas frequentes).
  data-sources: As fontes de dados de uma base de conhecimento incluem Amazon S3, Confluence, Microsoft SharePoint, Salesforce, um rastreador da web (web crawler) e fontes personalizadas; imagens, áudio e vídeo são ingeridos apenas a partir do Amazon S3 e de fontes personalizadas.
  guardrails: O Amazon Bedrock Guardrails aplica proteções configuráveis às entradas dos usuários e às respostas dos modelos, de forma consistente entre modelos de base, para filtrar conteúdo indesejável e proteger informações confidenciais.
  grounding: As verificações de fundamentação contextual detectam alucinações ao sinalizar respostas que não estão fundamentadas na fonte de referência ou não são relevantes para a consulta do usuário, por exemplo, em aplicações de RAG e sumarização.
  sensitive: Os filtros de informações confidenciais bloqueiam ou mascaram informações de identificação pessoal (PII), como SSNs, datas de nascimento e endereços, e também podem corresponder a expressões regulares personalizadas.
  prompt-attacks: O filtro de ataques de prompt detecta jailbreaks (contornar a segurança do modelo), injeção de prompt (sobrescrever as instruções do desenvolvedor) e vazamento de prompt (extrair o prompt de sistema).
  hallucination: Uma alucinação (uma resposta confiante, porém incorreta ou inventada) pode levar a decisões ruins, perdas financeiras ou violações de conformidade, tornando-a uma preocupação de confiabilidade e reputação para as empresas.
  bedrock-shared: No modelo de responsabilidade compartilhada para o Amazon Bedrock, a AWS protege a infraestrutura, e o cliente controla seu conteúdo, permissões de acesso e configurações de segurança.
  provider-access: Os provedores de modelos não podem acessar as contas de implantação de modelos do Bedrock nem seus logs e prompts. Quando o Bedrock Gateway roteia para um endpoint de terceiros, os prompts e as respostas saem da AWS e aplicam-se os termos do provedor.
  bedrock-privatelink: Um endpoint de VPC de interface com o AWS PrivateLink fornece uma conexão privada de uma VPC para o Amazon Bedrock, de modo que o tráfego não atravessa a internet.
  invocation-logging: O registro em log de invocação de modelo vem desativado por padrão. Para chamadas compatíveis por meio do endpoint bedrock-runtime, ele pode coletar dados de solicitação e resposta e metadados no CloudWatch Logs ou no Amazon S3; chamadas por meio do bedrock-mantle não são capturadas, e dados grandes ou binários exigem o S3.
  encryption: Conjuntos de dados de treinamento, conjuntos de dados de ajuste fino e bancos de dados vetoriais devem ser criptografados em repouso com controles de acesso granulares, e prompts, saídas e contexto recuperado devem ser protegidos em trânsito com TLS.
  macie: O Amazon Macie descobre dados confidenciais no Amazon S3 usando machine learning e correspondência de padrões, além de avaliar buckets quanto a riscos de segurança e acesso.
  connector-change: Desde 30 de setembro de 2026, bases de conhecimento gerenciadas pelo cliente não aceitam novos conectores do Confluence, SharePoint, Salesforce ou rastreador da web; a AWS recomenda o Bedrock Managed Knowledge Base para essas fontes.
cards:
  reference-architectures-196:
    q: Como uma equipe pode aplicar filtragem de conteúdo consistente e proteções de dados confidenciais em diferentes modelos de base no Amazon Bedrock?
    a: Use o **Amazon Bedrock Guardrails**, que aplica proteções configuráveis tanto às entradas dos usuários quanto às respostas dos modelos entre modelos de base.
  reference-architectures-197:
    q: Quais três tipos de ataques o filtro de ataques de prompt do Amazon Bedrock Guardrails detecta?
    a: "**Jailbreaks** (contornar a segurança do modelo), **injeção de prompt** (sobrescrever instruções do desenvolvedor) e **vazamento de prompt** (extrair o prompt de sistema)."
  reference-architectures-198:
    q: Como uma equipe deve proteger conjuntos de dados, bancos de dados vetoriais, prompts e saídas em uma aplicação de IA generativa com RAG?
    a: Criptografar conjuntos de dados e bancos de dados vetoriais **em repouso** com controles de acesso granulares e proteger prompts, saídas e contexto recuperado **em trânsito** com TLS.
  reference-architectures-199:
    q: Uma equipe precisa manter os prompts completos e as respostas dos modelos de sua aplicação RAG no Amazon Bedrock usando bedrock-runtime para auditorias. O que ela deve ativar?
    a: O registro em log de invocação de modelo do Amazon Bedrock. Para chamadas compatíveis do bedrock-runtime, selecione os tipos de dados necessários e use o Amazon S3 para dados grandes ou binários.
  reference-architectures-200:
    q: Como o RAG com o Amazon Bedrock Knowledge Bases ajuda um assistente a responder com base em dados da empresa enquanto reduz alucinações?
    a: Ele recupera fontes relevantes da empresa e as adiciona ao prompt sem retreinar o modelo, fundamentando as respostas em dados verificados.
  reference-architectures-201:
    q: Às vezes, o assistente dá respostas confiantes que não estão nos documentos da empresa. O que reduz e detecta isso?
    a: O RAG fundamenta as respostas nas fontes recuperadas, e as **verificações de fundamentação contextual do Guardrails** sinalizam respostas que não são fundamentadas nem relevantes.
  reference-architectures-202:
    q: As respostas nunca devem exibir informações pessoais de clientes, e o bucket de documentos precisa ser verificado quanto a elas. Quais serviços se encaixam?
    a: Os **filtros de informações confidenciais do Bedrock Guardrails** bloqueiam ou mascaram PII em prompts e respostas; o **Amazon Macie** encontra dados confidenciais no S3.
  reference-architectures-203:
    q: A aplicação executa em uma VPC e precisa chamar o Amazon Bedrock sem que o tráfego atravesse a internet. O que se encaixa?
    a: Um **endpoint de VPC de interface** com o **AWS PrivateLink** para o Amazon Bedrock.
  reference-architectures-204:
    q: Os usuários querem verificar de onde veio uma resposta. Qual recurso de base de conhecimento ajuda?
    a: As **citações** na resposta gerada apontam para os documentos de origem.
  reference-architectures-205:
    q: O provedor do modelo consegue ver os prompts e as respostas de uma empresa no Amazon Bedrock?
    a: Os provedores não podem acessar contas de implantação de modelos do Bedrock. Se o Bedrock Gateway rotear para um endpoint de terceiros, os prompts e as respostas saem da AWS e aplicam-se os termos do provedor.
diagrams:
  rag-generative-ai-application:
    title: Documentos da empresa são indexados para recuperação, e respostas são fundamentadas e verificadas
    nodes:
      users:
        label: Funcionários
        sub: perguntas no chat
      macie:
        sub: análise de dados confidenciais
      s3:
        label: Bucket S3
        sub: documentos da empresa
      kb:
        info: A ingestão converte documentos em texto, divide-os em fragmentos, gera embeddings e grava os vetores. RetrieveAndGenerate responde com citações.
      emb:
        label: Modelo de embedding
        sub: texto para vetores
      vector:
        label: Armazenamento vetorial
        info: Criptografado em repouso com controle de acesso granular. Aurora PostgreSQL ou S3 Vectors são outras opções.
      app:
        label: Aplicação de chat
        sub: Lambda na VPC
      vpce:
        label: Endpoint de VPC
      guard:
        sub: fundamentação e PII
      fm:
        label: Modelo de base
    groups:
      - Região
      - VPC
    steps:
      - Antes da indexação, o Macie analisa o bucket de documentos em busca de dados confidenciais, como informações pessoais.
      - "Uma base de conhecimento ingere os documentos: converte-os em texto, divide-os em fragmentos, transforma cada fragmento em um embedding e armazena os vetores."
      - Um funcionário faz uma pergunta. A aplicação chama o Amazon Bedrock por meio de um endpoint de VPC de interface, mantendo o tráfego fora da internet.
      - A base de conhecimento gera o embedding da pergunta e recupera os fragmentos mais semelhantes do armazenamento vetorial.
      - Ela adiciona esses fragmentos ao prompt e chama o modelo de base. Um guardrail verifica a entrada e a resposta; a resposta retorna com citações.
      - Se a resposta não estiver fundamentada nas fontes recuperadas ou contiver conteúdo bloqueado, como PII, o guardrail intervém em vez de retorná-la.
---
As questões da certificação AI Practitioner descrevem um assistente que precisa responder com base nos dados da empresa, manter a precisão e proteger informações confidenciais, e perguntam qual conceito ou recurso da AWS desempenha cada função. Este design mostra a geração aumentada por recuperação de ponta a ponta no Amazon Bedrock.

### Como funciona

1. Os documentos no S3 são analisados pelo Macie e ingeridos por uma base de conhecimento do Bedrock: texto, fragmentos, embeddings, vetores.
2. A aplicação chama o Bedrock de forma privada por meio de um endpoint de VPC.
3. A base de conhecimento recupera os fragmentos semelhantes e os adiciona ao prompt.
4. O modelo de base responde com citações, e um guardrail verifica a fundamentação e o conteúdo confidencial.

| Necessidade | Recurso |
|---|---|
| Responder com dados da empresa sem retreinamento | RAG com Bedrock Knowledge Bases |
| Encontrar significado semelhante | Embeddings em armazenamento vetorial |
| Encaixar documentos longos no prompt | Chunking |
| Detectar respostas sem fundamentação | Verificação de fundamentação do Guardrails |
| Bloquear ou mascarar PII nas respostas | Filtros de informações confidenciais do Guardrails |
| Encontrar dados confidenciais no S3 | Amazon Macie |
| Acesso privado a partir de uma VPC | Endpoint de VPC de interface (PrivateLink) |
| Registrar prompts e respostas de chamadas bedrock-runtime compatíveis | Log de invocação de modelo |

### Dicas para a prova

- Se a questão mencionar usar documentos da empresa sem retreinamento, pense em RAG com Knowledge Bases.
- Se a questão mencionar armazenar embeddings para busca por similaridade, pense em um armazenamento vetorial como o OpenSearch Service.
- Se a questão mencionar reduzir alucinações, pense em RAG e verificações de fundamentação.
- Se a questão mencionar bloquear conteúdo nocivo ou PII, pense em Bedrock Guardrails.
- Se a questão mencionar nenhum caminho pela internet até o Bedrock, pense em PrivateLink.

### Para lembrar

- RAG: recuperar, aumentar o prompt, gerar.
- Embeddings são vetores; significados semelhantes ficam próximos.
- Guardrails filtram tanto a entrada quanto a resposta.

> **Pegadinha:** O RAG não altera o modelo. Se a questão mencionar que o conhecimento do modelo precisa vir de dados da empresa que mudam com frequência, retreinar é a resposta errada.
