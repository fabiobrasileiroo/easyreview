---
source: d430dcb3da21
title: Preparação de dados e revisão humana
facts:
  data-wrangler: O SageMaker Data Wrangler importa, prepara, transforma, gera features e analisa dados para ML; agora está integrado ao SageMaker Canvas, com interface em linguagem natural além da visual.
  feature-store: O Amazon SageMaker Feature Store cria, armazena e compartilha features (as entradas transformadas para modelos de ML) para treinamento e inferência entre equipes e contas.
  ground-truth: O Amazon SageMaker Ground Truth cria conjuntos de dados de treinamento rotulados com uma força de trabalho de fornecedores ou privada, e a rotulagem automatizada de dados usa ML para decidir quais dados precisam de rótulos humanos.
  a2i: O Amazon Augmented AI (A2I) adiciona revisão humana a previsões de baixa confiança ou amostradas aleatoriamente do Amazon Rekognition, Amazon Textract ou de modelos de ML personalizados.
  closed: O SageMaker Ground Truth e o Amazon A2I não estão mais abertos para novos clientes; clientes existentes podem continuar usando-os, mas não há novos recursos planejados.
  dw-quality-report: O Data Quality and Insights Report do Data Wrangler analisa um conjunto de dados importado e mostra problemas como valores ausentes e outliers para orientar a limpeza.
  dw-transforms: O Data Wrangler no SageMaker Canvas oferece mais de 300 transformações integradas para preparação de dados.
  dw-balance: "O Data Wrangler pode balancear um conjunto de dados no qual uma classe é rara: oversampling adiciona amostras da classe rara, undersampling remove amostras da classe comum e SMOTE cria amostras sintéticas."
cards:
  sagemaker-ai-015:
    q: Uma aplicação de empréstimos criada com o Amazon Textract precisa enviar extrações de baixa confiança para verificação humana. Qual serviço da AWS foi criado para isso?
    a: Amazon Augmented AI (A2I), que encaminha previsões de baixa confiança para revisores humanos. Ele não está mais aberto para novos clientes.
  sagemaker-ai-016:
    q: Cientistas de dados de várias equipes continuam recriando as mesmas features de clientes. Qual recurso do SageMaker AI permite armazená-las e compartilhá-las?
    a: Amazon SageMaker Feature Store.
  sagemaker-ai-017:
    q: Uma equipe precisa rotular 100.000 imagens para treinamento, usando sua própria equipe mais ML para rotular automaticamente as fáceis. Qual recurso do SageMaker AI foi criado para isso?
    a: SageMaker Ground Truth com rotulagem automatizada de dados. Ele não está mais aberto para novos clientes.
  sagemaker-ai-018:
    q: Qual ferramenta do SageMaker AI prepara e transforma dados visualmente, agora dentro do SageMaker Canvas?
    a: SageMaker Data Wrangler.
  sagemaker-ai-019:
    q: Como o Amazon SageMaker Ground Truth ajuda a preparar dados para machine learning?
    a: Ele ajuda a criar conjuntos de dados de treinamento rotulados usando trabalhadores humanos e rotulagem automatizada de dados.
  sagemaker-ai-156:
    q: O que a transformação de balanceamento de dados do Amazon SageMaker Data Wrangler altera em um conjunto de dados?
    a: |-
      A proporção entre uma classe rara e uma classe comum.
      Ela adiciona ou sintetiza amostras da classe rara, ou remove amostras da classe comum.
  sagemaker-ai-153:
    q: Uma equipe quer limpar e remodelar dados de ML com etapas prontas e pouco código. Qual ferramenta do SageMaker oferece mais de 300 delas?
    a: SageMaker Data Wrangler.
---
Bons modelos exigem dados preparados e, muitas vezes, pessoas no processo. O SageMaker AI tem ferramentas para preparar e compartilhar dados, rotulá-los e enviar previsões incertas a revisores humanos.

### Como funciona

| Ferramenta | Função |
|---|---|
| Data Wrangler (no Canvas) | Preparar, transformar e analisar dados |
| Feature Store | Armazenar e compartilhar features para treinamento e inferência |
| Ground Truth | Rotular dados de treinamento com pessoas e rotulagem automatizada |
| Augmented AI (A2I) | Revisão humana de previsões de baixa confiança |

### Dicas para a prova

- Se a questão mencionar revisão humana de previsões de baixa confiança, pense em Amazon A2I (human-in-the-loop).
- Se a questão mencionar rotular dados de treinamento com uma força de trabalho, pense em SageMaker Ground Truth.
- Se a questão mencionar reutilizar features entre equipes, pense em SageMaker Feature Store.
- Se a questão mencionar preparação visual de dados, pense em Data Wrangler no SageMaker Canvas.
- Se a questão falar que uma classe tem poucos exemplos, pense em balanceamento no Data Wrangler, pois ele equilibra as classes antes do treinamento.

### Para lembrar

- Ground Truth rotula dados de treinamento antes do treino; A2I revisa previsões após a implantação.
- Ground Truth e A2I estão fechados para novos clientes.

> **Pegadinha:** Ground Truth e A2I envolvem pessoas, mas em etapas diferentes: rotular dados de treinamento versus verificar previsões em produção.
