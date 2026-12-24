---
source: ba2f12fbc8ff
title: Busca inteligente
facts:
  what: O Amazon Kendra é um serviço gerenciado de busca inteligente e recuperação que usa processamento de linguagem natural e deep learning para classificar documentos e trechos por relevância semântica e contextual em vez de correspondência de palavras-chave.
  sources: Um índice do Kendra ingere documentos de fontes de dados conectadas, como Amazon S3 e Microsoft SharePoint, para que uma única busca cubra vários repositórios.
  connectors: O Kendra possui conectores prontos para muitos repositórios, entre eles Amazon S3, Confluence, Google Drive, Microsoft SharePoint, Salesforce, ServiceNow e Slack.
  query-types: O Kendra responde a perguntas factuais com uma palavra ou frase, a perguntas descritivas com um trecho ou documento e a consultas conversacionais por palavras-chave inferindo seu significado.
  access-filtering: Os resultados de busca do Kendra podem ser filtrados pelo acesso de usuário ou grupo aos documentos, para que as pessoas vejam apenas o que têm permissão; autenticar usuários continua sendo responsabilidade do cliente.
  genai-index: Um índice GenAI do Kendra atende à geração aumentada por recuperação bem como à busca corporativa, e pode dar suporte ao Amazon Q Business e a bases de conhecimento do Amazon Bedrock.
  availability: O Amazon Kendra entrou em modo de manutenção em 30 de junho de 2026, sem novos recursos, e foi fechado para novos clientes em 30 de julho de 2026; a AWS recomenda o Amazon Bedrock Managed Knowledge Base para novas aplicações de busca.
  schedule: Cada fonte de dados do Kendra pode sincronizar com o índice em seu próprio agendamento ou ser atualizada sob demanda.
  identity-center: O Kendra pode obter usuários e grupos do AWS IAM Identity Center para filtrar os resultados de busca pelo acesso de cada usuário.
cards:
  kendra-001:
    q: Funcionários precisam perguntar "Onde fica o balcão de suporte de TI?" e obter uma resposta extraída de documentos internos no S3 e no SharePoint. Qual serviço da AWS foi criado para isso?
    a: Amazon Kendra, um serviço gerenciado de busca inteligente sobre os documentos da empresa. Ele foi fechado para novos clientes em 30 de julho de 2026, portanto novas implantações usam o Amazon Bedrock Managed Knowledge Base.
  kendra-002:
    q: Como a busca do Amazon Kendra difere de um mecanismo de busca por palavras-chave?
    a: Ele classifica o texto por relevância semântica e contextual usando PLN e deep learning, podendo responder a uma pergunta em linguagem natural com uma frase, um trecho ou um documento.
  kendra-003:
    q: Como o Amazon Kendra ajuda os usuários a encontrar informações relevantes em documentos?
    a: O Amazon Kendra usa processamento de linguagem natural e deep learning para classificar documentos e trechos por significado e contexto.
  kendra-004:
    q: Uma equipe planeja uma nova aplicação de busca corporativa na AWS no final de 2026. Ela deve começar com o Amazon Kendra?
    a: Não. O Kendra está em modo de manutenção e foi fechado para novos clientes em 30 de julho de 2026. A AWS recomenda o Amazon Bedrock Managed Knowledge Base.
---
O Amazon Kendra busca nos documentos de uma organização e responde a perguntas em linguagem natural, classificando os resultados pelo significado em vez da correspondência de palavras-chave.

### Como funciona

1. Crie um índice e conecte fontes de dados, como Amazon S3, Confluence ou Microsoft SharePoint, para que o Kendra rastreie e ingira os documentos.
   Defina um agendamento de sincronização para cada fonte de dados a fim de manter o índice atualizado.
2. Os usuários fazem uma pergunta pela API de busca a partir de um site ou aplicativo.
3. O Kendra retorna a frase, o trecho ou o documento mais relevante, filtrado pelo que aquele usuário tem permissão de acessar.

### Dicas para a prova

- Se a questão mencionar busca em linguagem natural ou "encontrar respostas em nossos documentos", pense no Amazon Kendra, pois ele é o serviço gerenciado de busca inteligente em documentos.
- Se a questão pedir uma nova implantação de busca ou RAG após julho de 2026, pense no Amazon Bedrock Managed Knowledge Base, pois o Kendra foi fechado para novos clientes.

### Para lembrar

- Busca semântica em repositórios conectados; responde a perguntas factuais e descritivas.
- Usuários e grupos para filtragem de acesso podem vir do IAM Identity Center.
- Em modo de manutenção desde 30 de junho de 2026; fechado para novos clientes desde 30 de julho de 2026.

> **Pegadinha:** O Kendra encontra respostas nos seus documentos. O Amazon Textract extrai texto de documentos digitalizados e o Amazon Comprehend analisa o texto que você fornece.
