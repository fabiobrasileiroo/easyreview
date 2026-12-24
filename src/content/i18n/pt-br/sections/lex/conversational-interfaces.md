---
source: 226dd57f2777
title: Interfaces conversacionais
facts:
  purpose: O Amazon Lex V2 cria interfaces conversacionais para aplicativos usando voz e texto, com compreensão de linguagem natural (NLU) e reconhecimento automático de fala (ASR).
  no-expertise: O Amazon Lex não exige conhecimento em deep learning; você define o fluxo básico da conversa no console e o Lex gerencia o diálogo.
  channels: Chatbots do Lex podem ser adicionados a dispositivos móveis, aplicativos web e plataformas de chat.
  intents: Uma intenção (intent) do Lex descreve o objetivo de um usuário e especifica um nome, expressões de exemplo e como atendê-la; a AWS recomenda o Lambda para o atendimento (fulfillment), ou o Lex pode retornar as informações coletadas ao aplicativo cliente para que ele mesmo atenda à intenção.
  slots: Slots são os parâmetros necessários para uma intenção; o Lex solicita ao usuário cada valor de slot obrigatório antes de atender à intenção, e cada slot tem um tipo de slot integrado ou personalizado.
  kendra-search: O Amazon Lex V2 pode usar AMAZON.KendraSearchIntent para pesquisar documentos indexados pelo Amazon Kendra.
  languages: Um bot do Amazon Lex V2 pode ter um ou mais idiomas, e cada idioma é configurado separadamente.
  connect: Um fluxo no Amazon Connect Customer (antigo Amazon Connect) pode usar um bot do Lex para entender o que quem liga diz ou pressiona, e o Lex também alimenta mensagens interativas no chat.
  scaling: O Amazon Lex V2 escala automaticamente sem infraestrutura para provisionar, e você paga apenas pelas solicitações de fala ou texto feitas.
cards:
  lex-001:
    q: Uma empresa quer um chatbot em seu site que entenda perguntas digitadas e faladas dos clientes. Qual serviço da AWS se encaixa?
    a: Amazon Lex, que cria interfaces conversacionais com voz e texto.
  lex-002:
    q: Quais dois recursos o Amazon Lex combina para bots de voz?
    a: Reconhecimento automático de fala (ASR) e compreensão de linguagem natural (NLU).
  lex-003:
    q: Uma equipe precisa de especialistas em machine learning para criar um bot com o Amazon Lex?
    a: Não. Você define o fluxo da conversa no console e o Lex gerencia o diálogo.
  lex-004:
    q: Qual serviço da AWS pode criar uma interface conversacional que aceita voz e texto?
    a: O Amazon Lex cria interfaces conversacionais usando reconhecimento de fala e compreensão de linguagem natural.
  lex-005:
    q: Onde uma equipe pode implantar um chatbot criado com o Amazon Lex?
    a: Em dispositivos móveis, aplicativos web e plataformas de chat.
---
O Amazon Lex cria chatbots e bots de voz. Ele entende o que o usuário quer dizer, gerencia a conversa e se integra a canais web, móveis e de chat.

### Como funciona

1. Defina as intenções que o bot atende e as informações de que precisa do usuário.
2. O Lex reconhece a fala (ASR) e compreende a solicitação (NLU).
3. O Lex coleta os valores de slot obrigatórios e, em seguida, invoca uma função Lambda para o atendimento ou retorna as informações ao aplicativo cliente para atender à intenção.
4. Publique o bot em plataformas web, móveis ou de chat.
5. Em uma central de atendimento, chame o bot a partir de um fluxo do Amazon Connect. O Lex escala por conta própria conforme o número de conversas.

### Dicas para a prova

- Se a questão disser que um bot do Lex deve pesquisar documentos indexados, pense na intenção de pesquisa do Amazon Kendra, pois ela pesquisa em um índice do Amazon Kendra.
- Se a questão mencionar chatbot ou interface conversacional, pense em Amazon Lex.
- Se a questão mencionar autoatendimento por voz em uma central de atendimento, pense em Amazon Connect com Amazon Lex, pois o fluxo usa o bot para entender quem liga.
- Se a questão disser que o bot deve coletar detalhes antes de agir, pense em slots de uma intenção atendida pelo Lambda.

### Para lembrar

- Lex = ASR + NLU para conversas.
- Um bot pode atender a vários idiomas, cada um configurado separadamente.
- Sem servidores para dimensionar; pague por solicitação de fala ou texto.

> **Pegadinha:** O Lex cria a conversa, não a voz. Transformar texto em fala é função do Amazon Polly.
