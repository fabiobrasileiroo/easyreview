---
source: 5829d7da7657
title: Sinais de integridade, distribuição por zona e encerramento
facts:
  ec2: As verificações de status do EC2 e os eventos programados sempre fazem parte da avaliação de integridade do Auto Scaling.
  elb: Por padrão, o Auto Scaling ignora os resultados de integridade do balanceador de carga; habilitar as verificações de integridade do Elastic Load Balancing faz com que ele substitua instâncias reportadas como não íntegras pelo balanceador de carga.
  lattice: As verificações de integridade do VPC Lattice são opcionais e usam o resultado de integridade do grupo de destino para identificar instâncias não íntegras.
  ebs: As verificações de integridade opcionais do EBS avaliam a acessibilidade do volume e o status de I/O.
  custom: Verificações de integridade personalizadas podem reportar problemas de integridade específicos da aplicação ao Auto Scaling.
  az-recovery: Com balanced best effort, se uma Zona de Disponibilidade ficar indisponível, o Auto Scaling pode iniciar instâncias em outras zonas habilitadas e rebalancear quando a zona se recuperar.
  rebalancing-order: O rebalanceamento de Zonas de Disponibilidade inicia instâncias substitutas antes de encerrar as instâncias existentes.
  capacity-failure: Uma escassez de capacidade de tipo de instância EC2 ou de Zona de Disponibilidade pode impedir inicializações do Auto Scaling; usar mais tipos de instância ou zonas pode ajudar.
  termination-zone: Para scale-in sob distribuição balanceada, o Auto Scaling prioriza o equilíbrio entre Zonas de Disponibilidade antes de aplicar políticas de encerramento às instâncias elegíveis.
  termination-options: OldestInstance prioriza a instância elegível mais antiga para encerramento.
  termination-newest: NewestInstance prioriza a instância elegível mais nova para encerramento.
  termination-allocation: AllocationStrategy prioriza encerramentos que alinhem a capacidade restante à estratégia de alocação configurada.
  az-strategies: Balanced best effort é o padrão e tenta outra zona íntegra após uma falha de inicialização; balanced only continua tentando novamente na zona afetada para preservar o equilíbrio.
  template-requirements: Um modelo de execução para um grupo do Auto Scaling deve especificar uma AMI; os tipos de instância podem ser informados ao criar o grupo. Múltiplos tipos de instância e opções de compra mistas exigem um modelo de execução.
cards:
  ec2-auto-scaling-011:
    q: Quais sinais de integridade um grupo do EC2 Auto Scaling pode avaliar?
    a: Verificações de status do EC2 e eventos programados estão sempre incluídos. Verificações do ELB, VPC Lattice e EBS são opcionais; verificações personalizadas podem reportar outros problemas de integridade.
  ec2-auto-scaling-021:
    q: Uma Zona de Disponibilidade usada por um grupo do EC2 Auto Scaling com balanced best effort fica indisponível. Como funciona a recuperação e o que pode bloqueá-la?
    a: Ele pode iniciar substitutas em outras zonas habilitadas. Quando o equilíbrio é restaurado, o rebalanceamento inicia instâncias antes de encerrar outras. Escassez de capacidade ainda pode impedir inicializações; usar mais tipos de instância ou zonas pode ajudar.
  ec2-auto-scaling-030:
    q: Um grupo do EC2 Auto Scaling usa OldestInstance, mas remove uma instância mais nova em uma zona mais cheia. Por quê?
    a: O equilíbrio entre Zonas de Disponibilidade tem prioridade sobre a política de encerramento. A política é aplicada às candidatas elegíveis após a escolha da zona.
  ec2-auto-scaling-033:
    q: Quais políticas de encerramento do EC2 Auto Scaling priorizam a instância mais antiga, a mais nova ou a estratégia de alocação configurada?
    a: OldestInstance, NewestInstance e AllocationStrategy, respectivamente.
  ec2-auto-scaling-071:
    q: Um grupo do EC2 Auto Scaling precisa manter as Zonas de Disponibilidade equilibradas mesmo se inicializações falharem em uma zona. Qual estratégia de distribuição ele deve usar?
    a: Balanced only. Ela tenta novamente na zona afetada; o padrão balanced best effort pode iniciar em outra zona íntegra.
  ec2-auto-scaling-073:
    q: Um grupo do EC2 Auto Scaling precisa de instâncias Spot e On-Demand em múltiplos tipos de instância. O que seu modelo de execução deve incluir?
    a: Use um modelo de execução com uma AMI. Os tipos de instância podem ser especificados ao criar o grupo.
  ec2-auto-scaling-079:
    q: Um grupo do EC2 Auto Scaling abrange múltiplas Zonas de Disponibilidade. Como ele pode responder quando uma zona fica indisponível?
    a: Com balanced best effort, ele pode iniciar instâncias em outras zonas habilitadas e rebalancear quando a zona se recuperar.
