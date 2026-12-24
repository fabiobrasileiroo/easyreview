---
source: bf296fffa62f
title: Economia na nuvem
facts:
  fixed-to-variable: Na nuvem, um investimento inicial fixo em data centers e servidores se torna uma despesa variável paga apenas pelos recursos consumidos.
  no-upfront: Com a computação em nuvem, você não faz grandes investimentos iniciais em hardware nem gasta tempo gerenciando esse hardware.
  scale-prices: O uso agregado de muitos clientes proporciona à AWS maiores economias de escala, o que se traduz em preços menores no modelo de pagamento conforme o uso.
  consumption-model: Adotar um modelo de consumo significa pagar apenas pelos recursos consumidos; interromper ambientes de desenvolvimento e teste fora de uma jornada de trabalho de 8 horas pode economizar cerca de 75% (40 horas em vez de 168 por semana).
  heavy-lifting: A computação em nuvem elimina o trabalho pesado de montar em racks, empilhar e alimentar servidores, permitindo que as equipes se concentrem em seus clientes.
  managed-services: Usar serviços gerenciados e automação reduz a complexidade operacional, para que as equipes gastem menos esforço mantendo a infraestrutura.
  attribution: Projetar para visibilidade de custos com alocação granular permite que as equipes acompanhem os custos dos recursos e os atribuam aos componentes da carga de trabalho.
  rightsizing: O dimensionamento correto (right-sizing) seleciona o tipo, o tamanho e a quantidade de recursos que atendem aos requisitos técnicos pelo menor custo, e pode se repetir conforme o uso, os preços ou os tipos de recursos mudam.
  rightsizing-automatic: O tipo, o tamanho e a quantidade de recursos podem ser selecionados automaticamente com base em métricas, bem como a partir de dados e modelagem de custos.
  automation-recovery: A automação pode monitorar falhas e executar processos de recuperação quando um limite monitorado é ultrapassado, e uma automação mais avançada pode remediar falhas antes que ocorram.
  on-prem-saturation: Uma causa comum de falha em cargas de trabalho on-premises é a saturação de recursos, quando a demanda excede a capacidade que foi comprada.
  byol-li: O Amazon RDS for Oracle oferece License Included, no qual a AWS detém a licença da Oracle, e Bring Your Own License (BYOL), no qual você usa licenças existentes do Oracle Database.
  li-no-purchase: No modelo License Included você não compra licenças de banco de dados separadamente; o RDS for Oracle oferece suporte a ele apenas para o Standard Edition 2.
  dedicated-host-byol: Os EC2 Dedicated Hosts oferecem suporte a BYOL para licenças vinculadas a VMs, sockets ou núcleos físicos, como Windows Server e SQL Server, sujeitas aos termos da licença.
  migration-evaluator: O Migration Evaluator cria um caso de negócios orientado por dados para a migração para a AWS, identifica instâncias on-premises superprovisionadas e compara as opções BYOL com License Included.
  cost-drivers: Os três direcionadores fundamentais de custo da AWS são computação, armazenamento e transferência de dados de saída.
  free-iam: O AWS Identity and Access Management (IAM), o IAM Identity Center e o AWS STS são oferecidos sem custo adicional.
  free-auto-scaling: O Amazon EC2 Auto Scaling não tem taxa adicional; você paga pelas instâncias EC2, pelo CloudWatch e por outros recursos que ele utiliza.
  operational-expense: A AWS descreve o consumo de computação em nuvem como uma despesa operacional, enquanto a compra de hardware físico é uma despesa de capital.
  tco: Uma comparação de custo total de propriedade (TCO) confronta o custo da infraestrutura atual com o custo dos serviços da AWS que executariam as mesmas cargas de trabalho.
  resilience-value: "O AWS Cloud Value Framework considera a resiliência operacional como um benefício: maior disponibilidade e menos tempo de inatividade não planejado. Os outros pilares são economia de custos, produtividade da equipe, agilidade de negócios e sustentabilidade."
