---
source: 25924a9c3116
title: Recuperação automática de instâncias
facts:
  system-check: As verificações de status do sistema do EC2 detectam problemas na infraestrutura da AWS que hospeda uma instância.
  instance-check: As verificações de status da instância do EC2 monitoram o software convidado e a conectividade de rede; falhas podem indicar configuração incorreta de inicialização ou de rede, memória esgotada ou corrupção do sistema de arquivos.
  system-metric: StatusCheckFailed_System é 0 quando a verificação do sistema passa e 1 quando falha.
  recovery-attempt: A recuperação automática de instâncias tenta mover uma instância comprometida para outro host após uma falha de hardware ou software subjacente.
  recovery-reboot: Uma recuperação automática bem-sucedida aparece para a instância como uma reinicialização não planejada.
  keep-id: A recuperação automática mantém o ID da instância.
  keep-addresses: A recuperação automática mantém os endereços IP públicos, privados e Elastic IP.
  keep-metadata: A recuperação automática mantém os metadados da instância.
  keep-volumes: A recuperação automática mantém os volumes EBS anexados.
  keep-zone: A recuperação automática mantém a Zona de Disponibilidade da instância.
  zone-definition: Uma Zona de Disponibilidade é um local isolado dentro de uma Região da AWS, uma área geográfica separada.
  memory-lost: A recuperação automática perde o conteúdo da memória volátil (RAM).
  uptime-reset: A recuperação automática zera o tempo de atividade do sistema operacional.
  simplified-default: A recuperação automática simplificada vem habilitada por padrão na inicialização em instâncias EC2 compatíveis.
  simplified-store: A recuperação automática simplificada não oferece suporte a instâncias com volumes instance store.
  cloudwatch-config: A recuperação do EC2 baseada em ações do CloudWatch exige uma ação recover configurada em StatusCheckFailed_System; uma falha isolada da instância ou do EBS anexado não dispara esse alarme de métrica do sistema.
  instance-reboot: Um alarme em StatusCheckFailed_Instance pode reiniciar uma instância, mas não pode usar a ação recover.
  cloudwatch-store-types: Com volumes instance store anexados na inicialização, a recuperação baseada em ações do CloudWatch oferece suporte apenas aos tipos de instância M3, C3, R3, X1, X1e, X2idn e X2iedn.
  cloudwatch-store-loss: A recuperação baseada em ações do CloudWatch perde os dados do instance store.
  efa-definition: Um Elastic Fabric Adapter (EFA) é um dispositivo de rede do EC2 para cargas de trabalho como machine learning e computação de alto desempenho.
  asg-excluded: A recuperação automática simplificada e a recuperação baseada em ações do CloudWatch não oferecem suporte a instâncias em grupos do Auto Scaling.
  asg-replaces: O EC2 Auto Scaling substitui as instâncias que considera não íntegras.
  recovery-conditions: A recuperação automática exige uma instância em execução, capacidade disponível para o tipo de instância e nenhum evento de serviço listado no AWS Health Dashboard.
  failed-recovery: Se a recuperação falhar e a instância permanecer inacessível ou continuar falhando nas verificações do sistema, a AWS recomenda pará-la e iniciá-la manualmente.
  restart-address: Uma parada manual libera um endereço IPv4 público atribuído automaticamente; reiniciar atribui um novo endereço apenas quando configurado e elegível.
  metric-alarm: Uma métrica do CloudWatch registra medições ao longo do tempo.
  alarm-definition: Um alarme do CloudWatch avalia uma métrica em relação a um limite durante um período.
  metadata-definition: Os metadados da instância são informações sobre uma instância usadas para configurá-la ou gerenciá-la.
  elastic-ip-definition: Um endereço Elastic IP é um endereço IPv4 público estático alocado a uma conta da AWS.
  primary-interface: A interface de rede primária de uma instância EC2 não pode ser desanexada da instância.
  secondary-interface: Mova uma interface de rede secundária para outra instância EC2 na mesma Zona de Disponibilidade, e ela mantém seus atributos, incluindo endereços IP privados.
  startup-readiness: Em instâncias Linux que usam systemd-networkd, as verificações de status da instância do EC2 baseadas em rede podem passar antes que outras tarefas de inicialização terminem.
  keep-placement-group: A recuperação automática de instâncias do EC2 mantém o placement group da instância.
