---
source: 7730d017c899
title: Tokens, prompts e embeddings
facts:
  token: Um token é uma sequência de caracteres que um modelo lê ou prevê como uma unidade de significado, como uma palavra, parte de uma palavra ("-ed"), um sinal de pontuação ou uma expressão comum.
  prompt: Um prompt é a entrada fornecida a um modelo para orientar sua resposta; ele pode conter instruções, contexto da tarefa, exemplos de saídas ou texto para o modelo usar.
  inference: Inferência de modelo é o processo em que um modelo de base gera uma saída (resposta) a partir de uma entrada fornecida (prompt).
  embedding: Um embedding transforma uma entrada em um vetor numérico para que objetos possam ser comparados por similaridade, como duas frases com significado semelhante ou uma imagem e uma legenda.
  word-vectors: LLMs representam palavras como vetores multidimensionais (word embeddings), de modo que palavras com significados semelhantes ficam próximas entre si e o modelo consegue capturar relações entre elas.
  model-parameters: Parâmetros do modelo são valores que definem um modelo e como ele interpreta a entrada e gera respostas; os provedores os controlam, e a personalização de modelo os atualiza para criar um novo modelo.
  context-window: A janela de contexto é a quantidade máxima de texto, medida em tokens, que um LLM pode processar em uma única chamada de inferência; excedê-la causa falhas de inferência.
  shared-window: "A janela de contexto armazena mais do que a pergunta do usuário: o prompt de sistema, os trechos adicionados por RAG e os tokens gerados também ocupam espaço nela."
  overflow: Quando a janela de contexto transborda, informações essenciais podem ser perdidas e a saída pode ficar incompleta.
  manage-context: Resumir a conversa, manter apenas os turnos recentes e incluir somente trechos relevantes mantém o prompt dentro dos limites em sessões longas.
  output-limit: Uma configuração de comprimento de resposta limita quantos tokens o modelo retorna.
  trim: Os prompts devem ser os mais curtos possíveis enquanto ainda atendem aos requisitos de desempenho; encurte-os por meio de testes cuidadosos.
cards:
  generative-ai-009:
    q: O que é um token em um modelo de linguagem grande?
    a: Uma unidade de texto que o modelo lê ou prevê, como uma palavra, parte de uma palavra, um sinal de pontuação ou uma expressão comum.
  generative-ai-010:
    q: Uma equipe de busca quer encontrar documentos com significado semelhante mesmo quando não compartilham palavras-chave. Qual representação torna isso possível?
    a: Embeddings, vetores numéricos em que significados semelhantes ficam próximos, tornando a similaridade uma distância entre vetores.
  generative-ai-011:
    q: Qual é a diferença entre um token e um embedding?
    a: |-
      Um token é uma unidade de texto que o modelo processa.
      Um embedding é um vetor numérico que representa o significado de textos (ou imagens) para comparação.
  generative-ai-012:
    q: O que é "inferência" para um modelo de base?
    a: O modelo gerando uma saída (resposta) a partir de uma entrada (prompt).
  generative-ai-013:
    q: É possível alterar os parâmetros de um modelo de base editando seu prompt?
    a: |-
      Não. Os parâmetros (pesos) só mudam por meio da personalização do modelo, como fine-tuning, que cria um novo modelo personalizado.
      Prompts apenas orientam uma resposta.
  generative-ai-039:
    q: Um modelo precisa ler um contrato de 400 páginas em uma única solicitação. Qual propriedade do modelo decide se ele cabe?
    a: A janela de contexto, o número máximo de tokens que o modelo pode processar em uma chamada.
  generative-ai-049:
    q: Os usuários digitam perguntas curtas, mas cada solicitação consome milhares de tokens. De onde eles podem vir?
    a: Do prompt de sistema, dos exemplos, dos trechos recuperados e dos turnos anteriores. Todos são entradas que o modelo processa.
  generative-ai-051:
    q: As respostas de um modelo param no meio de uma frase, mesmo com entradas curtas. Qual configuração deve ser verificada?
    a: O comprimento máximo da resposta. Se estiver muito baixo, a resposta termina antes de ser concluída.
  generative-ai-052:
    q: Um prompt quase não cabe na janela de contexto. Como ele deve ser reduzido com segurança?
    a: Remova textos repetidos e desnecessários, mantenha as instruções essenciais e as evidências relevantes, deixe espaço para a resposta e teste novamente.
  generative-ai-053:
    q: Uma empresa pode aumentar a janela de contexto do modelo que usa para comportar documentos mais longos?
    a: Não. A janela é uma propriedade do modelo. Envie menos conteúdo, resuma-o ou escolha um modelo com uma janela maior.
---
Os modelos não enxergam palavras; eles enxergam tokens e comparam significados com embeddings. Ambos determinam custo e qualidade: você paga por token, e os embeddings viabilizam a busca semântica e a geração aumentada por recuperação (RAG).

### Como funciona

1. O texto de um prompt é dividido em tokens; o modelo prevê a resposta um token por vez (inferência).
2. Um modelo de embedding transforma texto ou imagens em vetores numéricos.
3. Vetores com significado semelhante ficam próximos entre si, permitindo que um banco de dados vetorial encontre conteúdo relacionado por distância.
4. Tudo em uma mesma chamada compartilha a janela de contexto: instruções, exemplos, trechos recuperados, turnos anteriores e a resposta. Entradas longas deixam menos espaço para a resposta.

### Dicas para a prova

- Se a questão mencionar preços ou limites contados em unidades de texto, pense em tokens.
- Se a questão mencionar similaridade semântica, busca vetorial ou banco de dados vetorial, pense em embeddings.
- Se a questão mencionar esquecimento de turnos iniciais, respostas fracas em documentos longos ou problemas que aumentam com o tamanho, pense em janela de contexto cheia, porque o modelo tem capacidade, mas não tem espaço.
- Se a questão mencionar uma conversa longa, pense em resumir turnos mais antigos, porque cada turno adiciona tokens.
- Se a questão mencionar alterar o comportamento do modelo permanentemente, pense em personalização dos parâmetros do modelo, não no prompt.

### Para lembrar

- Token: unidade de texto. Embedding: vetor numérico que captura significado.
- Inferência: entra prompt, sai resposta.
- Janela de contexto: o máximo de tokens que uma chamada comporta, somando entrada e saída.

> **Pegadinha:** Um token nem sempre é uma palavra inteira. Partes de palavras e pontuação também são tokens, portanto a contagem de tokens geralmente é maior que a contagem de palavras.
