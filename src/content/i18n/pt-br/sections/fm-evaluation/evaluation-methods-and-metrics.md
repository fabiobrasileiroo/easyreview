---
source: 30d7d73eba1b
title: Métodos e métricas de avaliação
facts:
  combine: Uma estratégia de avaliação de IA generativa normalmente combina avaliação automatizada baseada em métricas, baseada em modelo (LLM-as-a-judge) e avaliação humana.
  golden: Um conjunto de dados de avaliação "golden" de alta qualidade, curado por humanos, com perguntas e respostas, construído a partir de logs reais, exemplos de especialistas e casos extremos sintéticos, é a base dos testes de IA generativa.
  rouge: ROUGE (Recall-Oriented Understudy for Gisting Evaluation) mede a sobreposição de n-gramas entre o texto gerado e o texto de referência, com foco em recall, e é normalmente usado para sumarização e resposta a perguntas.
  bleu: BLEU (Bilingual Evaluation Understudy) mede a sobreposição de n-gramas com foco em precisão, penaliza saídas muito curtas e é normalmente usado para tradução automática.
  bertscore: BERTScore compara embeddings do texto gerado e do texto de referência, capturando a similaridade semântica mesmo quando a redação é diferente.
  human: Avaliadores humanos classificam saídas em uma escala ou comparam duas saídas (teste A/B); isso atende bem a critérios subjetivos, mas é lento, caro e pode ser inconsistente.
  judge: LLM-as-a-judge usa um LLM para pontuar as saídas de outro; é mais barato e rápido do que a revisão humana, mas pode herdar os vieses do juiz, portanto humanos devem permanecer no circuito para decisões críticas.
  judge-family: Para evitar viés de autopreferência, use um modelo juiz de uma família de modelos diferente daquela do modelo avaliado.
  faithfulness: Métricas baseadas em modelo incluem fidelidade (faithfulness/groundedness), que verifica se a saída é consistente com o contexto de origem, além de relevância para a consulta, coerência e aderência ao estilo.
  perplexity: Perplexidade é uma métrica intrínseca de modelagem de linguagem baseada na probabilidade que o modelo atribui ao texto de teste; uma perplexidade menor indica que o modelo prevê melhor o texto, mas nem sempre corresponde ao julgamento humano.
cards:
  fm-evaluation-001:
    q: Qual métrica é adequada para um modelo que traduz descrições de produtos do inglês para o espanhol comparando com traduções de referência?
    a: BLEU, uma métrica de precisão de n-gramas criada para tradução automática.
  fm-evaluation-002:
    q: Qual métrica compara os resumos de um modelo com resumos de referência pela sobreposição de palavras, com foco em recall?
    a: ROUGE (Recall-Oriented Understudy for Gisting Evaluation).
  fm-evaluation-003:
    q: Duas respostas dizem a mesma coisa com palavras diferentes. Qual métrica ainda as avalia como semelhantes?
    a: BERTScore, que compara embeddings para medir similaridade semântica em vez de sobreposição exata de palavras.
  fm-evaluation-004:
    q: Uma equipe precisa pontuar milhares de respostas de chatbot quanto à utilidade todos os dias, a baixo custo. Qual abordagem de avaliação escala melhor?
    a: LLM-as-a-judge, com um modelo juiz de outra família, mais revisão humana para decisões críticas.
  fm-evaluation-005:
    q: Quando a avaliação humana é a melhor escolha para um modelo de IA generativa?
    a: Para qualidades subjetivas como tom, estilo ou voz da marca, e para decisões críticas, aceitando que é lenta e cara.
  fm-evaluation-006:
    q: O que uma equipe deve construir primeiro para avaliar uma nova aplicação de IA generativa de forma consistente?
    a: Um conjunto de dados golden curado de prompts e respostas esperadas que represente o uso real, incluindo casos extremos.
  fm-evaluation-007:
    q: Uma pontuação ROUGE alta prova que um resumo está factualmente correto?
    a: Não. O ROUGE conta a sobreposição de palavras com uma referência; um resumo pode compartilhar palavras e ainda estar errado. Verifique a fidelidade (faithfulness) também.
  fm-evaluation-008:
    q: Por que um LLM juiz deve vir de uma família de modelos diferente do modelo que ele avalia?
    a: Modelos tendem a preferir saídas semelhantes às suas próprias (viés de autopreferência).
  fm-evaluation-013:
    q: Uma equipe compara dois modelos de linguagem pela perplexidade no mesmo texto de teste. Qual resultado é melhor?
    a: "A menor perplexidade: o modelo prevê melhor o texto de teste. É uma métrica intrínseca e pode não coincidir com o julgamento humano, portanto combine-a com métricas de tarefa ou revisão humana."
---
Avaliar IA generativa exige várias perspectivas ao mesmo tempo: métricas automáticas contra respostas de referência, um modelo atuando como juiz e revisores humanos para o que só pessoas conseguem julgar. Todas elas precisam de um bom conjunto de dados de avaliação.

### Como funciona

| Método | Mede | Ideal para |
|---|---|---|
| ROUGE | Sobreposição de palavras (recall) | Sumarização |
| BLEU | Sobreposição de palavras (precisão) | Tradução |
| BERTScore | Similaridade semântica (embeddings) | Texto em geral |
| LLM-as-a-judge | Fidelidade, relevância, coerência, estilo | Escala, iteração rápida |
| Avaliação humana | Notas e preferências A/B | Casos subjetivos e críticos |
| Conjuntos de benchmark | Tarefas padrão com respostas conhecidas | Comparação de modelos |

1. Construa um conjunto de dados golden a partir de logs reais, exemplos de especialistas e casos extremos sintéticos.
2. Execute métricas automáticas e um LLM juiz a cada alteração.
3. Envie os casos críticos ou subjetivos para revisores humanos.

### Dicas para a prova

- Se a questão mencionar qualidade de tradução, pense em BLEU.
- Se a questão mencionar qualidade de sumarização, pense em ROUGE (ou BERTScore para significado).
- Se a questão mencionar pontuação de qualidade escalável e automatizada com explicações, pense em LLM-as-a-judge.
- Se a questão mencionar qualidade subjetiva ou aprovação final, pense em avaliação humana.

### Para lembrar

- ROUGE = recall, resumos. BLEU = precisão, tradução.
- Juiz de outra família de modelos; humanos para decisões críticas.

> **Pegadinha:** Métricas automáticas de sobreposição exigem uma resposta de referência e premiam palavras iguais, não veracidade ou tom. Combine-as com verificações de fidelidade ou revisão humana.
