---
source: 6e247bd0609a
title: Descontos e hardware dedicado
facts:
  savings-plans: Os Savings Plans oferecem preços menores em troca de um compromisso com um volume consistente de uso, em USD por hora, por 1 ou 3 anos.
  savings-72: Os Savings Plans podem economizar até 72% em computação; os Compute Savings Plans se aplicam independentemente de família de instâncias, tamanho, sistema operacional, locação ou Região, e também ao AWS Fargate e ao AWS Lambda.
  dedicated-host: Um Dedicated Host é um servidor físico totalmente dedicado às suas instâncias, permitindo trazer licenças de software por soquete, por núcleo ou por VM.
  spot-90: As Spot Instances estão disponíveis com até 90% de desconto em comparação aos preços On-Demand.
  sp-rates: Os EC2 Instance Savings Plans economizam até 72% para uma família em uma Região, permitindo alterações de tamanho, sistema operacional e locação; os Compute Savings Plans economizam até 66% entre famílias e Regiões e também cobrem Fargate e Lambda.
  sp-types: "Existem quatro tipos de Savings Plans: Compute, EC2 Instance, Database e SageMaker AI Savings Plans."
  sql-license-included: As instâncias EC2 podem executar o Microsoft SQL Server com a licença incluída pela AWS, iniciadas a partir de Windows AMIs com licença incluída, ou com licenças trazidas por você.
  spot-price-trends: Os preços das EC2 Spot se ajustam gradualmente conforme tendências de longo prazo na oferta e demanda de capacidade ociosa.
  capacity-request-failure: Uma solicitação de EC2 Capacity Reservation pode falhar se não houver capacidade suficiente disponível.
cards:
  ec2-036:
    q: Uma empresa executa uma carga de trabalho constante no EC2 pelos próximos três anos, mas pode trocar de família de instâncias. Qual opção de compra economiza mais mantendo a flexibilidade?
    a: Um Compute Savings Plan, que se aplica a diferentes famílias de instâncias, tamanhos, sistemas operacionais, locações e Regiões, além de Fargate e Lambda.
  ec2-040:
    q: Uma empresa precisa usar suas licenças existentes de SQL Server por núcleo no EC2. Qual opção de compra atende a isso?
    a: Dedicated Hosts, que fornecem um servidor físico e oferecem suporte a licenças por soquete, por núcleo e por VM.
  ec2-052:
    q: Ao comparar Amazon EC2 Spot Instances com os preços On-Demand, qual é o desconto máximo informado?
    a: As Spot Instances podem estar disponíveis com até 90% de desconto em comparação aos preços On-Demand.
  ec2-053:
    q: Qual tipo de Savings Plans oferece o maior desconto no EC2 e ao que ele vincula você?
    a: EC2 Instance Savings Plans, com até 72%. Eles vinculam você a uma família de instâncias em uma Região; os Compute Savings Plans (até 66%) são mais flexíveis.
  ec2-054:
    q: Quais são os quatro tipos de Savings Plans que a AWS oferece?
    a: Compute, EC2 Instance, Database e SageMaker AI Savings Plans.
  ec2-087:
    q: Um DBA precisa do SQL Server Standard em um servidor acessível por RDP, não deve comprar uma licença separadamente e não tem certeza sobre o dimensionamento. O que se adequa?
    a: Uma instância EC2 criada a partir de uma Windows Server AMI com licença do SQL Server Standard incluída. A AWS fatura a licença junto com a instância, e o tipo de instância pode ser alterado posteriormente.
  ec2-128:
    q: Como os preços das EC2 Spot Instances variam conforme mudam a oferta e a demanda de capacidade ociosa?
    a: Eles se ajustam gradualmente conforme tendências de longo prazo na oferta e na demanda.
  ec2-139:
    q: Uma solicitação imediata de EC2 Capacity Reservation sempre tem sucesso?
    a: Não. A solicitação pode falhar se o EC2 não tiver capacidade suficiente.
---
As opções de compra do Amazon EC2 podem reduzir os preços de computação, atender a requisitos de hardware dedicado e licenciamento de software ou reservar capacidade. Escolha a opção de acordo com os requisitos de flexibilidade e hardware da carga de trabalho.

### Como funciona

1. Os Savings Plans trocam o compromisso com um volume consistente de uso de computação por hora, por um ou três anos, por preços menores. Os Compute Savings Plans cobrem diferentes famílias de instâncias, tamanhos, sistemas operacionais, locações e Regiões, e também se aplicam ao AWS Fargate e ao AWS Lambda.
2. Os EC2 Instance Savings Plans se aplicam a uma família de instâncias em uma Região, permitindo alterações de tamanho, sistema operacional e locação. A AWS também oferece Database e SageMaker AI Savings Plans.
3. As Spot Instances podem custar menos que On-Demand. Seus preços se ajustam gradualmente conforme tendências de longo prazo na oferta e demanda de capacidade ociosa.
4. Um Dedicated Host é um servidor físico para suas instâncias e oferece suporte a licenças de software vinculadas a soquetes, núcleos ou máquinas virtuais. As Dedicated Instances usam hardware de locatário único, mas não oferecem a visibilidade em nível de host, o controle de posicionamento nem o licenciamento por núcleo de um Dedicated Host.
5. O EC2 pode executar o Microsoft SQL Server com licença incluída pela AWS por meio de uma Windows AMI com licença incluída, ou com uma licença trazida por você. Uma solicitação de Capacity Reservation pode falhar se não houver capacidade suficiente disponível.

### Dicas para a prova

- Se uma carga de trabalho constante puder trocar de família de instâncias, pense em Compute Savings Plans, pois eles cobrem diferentes famílias e Regiões.
- Se a questão perguntar qual tipo de Savings Plan tem o maior desconto no EC2, pense em EC2 Instance Savings Plans, pois eles oferecem até 72% para uma família em uma Região, em comparação a até 66% dos Compute Savings Plans entre famílias e Regiões.
- Se a questão perguntar quais tipos de Savings Plan a AWS oferece, pense em Compute, EC2 Instance, Database e SageMaker AI.
- Se uma questão pedir uma opção do EC2 com até 90% de desconto, pense em Spot Instances, pois a AWS lista esse desconto em comparação aos preços On-Demand.
- Se uma carga de trabalho precisar de licenças de software por núcleo em um servidor físico, pense em Dedicated Host, pois ele oferece suporte a licenças por soquete, por núcleo e por VM.
- Se uma carga de trabalho do SQL Server precisar da licença incluída, pense em uma Windows AMI com licença incluída, pois a AWS inclui a licença do SQL Server.
- Se houver a premissa de que uma solicitação imediata de Capacity Reservation sempre terá sucesso, lembre-se de que ela pode falhar, pois pode não haver capacidade suficiente disponível.

### Para lembrar

- Os Savings Plans comprometem uso por hora por 1 ou 3 anos.
- EC2 Instance Savings Plans: até 72%; Compute Savings Plans: até 66%.
- Spot Instances: até 90% de desconto sobre preços On-Demand.
- A AWS oferece quatro tipos de Savings Plans.

> **Pegadinha:** Uma Dedicated Instance não é um Dedicated Host. Hardware de locatário único não oferece a visibilidade de host, o controle de posicionamento nem o licenciamento por núcleo de um Dedicated Host.
