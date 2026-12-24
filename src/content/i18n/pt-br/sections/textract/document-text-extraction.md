---
source: 43d2cdc57bf4
title: Extração de texto de documentos
facts:
  detect: O Amazon Textract detecta texto digitado e manuscrito em documentos como relatórios financeiros, prontuários médicos e formulários fiscais.
  forms-tables: O Amazon Textract extrai texto, formulários e tabelas de documentos com dados estruturados por meio da Document Analysis API.
  specialized: O Amazon Textract possui APIs especializadas para faturas e recibos (AnalyzeExpense) e documentos de identidade (AnalyzeID).
  queries: O Textract Queries permite fazer uma pergunta em linguagem natural sobre um documento, como o salário bruto acumulado no ano, e retorna a resposta com seu nível de confiança e localização na página.
  analyze-lending: O Textract Analyze Lending divide um pacote de documentos de financiamento imobiliário em páginas, classifica cada uma por tipo de documento e extrai e valida suas informações.
  insights: O Amazon Textract Insights, com disponibilidade geral desde novembro de 2026, é um recurso de IA generativa desenvolvido sobre a extração de texto e layout do Textract Core.
cards:
  textract-001:
    q: Uma seguradora recebe milhares de formulários de sinistro digitalizados e precisa extrair os campos e tabelas. Qual serviço da AWS se encaixa?
    a: Amazon Textract, que extrai texto, formulários e tabelas de documentos.
  textract-002:
    q: Qual serviço da AWS lê texto manuscrito em documentos digitalizados?
    a: Amazon Textract.
  textract-003:
    q: Uma equipe financeira quer extrair informações de faturas e recibos automaticamente. Qual serviço da AWS ajuda?
    a: O Amazon Textract pode extrair informações de faturas e recibos.
  textract-004:
    q: O Amazon Textract determina o sentimento do texto que extrai?
    a: Não. O Textract extrai texto e estrutura; a análise de sentimento é feita pelo Amazon Comprehend.
  textract-005:
    q: Qual serviço de IA da AWS consegue extrair texto, formulários e tabelas de documentos?
    a: O Amazon Textract extrai texto, formulários e tabelas de documentos com dados estruturados.
---
O Amazon Textract extrai texto e estrutura de documentos. Ele lê texto impresso e manuscrito e mantém campos de formulário e tabelas intactos, transformando papelada digitalizada em dados.

### Como funciona

1. Envie a imagem de um documento ou um PDF, a partir do Amazon S3 ou diretamente.
2. O Textract detecta o texto, além de formulários e tabelas com o Document Analysis.
3. Use APIs especializadas para recibos e faturas ou para documentos de identidade.
4. O Amazon Textract Insights (novembro de 2026) adiciona IA generativa sobre a extração de texto e layout.

### Dicas para a prova

- Se a questão mencionar extrair texto, formulários ou tabelas de documentos digitalizados, pense no Amazon Textract.

### Para lembrar

- Texto impresso e manuscrito; formulários e tabelas; recibos e documentos de identidade.

> **Pegadinha:** O Textract extrai as palavras; o Comprehend interpreta o que elas significam.
