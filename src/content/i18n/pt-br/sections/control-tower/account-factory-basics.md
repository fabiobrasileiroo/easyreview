---
source: 8c83db2cd155
title: Noções básicas do Account Factory
facts:
  template: O Account Factory usa um modelo configurável para padronizar novas contas com configurações pré-aprovadas.
  landing-zone: O Account Factory é a forma como uma landing zone do Control Tower cria novas contas-membro.
  controls: O Account Factory automatiza a aplicação de controles e políticas às contas que cria.
  organizations: O AWS Control Tower usa o AWS Organizations para gerenciar e criar contas.
  network-configuration: A configuração de rede do Account Factory controla a criação de VPC para novas contas; limpar as Regiões de criação de VPC ou desativar sub-redes acessíveis pela internet e definir sub-redes privadas como zero impede a criação automática de VPC.
  vpc-range: "As configurações de rede do Account Factory definem a VPC das novas contas: o intervalo de IP padrão é 172.31.0.0/16, e as VPCs de contas diferentes podem se sobrepor."
cards:
  control-tower-038:
    q: Uma empresa precisa de novas contas AWS com configuração padrão em sua landing zone do AWS Control Tower. Qual recurso deve usar?
    a: Account Factory. Ele padroniza o provisionamento de contas com um modelo configurável.
  control-tower-039:
    q: Uma equipe quer criar contas AWS governadas pelo AWS Control Tower. O Account Factory substitui o AWS Organizations?
    a: Não. O Control Tower usa o AWS Organizations para gerenciar e criar contas, enquanto o Account Factory automatiza o provisionamento e aplica controles.
  control-tower-041:
    q: Uma equipe do AWS Control Tower provisiona contas para cargas de trabalho que não precisam de VPC. Como o Account Factory pode evitar a criação de VPCs em novas contas?
    a: "Altere a configuração de rede do Account Factory: limpe as Regiões de criação de VPC ou desative sub-redes acessíveis pela internet e defina sub-redes privadas como zero."
  control-tower-043:
    q: Contas criadas pelo Account Factory do AWS Control Tower serão conectadas entre si por meio de um transit gateway. O que deve ser definido sobre suas VPCs?
    a: |-
      O **intervalo de IP** de cada conta. O Account Factory usa 172.31.0.0/16 por padrão, portanto as VPCs de contas diferentes podem se sobrepor.
      Defina intervalos intencionalmente antes da criação das contas.
---
O Account Factory do AWS Control Tower provisiona novas contas em uma landing zone, um ambiente multiconta governado. Ele usa uma configuração padrão de conta e aplica controles.

### Como funciona

1. Configure o modelo do Account Factory para novas contas.
2. Um administrador solicita uma conta na landing zone.
3. O Control Tower usa o AWS Organizations para criar a conta. O Account Factory automatiza a aplicação de controles e políticas.

O Account Factory também controla o provisionamento de rede para novas contas. Para cargas de trabalho sem requisito de VPC, limpe as Regiões de criação de VPC ou desative as sub-redes acessíveis pela internet e defina a contagem máxima de sub-redes privadas como zero. As novas contas não receberão nenhuma VPC criada automaticamente até que a configuração mude. Quando as contas receberem uma VPC, escolha o intervalo de IP intencionalmente, pois o padrão é o mesmo para todas elas.

### Dicas para a prova

- Se a questão mencionar provisionar novas contas com uma configuração padrão, pense no Account Factory do AWS Control Tower, pois ele usa um modelo de conta configurável.
- Se a questão mencionar criar contas governadas em uma landing zone do Control Tower, pense no Account Factory com o AWS Organizations, pois o Control Tower usa o Organizations para gerenciar e criar contas.

### Para lembrar

- O Account Factory provisiona contas na landing zone e automatiza a aplicação de controles.
- Intervalo de VPC padrão: 172.31.0.0/16 em cada conta.

> **Pegadinha:** O Account Factory funciona com o AWS Organizations. Ele não substitui o Organizations.
