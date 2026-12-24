---
source: 4497bac8b1ff
title: O que a IA generativa faz bem e onde ela falha
facts:
  adaptability: Modelos de base adaptam-se a uma ampla variedade de tarefas a partir de prompts de entrada, como resposta a perguntas, processamento de linguagem e classificação de imagens.
  uses: Usos comuns de IA generativa incluem atendimento ao cliente, tradução de idiomas, geração de conteúdo e redação publicitária.
  hallucination: Uma alucinação (hallucination) é uma saída de um modelo de IA generativa que é inconsistente, factualmente incorreta ou sem relação com o prompt de entrada.
  unreliable: Modelos de base podem dar respostas não confiáveis que são inadequadas, tóxicas ou incorretas, além de poderem absorver vieses de seus dados de treinamento.
  inaccurate: A IA generativa pode produzir informações imprecisas ou enganosas porque se baseia em padrões dos seus dados de treinamento, podendo refletir vieses ou imprecisões desses dados.
  nondeterministic: Um modelo amostra cada próximo token a partir de uma distribuição de probabilidade, de modo que o mesmo prompt pode gerar respostas diferentes; uma temperature menor torna as respostas mais determinísticas.
  interpretability: Interpretabilidade do modelo é a capacidade de compreender e explicar o raciocínio por trás das saídas de um modelo.
  rag-grounding: Retrieval augmented generation (RAG) fundamenta a saída de um modelo em documentos recuperados para a solicitação, o que ajuda a reduzir alucinações.
cards:
  generative-ai-027:
    q: Um chatbot cita com confiança uma política da empresa que não existe. Como isso é chamado?
    a: Alucinação (hallucination), uma saída factualmente incorreta ou não fundamentada na entrada.
  generative-ai-028:
    q: Usuários percebem que a mesma pergunta feita a um LLM gera respostas diferentes a cada vez. Por quê?
    a: LLMs são não determinísticos; eles amostram cada token a partir de uma distribuição de probabilidade. Uma temperature menor torna as respostas mais consistentes.
  generative-ai-029:
    q: Qual técnica reduz alucinações ao fornecer ao modelo documentos relevantes da empresa a cada solicitação?
    a: Retrieval augmented generation (RAG), que fundamenta as respostas no conteúdo recuperado.
  generative-ai-030:
    q: Cite três vantagens da IA generativa para um negócio.
    a: "Quaisquer três entre: adaptabilidade a diversas tarefas, interação conversacional, geração rápida de conteúdo (texto, imagens, código), tradução e sumarização em escala."
  generative-ai-031:
    q: Cite três desvantagens das soluções de IA generativa.
    a: "Quaisquer três entre: alucinações (imprecisão), saída não determinística, viés dos dados de treinamento, saída tóxica ou inadequada, interpretabilidade limitada."
  generative-ai-032:
    q: Um banco precisa explicar exatamente por que cada empréstimo foi negado, para atender aos reguladores. Um grande modelo generativo é uma boa escolha para essa decisão?
    a: Não por si só. LLMs têm interpretabilidade limitada, portanto um modelo mais simples e explicável (ou regras) é mais adequado para decisões reguladas.
---
A IA generativa é flexível: um único modelo escreve, resume, traduz e conversa. Essa mesma flexibilidade a torna não confiável em aspectos importantes: ela pode inventar fatos, responder de forma diferente a cada vez e repetir o viés presente em seus dados.

### Como funciona

| Vantagens | Desvantagens |
|---|---|
| Adapta-se a muitas tarefas via prompt | Alucinações: saída confiante, mas errada |
| Conversação natural | Não determinismo: respostas diferentes ao mesmo prompt |
| Geração rápida de conteúdo | Viés e toxicidade aprendidos dos dados |
| Resumos e tradução em escala | Difícil interpretar o porquê da resposta |

1. Alucinações decorrem da previsão de texto provável, não da consulta a fatos; fundamentar com RAG e validar saídas reduz esse problema.
2. O não determinismo vem da amostragem; uma temperature menor reduz a variação.
3. O viés vem dos dados de treinamento; dados curados, guardrails e avaliação ajudam a reduzi-lo.

### Dicas para a prova

- Se a questão mencionar fatos inventados, porém plausíveis, pense em alucinação.
- Se a questão mencionar mesma entrada, saída diferente, pense em não determinismo.
- Se a questão mencionar que as decisões precisam ser explicadas a reguladores, pense em interpretabilidade limitada; prefira um modelo explicável.

### Para lembrar

- Alucinação = saída inconsistente, incorreta ou fora do prompt.
- RAG fundamenta as respostas; temperature menor as torna consistentes.

> **Pegadinha:** Reduzir a temperature torna as respostas consistentes, não verdadeiras. Um modelo pode repetir a mesma alucinação todas as vezes.
