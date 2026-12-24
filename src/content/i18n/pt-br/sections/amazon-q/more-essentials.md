---
source: 4d1d65b04362
title: Noções básicas do serviço Amazon Q
facts:
  business: O Amazon Q Business é um assistente de IA generativa totalmente gerenciado que responde a perguntas, resume, gera conteúdo e conclui tarefas com base em dados corporativos, com respostas que respeitam permissões e incluem citações.
  business-closed: O Amazon Q Business deixou de aceitar novos clientes em 31 de julho de 2026; a AWS indica o AWS Quick (anteriormente Amazon Quick Suite) para recursos semelhantes, e clientes existentes podem continuar usando-o.
  bedrock: O Amazon Q Developer e o Amazon Q Business são baseados no Amazon Bedrock e usam sua detecção automatizada de abuso.
  developer: O Amazon Q Developer é um assistente conversacional de IA generativa que ajuda a entender, criar, estender e operar aplicações na AWS, respondendo a perguntas sobre arquitetura, recursos, práticas recomendadas e documentação.
  qdev-tiers: O Amazon Q Developer tem um nível gratuito e uma assinatura paga Amazon Q Developer Pro.
  signups-closed: Desde 15 de maio de 2026, novas contas do nível gratuito do Amazon Q Developer e novas assinaturas do Q Developer estão bloqueadas; assinaturas Pro existentes ainda podem adicionar usuários.
  paid-end: Os plugins de IDE e as assinaturas pagas do Amazon Q Developer chegam ao fim do suporte em 30 de abril de 2027, e a AWS indica o Kiro.
  business-rag: O Amazon Q Business encontra documentos corporativos relevantes com um recuperador e usa um modelo de linguagem grande para redigir a resposta, o que é Retrieval Augmented Generation (RAG).
  q-apps: O Amazon Q Apps permite que usuários do Amazon Q Business Pro transformem uma tarefa ou uma conversa em um pequeno aplicativo reutilizável composto por cartões, como cartões de entrada, upload de arquivos e saída de texto.
  q-apps-source: O prompt de um cartão do Q Apps pode apontar para os dados corporativos no Amazon Q Business ou para uma fonte de dados escolhida.
  q-apps-library: Os aplicativos publicados do Amazon Q Apps aparecem em uma biblioteca onde outros usuários podem copiá-los e personalizá-los, enquanto apenas o criador pode editar o original.
cards:
  amazon-q-002:
    q: Funcionários querem um assistente de IA generativa que responda a perguntas de RH e TI a partir de documentos da empresa, respeitando suas permissões. Qual serviço da AWS foi criado para isso?
    a: Amazon Q Business. Ele fechou para novos clientes em 31 de julho de 2026, e a AWS indica o AWS Quick (anteriormente Amazon Quick Suite).
  amazon-q-003:
    q: Em qual serviço da AWS os assistentes do Amazon Q são baseados?
    a: Amazon Bedrock.
  amazon-q-004:
    q: O Amazon Q é um serviço para treinar modelos personalizados de machine learning?
    a: Não. O Amazon Q é um conjunto de assistentes de IA generativa prontos para uso; o treinamento de modelos personalizados é feito com o Amazon SageMaker AI.
  amazon-q-005:
    q: Quais opções de preço estão disponíveis para o Amazon Q Developer?
    a: Um nível gratuito e uma assinatura paga Pro, mas **sem novas inscrições** desde 15 de maio de 2026. As assinaturas pagas terminam em 30 de abril de 2027; a AWS indica o Kiro.
  amazon-q-019:
    q: Como o Amazon Q Business responde a uma pergunta a partir dos próprios documentos de uma empresa?
    a: Com Retrieval Augmented Generation (RAG). Primeiro ele recupera os documentos relevantes e, em seguida, um modelo de linguagem grande redige a resposta com base neles.
  amazon-q-017:
    q: Um usuário do Amazon Q Business repete a mesma solicitação toda semana e quer compartilhá-la com colegas, sem escrever código. Qual recurso atende a essa necessidade?
    a: |-
      **Amazon Q Apps**. O usuário transforma a tarefa em um pequeno aplicativo e o publica na biblioteca.
      - O Q Business não aceita novos clientes desde 31 de julho de 2026.
---
O Amazon Q Developer ajuda a entender, criar, estender e operar aplicações na AWS. O Amazon Q Business trabalha com dados corporativos para responder a perguntas, resumir, gerar conteúdo e concluir tarefas. Ambos são baseados no Amazon Bedrock.

### Como funciona

1. O Amazon Q Developer fornece ajuda conversacional com aplicações na AWS, incluindo perguntas sobre arquitetura, recursos, práticas recomendadas e documentação.
2. O Amazon Q Business usa dados corporativos para responder a perguntas, resumir, gerar conteúdo e concluir tarefas. Suas respostas respeitam permissões e incluem citações.
3. Ambos os assistentes do Amazon Q usam o Amazon Bedrock e sua detecção automatizada de abuso.

### Dicas para a prova

- Se a questão mencionar um assistente para entender ou operar aplicações na AWS, pense em Amazon Q Developer, pois esse é o seu propósito.
- Se a questão mencionar um assistente que trabalha a partir de dados corporativos, pense em Amazon Q Business, pois ele responde a perguntas e conclui tarefas usando esses dados.
- Se a questão perguntar em que os assistentes do Amazon Q são baseados, pense em Amazon Bedrock, pois ambos o utilizam.
- Se a questão perguntar sobre as opções de preço do Amazon Q Developer, pense no nível gratuito e na assinatura paga Pro, ambos fechados para novas inscrições desde 15 de maio de 2026.
- Se a questão perguntar se novos clientes podem se inscrever no Amazon Q Business, pense que não, pois ele deixou de aceitar novos clientes em 31 de julho de 2026; clientes existentes podem continuar usando-o.

### Para lembrar

- Amazon Q Developer e Amazon Q Business são baseados no Amazon Bedrock.
- Amazon Q Apps: pequenos aplicativos compartilháveis criados por usuários do Q Business Pro, listados em uma biblioteca.
- O Amazon Q Developer tem um nível gratuito e uma assinatura paga Pro; sem novas inscrições desde 15 de maio de 2026, e as assinaturas pagas terminam em 30 de abril de 2027.
- O Amazon Q Business deixou de aceitar novos clientes em 31 de julho de 2026; a AWS indica o AWS Quick (anteriormente Amazon Quick Suite) para recursos semelhantes.
- Amazon Q Business: recuperação mais um modelo de linguagem (RAG).

> **Pegadinha:** O Amazon Q Business deixou de aceitar novos clientes, mas clientes existentes podem continuar usando-o.
