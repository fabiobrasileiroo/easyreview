---
source: 9f91e41ae3b0
title: Overfitting, underfitting e validação cruzada
facts:
  overfitting: Um modelo com overfitting (sobreajuste) prevê bem os dados de treinamento, mas tem desempenho ruim em dados novos; ele apresenta alta variância. Um modelo com underfitting (subajuste) é impreciso tanto nos dados de treinamento quanto nos de teste; ele apresenta alto viés.
  detect: Uma grande diferença entre a acurácia nos dados de treinamento e nos dados de teste indica overfitting.
  fixes: Formas de reduzir o overfitting incluem parada antecipada (early stopping), poda (seleção de atributos), regularização, ensembling e aumento de dados; o underfitting decorre de um modelo simples demais ou pouco treinado.
  kfold: A validação cruzada k-fold divide os dados de treinamento em k partes iguais, treina em k-1 partes e valida na restante, repetindo o processo k vezes com uma parte de validação diferente.
cards:
  ml-lifecycle-008:
    q: O que indica uma grande diferença entre o desempenho no treinamento e no teste?
    a: Overfitting. O modelo memorizou os dados de treinamento (alta variância) e não generaliza.
  ml-lifecycle-009:
    q: Um modelo é impreciso tanto nos dados de treinamento quanto nos de teste. Qual é o provável problema?
    a: Underfitting (alto viés). O modelo é simples demais ou não foi treinado o suficiente para capturar a relação.
  ml-lifecycle-010:
    q: Cite três técnicas que reduzem o overfitting.
    a: "Quaisquer três entre: mais dados ou aumento de dados de treinamento, regularização, parada antecipada (early stopping), seleção de atributos (poda) e ensembling."
  ml-lifecycle-013:
    q: O que descreve o trade-off entre viés e variância?
    a: Equilibrar um modelo simples demais (alto viés, underfitting) com um complexo demais (alta variância, overfitting).
  ml-lifecycle-021:
    q: Uma equipe tem poucos dados e quer uma estimativa confiável de como o modelo generaliza. Qual técnica de validação se aplica?
    a: Validação cruzada k-fold, que treina e valida k vezes, reservando a cada vez uma parte diferente para validação.
---
Um modelo que memoriza o conjunto de treinamento sofre overfitting, e um simples demais sofre underfitting. Comparar a pontuação de treinamento com a de teste mostra qual problema você tem.

### Como funciona

1. Compare as pontuações de treinamento e de teste. Próximas e altas: bom ajuste. Treinamento alto, teste baixo: overfitting. Ambas baixas: underfitting.
2. Corrija o overfitting com aumento de dados, regularização, parada antecipada ou menos atributos.
3. Corrija o underfitting com um modelo mais complexo ou mais treinamento.
4. Com poucos dados, use validação cruzada k-fold, para que cada parte dos dados de treinamento sirva por vez como conjunto de validação.

| Ajuste | Treino | Teste | Também chamado |
|---|---|---|---|
| Underfitting | Baixo | Baixo | Alto viés |
| Bom ajuste | Alto | Alto | Equilibrado |
| Overfitting | Alto | Baixo | Alta variância |

### Dicas para a prova

- Se a questão mencionar ótimo nos dados de treinamento, ruim em dados novos, pense em overfitting, porque o modelo aprendeu os exemplos de treino de forma excessiva.
- Se a questão mencionar ruim em tudo, pense em underfitting, porque o modelo não capturou a relação.
- Se a questão mencionar poucos dados e uma estimativa confiável, pense em validação cruzada k-fold, porque ela valida k vezes em partições diferentes.

### Para lembrar

- Overfitting = alta variância; underfitting = alto viés.
- Parada antecipada, poda, regularização, ensembling e aumento de dados reduzem o overfitting.

> **Pegadinha:** Treinar por mais tempo não corrige o overfitting. A parada antecipada existe justamente para interromper o treino antes que o modelo aprenda ruído.
