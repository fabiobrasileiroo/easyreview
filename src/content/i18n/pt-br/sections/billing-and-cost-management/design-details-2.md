---
source: aca4ce7fb59f
title: Recomendações, histórico de custos e preços de transferência
facts:
  hub-what: O Cost Optimization Hub consolida e prioriza recomendações de otimização de custos entre contas e Regiões, abrangendo dimensionamento adequado (rightsizing), exclusão de recursos ociosos, Savings Plans e Reserved Instances.
  extended-history: Para uma organização, o Cost Explorer pode estender o histórico para 38 meses de dados mensais ao longo de vários anos e dados diários em nível de recurso para serviços escolhidos cobrindo os últimos 14 dias.
  s3-transfer-acceleration: O preço do Amazon S3 Transfer Acceleration é adicional ao preço da transferência de dados, mas a AWS isenta a cobrança de aceleração para um upload quando espera que ele não seja mais rápido que uma transferência regular do S3.
  dx-vs-internet: A transferência de dados de saída pelo Direct Connect é cobrada por GB conforme a Região de origem e o local do Direct Connect, além das horas de porta; ela não cobre dados enviados pela internet, que têm suas próprias tarifas na página de preços do Amazon EC2.
  internet-tiers: A transferência de dados de saída do Amazon EC2 para a internet é cobrada em faixas mensais, após 100 GB gratuitos por mês entre serviços e Regiões da AWS.
  reduce-crossing: Para reduzir o custo de transferência de dados, a AWS recomenda diminuir o volume que atravessa limites cobrados, usar caminhos mais baratos como conectividade privada e entregar conteúdo repetido a partir de um cache de borda.
  ce-api: A Cost Explorer API permite que o código consulte dados de custo e uso, desde totais mensais até o uso diário granular.
cards:
  billing-and-cost-management-034:
    q: Qual recurso da AWS fornece uma lista priorizada de ações de economia de custos (rightsizing, recursos ociosos, Savings Plans, RIs) em todas as contas e Regiões?
    a: Cost Optimization Hub.
  billing-and-cost-management-049:
    q: Uma equipe financeira precisa comparar os custos da AWS ano a ano nos últimos três anos no Cost Explorer. O que ela deve habilitar?
    a: Dados de vários anos (multi-year data), que mantêm até 38 meses em granularidade mensal.
  billing-and-cost-management-053:
    q: Um upload pela internet para o Amazon S3 pode gerar cobrança de Transfer Acceleration?
    a: Sim. O preço da aceleração é adicional ao preço da transferência de dados, mas a AWS isenta a cobrança de aceleração se esperar que o upload não seja mais rápido que uma transferência regular do S3.
  billing-and-cost-management-133:
    q: Uma empresa envia um grande volume de dados da AWS para seu data center todo mês. Como comparar o custo do Direct Connect com o da internet?
    a: |-
      Direct Connect: horas de porta mais uma tarifa por GB.
      Internet: tarifas em faixas por GB após 100 GB gratuitos. Compare os totais para o volume esperado.
  billing-and-cost-management-134:
    q: Dados brutos são enviados para fora da AWS apenas para serem resumidos em outro lugar. Qual mudança reduz o custo de transferência de dados sem um novo enlace de rede?
    a: |-
      Resumir os dados na AWS e enviar apenas o resultado.
      Menos volume atravessa o limite cobrado.
  billing-and-cost-management-135:
    q: Como uma aplicação pode ler dados de custo e uso da AWS sem que alguém baixe relatórios?
    a: |-
      Com a Cost Explorer API.
      Ela responde a consultas de totais e de dados granulares.
---
O Cost Optimization Hub prioriza recomendações de economia de custos, o Cost Explorer estende o histórico de uma organização e o Amazon S3 Transfer Acceleration tem uma cobrança separada. Esses detalhes ajudam a associar uma questão de custos ao recurso ou à regra de preços correta.

### Como funciona

1. O Cost Optimization Hub consolida e prioriza recomendações entre contas e Regiões, incluindo rightsizing, exclusão de recursos ociosos, Savings Plans e Reserved Instances.
2. Para uma organização, os dados de vários anos do Cost Explorer podem estender o histórico mensal para 38 meses ao longo de vários anos. Os dados diários em nível de recurso para serviços escolhidos cobrem os últimos 14 dias.
3. O preço do Amazon S3 Transfer Acceleration é adicional ao preço da transferência de dados. A AWS isenta a cobrança de aceleração para um upload quando espera que ele não seja mais rápido que uma transferência regular do S3.

### Dicas para a prova

- Se a questão mencionar priorizar ações de economia de custos entre contas e Regiões, pense em Cost Optimization Hub, porque ele consolida e prioriza recomendações.
- Se a questão mencionar comparar custos ano a ano nos últimos três anos, pense em dados de vários anos do Cost Explorer, porque o histórico mensal pode se estender até 38 meses.
- Se a questão mencionar que um upload do S3 usa Transfer Acceleration, considere o preço adicional de aceleração, porque a AWS só isenta essa cobrança quando não espera ganho de velocidade.
- Se a questão mencionar que poucos dados saem da AWS por mês, pense na internet com seus 100 GB gratuitos, porque as horas de porta do Direct Connect são cobradas por uma porta provisionada.
- Se a questão mencionar reduzir cobranças de saída (egress), pense em processar os dados primeiro na AWS, porque as cobranças seguem o volume que sai.

### Para lembrar

- Dados de vários anos do Cost Explorer: até 38 meses de histórico mensal.
- Dados diários em nível de recurso para serviços escolhidos: últimos 14 dias.

> **Pegadinha:** Uma cobrança de Transfer Acceleration isenta não isenta o preço da transferência de dados. A cobrança de aceleração é separada e só é isenta quando a AWS espera que o upload não seja mais rápido que uma transferência regular do S3.
