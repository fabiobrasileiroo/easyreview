---
source: 1ed73a72e49c
title: Fundamentos do OpenSearch
facts:
  search: O Amazon OpenSearch Service é um serviço gerenciado para implantar, operar e escalar clusters do OpenSearch, chamados de domínios.
  serverless-capacity: O OpenSearch Serverless gerencia automaticamente a capacidade para cargas de trabalho de busca e análise.
  bill-domain: Um domínio gerenciado do OpenSearch Service é cobrado por horas de instância, armazenamento e transferência de dados, e Reserved Instances de um ou três anos reduzem o preço da instância.
  bill-serverless: O OpenSearch Serverless cobra pela computação, medida em OpenSearch Compute Units (OCUs), separadamente do armazenamento.
cards:
  opensearch-009:
    q: Um aplicativo precisa de busca de texto completo e análise de logs em um cluster gerenciado. Qual serviço se encaixa?
    a: Amazon OpenSearch Service.
  opensearch-010:
    q: Qual opção do Amazon OpenSearch Service gerencia a capacidade automaticamente para busca e análise?
    a: OpenSearch Serverless.
  opensearch-056:
    q: Um domínio do Amazon OpenSearch Service executa o dia todo, todos os dias, durante anos. Qual opção de compra reduz o custo das instâncias?
    a: |-
      **Reserved Instances**, com prazo de um ou três anos.
      Um domínio é cobrado por hora de instância, portanto um cluster estável combina com um compromisso de uso.
---
O Amazon OpenSearch Service executa o OpenSearch para busca e análise de logs.

### Como funciona

1. Crie um domínio.
2. Envie dados para ele.
3. Busque e analise os dados, inclusive com painéis.

### Dicas para a prova

- Se a questão mencionar busca sem gerenciar capacidade, pense em OpenSearch Serverless, pois ele gerencia a capacidade automaticamente.
- Se a questão mencionar busca de texto completo ou análise de logs, pense em OpenSearch Service.
- Se a questão mencionar que um domínio estável do OpenSearch Service deve custar menos, pense em Reserved Instances, pois um domínio é cobrado por hora de instância.

### Para lembrar

- Domínios gerenciados do OpenSearch.
- Domínio: horas de instância, armazenamento e transferência de dados. Serverless: OCUs e armazenamento.

> **Pegadinha:** O OpenSearch é voltado para busca; uma carga de trabalho de consulta relacional pertence a um banco de dados.