cards:
  ec2-002:
    q: Qual ação de alarme do CloudWatch tenta mover uma instância EC2 comprometida para outro host mantendo seu ID e seus endereços IP?
    a: A ação recover em StatusCheckFailed_System. A recuperação bem-sucedida mantém o ID da instância, os endereços IP, os metadados, os volumes EBS e a zona, mas perde o conteúdo da RAM.
  ec2-003:
    q: Uma instância EC2 autônoma falha em StatusCheckFailed_Instance enquanto sua verificação de status do sistema passa. Qual ação do CloudWatch pode reiniciá-la automaticamente?
    a: Reboot, usando um alarme em StatusCheckFailed_Instance. A ação recover não pode ser usada nessa métrica; investigue a configuração de software e rede da instância.
  ec2-018:
    q: Um operador precisa criar um alarme do CloudWatch para habilitar a recuperação automática simplificada em uma instância EC2 compatível?
    a: Não. A recuperação automática simplificada vem habilitada por padrão na inicialização. A recuperação baseada em ações do CloudWatch exige uma ação de alarme configurada explicitamente.
  ec2-020:
    q: A recuperação automática de instâncias do EC2 pode mover uma instância comprometida para outra Zona de Disponibilidade?
    a: Não. A recuperação tenta mover a instância para outro host mantendo sua Zona de Disponibilidade.
  ec2-021:
    q: Um operador compara a recuperação automática do EC2 com parar e iniciar manualmente uma instância comprometida. Qual opção preserva um endereço IPv4 público atribuído automaticamente?
    a: A recuperação automática. Uma parada manual libera o endereço IPv4 público atribuído automaticamente; reiniciar pode atribuir um novo endereço.
  ec2-022:
    q: Uma instância EC2 não íntegra pertence a um grupo do Auto Scaling. Qual mecanismo deve substituí-la?
    a: Substituição baseada em integridade do EC2 Auto Scaling. Instâncias em grupos do Auto Scaling ficam excluídas da recuperação simplificada e da recuperação baseada em ações do CloudWatch.
  ec2-023:
    q: Uma instância EC2 em execução tem recuperação automática configurada, mas não há capacidade para seu tipo de instância. A recuperação é garantida?
    a: Não. A recuperação exige capacidade disponível. Se a recuperação falhar e a instância permanecer inacessível ou continuar falhando nas verificações do sistema, a AWS recomenda parar e iniciar manualmente.
  ec2-025:
    q: Uma equipe precisa que uma instância EC2 retome em outra Zona de Disponibilidade após uma interrupção da zona. A recuperação automática de instâncias oferece isso?
    a: Não. A recuperação automática mantém a Zona de Disponibilidade da instância.
  ec2-028:
    q: Uma equipe quer desanexar a interface de rede primária de uma instância EC2 comprometida e anexá-la a uma substituta. Isso é possível?
    a: Não. A interface de rede primária de uma instância EC2 não pode ser desanexada.
  ec2-029:
    q: Uma interface de rede secundária do EC2 é movida entre instâncias na mesma Zona de Disponibilidade. O que acontece com seus endereços IP privados?
    a: Eles permanecem com a interface de rede quando ela é movida.
  ec2-195:
    q: Uma instância Linux do Amazon EC2 usando systemd-networkd passa na verificação de status da instância enquanto a configuração de inicialização ainda está em execução. Essa verificação prova que as tarefas de inicialização foram concluídas?
    a: Não. A integridade baseada em rede pode passar antes que as demais tarefas de inicialização terminem.
  ec2-208:
    q: Uma instância do Amazon EC2 pertence a um placement group antes da recuperação automática após uma falha de host. A recuperação bem-sucedida mantém esse grupo?
    a: Sim. A recuperação automática de instâncias mantém o placement group.
  ec2-211:
    q: Uma verificação de status da instância do Amazon EC2 falha enquanto a verificação de status do sistema passa. Quais problemas do lado do convidado o operador deve investigar?
    a: Configuração incorreta de inicialização ou de rede, memória esgotada e corrupção do sistema de arquivos.
  ec2-221:
    q: Uma instância do Amazon EC2 falha apenas na verificação de status do EBS anexado enquanto StatusCheckFailed_System permanece íntegro. Um alarme com ação recover na métrica do sistema tratará essa falha?
    a: Não. Esse alarme monitora StatusCheckFailed_System; investigue a falha do EBS e sua própria resposta de failover.
diagrams:
  ec2-cloudwatch-recovery-flow:
    title: A recuperação do CloudWatch tenta restaurar a mesma instância
    nodes:
      impaired:
        label: Instância EC2
        sub: falha na verificação do sistema
      alarm:
        label: Alarme do CloudWatch
        sub: ação recover
      recovered:
        label: Instância EC2
        sub: mesmo ID e zona
    steps:
      - Um alarme configurado avalia StatusCheckFailed_System e dispara sua ação de recuperação.
      - A AWS tenta a recuperação em outro host; o sucesso preserva a identidade e os volumes EBS, mas perde os dados da RAM e do instance store.
---
A recuperação automática de instâncias do EC2 tenta restaurar uma instância após um problema no host subjacente, o computador que a executa. A operação bem-sucedida se comporta como uma reinicialização não planejada, mantendo a identidade da instância. Ela também mantém a Zona de Disponibilidade, um local isolado dentro de uma Região da AWS, que é uma área geográfica separada.

