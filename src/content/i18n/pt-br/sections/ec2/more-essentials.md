---
source: fe18e5225dc1
title: Pagamentos e trocas de Reserved Instances
facts:
  sharing: "A conta de gerenciamento de uma organização controla o compartilhamento de descontos de Reserved Instances e Savings Plans entre suas contas: em toda a organização, por grupo de contas ou por conta."
  payment-options: As Reserved Instances podem ser pagas com All Upfront, Partial Upfront ou No Upfront; com Partial ou No Upfront, o restante é faturado mensalmente ao longo do prazo.
  convertible-exchange-value: Uma Convertible Reserved Instance pode ser trocada qualquer número de vezes por outra família de instâncias, sistema operacional ou locação, desde que a nova reserva tenha valor igual ou superior.
cards:
  ec2-047:
    q: Uma empresa tem Reserved Instances em uma conta de uma AWS Organization. Outras contas da organização podem se beneficiar do desconto?
    a: Sim. A conta de gerenciamento controla o compartilhamento de descontos de RI e Savings Plans entre as contas da organização.
  ec2-055:
    q: Quais opções de pagamento uma empresa pode escolher ao comprar EC2 Reserved Instances?
    a: |-
      All Upfront, Partial Upfront ou No Upfront.
      Com Partial ou No Upfront, o saldo restante é faturado mensalmente ao longo do prazo.
  ec2-085:
    q: Uma carga de trabalho do Amazon EC2 pode precisar posteriormente de outra família de instâncias, sistema operacional ou locação. Que flexibilidade de troca uma Convertible Reserved Instance oferece?
    a: Uma EC2 Convertible Reserved Instance aceita trocas quando esses requisitos mudam.
---
As EC2 Reserved Instances têm opções de pagamento e podem compartilhar descontos entre contas de uma organização. As Convertible Reserved Instances também podem ser trocadas quando a configuração exigida muda.

### Como funciona

1. Escolha All Upfront, Partial Upfront ou No Upfront ao pagar por uma Reserved Instance. Com Partial ou No Upfront, o restante é faturado mensalmente ao longo do prazo.
2. A conta de gerenciamento da organização controla o compartilhamento de descontos de Reserved Instances e Savings Plans entre contas, grupos de contas ou em toda a organização.
3. Troque uma Convertible Reserved Instance por uma reserva de valor igual ou superior. A família de instâncias, o sistema operacional ou a locação podem mudar.

### Dicas para a prova

- Se a questão mencionar que outra conta precisa de um desconto de Reserved Instance, pense em compartilhamento de descontos, pois a conta de gerenciamento controla o compartilhamento em toda a organização.
- Se a questão mencionar para pagar uma Reserved Instance ao longo do prazo, pense em Partial Upfront ou No Upfront, pois o saldo restante é faturado mensalmente.
- Se a questão mencionar para alterar a família de instâncias, o sistema operacional ou a locação de uma Convertible Reserved Instance, pense em troca, pois esses atributos podem mudar quando a nova reserva tem valor igual ou superior.

### Para lembrar

- Opções de pagamento: All Upfront, Partial Upfront ou No Upfront.
- As trocas de Convertible não têm limite de quantidade.

> **Pegadinha:** Uma Convertible Reserved Instance pode ser trocada mais de uma vez, mas a nova reserva deve ter valor igual ou superior.
