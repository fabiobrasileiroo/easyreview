---
source: 35d52fbb35cc
title: Elementos e técnicas de prompt
facts:
  definition: Engenharia de prompt é a prática de otimizar a entrada de texto para um LLM a fim de obter a resposta desejada em tarefas como classificação, resposta a perguntas, geração de código e escrita criativa.
  instructions: Modelos no Amazon Bedrock funcionam melhor com instruções simples, claras e completas que reduzem a ambiguidade, como nomear as categorias disponíveis para escolha.
  placement: Colocar a tarefa, instrução ou pergunta no final do prompt ajuda o modelo a focar no que ele precisa encontrar.
  output-indicator: Indicadores de saída definem restrições sobre a resposta que o modelo deve produzir, como um resumo em uma frase.
  zero-shot: Aprendizado zero-shot é a capacidade de um modelo executar uma tarefa em exemplos nunca vistos, sem dados de treinamento específicos da tarefa nem exemplos no prompt.
  few-shot: Prompting few-shot inclui alguns exemplos da tarefa no prompt, com seu formato de entrada e saída, tornando as respostas mais consistentes e precisas.
  chain-of-thought: Prompting chain-of-thought divide uma pergunta complexa em etapas lógicas menores, para que o modelo raciocine por etapas intermediárias antes de responder.
  negative: O Amazon Nova Canvas aceita um prompt negativo que lista elementos a manter fora da imagem, como "clouds, waves"; palavras de negação como "no" ou "without" no prompt principal têm efeito contrário porque o modelo não entende negação.
  template: Engenheiros de prompt criam templates e scripts reutilizáveis que os usuários personalizam, permitindo reutilizar prompts em toda a empresa.
  components: Um prompt pode combinar a tarefa, o contexto da tarefa, exemplos de demonstração e o texto de entrada para o modelo usar.
  good-examples: Bons exemplos few-shot são diversos, relevantes para a tarefa e tão complexos quanto a entrada real.
cards:
  prompt-engineering-001:
    q: Um prompt inclui três avaliações de exemplo com seus rótulos corretos de sentimento e, em seguida, uma nova avaliação para rotular. Qual é essa técnica?
    a: Prompting few-shot, que mostra exemplos da tarefa no prompt.
  prompt-engineering-002:
    q: Um prompt pede a um LLM que classifique um chamado sem nenhum exemplo. Qual é essa técnica?
    a: Prompting zero-shot.
  prompt-engineering-003:
    q: Um LLM erra problemas matemáticos de texto com várias etapas. Qual técnica de prompting o ajuda a raciocinar passo a passo?
    a: Prompting chain-of-thought, que pede ao modelo que avance por etapas intermediárias.
  prompt-engineering-004:
    q: Um gerador de imagens continua adicionando pessoas às fotos de produtos. Como mantê-las fora com o Amazon Nova Canvas?
    a: Liste "people" no prompt negativo. Escrever "no people" no prompt principal pode adicionar pessoas, pois o modelo não entende negação.
  prompt-engineering-005:
    q: Cite as partes de um prompt bem construído.
    a: Instruções (a tarefa), contexto, dados de entrada e um indicador de saída (o formato ou tamanho da resposta).
  prompt-engineering-006:
    q: Um prompt de resumo retorna respostas quase tão longas quanto o texto original. O que o prompt deve adicionar?
    a: Um indicador de saída, como "Resuma em uma frase."
  prompt-engineering-007:
    q: Por que um prompt para um modelo do Amazon Bedrock deve usar instruções claras e completas?
    a: Instruções claras e completas reduzem a ambiguidade sobre a tarefa.
  prompt-engineering-008:
    q: A engenharia de prompt é uma forma de alterar os pesos de um modelo?
    a: "Não. Ela altera apenas a entrada. É a personalização mais barata: sem treinamento, sem novo modelo."
  prompt-engineering-022:
    q: Um modelo escreve uma explicação correta, mas técnica demais para novos clientes. O que o prompt deixou de fora?
    a: Contexto, como quem lê a resposta, os limites a respeitar e os termos a usar. O modelo não consegue saber isso sozinho.
  prompt-engineering-023:
    q: Uma equipe adiciona exemplos no tom certo a um prompt e apaga as regras escritas. Agora as respostas soam corretas, mas omitem conteúdo obrigatório. Por quê?
    a: Exemplos mostram estilo e formato. Eles não substituem instruções claras; portanto, mantenha ambos e teste o conteúdo obrigatório.
---
Um prompt é tudo o que o modelo vê: a tarefa, o contexto, os dados a processar e como a resposta deve parecer. Técnicas como exemplos few-shot e chain-of-thought obtêm respostas melhores do mesmo modelo.

### Como funciona

| Elemento | Exemplo |
|---|---|
| Instrução | "Classifique a avaliação como positiva, negativa ou neutra." |
| Contexto | Quem lê a resposta, limites e definições: "Você é analista de suporte de uma companhia aérea." |
| Dados de entrada | O texto da avaliação |
| Indicador de saída | "Responda com uma palavra." |

| Técnica | O que você adiciona |
|---|---|
| Zero-shot | Apenas a instrução |
| One-shot / few-shot | Um ou alguns exemplos resolvidos |
| Chain-of-thought | Pedido para raciocinar passo a passo |
| Template de prompt | Prompt reutilizável com variáveis |
| Prompt negativo (imagens) | O que deixar de fora da imagem |

### Dicas para a prova

- Se a questão mencionar exemplos de entrada e saída no prompt, pense em prompting few-shot.
- Se a questão mencionar nenhum exemplo, pense em zero-shot.
- Se a questão mencionar resposta correta, mas inadequada ao leitor, pense em falta de contexto, pois o modelo não conhece o público.
- Se a questão mencionar raciocínio passo a passo para problemas complexos, pense em chain-of-thought.
- Se a questão mencionar manter algo fora de uma imagem gerada, pense em prompt negativo.

### Para lembrar

- Instruções claras e específicas; pergunta no final; informe o formato de saída.
- Few-shot melhora a consistência e reduz erros de interpretação. Varie os exemplos e mantenha as instruções.

> **Pegadinha:** "Single-shot" ou "one-shot" significa um exemplo no prompt, não uma execução de treinamento. Nenhuma dessas técnicas treina o modelo.
