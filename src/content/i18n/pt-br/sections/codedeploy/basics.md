---
source: 8744b1090993
title: Conceitos básicos do CodeDeploy
facts:
  deployment: O AWS CodeDeploy automatiza implantações de aplicações em EC2, instâncias on-premises, funções do Lambda e serviços do Amazon ECS.
  on-premises: O CodeDeploy pode implantar revisões de aplicação em instâncias on-premises configuradas e registradas.
  types: Em uma implantação in-place, o CodeDeploy interrompe a aplicação em cada instância e instala a nova revisão nela; em uma implantação blue/green no EC2, ele instala a revisão em instâncias substitutas e, em seguida, direciona o tráfego para elas.
  roll-back: O CodeDeploy pode reverter automaticamente para a última revisão funcional conhecida quando uma implantação falha ou um limite de alarme é atingido; você também pode reimplantar uma revisão anterior manualmente.
cards:
  codedeploy-073:
    q: Um lançamento híbrido tem como destino instâncias do Amazon EC2 e instâncias on-premises registradas. Qual trabalho de implantação o AWS CodeDeploy automatiza para esses destinos?
    a: O AWS CodeDeploy automatiza implantações de aplicações em EC2 e instâncias on-premises configuradas e registradas.
  codedeploy-074:
    q: O AWS CodeDeploy pode implantar revisões de aplicação em instâncias on-premises registradas?
    a: Sim. Configure, registre e aplique tags às instâncias antes de implantar.
  codedeploy-079:
    q: No AWS CodeDeploy, o que diferencia uma implantação in-place de uma implantação blue/green no Amazon EC2?
    a: A implantação in-place atualiza as mesmas instâncias e interrompe a aplicação em cada uma. A blue/green instala em novas instâncias e depois direciona o tráfego para elas.
---
O AWS CodeDeploy automatiza implantações de aplicações em recursos de computação da AWS e instâncias on-premises.

### Como funciona

1. Configure os recursos de computação de destino.
2. Para instâncias on-premises, registre e aplique tags a cada instância.
3. Implante a revisão da aplicação nos destinos.

### Dicas para a prova

- Se a questão mencionar automatizar implantações de aplicações em EC2 e servidores on-premises, pense no AWS CodeDeploy, pois ele oferece suporte a ambos os destinos.
- Se a questão mencionar manter os servidores antigos prontos enquanto a nova versão inicia, pense em blue/green, pois ele instala em instâncias substitutas.
- Se a questão mencionar retornar à última versão funcional quando uma implantação falhar, pense em reversão automática, pois o CodeDeploy reimplanta a revisão anterior.

### Para lembrar

- O CodeDeploy oferece suporte a EC2, instâncias on-premises, funções do Lambda e serviços do Amazon ECS.
- Tipos de implantação: in-place e blue/green.

> **Pegadinha:** O CodeDeploy pode implantar tanto em instâncias on-premises registradas quanto em recursos de computação da AWS.
