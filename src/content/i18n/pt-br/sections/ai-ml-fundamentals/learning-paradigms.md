---
source: 840e24b4cfb5
title: Aprendizado supervisionado, não supervisionado e por reforço
facts:
  supervised: O aprendizado supervisionado treina em dados cujas entradas vêm com valores de destino (rótulos).
  classification: Quando o destino é categórico, o problema é de classificação, seja binária (uma de duas classes) ou multiclasse (uma de várias classes).
  regression: Quando o destino é um número contínuo, o problema é de regressão, como prever o preço de um imóvel a partir de suas características.
  unsupervised: O aprendizado não supervisionado trabalha em dados sem rótulos e descobre padrões, como agrupamentos neles.
  unsupervised-tasks: Os tipos de problemas não supervisionados incluem agrupamento (clustering, agrupar itens semelhantes), redução de dimensionalidade (manter os atributos mais relevantes), detecção de anomalias (encontrar itens raros, como fraude bancária) e estimativa de densidade.
  reinforcement: No aprendizado por reforço, um agente aprende por tentativa e erro em um ambiente, escolhendo ações para maximizar sua recompensa de longo prazo.
  self-supervised: Modelos de base (foundation models) são treinados em dados amplos e não rotulados, aprendendo a prever o próximo item em uma sequência em vez de aprender a partir de rótulos humanos.
  semi-supervised: "O aprendizado semissupervisionado combina uma pequena quantidade de dados rotulados com uma grande quantidade de dados não rotulados: um modelo parcialmente treinado nos dados rotulados rotula o restante (pseudo-rotulagem) e o treinamento continua em ambos."
  knn: O algoritmo SageMaker AI k-nearest neighbors (k-NN) classifica uma amostra com o rótulo mais frequente entre os k pontos mais próximos ou, para regressão, retorna a média dos valores deles.
cards:
  ai-ml-fundamentals-007:
    q: Um banco tem registros de empréstimos passados rotulados como "quitado" ou "inadimplente" e quer prever o rótulo para novos solicitantes. Qual tipo de aprendizado e tipo de problema se encaixam?
    a: Aprendizado supervisionado, classificação binária. Os dados têm rótulos e o destino é uma de duas classes.
  ai-ml-fundamentals-008:
    q: Um varejista quer prever o valor de vendas do próximo mês para cada loja com base em dados passados. Qual tipo de problema de ML é esse?
    a: Regressão, porque o destino é um número contínuo.
  ai-ml-fundamentals-009:
    q: Uma empresa de streaming quer agrupar assinantes por hábitos de visualização semelhantes, sem grupos predefinidos. Qual técnica de ML se encaixa?
    a: Agrupamento (clustering), uma técnica de aprendizado não supervisionado que encontra agrupamentos em dados não rotulados.
  ai-ml-fundamentals-010:
    q: Um robô aprende a andar tentando movimentos e recebendo uma recompensa quando permanece em pé. Qual tipo de aprendizado é esse?
    a: Aprendizado por reforço. Um agente aprende a partir de recompensas pelas suas ações em um ambiente.
  ai-ml-fundamentals-011:
    q: Classificar e-mails de suporte em um de cinco tópicos é qual tipo de classificação?
    a: Classificação multiclasse. A classificação binária tem exatamente duas classes.
  ai-ml-fundamentals-012:
    q: Modelos de base (foundation models) precisam de humanos para rotular seus dados de pré-treinamento?
    a: |-
      Não. Eles fazem pré-treinamento em dados amplos não rotulados prevendo o próximo item em uma sequência (autossupervisionado).
      Dados rotulados entram depois, para ajuste fino (fine-tuning).
  ai-ml-fundamentals-013:
    q: Uma empresa não tem rótulos e quer sinalizar transações incomuns de cartão de crédito. Qual abordagem de ML se encaixa?
    a: Detecção de anomalias não supervisionada, que encontra itens raros que diferem do restante dos dados.
  ai-ml-fundamentals-027:
    q: Qual abordagem de aprendizado combina um conjunto pequeno de dados rotulados com um conjunto grande de dados não rotulados?
    a: Aprendizado semissupervisionado. O modelo treina nos exemplos rotulados, rotula os dados não rotulados (pseudo-rotulagem) e continua treinando em ambos.
---
Um modelo aprende de uma de três maneiras: a partir de exemplos rotulados (supervisionado), encontrando estrutura em dados não rotulados (não supervisionado) ou a partir de recompensas pelas suas ações (por reforço). Os dados que você tem e a resposta que você quer definem qual deles se encaixa.

### Como funciona

1. **Supervisionado:** cada exemplo de treinamento tem a resposta certa. Uma resposta categórica é classificação; um número é regressão.
2. **Não supervisionado:** sem respostas nos dados. O modelo agrupa (clustering), comprime (redução de dimensionalidade) ou identifica outliers (detecção de anomalias).
3. **Por reforço:** um agente age em um ambiente, recebe recompensas ou penalidades e aprende as ações que compensam ao longo do tempo.
4. **Autossupervisionado:** modelos de base criam seu próprio sinal de treinamento a partir de texto ou imagens não rotulados, como prever a próxima palavra.

| Problema | Destino | Aprendizado |
|---|---|---|
| Classificação binária | Uma de duas classes | Supervisionado |
| Classificação multiclasse | Uma de várias classes | Supervisionado |
| Regressão | Um número | Supervisionado |
| Clustering | Sem destino, achar grupos | Não supervisionado |
| Detecção de anomalias | Sem destino, achar outliers | Não supervisionado |

### Dicas para a prova

- Se a questão mencionar dados históricos rotulados e uma resposta sim/não ou de categoria, pense em classificação, porque o destino é categórico.
- Se a questão mencionar prever um valor, preço ou contagem, pense em regressão, porque o destino é contínuo.
- Se a questão mencionar agrupar clientes sem grupos predefinidos, pense em agrupamento (clustering), porque não há rótulos.
- Se a questão mencionar recompensas, penalidades ou tentativa e erro, pense em aprendizado por reforço.

### Para lembrar

- Rótulos presentes: supervisionado. Rótulos ausentes: não supervisionado.
- Clustering, redução de dimensionalidade e detecção de anomalias são não supervisionados.

> **Pegadinha:** Prever uma de várias categorias ainda é classificação (multiclasse), não regressão, mesmo quando as categorias são numeradas.
