---
source: 2fd5b55faf71
title: Detalhes de configuração e custo do EC2
facts:
  type-naming: "O nome de um tipo de instância traz a família e depois o tamanho: em c7gn.4xlarge, c é a série, 7 a geração, gn as opções e 4xlarge o tamanho."
  spot-notice: "Os avisos de interrupção do EC2 Spot são de melhor esforço: avisos de parada e encerramento dão dois minutos de antecedência, enquanto o aviso de hibernação chega quando a hibernação começa."
  vpc-tenancy: Instâncias em uma VPC com locação dedicada sempre executam como Dedicated Instances; em uma VPC com locação padrão, uma instância ou modelo de execução ainda pode solicitar locação dedicada.
  billing-states: O EC2 cobra o uso da instância apenas no estado running e no estado stopping durante a hibernação; volumes EBS e endereços Elastic IP são cobrados em qualquer estado da instância, e uma Reserved Instance continua sendo cobrada até o fim do prazo após a instância ser encerrada.
  cr-billing: Uma Capacity Reservation é cobrada na tarifa On-Demand independentemente de haver instâncias em execução nela; Savings Plans e Regional Reserved Instances podem aplicar seu desconto a ela.
  instance-scheduler: O Instance Scheduler on AWS é uma solução implantável que usa tags de recursos e Lambda para parar e iniciar instâncias EC2 e RDS em programações personalizadas entre contas e Regiões.
  ri-marketplace: O EC2 Reserved Instance Marketplace permite que clientes vendam Standard Reserved Instances não utilizadas, por exemplo após mudar de Região ou alterar tipos de instância.
  on-demand-capacity: Uma inicialização ou reinicialização EC2 On-Demand pode falhar com InsufficientInstanceCapacity quando a AWS não tem capacidade disponível para a solicitação.
  host-affinity: A afinidade de Dedicated Host permite que uma instância EC2 permaneça associada a um host físico específico ao longo de implantações sucessivas.
  cr-attributes: Uma EC2 Capacity Reservation define sua capacidade por Zona de Disponibilidade, tipo de instância, plataforma de sistema operacional e locação.
  resize-downtime: Para alterar uma instância EC2 respaldada por EBS para outro tipo de instância, pare e reinicie a instância; portanto, a carga de trabalho exige tempo de inatividade planejado.
  host-billing: Um Dedicated Host On-Demand ativo é cobrado pelo host independentemente da quantidade ou dos tamanhos das instâncias em execução nele; liberar o host encerra essas cobranças.
  ri-market-convertible: Convertible Reserved Instances não podem ser vendidas no Reserved Instance Marketplace.
  ri-market-term: Uma Standard Reserved Instance deve ter pelo menos um mês restante em seu prazo para ser vendida no Reserved Instance Marketplace.
  ri-market-active: Uma Standard Reserved Instance deve estar ativa na conta há pelo menos 30 dias antes de poder ser vendida no Reserved Instance Marketplace.
  ri-expiry: Reserved Instances não são renovadas automaticamente. Após expirarem, as instâncias continuam em execução com tarifas On-Demand.
cards:
  ec2-088:
    q: O que significa cada parte do nome de tipo de instância m5.2xlarge?
    a: m é a série (uso geral), 5 é a geração e 2xlarge é o tamanho dentro da família.
  ec2-038:
    q: Uma carga de trabalho EC2 Spot pode contar com um aviso de dois minutos antes de cada interrupção?
    a: Não. Os avisos são de melhor esforço. Avisos de parada e encerramento dão dois minutos de antecedência; a hibernação começa imediatamente.
  ec2-083:
    q: Um modelo de execução solicita locação dedicada, mas a VPC tem locação padrão. Onde as instâncias são executadas?
    a: Em hardware dedicado. Uma VPC de locação padrão permite que o modelo de execução escolha locação dedicada, e uma VPC de locação dedicada força locação dedicada para todas as instâncias.
  ec2-090:
    q: Quais estados do EC2 cobram pelo uso da instância?
    a: Running, e stopping quando a instância está hibernando. Volumes EBS e Elastic IPs continuam sendo cobrados enquanto parada, e Reserved Instances são cobradas pelo prazo completo mesmo após o encerramento.
  ec2-091:
    q: Uma equipe cria uma Capacity Reservation por uma semana, mas não inicia nada nela. O que ela paga?
    a: A tarifa On-Demand pela capacidade reservada durante toda a semana. Uma Capacity Reservation é cobrada quer seja usada ou não; apenas Savings Plans ou Regional Reserved Instances reduzem esse preço.
  ec2-096:
    q: Instâncias EC2 e RDS de desenvolvimento em várias contas devem parar automaticamente fora do horário comercial. Qual solução pronta da AWS se encaixa?
    a: Instance Scheduler on AWS, que para e inicia instâncias com tags em programações definidas entre contas e Regiões.
  ec2-048:
    q: Uma empresa não precisa mais de uma Standard Reserved Instance após mudar de Região. O que pode fazer com ela?
    a: Vendê-la no EC2 Reserved Instance Marketplace.
  ec2-108:
    q: Uma aplicação EC2 deve ser iniciada em uma Zona de Disponibilidade para um evento agendado. Escolher apenas On-Demand garante o sucesso da inicialização?
    a: Não. Inicializações On-Demand podem falhar quando não há capacidade disponível. Planeje a capacidade separadamente da escolha de preço.
  ec2-109:
    q: Uma licença de aplicação EC2 exige posicionamento repetido no mesmo servidor físico. Qual recurso de Dedicated Host atende a esse requisito?
    a: Afinidade de host. Ela associa a instância a um Dedicated Host específico ao longo do tempo.
  ec2-110:
    q: Uma equipe planeja uma EC2 Capacity Reservation para uma carga de trabalho específica. Em torno de quais atributos da carga de trabalho deve planejar a reserva?
    a: Zona de Disponibilidade, tipo de instância, plataforma de sistema operacional e locação.
  ec2-112:
    q: Uma aplicação EC2 respaldada por EBS precisa de um tipo de instância maior. A equipe pode redimensioná-la enquanto continua atendendo requisições?
    a: Não. Pare a instância, altere o tipo e inicie-a novamente. Planeje tempo de inatividade.
  ec2-114:
    q: Uma equipe para todas as instâncias EC2 em um Dedicated Host On-Demand, mas mantém o host alocado. A cobrança pelo host para?
    a: Não. O host ativo é cobrado independentemente de quantas instâncias estejam em execução nele. Libere o host para encerrar as cobranças On-Demand.
  ec2-136:
    q: Uma Convertible EC2 Reserved Instance pode ser vendida no Reserved Instance Marketplace?
    a: Não. Apenas Standard Reserved Instances elegíveis podem ser vendidas lá.
  ec2-142:
    q: Uma equipe cria uma EC2 Capacity Reservation para uma carga de trabalho de produção. Savings Plans ou Regional Reserved Instances podem reduzir o custo dessa reserva?
    a: |-
      Sim. Savings Plans e Regional Reserved Instances podem aplicar seu desconto a uma Capacity Reservation.
      Sem eles, a reserva é cobrada na tarifa On-Demand independentemente de haver instâncias em execução nela.
  ec2-304:
    q: O que acontece com uma instância EC2 em execução quando a Reserved Instance que a cobre expira?
    a: |-
      Ela continua em execução e você paga a tarifa On-Demand.
      A reserva não é renovada automaticamente.
