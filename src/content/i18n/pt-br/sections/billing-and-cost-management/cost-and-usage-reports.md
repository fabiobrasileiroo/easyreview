---
source: 366c60591956
title: Cost and Usage Reports
facts:
  purpose: O AWS Cost and Usage Reports (AWS CUR) contém os dados de custo e uso mais detalhados que a AWS oferece e é publicado em um bucket do Amazon S3 de sua propriedade.
  granularity: O CUR detalha os custos por hora, dia ou mês, por produto ou recurso e por tags definidas por você, com um item de linha para cada combinação de produto, tipo de uso e operação.
  updates: A AWS atualiza o Cost and Usage Report no seu bucket pelo menos uma vez por dia até que as cobranças sejam finalizadas.
  data-exports: O AWS Data Exports cria exportações de faturamento e gerenciamento de custos com SQL básico; o Cost and Usage Report 2.0 (CUR 2.0) no Data Exports é a forma nova e recomendada de receber dados detalhados de custo e uso.
  tools: Os arquivos do CUR podem ser lidos em softwares de planilha ou a partir de aplicações por meio da Amazon S3 API.
  export-formats: O Data Exports entrega dados do CUR 2.0 a um bucket do S3 como arquivos CSV compactados com gzip ou Parquet, com um manifesto que descreve a exportação.
  analytics-integrations: O AWS Cost and Usage Reports pode ser analisado com o Amazon Athena, Amazon Redshift e Amazon QuickSight.
  billing-group-report: O AWS Billing Conductor pode criar um Cost and Usage Report pro forma para cada grupo de faturamento.
  reservation-effective-cost: A coluna de custo efetivo da reserva no AWS Cost and Usage Reports inclui as taxas amortizadas iniciais e recorrentes da reserva para uso com desconto.
  report-integration-setting: Um Cost and Usage Report do Billing Conductor pode ser configurado para integração com Athena, Redshift ou Amazon Quick.
cards:
  billing-and-cost-management-010:
    q: Uma equipe de finanças precisa dos dados de faturamento da AWS mais detalhados, linha por linha e hora por hora, entregues no Amazon S3. Qual recurso da AWS fornece isso?
    a: AWS Cost and Usage Reports, agora entregue como CUR 2.0 por meio do AWS Data Exports.
  billing-and-cost-management-011:
    q: Onde a AWS entrega o Cost and Usage Report?
    a: Em um bucket do Amazon S3 pertencente ao cliente, atualizado pelo menos diariamente.
  billing-and-cost-management-012:
    q: Como um Cost and Usage Report pode mostrar custos por projeto?
    a: Ative as tags de alocação de custos; o CUR então detalha os custos por essas tags.
  billing-and-cost-management-055:
    q: Uma equipe de finanças armazena o AWS Cost and Usage Reports no Amazon S3 e deseja consultá-lo e criar painéis. Quais serviços da AWS podem analisar os relatórios?
    a: Amazon Athena, Amazon Redshift e Amazon QuickSight.
---
O AWS Cost and Usage Reports (CUR) contém os dados de faturamento mais detalhados fornecidos pela AWS: itens de linha por hora, recurso e tag, entregues no Amazon S3 para sua própria análise.

### Como funciona

1. Crie um relatório e escolha um bucket do S3.
2. A AWS grava itens de linha para cada produto, tipo de uso e operação, por hora, dia ou mês.
3. As tags de alocação de custos ativadas aparecem como colunas, permitindo dividir os custos por equipe ou projeto.
4. Analise os arquivos com planilhas, Amazon Athena ou outras ferramentas. Hoje a AWS recomenda o CUR 2.0 por meio do AWS Data Exports.

### Dicas para a prova

- Se a questão mencionar configurar um Cost and Usage Report do Billing Conductor para análise, pense em integração de dados de relatório, pois ela oferece opções para Athena, Redshift e Amazon Quick.
- Se a questão mencionar encontrar o custo efetivo da reserva de uso com desconto, pense na coluna de custo efetivo da reserva, pois ela combina as taxas de reserva aplicáveis.
- Se a questão mencionar criar um Cost and Usage Report com preços personalizados de grupo de faturamento, pense em um relatório pro forma, pois o Billing Conductor pode criar um para cada grupo.
- Se a questão mencionar analisar dados do Cost and Usage Report, pense em Amazon Athena, Amazon Redshift ou Amazon QuickSight, pois essas ferramentas suportam o relatório.
- Se a questão mencionar dados de faturamento mais granulares ou detalhados, pense em AWS Cost and Usage Reports.
- Se a questão mencionar entregar dados de faturamento ao S3 para análise, pense em CUR (Data Exports).

### Para lembrar

- Entregue no seu bucket do S3, atualizado pelo menos diariamente.
- CUR 2.0 no Data Exports é a versão recomendada.

> **Pegadinha:** O CUR fornece dados brutos, não um painel. Para gráficos e análise rápida, use o AWS Cost Explorer.