cards:
  cloud-value-014:
    q: Como a migração para a Nuvem AWS muda a forma como uma empresa paga pelos servidores?
    a: Um investimento inicial fixo se torna uma despesa variável. Ela paga apenas pelos recursos que consome.
  cloud-value-015:
    q: Uma empresa interrompe seus ambientes de desenvolvimento e teste fora de uma jornada de trabalho de 8 horas, 5 dias por semana. Cerca de quanto do custo de execução ela economiza na AWS?
    a: Cerca de 75%. Eles executam por 40 horas em vez de 168 horas por semana, e a AWS cobra apenas pelo que está em execução.
  cloud-value-016:
    q: Quais custos on-premises uma empresa deixa de pagar ao migrar servidores para a AWS?
    a: O trabalho de data center de montar em racks, empilhar e alimentar servidores. Os serviços gerenciados também reduzem o esforço de manter a infraestrutura.
  cloud-value-017:
    q: O que significa dimensionamento correto (right-sizing) na otimização de custos da AWS?
    a: Escolher o tipo, o tamanho e a quantidade de recursos que atendem aos requisitos pelo menor custo, e repetir o processo conforme o uso ou os preços mudam.
  cloud-value-018:
    q: Uma empresa possui licenças do Oracle Database Enterprise Edition e quer executar o banco de dados no Amazon RDS. Qual modelo de licenciamento se aplica?
    a: Bring Your Own License (BYOL). O RDS for Oracle oferece License Included apenas para o Standard Edition 2.
  cloud-value-019:
    q: Uma empresa tem licenças do Windows Server vinculadas a núcleos físicos e quer usá-las no Amazon EC2. Qual opção do EC2 oferece suporte a isso?
    a: EC2 Dedicated Hosts. Eles oferecem suporte a BYOL para licenças por socket, por núcleo e por VM.
  cloud-value-020:
    q: Uma empresa quer um caso de negócios orientado por dados comparando seus custos on-premises com a AWS, incluindo opções de licenciamento. Qual oferta da AWS ajuda?
    a: Migration Evaluator. Ele identifica instâncias on-premises superprovisionadas e compara os custos de BYOL com License Included.
  cloud-value-021:
    q: Como a automação reduz custos e riscos na Nuvem AWS?
    a: Ações automatizadas substituem o trabalho manual, por exemplo, recuperando-se de falhas quando um limite monitorado é ultrapassado ou redimensionando recursos com base em métricas.
  cloud-value-022:
    q: Comprar os maiores servidores on-premises protege uma carga de trabalho contra problemas de capacidade melhor do que a Nuvem AWS?
    a: Não. A saturação de recursos é uma falha comum em ambientes on-premises, e servidores superdimensionados ficam ociosos. Na AWS, a capacidade acompanha a demanda e é cobrada conforme o uso.
  cloud-value-025:
    q: Em uma revisão de custos da AWS, quais categorias de uso de recursos uma equipe deve acompanhar separadamente para explicar os principais direcionadores de custo?
    a: Computação, armazenamento e transferência de dados de saída são os três direcionadores fundamentais de custo da AWS.
  cloud-value-026:
    q: "Quais serviços da AWS nesta lista são gratuitos para usar: IAM, EC2 Auto Scaling, instâncias Amazon EC2, volumes Amazon EBS?"
    a: |-
      IAM e EC2 Auto Scaling.
      O Auto Scaling em si é gratuito; você paga pelas instâncias e pelos recursos do CloudWatch que ele utiliza.
  cloud-value-029:
    q: Como a AWS descreve o consumo em nuvem em comparação com a compra de hardware físico?
    a: O consumo em nuvem é uma despesa operacional; a compra de hardware físico é uma despesa de capital.
  cloud-value-030:
    q: O que uma comparação de custo total de propriedade (TCO) mostra antes de uma migração para a AWS?
    a: O custo de executar a infraestrutura atual ao lado do custo de executar as mesmas cargas de trabalho na AWS.
  cloud-value-031:
    q: Economizar dinheiro é o único benefício que um caso de negócios para a AWS deve considerar?
    a: |-
      Não. O AWS Cloud Value Framework também considera produtividade da equipe, resiliência operacional, agilidade de negócios e sustentabilidade.
      Resiliência significa maior disponibilidade e menos tempo de inatividade não planejado.
