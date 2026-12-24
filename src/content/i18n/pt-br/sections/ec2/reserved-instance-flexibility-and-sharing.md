---
source: ac9909a5e86d
title: Flexibilidade e compartilhamento de Reserved Instances
facts:
  scope: O escopo de uma Reserved Instance é regional ou zonal, e o escopo não altera seu preço.
  regional: Uma Reserved Instance regional não reserva capacidade, mas seu desconto se aplica em qualquer Zona de Disponibilidade da Região e, para Linux/Unix com tenancy padrão, a qualquer tamanho dentro da família de instâncias.
  term: Reserved Instances são adquiridas por prazos de um ou três anos; o prazo de três anos oferece um desconto maior.
  classes: Reserved Instances Standard oferecem o maior desconto e só podem ser modificadas; Reserved Instances Convertible oferecem um desconto menor e podem ser trocadas.
  payment-options: Reserved Instances podem ser pagas nas opções All Upfront, Partial Upfront ou No Upfront; com Partial ou No Upfront, o restante é cobrado mensalmente ao longo do prazo.
  upfront-discount: A opção de pagamento All Upfront para Reserved Instance oferece o maior desconto em comparação ao preço On-Demand.
  convertible-payment-exchange: Reserved Instances Convertible com pagamento All Upfront ou Partial Upfront não podem ser trocadas por reservas No Upfront.
  upfront-payment-discount: Reserved Instances geralmente oferecem maior economia quando um valor maior é pago antecipadamente.
  paid-whole-term: Uma Reserved Instance é cobrada por todas as horas do prazo selecionado, havendo ou não uma instância correspondente em execução.
cards:
  ec2-045:
    q: Uma empresa comprou uma Reserved Instance regional Linux para m5.xlarge e agora executa duas instâncias m5.large na mesma Região. O desconto ainda se aplica?
    a: Sim. Reserved Instances regionais Linux/Unix com tenancy padrão têm flexibilidade de tamanho de instância dentro da família.
  ec2-046:
    q: Qual classe de Reserved Instance EC2 pode ser trocada por uma configuração diferente?
    a: Convertible. RIs Standard oferecem um desconto maior, mas só podem ser modificadas, não trocadas.
  ec2-126:
    q: Qual opção de pagamento de Reserved Instance EC2 oferece o maior desconto em comparação ao preço On-Demand?
    a: All Upfront, que paga todo o prazo da reserva antecipadamente.
  ec2-143:
    q: Qual duração de prazo de Reserved Instance do Amazon EC2 oferece um desconto maior, um ano ou três anos?
    a: Três anos. Reserved Instances são adquiridas por prazos de um ou três anos, e o prazo de três anos oferece um desconto maior.
  ec2-146:
    q: Como o pagamento antecipado geralmente afeta o desconto de uma Reserved Instance EC2?
    a: Pagar mais antecipadamente geralmente aumenta a economia.
  ec2-266:
    q: Uma empresa interrompe a instância EC2 correspondente à sua Reserved Instance No Upfront. A cobrança da Reserved Instance também para?
    a: |-
      Não. Uma Reserved Instance é cobrada por todas as horas do prazo, usada ou não.
      No Upfront altera quando você paga, não se você paga.
---
Reserved Instances são descontos no uso do EC2 que corresponde aos seus atributos. O escopo define a flexibilidade do desconto e se ele reserva capacidade.

### Como funciona

1. Compre por um ou três anos; três anos economizam mais.
2. Escolha a classe: Standard (maior desconto, apenas modificação) ou Convertible (permite troca).
3. Escolha o escopo: regional para flexibilidade, zonal para reserva de capacidade.

| Escopo | Reserva capacidade | Flexibilidade de AZ | Flexibilidade de tamanho |
|---|---|---|---|
| Regional | Não | Qualquer AZ da Região | Na família (Linux/Unix, tenancy padrão) |
| Zonal | Sim, em uma AZ | Não | Não |

### Dicas para a prova

- Se a questão comparar descontos por forma de pagamento de Reserved Instance EC2, pense em maior pagamento antecipado, pois geralmente gera maior economia.
- Se a questão mencionar trocar uma Reserved Instance Convertible com pagamento antecipado por No Upfront, pense em indisponível, pois essa troca não é permitida.
- Se a questão mencionar maximizar o desconto de pagamento de uma Reserved Instance, pense em All Upfront, pois oferece o maior desconto em relação ao preço On-Demand.
- Se a questão mencionar desconto de RI entre tamanhos de instância, pense em flexibilidade de tamanho da RI regional.
- Se a questão mencionar reservar capacidade em uma AZ, pense em RI zonal, pois ela reserva capacidade em uma AZ específica.
- Se a questão mencionar trocar uma Reserved Instance, pense em Convertible, pois RIs Standard só podem ser modificadas.

### Para lembrar

- O escopo não altera o preço.
- Standard: apenas modificar; Convertible: trocar.
- Você paga pelo prazo inteiro, mesmo quando nenhuma instância corresponde à reserva.
- Pagamento de RI: All Upfront, Partial Upfront, No Upfront.

> **Pegadinha:** A flexibilidade de tamanho se aplica apenas a RIs regionais em Linux/Unix com tenancy padrão, não a Windows ou RIs zonais.
