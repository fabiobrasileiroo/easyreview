---
source: 9c219a51889a
title: Algoritmos comuns e famílias de modelos
facts:
  linear: O algoritmo SageMaker AI Linear Learner aprende uma função linear para regressão ou uma função de limiar linear para classificação.
  logistic: A regressão logística é um algoritmo de classificação que retorna probabilidades, as quais são comparadas a um limiar para atribuir uma classe.
  trees: O XGBoost é um algoritmo de árvores com gradient boosting que combina um conjunto (ensemble) de modelos mais simples e fracos.
  tree-transparency: Modelos mais simples, como árvores de decisão e regressão linear, são mais transparentes e mais fáceis de interpretar do que redes neurais profundas.
  kmeans: O K-means encontra agrupamentos discretos nos dados, nos quais os membros de um grupo são o mais semelhantes possível entre si e o mais diferentes possível dos outros grupos, como clientes de alto, médio e baixo gasto.
  cnn: Redes neurais convolucionais (CNNs) usam camadas ocultas que aplicam convoluções, o que as torna muito úteis para classificação e reconhecimento de imagens.
  rnn: Redes neurais recorrentes (RNNs) processam entradas uma etapa por vez em sequência e são usadas para sequências como previsão de séries temporais, como no algoritmo SageMaker AI DeepAR.
  multi-label: A classificação de imagens multirrótulo marca uma imagem com cada rótulo aplicável, e a detecção de objetos encontra e classifica pessoas e objetos dentro de uma imagem.
cards:
  ai-ml-fundamentals-019:
    q: Para classificação e reconhecimento de imagens, qual propriedade torna uma rede neural convolucional (CNN) útil?
    a: Uma rede neural convolucional usa camadas ocultas que aplicam convoluções, tornando-a útil para classificação e reconhecimento de imagens.
  ai-ml-fundamentals-020:
    q: Qual tipo de rede neural processa sequências uma etapa por vez, por exemplo na previsão de séries temporais?
    a: Uma rede neural recorrente (RNN), como a usada por trás do SageMaker AI DeepAR. Mais tarde, os transformers substituíram as RNNs na maioria das tarefas de linguagem.
  ai-ml-fundamentals-021:
    q: Qual algoritmo agrupa clientes em um número escolhido de segmentos por similaridade, sem rótulos?
    a: Agrupamento (clustering) K-means.
  ai-ml-fundamentals-022:
    q: Um modelo deve prever se um cliente vai cancelar (sim ou não) e informar uma probabilidade. Qual algoritmo clássico se encaixa?
    a: Regressão logística, um algoritmo de classificação que gera probabilidades.
  ai-ml-fundamentals-023:
    q: Qual algoritmo clássico prevê um valor contínuo, como preço, a partir de uma soma ponderada de atributos (features)?
    a: Regressão linear (por exemplo, SageMaker AI Linear Learner).
  ai-ml-fundamentals-024:
    q: Qual é a diferença entre classificação multiclasse e multirrótulo?
    a: |-
      Multiclasse atribui exatamente uma classe entre várias.
      Multirrótulo atribui todos os rótulos aplicáveis, então um item pode receber vários.
  ai-ml-fundamentals-025:
    q: Uma equipe de segurança precisa encontrar e localizar todas as pessoas em milhares de fotos. Qual tarefa de visão computacional é essa?
    a: Detecção de objetos, que localiza e classifica objetos dentro de uma imagem.
  ai-ml-fundamentals-026:
    q: A regressão logística é um algoritmo de regressão para prever números?
    a: Não. Apesar do nome, a regressão logística é usada para classificação.
---
Cada algoritmo clássico de ML se encaixa em um tipo de problema, e cada família de redes neurais se encaixa em um tipo de dado. Conhecer essa associação responde a muitas perguntas do tipo "qual técnica usar".

### Como funciona

| Algoritmo ou família | Problema | Exemplo |
|---|---|---|
| Regressão linear | Regressão | Preço de imóvel |
| Regressão logística | Classificação com probabilidades | Churn sim ou não |
| Árvores de decisão, XGBoost | Classificação ou regressão em tabelas | Score de fraude |
| K-means | Clustering | Segmentos de clientes |
| CNN | Imagens | Classificação, detecção de objetos |
| RNN | Sequências | Previsão de séries temporais |
| Transformer | Linguagem e mais | LLMs |

### Dicas para a prova

- Se a questão mencionar imagens, pense em CNN; sequências ao longo do tempo, pense em RNN; linguagem em escala, pense em transformer.
- Se a questão mencionar segmentos sem rótulos, pense em agrupamento k-means.
- Se a questão mencionar sim/não com uma probabilidade, pense em regressão logística.
- Se a questão mencionar localizar objetos em uma imagem, pense em detecção de objetos.

### Para lembrar

- Regressão logística classifica; regressão linear prevê números.
- Multirrótulo: vários rótulos por item; multiclasse: um entre vários.

> **Pegadinha:** Árvores de decisão são fáceis de explicar, mas um conjunto profundo de árvores (XGBoost) é muito mais difícil de interpretar.