---
A economia na nuvem compara quanto uma carga de trabalho custa em um data center com quanto ela custa na AWS. Em ambientes on-premises você compra capacidade antecipadamente e paga por ela quer a utilize ou não; na AWS você paga pelo que está em execução.

### Como funciona

1. **Custos fixos vs. variáveis.** Um data center precisa de servidores, espaço, energia e equipe antes da chegada do primeiro usuário. Na AWS, esses itens se tornam custos variáveis que acompanham o uso.
2. **Custos on-premises.** Além do hardware, uma empresa paga para montar em racks, empilhar e alimentar servidores e para gerenciar sistemas operacionais. A AWS assume o trabalho do data center, e os serviços gerenciados assumem ainda mais.
3. **Economias de escala.** A AWS dilui seus custos entre muitos clientes, de modo que seus preços ficam abaixo do que uma empresa conseguiria alcançar sozinha.
4. **Dimensionamento correto (right-sizing).** Escolha o tipo, o tamanho e a quantidade de recursos que atendem aos requisitos pelo menor custo, e revise essa escolha conforme o uso muda.
5. **Automação.** Scripts e serviços iniciam, interrompem, redimensionam e recuperam recursos sem intervenção humana, reduzindo mão de obra e tempo ocioso.
6. **Licenciamento.** Alguns softwares vêm com licença incluída no preço; com Bring Your Own License (BYOL) você reutiliza licenças que já possui.

| Modelo de licenciamento | Quem detém a licença | Exemplo |
|---|---|---|
| License Included | A AWS, incluída no preço | RDS for Oracle Standard Edition 2 |
| Bring Your Own License (BYOL) | Você, a partir de licenças que já possui | RDS for Oracle Enterprise Edition; Windows Server em EC2 Dedicated Hosts |

O Migration Evaluator cria um caso de negócios para uma migração, identifica servidores on-premises superprovisionados e compara BYOL com License Included.

### Dicas para a prova

- Se a questão mencionar classificar o consumo em nuvem com pagamento conforme o uso, pense em despesa operacional, pois a AWS o contrasta com gastos de capital em hardware físico.
- Se a questão mencionar ausência de grande investimento inicial, pense em despesa variável.
- Se a questão mencionar que os servidores são maiores do que a carga de trabalho precisa, pense em dimensionamento correto (right-sizing).
- Se a questão mencionar reutilizar licenças existentes, pense em BYOL; no EC2 para licenças por núcleo ou por socket, pense em Dedicated Hosts.
- Se a questão mencionar criar um caso de negócios para migração a partir de dados on-premises, pense em Migration Evaluator.

### Para lembrar

- Interromper dev e teste fora de uma jornada de trabalho de 8 horas economiza cerca de 75% (40 de 168 horas).
- O dimensionamento correto (right-sizing) se repete conforme o uso, os preços e os tipos de recursos mudam.
- RDS for Oracle License Included: apenas Standard Edition 2. BYOL: Enterprise Edition e Standard Edition 2.
- Direcionadores de custo: computação, armazenamento, transferência de dados de saída.
- Sem custo adicional: IAM e EC2 Auto Scaling (você paga pelos recursos que o Auto Scaling utiliza).

> **Pegadinha:** Migrar para a AWS não elimina todos os custos de execução de servidores. A AWS assume o data center, mas você ainda escolhe os tamanhos, interrompe recursos ociosos e gerencia o que executa em serviços não gerenciados.
