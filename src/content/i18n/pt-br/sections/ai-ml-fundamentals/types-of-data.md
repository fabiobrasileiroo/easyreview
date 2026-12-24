---
source: 47b65d3f7f55
title: Tipos de dados para modelos de IA
facts:
  structured: Dados estruturados seguem um esquema predefinido de nomes e tipos de campos e costumam ser tabulares, organizados em linhas e colunas.
  unstructured: Dados não estruturados, como texto livre, imagens, áudio e vídeo, não têm modelo de dados predefinido e exigem técnicas como processamento de linguagem natural para análise.
  labeling: A rotulagem de dados adiciona rótulos significativos aos dados brutos, como indicar se uma foto contém um pássaro, para que um modelo supervisionado possa aprender com eles; um conjunto de dados de referência rotulado corretamente é chamado de ground truth.
  label-quality: Um modelo treinado só pode ser tão preciso quanto seu ground truth, portanto uma rotulagem precisa é essencial.
  time-series: Dados de série temporal são uma sequência de pontos de dados registrados ao longo de um intervalo de tempo, como o preço de uma ação, o uso de CPU de uma instância ou a temperatura de um sensor IoT ao longo do tempo.
  genai-data: O machine learning tradicional geralmente depende de dados estruturados e rotulados; a IA generativa depende de grandes volumes de dados não estruturados, como texto, imagens, áudio e vídeo.
cards:
  ai-ml-fundamentals-014:
    q: Que tipo de dado é uma sequência de medições registradas ao longo do tempo?
    a: "Dados de série temporal: medições ordenadas por tempo."
  ai-ml-fundamentals-015:
    q: E-mails de clientes, fotos de produtos e gravações de chamadas são que tipo de dado?
    a: Dados não estruturados. Não têm esquema predefinido, ao contrário de linhas e colunas em uma tabela.
  ai-ml-fundamentals-016:
    q: O que é "ground truth" em machine learning?
    a: Um conjunto de dados rotulado corretamente usado como referência para treinar e avaliar um modelo.
  ai-ml-fundamentals-017:
    q: Um modelo treinado com imagens rotuladas sem cuidado tem desempenho ruim. Por quê?
    a: Um modelo supervisionado aprende com seus rótulos, portanto não pode ser mais preciso do que seu ground truth.
  ai-ml-fundamentals-018:
    q: Uma planilha de clientes com colunas de idade, renda e plano é qual tipo de dado?
    a: Dados estruturados e tabulares.
  ai-ml-fundamentals-030:
    q: Uma empresa tem anos de tabelas de vendas e um grande arquivo de chamadas gravadas. Quais dados servem para previsão de vendas e quais servem para um assistente que responde a perguntas sobre as chamadas?
    a: As tabelas de vendas servem para a previsão, uma tarefa tradicional de ML com dados estruturados. As gravações são dados não estruturados, com os quais a IA generativa pode trabalhar.
---
O tipo de dado que você tem define qual modelo é possível construir. O aprendizado supervisionado exige dados rotulados; texto, imagens e áudio são não estruturados; vendas por dia são séries temporais.

### Como funciona

| Tipo de dado | Exemplo | Modelos ou serviços típicos |
|---|---|---|
| Estruturado (tabular) | Tabela de clientes | Classificação, regressão |
| Série temporal | Leituras horárias de sensor | Previsão (forecasting) |
| Texto | Avaliações, e-mails | NLP, Amazon Comprehend, LLMs |
| Imagem e vídeo | Fotos de produtos | Visão computacional, Amazon Rekognition |
| Áudio | Gravações de chamadas | Amazon Transcribe |

1. Dados **rotulados** têm a resposta associada e alimentam o aprendizado supervisionado; dados **não rotulados** alimentam o aprendizado não supervisionado e autossupervisionado.
2. Os rótulos geralmente vêm de pessoas avaliando dados brutos, portanto a qualidade da rotulagem define o limite da qualidade do modelo.

### Dicas para a prova

- Se a questão mencionar linhas e colunas com esquema fixo, pense em dados estruturados (tabulares).
- Se a questão mencionar leituras ao longo do tempo ou previsão, pense em dados de série temporal.
- Se a questão mencionar tabelas e uma pontuação ou previsão, pense em ML tradicional; se citar documentos ou gravações e um assistente, pense em IA generativa.
- Se a questão mencionar que o modelo aprende mal com rótulos inconsistentes, pense em qualidade da rotulagem e ground truth.

### Para lembrar

- Estruturado = esquema predefinido; não estruturado = sem esquema.
- Ground truth = conjunto de dados de referência rotulado corretamente.

> **Pegadinha:** Um log JSON ou um CSV por si só não torna o conteúdo estruturado para ML; uma coluna de comentários em texto livre continua sendo texto não estruturado.
