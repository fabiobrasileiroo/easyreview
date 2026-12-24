---
source: 32e85a4a039a
title: Glue DataBrew
facts:
  databrew: O AWS Glue DataBrew é uma ferramenta visual e serverless de preparação de dados que limpa e normaliza dados sem código, com mais de 250 transformações prontas.
  quality: O DataBrew ajuda os usuários a descobrir, visualizar, limpar e transformar dados brutos e sugere correções para problemas de qualidade de dados.
cards:
  glue-004:
    q: Um analista de negócios precisa limpar e normalizar um conjunto de dados desorganizado para treinamento de ML sem escrever código. Qual serviço da AWS se encaixa?
    a: AWS Glue DataBrew, uma ferramenta visual e serverless de preparação de dados.
  glue-005:
    q: O AWS Glue DataBrew precisa que clusters sejam provisionados?
    a: Não. O DataBrew é serverless.
---
O AWS Glue DataBrew oferece preparação de dados visual (point-and-click): analise o perfil de um conjunto de dados, identifique problemas de qualidade e aplique transformações prontas, sem código e sem clusters.

### Como funciona

1. Conecte um conjunto de dados, por exemplo no Amazon S3.
2. Analise o perfil dele e revise as correções de qualidade de dados sugeridas.
3. Monte uma receita com transformações prontas e execute-a como um trabalho.

### Dicas para a prova

- Se a questão mencionar limpeza visual de dados sem código para analytics ou ML, pense em AWS Glue DataBrew.

### Para lembrar

- Serverless, mais de 250 transformações.

> **Pegadinha:** O DataBrew prepara os dados; trabalhos ETL do AWS Glue são a opção baseada em código para grandes pipelines.
