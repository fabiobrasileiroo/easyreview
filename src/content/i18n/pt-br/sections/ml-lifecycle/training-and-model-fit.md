---
source: 2ded21a62777
title: Treinamento com dados históricos
facts:
  training: O treinamento fornece a um algoritmo os dados de treinamento, uma métrica objetivo a ser otimizada e os hiperparâmetros que controlam o processo de treinamento.
  hyperparameters: Hiperparâmetros são configurações que controlam como um algoritmo aprende, como taxa de aprendizado, número de épocas e camadas ocultas; o ajuste de hiperparâmetros busca os melhores valores.
  artifacts: Artefatos de modelo são a saída do treinamento, normalmente os parâmetros treinados, uma definição de modelo e metadados.
  holdout: Na avaliação offline, um conjunto de holdout que nunca foi usado para treinamento ou validação mede os erros do modelo final.
  incremental-training: O treinamento incremental do SageMaker AI parte dos artefatos de um modelo existente e treina um novo modelo em um conjunto de dados expandido, por exemplo com um padrão que faltava antes e causou resultados ruins; isso economiza tempo e recursos.
  historical-patterns: O aprendizado de máquina encontra padrões em dados históricos e os usa para fazer previsões sobre novos dados.
cards:
  ml-lifecycle-011:
    q: Qual é a diferença entre os parâmetros de um modelo e seus hiperparâmetros?
    a: |-
      Parâmetros (pesos) são aprendidos a partir dos dados durante o treinamento.
      Hiperparâmetros, como taxa de aprendizado e épocas, são definidos antes do treinamento para controlar como ele aprende.
  ml-lifecycle-012:
    q: Por que o conjunto de teste (holdout) nunca deve ser usado durante o treinamento?
    a: Ele deve medir o desempenho do modelo final em dados inéditos; dados usados no treinamento fariam a pontuação parecer melhor do que o desempenho no mundo real.
  ml-lifecycle-024:
    q: "Coloque em ordem: previsão, treinamento, modelo treinado, dados históricos, inferência."
    a: Dados históricos, treinamento, modelo treinado, inferência, previsão. O treinamento aprende padrões a partir dos dados, e a inferência aplica o modelo treinado a novos dados.
  ml-lifecycle-025:
    q: Um modelo de demanda funciona bem, mas a empresa começa a vender um tipo de produto que nunca vendeu antes. O modelo consegue prever a demanda para ele?
    a: Não de forma confiável. O modelo aprendeu com padrões passados, e o histórico não tem exemplos do novo tipo de produto.
  ml-lifecycle-026:
    q: Um modelo falha em um grupo de clientes que faltava nos dados de treinamento. Mais previsões ou outro algoritmo resolverão o problema?
    a: Não. Adicione dados representativos desse grupo aos dados existentes e treine novamente.
---
O treinamento ajusta um modelo aos dados históricos para que ele possa fazer previsões sobre novos dados. O que não está nos dados, o modelo não aprende.

### Como funciona

1. Divida os dados: um conjunto de treinamento para aprender, um conjunto de validação para ajustar e um conjunto de teste (holdout) reservado para a verificação final.
2. Treine com os hiperparâmetros escolhidos; o modelo aprende seus parâmetros (pesos).
3. Meça o modelo final no conjunto de holdout.
4. Use o modelo treinado para inferência em novos dados.
5. Quando um padrão faltava nos dados, adicione exemplos dele e treine novamente.

| Termo | Significado |
|---|---|
| Parâmetros | Valores aprendidos dos dados pelo modelo |
| Hiperparâmetros | Configurações pré-treinamento, como taxa de aprendizado |
| Conjunto de holdout | Dados reservados para medir o modelo final |
| Inferência | Uso do modelo treinado em novos dados |

### Dicas para a prova

- Se a questão mencionar um novo produto, região ou grupo de clientes sem histórico, pense em dados de treinamento ausentes, pois o modelo só conhece os padrões que viu.
- Se a questão pedir configurações escolhidas antes do treinamento, como taxa de aprendizado ou épocas, pense em hiperparâmetros.

### Para lembrar

- O treinamento aprende com o histórico; a inferência aplica o que foi aprendido.
- O conjunto de holdout nunca é usado para treinamento ou validação.

> **Pegadinha:** Um novo algoritmo não substitui dados ausentes. Adicione exemplos representativos e treine novamente.
