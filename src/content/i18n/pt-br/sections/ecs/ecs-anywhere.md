---
source: bcbaf0864e2e
title: ECS Anywhere
facts:
  what: O Amazon ECS Anywhere registra instâncias externas, como servidores locais ou máquinas virtuais, em um cluster do Amazon ECS.
  outbound: As instâncias externas do ECS Anywhere são adequadas para aplicações que geram tráfego de saída ou processam dados, porque o balanceamento de carga de serviço não tem suporte para elas.
cards:
  ecs-072:
    q: Uma empresa deseja executar jobs em lote conteinerizados em seus próprios servidores locais, mas gerenciá-los a partir do mesmo plano de controle do Amazon ECS usado para suas tarefas na nuvem. Qual recurso se adequa?
    a: "**Amazon ECS Anywhere**, que registra servidores locais como instâncias externas em um cluster do ECS."
  ecs-073:
    q: Um serviço ECS em instâncias externas do ECS Anywhere pode ficar atrás de um Application Load Balancer?
    a: Não. O balanceamento de carga de serviço não tem suporte para instâncias externas, portanto elas são adequadas para cargas de trabalho de saída ou processamento de dados.
---
O ECS Anywhere registra instâncias externas, como servidores locais ou máquinas virtuais, em um cluster do ECS.

### Como funciona

1. Registre um servidor externo, como um servidor local ou VM, em um cluster do ECS.
2. O balanceamento de carga de serviço não tem suporte para instâncias externas.

### Dicas para a prova

- Se a questão mencionar executar contêineres em servidores locais em um cluster do ECS, pense em ECS Anywhere, porque ele registra instâncias externas no cluster.
- Se a questão mencionar que tarefas locais precisam receber tráfego de entrada com balanceamento de carga, o ECS Anywhere não é uma boa escolha.

### Para lembrar

- Instâncias externas ingressam em um cluster do ECS existente.
- Sem balanceamento de carga de serviço; ideal para cargas de saída ou processamento.

> **Pegadinha:** As instâncias externas do ECS Anywhere não são adequadas para serviços que exigem balanceamento de carga de serviço.
