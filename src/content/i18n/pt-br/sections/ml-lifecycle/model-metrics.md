---
source: 598b1f860d13
title: Métricas de desempenho do modelo
facts:
  accuracy: Acurácia é a proporção de todos os itens que um modelo de classificação rotula corretamente, de 0 a 1.
  precision: Precisão é a razão entre verdadeiros positivos e todas as previsões positivas; mede com que frequência uma previsão positiva está correta.
  recall: Revocação (sensibilidade) é a razão entre verdadeiros positivos e todos os positivos reais; mede quantos dos positivos reais o modelo encontra.
  f1: A pontuação F1 é a média harmônica entre precisão e revocação, de 0 (pior) a 1 (melhor).
  auc: AUC é a área sob a curva ROC, que relaciona a taxa de verdadeiros positivos à taxa de falsos positivos em vários limiares; 1 é perfeito e 0,5 não é melhor que o acaso.
  confusion-rmse: A matriz de confusão é uma métrica comum para modelos de classificação, e a raiz do erro quadrático médio (RMSE) é uma métrica comum para modelos de regressão.
  business-metrics: Métricas de negócio, como taxa de detecção de fraudes, aquisição de novos clientes ou satisfação do cliente, devem estar ligadas à métrica técnica para que o desempenho do modelo se traduza em resultados de negócio.
  mae: O erro absoluto médio (MAE) é a média das diferenças absolutas entre os valores previstos e os reais em todo o conjunto; mede o erro de previsão de um modelo de regressão, e quanto menor, melhor.
  rmse-outliers: A raiz do erro quadrático médio (RMSE) é a raiz quadrada da média dos quadrados das diferenças entre os valores previstos e os reais; ela destaca erros grandes e outliers.
  r2: R2, o coeficiente de determinação, mede quanto da variância do alvo um modelo de regressão explica; valores mais altos indicam maior variabilidade explicada, e valores próximos de zero indicam que o modelo explica muito pouco.
cards:
  ml-lifecycle-014:
    q: Um modelo de fraude deve detectar o maior número possível de fraudes reais, mesmo que alguns pagamentos legítimos sejam sinalizados. Qual métrica ele deve maximizar?
    a: Revocação (recall), a proporção de positivos reais que o modelo encontra. Deixar passar uma fraude (falsos negativos) é o erro mais caro.
  ml-lifecycle-015:
    q: Um filtro de spam quase nunca deve enviar um e-mail legítimo para a pasta de spam. Qual métrica importa mais?
    a: Precisão, a proporção de previsões positivas (spam) que estão corretas. Falsos positivos são o erro mais caro.
  ml-lifecycle-016:
    q: Qual métrica equilibra precisão e revocação em um único número?
    a: A pontuação F1, a média harmônica entre elas.
  ml-lifecycle-017:
    q: Por que a acurácia pode enganar em um conjunto de dados em que apenas 1% das transações são fraude?
    a: |-
      Um modelo que sempre prevê "não é fraude" tem 99% de acurácia, mas é inútil.
      Use precisão, revocação ou F1 para classes desbalanceadas.
  ml-lifecycle-018:
    q: Qual métrica é adequada para um modelo que prevê preços de imóveis e qual é adequada para um que classifica imagens?
    a: |-
      Regressão (preços): RMSE ou outra medida de erro.
      Classificação (imagens): acurácia, precisão, revocação, F1, matriz de confusão.
  ml-lifecycle-019:
    q: Qual métrica de modelo mede com que frequência as previsões positivas estão corretas?
    a: A precisão mede a proporção de previsões positivas que estão corretas.
  ml-lifecycle-020:
    q: Além de métricas do modelo como acurácia, o que um projeto de ML deve medir para comprovar valor?
    a: Métricas de negócio alinhadas ao objetivo, como taxa de detecção de fraudes, satisfação do cliente, redução de custos ou retorno sobre o investimento.
  ml-lifecycle-022:
    q: "Um modelo prevê preços de imóveis. Quais métricas o avaliam: precisão e revocação, ou MAE, RMSE e R2?"
    a: MAE, RMSE e R2, porque prever um preço é regressão. Precisão, revocação, F1 e matriz de confusão são para classificação.
  ml-lifecycle-023:
    q: Por que uma equipe de ML deve considerar métricas de negócio além das métricas de desempenho do modelo?
    a: As métricas de negócio conectam o desempenho técnico do modelo a resultados como a satisfação do cliente.
---
As métricas do modelo indicam quão bem ele prevê; as métricas de negócio indicam se isso gera valor. Na classificação, a matriz de confusão contabiliza verdadeiros e falsos positivos e negativos, e dela derivam a precisão, a revocação e o F1.

### Como funciona

1. Compare as previsões com os rótulos reais de um conjunto de teste.
2. Conte verdadeiros positivos (VP), falsos positivos (FP), verdadeiros negativos (VN) e falsos negativos (FN): a matriz de confusão.
3. Calcule as métricas a partir dessas contagens.

| Métrica | Fórmula | Quando usar |
|---|---|---|
| Acurácia | Corretas / total | Classes balanceadas |
| Precisão | VP / (VP + FP) | Falsos positivos são caros |
| Revocação | VP / (VP + FN) | Falsos negativos são caros |
| F1 | Média harmônica de precisão e revocação | Precisa de ambas |
| AUC | Área sob a curva ROC | Comparar classificadores em vários limiares |
| RMSE | Magnitude do erro numérico | Regressão |

### Dicas para a prova

- Se a questão mencionar que perder um caso positivo é perigoso (fraude, doença), pense em revocação.
- Se a questão mencionar que alarmes falsos são caros, pense em precisão.
- Se a questão mencionar equilibrar ambas ou classes desbalanceadas, pense em F1.
- Se a questão mencionar custo por usuário, ROI ou feedback de clientes, pense em métricas de negócio, não de modelo.
- Se a questão pedir para avaliar um modelo que prevê um número, pense em MAE, RMSE ou R2, não em precisão ou revocação.

### Para lembrar

- Todas essas pontuações variam de 0 a 1; AUC 0,5 equivale ao acaso.
- Matriz de confusão para classificação; RMSE para regressão.

> **Pegadinha:** Alta acurácia em dados desbalanceados prova pouco; sempre verifique precisão e revocação para a classe rara.
