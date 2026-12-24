---
source: a00957e250bd
title: Créditos de CPU e opções de capacidade
facts:
  credits-unlimited: Instâncias EC2 burstable no modo Unlimited podem gastar créditos excedentes após o esgotamento dos créditos acumulados e podem gerar cobranças extras.
  cr-immediate: Uma Capacity Reservation imediata não possui compromisso de prazo e pode ser cancelada a qualquer momento.
  spot-interruption-action: Uma interrupção de Spot Instance pode encerrar, interromper ou hibernar a instância, dependendo do comportamento de interrupção configurado.
  spot-lowest-price: A estratégia lowestPrice do Spot Fleet escolhe pelo preço em vez da disponibilidade de capacidade e apresenta alto risco de interrupção.
cards:
  ec2-181:
    q: O que acontece quando uma instância EC2 burstable no modo Unlimited fica sem créditos de CPU acumulados?
    a: Ela pode usar créditos excedentes para continuar operando acima da linha de base, o que pode gerar cobranças.
  ec2-169:
    q: Quando uma Capacity Reservation imediata do EC2 pode ser cancelada?
    a: A qualquer momento. Ela não possui compromisso de prazo.
  ec2-172:
    q: Quais comportamentos de interrupção podem ser configurados para uma Spot Instance do EC2?
    a: Interromper, hibernar ou encerrar.
  ec2-184:
    q: Por que a estratégia lowestPrice do Spot Fleet do EC2 pode levar a mais interrupções?
    a: Ela escolhe os pools pelo preço em vez da disponibilidade de capacidade, portanto o risco de interrupção é alto.
---
O EC2 oferece opções para uso de CPU burstable, reservas de capacidade e Spot Instances. Entender seus limites e o comportamento de interrupção ajuda a evitar cobranças ou interrupções inesperadas.

### Como funciona

1. Uma instância burstable no modo Unlimited pode usar créditos de CPU excedentes quando seus créditos acumulados acabam. Esses créditos excedentes podem gerar cobranças extras.
2. Uma Capacity Reservation imediata não possui compromisso de prazo e pode ser cancelada a qualquer momento.
3. Uma Spot Instance pode ser interrompida, hibernada ou encerrada quando sofre interrupção, dependendo do comportamento de interrupção configurado.
4. A estratégia `lowestPrice` do Spot Fleet escolhe pools pelo preço em vez da disponibilidade de capacidade, portanto seu risco de interrupção é alto.

### Dicas para a prova

- Se a questão mencionar que uma instância no modo Unlimited esgotou seus créditos de CPU acumulados, pense em créditos excedentes, porque ela pode continuar operando acima da linha de base e pode gerar cobranças extras.
- Se a questão mencionar em cancelar uma Capacity Reservation imediata, pense em qualquer momento, porque ela não possui compromisso de prazo.
- Se a questão mencionar que uma Spot Instance foi interrompida, pense em interromper, hibernar ou encerrar, porque o comportamento configurado determina a ação.
- Se a questão mencionar `lowestPrice` do Spot Fleet, pense em alto risco de interrupção, porque ela escolhe pelo preço em vez da disponibilidade de capacidade.

### Para lembrar

- O modo Unlimited pode gerar cobranças extras por créditos de CPU excedentes.
- Uma Capacity Reservation imediata não possui compromisso de prazo.
- O comportamento de interrupção Spot pode ser interromper, hibernar ou encerrar.
- A estratégia `lowestPrice` do Spot Fleet apresenta alto risco de interrupção.

> **Pegadinha:** Ficar sem créditos acumulados não impede que uma instância no modo Unlimited opere acima da linha de base. Ela pode usar créditos excedentes, o que pode gerar cobranças extras.