---
O EC2 Auto Scaling combina seleção de sinais de integridade, estratégias de distribuição por Zona de Disponibilidade, requisitos de modelo de execução e políticas de encerramento para manter a capacidade íntegra e equilibrada. Escolher as configurações certas determina como um grupo detecta falhas, se recupera de interrupções de zona e seleciona instâncias para remover durante o scale-in.

### Como funciona

1. Use um modelo de execução que especifique uma AMI ao criar um grupo do Auto Scaling; os tipos de instância podem ser informados ao criar o grupo. Múltiplos tipos de instância e opções de compra mistas exigem um modelo de execução.
2. Escolha quais sinais de integridade o Auto Scaling avalia. Verificações de status do EC2 e eventos programados estão sempre incluídos, enquanto verificações de integridade do Elastic Load Balancing, VPC Lattice, EBS e personalizadas são opcionais. Por padrão, o Auto Scaling ignora resultados de integridade do balanceador de carga até que você habilite as verificações de integridade do ELB.

| Sinal de integridade | Comportamento da avaliação |
|---|---|
| Verificações de status do EC2 e eventos programados | Sempre avaliado |
| Elastic Load Balancing | Opcional; ignorado por padrão se não habilitado |
| VPC Lattice | Opcional; usa resultados do grupo de destino |
| EBS | Opcional; avalia acessibilidade e status de I/O do volume |
| Verificações personalizadas | Opcional; reporta problemas específicos da aplicação |

3. Escolha uma estratégia de distribuição por Zona de Disponibilidade. Balanced best effort é o padrão: após uma falha de inicialização ou quando uma zona fica indisponível, o grupo pode iniciar instâncias em outras zonas habilitadas e rebalancear quando a zona se recuperar. Balanced only continua tentando novamente na zona afetada para preservar o equilíbrio.
4. Durante o rebalanceamento de Zonas de Disponibilidade, o Auto Scaling inicia instâncias substitutas antes de encerrar as existentes. Se uma escassez de capacidade de tipo de instância EC2 ou de Zona de Disponibilidade bloquear inicializações, adicionar mais tipos de instância ou zonas dá ao grupo mais opções para encontrar capacidade.
5. Durante o scale-in sob distribuição balanceada, o Auto Scaling prioriza o equilíbrio entre Zonas de Disponibilidade antes de aplicar a política de encerramento às instâncias elegíveis.

| Política de encerramento | Regra de seleção |
|---|---|
| OldestInstance | Instância elegível mais antiga |
| NewestInstance | Instância elegível mais nova |
| AllocationStrategy | Alinha a capacidade restante à estratégia de alocação configurada |

### Dicas para a prova

- Se a questão mencionar que um grupo do Auto Scaling precisa de instâncias Spot e On-Demand em múltiplos tipos de instância, pense em um modelo de execução com uma AMI, pois opções de compra mistas e múltiplos tipos de instância exigem um modelo de execução, enquanto os tipos de instância podem ser definidos no grupo.
- Se a questão mencionar que uma Zona de Disponibilidade fica indisponível sob balanced best effort, pense em inicializações em outras zonas habilitadas seguidas de rebalanceamento, pois o grupo pode usar zonas disponíveis e restaurar o equilíbrio após a recuperação.
- Se a questão mencionar que o grupo deve preservar o equilíbrio entre Zonas de Disponibilidade mesmo quando inicializações falharem em uma zona, pense em balanced only, pois ela continua tentando novamente na zona afetada em vez de iniciar em outro lugar.
- Se a questão mencionar que `OldestInstance` removeu uma instância mais nova em uma zona mais cheia, pense em equilíbrio de Zonas de Disponibilidade, pois o equilíbrio entre zonas tem prioridade sobre a política de encerramento.

### Para lembrar

- Verificações de status do EC2 e eventos programados são sempre avaliados; verificações de integridade do ELB são ignoradas por padrão.
- Balanced best effort é a estratégia de distribuição padrão; balanced only continua tentando novamente na zona afetada.
- O rebalanceamento de Zonas de Disponibilidade inicia instâncias substitutas antes de encerrar as existentes.

> **Pegadinha:** `OldestInstance` não substitui o equilíbrio entre Zonas de Disponibilidade durante o scale-in.
