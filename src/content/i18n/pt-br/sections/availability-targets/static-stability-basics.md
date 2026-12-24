---
source: 177a6bde88db
title: Noções básicas de estabilidade estática
facts:
  static-stability: A estabilidade estática fornece capacidade antes de uma falha para que a recuperação utilize recursos que já existem.
  surviving-capacity: A capacidade do EC2 pode ser provisionada entre Zonas de Disponibilidade para que as zonas saudáveis atendam toda a carga de trabalho se uma zona falhar.
  three-zone-example: Para um serviço distribuído em três Zonas de Disponibilidade, a AWS exemplifica o pré-provisionamento de instâncias EC2 nas zonas restantes para que absorvam a carga de uma zona perdida.
  shift-traffic: As verificações de integridade do balanceador de carga mantêm as solicitações longe de destinos EC2 não saudáveis.
  cost: Manter capacidade computacional de reserva custa mais do que provisionar menos capacidade e iniciar instâncias após uma falha.
  dependencies: A estabilidade estática também deve ser considerada para componentes da carga de trabalho como bancos de dados, armazenamento e roteamento.
  plane-dependency: O pré-provisionamento elimina a necessidade de iniciar instâncias substitutas por meio do plano de controle do EC2 como parte da recuperação imediata.
cards:
  availability-targets-023:
    q: Uma carga de trabalho do Amazon EC2 abrange três Zonas de Disponibilidade e deve sobreviver à perda de uma delas sem iniciar instâncias. Como sua capacidade deve ser dimensionada?
    a: Provisione capacidade suficiente para que as duas zonas restantes juntas atendam toda a carga de trabalho.
  availability-targets-025:
    q: Qual trade-off de custo a estabilidade estática faz para uma carga de trabalho do Amazon EC2?
    a: A capacidade computacional de reserva custa mais do que iniciar capacidade apenas após uma falha, mas já está disponível quando necessário.
  availability-targets-016:
    q: O que significa estabilidade estática para uma carga de trabalho EC2 multi-AZ?
    a: Pré-provisionar capacidade suficiente nas AZs sobreviventes para atender à carga de trabalho sem esperar a inicialização de novas instâncias.
  availability-targets-017:
    q: Uma aplicação EC2 abrange várias AZs, mas precisa de novas instâncias antes de atender à carga normal após perder uma AZ. Qual melhoria de resiliência é necessária?
    a: Provisionar capacidade de reserva antes da falha. Um layout multi-AZ por si só não remove a dependência de recuperação na inicialização de instâncias.
diagrams:
  static-stability-zones:
    title: Zonas sobreviventes atendem a carga de trabalho
    nodes:
      traffic:
        label: Tráfego
      a:
        label: Instâncias EC2
      b:
        label: Instâncias EC2
      c:
        label: Instâncias EC2
    groups:
      - "AZ A: comprometida"
      - "AZ B: saudável"
      - "AZ C: saudável"
    edges:
      traffic>a: comprometida
      traffic>b: saudável
      traffic>c: saudável
---
A estabilidade estática prepara uma carga de trabalho para continuar atendendo ao tráfego durante uma falha. Para o Amazon EC2, isso significa ter capacidade suficiente em execução nas Zonas de Disponibilidade sobreviventes antes que uma zona falhe.

### Como funciona

1. Distribua instâncias EC2 entre Zonas de Disponibilidade e defina qual falha a carga de trabalho deve tolerar.
2. Provisione capacidade suficiente com antecedência para que as zonas saudáveis atendam toda a carga de trabalho se uma zona falhar.
3. Use verificações de integridade para desviar o tráfego de instâncias comprometidas. A carga de trabalho pode usar a capacidade que já está em execução sem esperar por novas instâncias.
4. Verifique outros componentes, incluindo armazenamento, bancos de dados e roteamento, para a mesma falha.

Por exemplo, distribua a capacidade entre três zonas para que quaisquer duas atendam toda a carga de trabalho se a terceira falhar. A capacidade de reserva custa mais do que iniciar instâncias apenas após uma falha.

### Dicas para a prova

- Se a questão mencionar que uma carga de trabalho EC2 deve sobreviver a uma falha de zona sem esperar a inicialização de instâncias, pense em estabilidade estática, porque a capacidade é provisionada com antecedência.
- Se a questão mencionar que uma carga de trabalho abrange três zonas e deve sobreviver à perda de uma, pense em capacidade nas duas zonas sobreviventes, porque elas precisam atender toda a carga de trabalho.
- Se a questão mencionar que a capacidade EC2 de reserva aumenta os custos, pense em um trade-off de confiabilidade, porque essa capacidade é mantida antes de uma falha.

### Para lembrar

- Em um design de três zonas, dimensione as duas zonas sobreviventes juntas para toda a carga de trabalho.
- Manter capacidade computacional de reserva custa mais do que adicioná-la após uma falha.

> **Pegadinha:** Distribuir instâncias entre zonas por si só não garante que haverá capacidade suficiente restante após uma zona falhar.