### Como funciona

1. Diferencie as verificações. Uma verificação de status do sistema testa a infraestrutura da AWS; uma verificação de status da instância testa o software e a conectividade de rede da instância individual.
2. Para uma instância autônoma compatível, a recuperação automática simplificada vem habilitada por padrão na inicialização. Para recuperação controlada por alarme, configure um alarme do CloudWatch em `StatusCheckFailed_System` com a ação recover. Uma métrica registra medições ao longo do tempo; um alarme as avalia em relação a um limite.
3. Após uma falha do sistema, a AWS tenta mover a instância para outro host. A recuperação exige uma instância em execução, capacidade disponível e nenhum evento de serviço listado no AWS Health Dashboard.
4. A recuperação bem-sucedida mantém o ID da instância, os endereços IP, os volumes de disco EBS anexados e a zona. Ela também mantém os metadados, as informações usadas para configurar ou gerenciar a instância. Um Elastic IP, um endereço IPv4 público estático alocado à sua conta, também é mantido.
5. Espere perder a RAM, a memória de trabalho da instância. O tempo de atividade do sistema operacional é zerado. A recuperação do CloudWatch também perde os dados do instance store; a recuperação simplificada exclui instâncias com volumes instance store.
6. Se a recuperação falhar e a instância permanecer inacessível ou continuar falhando nas verificações do sistema, pare e inicie a instância manualmente. Isso pode alterar seu endereço IPv4 público, a menos que ela use um Elastic IP.

| Situação | Mecanismo | Limitação decisiva |
|---|---|---|
| Instância autônoma compatível, recuperação padrão | Recuperação automática simplificada | Sem volumes instance store |
| Instância autônoma compatível, recuperação controlada por alarme | Ação recover do CloudWatch | Algumas configurações de armazenamento de instância são compatíveis, com perda de dados |
| Falha de software da instância, sistema OK | Ação reboot do CloudWatch | Recover não usa StatusCheckFailed_Instance |
| Membro não íntegro de um grupo do Auto Scaling | Substituição pelo Auto Scaling | Nenhum dos mecanismos de recuperação de instância individual oferece suporte a membros de grupo |

Para uma abordagem de failover separada, uma interface de rede é uma placa de rede virtual. Uma interface primária não pode ser desanexada, mas uma interface secundária e seus endereços IP privados podem ser movidos entre instâncias EC2 dentro da mesma Zona de Disponibilidade.

Uma verificação de instância bem-sucedida não prova que a configuração de inicialização terminou. Com `systemd-networkd`, a rede pode ficar íntegra antes que outras tarefas de inicialização sejam concluídas.

A recuperação automática bem-sucedida também mantém o placement group da instância.

Para falhas na verificação do lado do convidado, investigue a configuração de inicialização e de rede, o esgotamento de memória e a corrupção do sistema de arquivos.

Um alarme com ação recover avalia `StatusCheckFailed_System`. Uma falha isolada do sistema convidado ou do EBS anexado não dispara esse alarme de métrica do sistema.

### Dicas para a prova

- Se a questão mencionar falha de host mantendo o ID e os endereços da instância, pense em recover, pois ele tenta restaurar a mesma instância em outro hardware.
- Se a questão mencionar que apenas a verificação de status da instância falha, pense em reboot ou reparo da instância, pois a ação recover não pode usar `StatusCheckFailed_Instance`.
- Se a questão mencionar que uma instância pertence a um grupo do Auto Scaling, pense em substituição baseada na integridade do grupo, pois a recuperação individual exclui membros de grupo.
- Se a questão mencionar failover para outra Zona de Disponibilidade, pense em uma estratégia separada de substituição, pois a recuperação automática mantém a zona.
- Se a questão mencionar transferir endereços privados para outra instância na mesma zona, pense em uma interface de rede secundária, pois seus atributos se movem com ela.

### Para lembrar

- `StatusCheckFailed_System`: 0 significa aprovada; 1 significa falha.
- A recuperação simplificada vem habilitada por padrão apenas em instâncias compatíveis. A recuperação do CloudWatch exige uma ação de alarme.
- Com volumes instance store anexados na inicialização, a recuperação do CloudWatch oferece suporte a M3, C3, R3, X1, X1e, X2idn e X2iedn, perdendo os dados locais.

> **Pegadinha:** A recuperação preserva a identidade da instância, os endereços e os volumes EBS, mas não o conteúdo da RAM ou do instance store. Ela não garante recuperação quando não há capacidade disponível.

- A recuperação automática do EC2 atende instâncias autônomas (`StatusCheckFailed_System`). Em um ASG, o grupo substitui a instância.
