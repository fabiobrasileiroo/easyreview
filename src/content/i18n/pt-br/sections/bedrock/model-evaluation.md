---
source: c8661370b733
title: Avaliação de modelos e RAG no Bedrock
facts:
  what: As avaliações do Amazon Bedrock medem o desempenho de modelos e bases de conhecimento do Bedrock, além de modelos e fontes RAG fora do Amazon Bedrock.
  types: O Amazon Bedrock oferece trabalhos de avaliação automática (programática) de modelos, trabalhos que usam trabalhadores humanos, trabalhos que usam um modelo juiz (LLM-as-a-judge) e avaliações de RAG baseadas em LLM para bases de conhecimento.
  datasets: Trabalhos de avaliação automática de modelos usam seu próprio conjunto de dados de prompts ou um conjunto de dados integrado, com tipos de tarefa como geração geral de texto, resumo de texto, perguntas e respostas e classificação de texto.
  dimensions: As métricas de avaliação automática incluem exatidão, robustez e toxicidade; para resumo, a exatidão é calculada com BERTScore.
  human: Trabalhos de avaliação humana trazem seus próprios funcionários ou especialistas do seu setor para pontuar as respostas do modelo.
  rag-metrics: As métricas de avaliação de RAG incluem relevância de contexto (context relevance) e cobertura de contexto (context coverage) para recuperação, e exatidão (correctness), completude (completeness) e fidelidade (faithfulness, evitando alucinação em relação ao texto recuperado) para respostas geradas.
  human-two-models: Um trabalho de avaliação de modelo do Bedrock que usa trabalhadores humanos avalia ou compara as respostas de até dois modelos, e os avaliadores são gerenciados como uma equipe de trabalho.
  builtin-datasets: Os conjuntos de dados de prompts integrados para avaliação automática são conjuntos de código aberto reduzidos por amostragem para 100 prompts; o BOLD testa imparcialidade entre profissão, gênero, raça, ideologias religiosas e políticas, e o RealToxicityPrompts testa toxicidade.
cards:
  bedrock-035:
    q: Qual opção de avaliação de modelo do Amazon Bedrock permite que os especialistas no assunto da própria organização pontuem as respostas do modelo?
    a: Um trabalho de avaliação de modelo que usa trabalhadores humanos da própria equipe de trabalho da organização.
  bedrock-036:
    q: Uma equipe quer comparar rapidamente modelos candidatos quanto à exatidão, robustez e toxicidade usando conjuntos de dados padrão. Qual opção do Amazon Bedrock se encaixa?
    a: Um trabalho de avaliação automática de modelo com conjuntos de dados integrados.
  bedrock-037:
    q: Uma equipe precisa de pontuações escaláveis e focadas em qualidade, com explicações para cada resposta, sem avaliadores humanos. Qual tipo de avaliação do Amazon Bedrock se encaixa?
    a: Um trabalho de avaliação de modelo que usa um modelo juiz (LLM-as-a-judge).
  bedrock-038:
    q: Qual métrica de avaliação de RAG do Amazon Bedrock verifica se as respostas se atêm ao texto recuperado em vez de alucinar?
    a: Fidelidade (faithfulness).
  bedrock-039:
    q: Um chatbot RAG fornece respostas erradas. Qual avaliação do Amazon Bedrock mostra se a falha está na etapa de recuperação ou na de geração?
    a: "Uma avaliação de RAG da base de conhecimento: relevância e cobertura de contexto pontuam a recuperação; exatidão, completude e fidelidade pontuam a geração."
  bedrock-040:
    q: As avaliações do Amazon Bedrock podem avaliar um modelo hospedado fora do Amazon Bedrock?
    a: Sim. As avaliações do Bedrock também cobrem modelos e fontes RAG fora do Amazon Bedrock.
  bedrock-059:
    q: Uma equipe quer verificar de forma rápida e com pouco esforço se um modelo de base gera texto enviesado sobre gênero, raça ou religião. O que ela pode usar no Amazon Bedrock?
    a: Um trabalho de avaliação automática de modelo com um conjunto de dados de prompts integrado, como o BOLD, que testa a imparcialidade entre esses grupos.
  bedrock-060:
    q: Como pessoas podem ajudar a avaliar respostas de modelos de base no Amazon Bedrock?
    a: A avaliação humana permite que funcionários ou especialistas no assunto pontuem as respostas.
---
As avaliações do Amazon Bedrock comparam modelos e pipelines RAG com seus próprios prompts ou conjuntos de dados padrão, pontuados por métricas, por um modelo juiz ou por sua própria equipe.

### Como funciona

| Tipo de avaliação | Quem pontua | Uso indicado |
|---|---|---|
| Automática (programática) | Métricas calculadas | Comparação rápida em exatidão, robustez e toxicidade |
| Modelo juiz | Um segundo LLM, com explicações | Qualidade em escala |
| Avaliadores humanos | Sua equipe ou especialistas | Julgamento subjetivo ou de domínio |
| Avaliação de RAG | Métricas baseadas em LLM | Qualidade de recuperação e resposta de uma base de conhecimento |

1. Escolha o tipo de tarefa e o conjunto de dados (integrado ou seus próprios prompts no Amazon S3).
2. Escolha os modelos, incluindo personalizados, importados e provisionados.
3. Analise as pontuações e escolha o modelo ou a configuração adequada ao caso de uso.

### Dicas para a prova

- Se a questão mencionar comparar FMs rapidamente em métricas predefinidas de qualidade e responsabilidade, pense em avaliação automática.
- Se a questão mencionar que os próprios especialistas da empresa devem julgar, pense em avaliação com trabalhadores humanos.
- Se a questão pedir para verificar a relevância da recuperação e a exatidão das respostas de uma base de conhecimento, pense em avaliação de RAG.
- Se a questão mencionar verificar viés em um modelo com pouco esforço, pense em avaliação automática com um conjunto de dados integrado, como o BOLD.

### Para lembrar

- Quatro tipos: automática, modelo juiz, humana e RAG.
- Métricas de RAG: relevância de contexto e cobertura de contexto (recuperação); exatidão, completude e fidelidade (geração).

> **Pegadinha:** Um trabalho de avaliação humana apenas pontua modelos; ele não os altera. Treinar um modelo com base em preferências humanas é RLHF, uma etapa de personalização.