---
As decisões de design do EC2 incluem o tipo de instância, a locação e a forma de pagamento pela capacidade. Saber ler o nome da instância e entender as cobranças ao longo do ciclo de vida ajuda a escolher e operar instâncias.

### Como funciona

1. Leia o nome de um tipo de instância como família e tamanho. Em `c7gn.4xlarge`, `c` é a série, `7` a geração, `gn` as opções e `4xlarge` o tamanho.
2. Escolha a locação para a VPC e a instância. Uma VPC com locação dedicada executa todas as instâncias como Dedicated Instances. Em uma VPC com locação padrão, uma instância ou modelo de execução ainda pode solicitar locação dedicada.
3. Considere o estado da instância e a capacidade reservada. O uso da instância é cobrado enquanto está em `running` e em `stopping` durante a hibernação. Uma Capacity Reservation é cobrada na tarifa On-Demand mesmo quando não utilizada, com descontos aplicáveis de Savings Plans ou Regional Reserved Instance.
4. Use o Instance Scheduler on AWS para iniciar e parar instâncias EC2 e RDS com tags em programações personalizadas entre contas e Regiões.
5. Considere o Reserved Instance Marketplace quando uma Standard Reserved Instance não for mais necessária, como após uma mudança para outra Região.
6. Planeje a capacidade separadamente do preço: inicializações e reinicializações On-Demand podem falhar por capacidade insuficiente. Uma Capacity Reservation define a zona, o tipo de instância, a plataforma e a locação.
7. Use a afinidade de Dedicated Host quando o posicionamento precisar permanecer vinculado a um host físico. Inclua no orçamento o host alocado mesmo quando suas instâncias estiverem paradas.
8. Agende tempo de inatividade para redimensionamento vertical: uma instância respaldada por EBS precisa parar antes de ter seu tipo alterado e ser iniciada novamente depois.

### Dicas para a prova

- Se a questão mencionar vender uma Standard Reserved Instance, pense em elegibilidade no marketplace, pois a reserva precisa de um prazo restante mínimo e de um período mínimo de ativação.
- Se a questão mencionar vender uma Convertible Reserved Instance não utilizada, pense em indisponibilidade, pois reservas Convertible não podem ser vendidas no Reserved Instance Marketplace.
- Se a questão mencionar `m5.2xlarge`, pense em série `m`, geração `5` e tamanho `2xlarge`, pois o nome separa a família do tamanho.
- Se a questão mencionar uma VPC de locação padrão e um modelo de execução dedicado, pense em Dedicated Instances, pois o modelo pode solicitar locação dedicada.
- Se a questão mencionar parar instâncias de desenvolvimento fora do horário comercial entre contas, pense no Instance Scheduler on AWS, pois ele usa tags e programações.
- Se a questão mencionar uma Standard Reserved Instance não utilizada após uma mudança de Região, pense no Reserved Instance Marketplace, pois clientes podem vender reservas Standard não utilizadas lá.
- Se a questão mencionar redimensionar uma instância EC2 respaldada por EBS sem tempo de inatividade, pense em outro desenho de escalabilidade, pois alterar seu tipo exige parar e iniciar a instância.
- Se a questão mencionar que um Dedicated Host vazio ainda gera cobranças, pense na alocação do host, pois a cobrança não depende da quantidade de instâncias em execução.

### Para lembrar

- Avisos de Spot são de melhor esforço: dois minutos para parada ou encerramento, sem intervalo de preparação para hibernação.
- Podem incidir cobranças sobre volumes EBS e endereços Elastic IP esteja a instância em execução ou não. Uma Reserved Instance continua sendo cobrada até o fim do prazo após sua instância ser encerrada.
- Uma Capacity Reservation incorre na tarifa On-Demand mesmo quando nenhuma instância a utiliza.

> **Pegadinha:** Parar uma instância não interrompe todas as cobranças. Volumes EBS e endereços Elastic IP ainda podem gerar cobranças, e uma Capacity Reservation é cobrada mesmo quando não utilizada.
