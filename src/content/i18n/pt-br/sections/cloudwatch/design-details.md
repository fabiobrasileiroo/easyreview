---
source: 6dbe171094ad
title: Implantação do agente e integridade do EC2
facts:
  agent-network-access: O agente do CloudWatch precisa de acesso HTTPS aos endpoints da AWS para os dados que publica.
  agent-network-routes: O agente do CloudWatch pode alcançar os endpoints de serviço por meio de um internet gateway, NAT gateway, interface VPC endpoint ou proxy.
  agent-ssm: O Systems Manager pode instalar e gerenciar o agente do CloudWatch; sua configuração pode ser armazenada no Parameter Store.
  agent-server-policy: A política CloudWatchAgentServerPolicy concede permissões de publicação de métricas e logs e acesso GetParameter aos parâmetros AmazonCloudWatch-*.
  ec2-host-metrics: O EC2 publica métricas de CPUUtilization, NetworkPacketsOut e leitura de disco de instance store no CloudWatch sem um agente convidado.
  disk-no-instance-store: Sem volumes de instance store, as métricas de leitura de disco de instance store do EC2 podem ser zero ou não reportadas.
  memory-asg: O agente do CloudWatch pode agregar a utilização de memória por AutoScalingGroupName para uma política do EC2 Auto Scaling.
  old-agent: O agente obsoleto do CloudWatch Logs pode enviar arquivos de log ao CloudWatch Logs, mas não oferece suporte ao IMDSv2; use o agente unificado do CloudWatch para IMDSv2.
  ec2-reboot: Uma ação de reinicialização é adequada para falhas na verificação de status da instância e reinicia o sistema operacional no mesmo host.
  ec2-recover: Para falhas de status do sistema do EC2, use um alarme de recuperação em StatusCheckFailed_System; StatusCheckFailed_Instance não é um gatilho de recuperação.
  recovery-identity: A recuperação automática bem-sucedida de uma instância do EC2 mantém o ID da instância e seus endereços IP público, privado e Elastic IP.
cards:
  cloudwatch-137:
    q: Um agente do CloudWatch tem permissões de publicação, mas não consegue alcançar seus endpoints de serviço. Do que mais ele precisa?
    a: Conectividade HTTPS com os endpoints usados para seus dados, por meio de um gateway adequado, VPC endpoint ou proxy.
  cloudwatch-048:
    q: Uma equipe quer gerenciamento centralizado da configuração do agente do CloudWatch em vários servidores. Onde ela pode armazenar a configuração?
    a: No Systems Manager Parameter Store. Use o Systems Manager para instalar e gerenciar o agente, com permissões para ler sua configuração.
  cloudwatch-133:
    q: Quais métricas do EC2 chegam ao CloudWatch sem um agente convidado e o que acontece com as leituras de disco de instance store sem volumes de instance store?
    a: As métricas de utilização de CPU, pacotes de rede de saída e leitura de disco de instance store são publicadas pelo EC2. As leituras de disco podem ser zero ou ausentes sem volumes de instance store.
  cloudwatch-134:
    q: Como um grupo do EC2 Auto Scaling pode escalar com base na utilização agregada de memória usando o CloudWatch?
    a: Configure o agente do CloudWatch para coletar memória e agregar por AutoScalingGroupName e, em seguida, use essa métrica em uma política de escalonamento.
  cloudwatch-135:
    q: Uma instância do EC2 exige IMDSv2 e encaminha arquivos de log para o CloudWatch Logs. Qual agente do CloudWatch ela deve usar?
    a: Use o agente unificado do CloudWatch. O agente mais antigo do CloudWatch Logs está obsoleto e não oferece suporte ao IMDSv2.
  cloudwatch-053:
    q: O sistema operacional convidado de uma instância do EC2 falha na verificação de status da instância. Um alarme do CloudWatch deve usar reinicialização ou recuperação do sistema?
    a: A reinicialização é a ação apropriada para a verificação da instância. A recuperação do sistema trata falhas do host subjacente monitoradas por StatusCheckFailed_System.
  cloudwatch-147:
    q: Uma instância do EC2 é recuperada após uma falha de host usando um alarme de recuperação do CloudWatch. O que acontece com seu ID de instância e endereços IP?
    a: Eles são mantidos. A recuperação preserva o ID da instância e os endereços IP público, privado e Elastic IP.
---
A configuração do agente do CloudWatch, as métricas do EC2 e as ações de alarme do EC2 atendem a diferentes necessidades de monitoramento. Escolha a configuração do agente para dados do sistema convidado e associe a ação do alarme ao tipo de falha da instância.

### Como funciona

1. O agente do CloudWatch precisa de acesso HTTPS aos endpoints da AWS para os dados que publica. Ele pode alcançá-los por meio de um internet gateway, NAT gateway, interface VPC endpoint ou proxy.
2. O Systems Manager pode instalar e gerenciar o agente, e sua configuração pode ser armazenada no Parameter Store. A política `CloudWatchAgentServerPolicy` concede permissões de publicação de métricas e logs e acesso de leitura aos parâmetros `AmazonCloudWatch-*`.
3. O EC2 publica `CPUUtilization`, `NetworkPacketsOut` e métricas de leitura de disco de instance store sem um agente convidado. Sem volumes de instance store, as métricas de leitura de disco podem ser zero ou ausentes.
4. Para uma política do EC2 Auto Scaling baseada em memória, configure o agente do CloudWatch para agregar a utilização de memória por `AutoScalingGroupName`.
5. Use o agente unificado do CloudWatch quando um servidor exigir IMDSv2 e enviar arquivos de log ao CloudWatch Logs. O agente obsoleto do CloudWatch Logs não oferece suporte ao IMDSv2.
6. Associe as ações de alarme do EC2 à falha: a reinicialização reinicia o sistema operacional no mesmo host após uma falha na verificação de status da instância; a recuperação serve para uma falha de status do sistema. A recuperação bem-sucedida mantém o ID da instância e os endereços IP público, privado e Elastic IP.

### Dicas para a prova

- Se a questão mencionar que o agente do CloudWatch tem permissões de publicação, mas não consegue alcançar seus endpoints, pense em conectividade HTTPS e uma rota compatível, pois permissões não fornecem acesso à rede.
- Se a questão mencionar que a configuração do agente deve ser gerenciada em vários servidores, pense no Systems Manager e no Parameter Store, pois o Systems Manager pode gerenciar o agente e sua configuração armazenada.
- Se a questão perguntar quais métricas do EC2 chegam sem um agente convidado, pense em utilização de CPU, pacotes de rede de saída e leituras de disco de instance store, pois o EC2 publica essas métricas.
- Se a questão mencionar que as leituras de disco de instance store são zero ou ausentes, verifique se a instância possui volumes de instance store, pois essas métricas podem ser zero ou não reportadas sem eles.
- Se a questão mencionar que uma política do Auto Scaling precisa da utilização agregada de memória do EC2, pense na agregação do agente do CloudWatch por `AutoScalingGroupName`, pois essa dimensão agrupa a métrica de memória.
- Se a questão mencionar que uma instância do EC2 exige IMDSv2 e encaminha arquivos de log, pense no agente unificado do CloudWatch, pois o agente obsoleto do CloudWatch Logs não oferece suporte ao IMDSv2.
- Se a questão mencionar que o sistema operacional convidado de uma instância do EC2 falha na verificação de status da instância, pense em reinicialização, pois ela reinicia o sistema operacional no mesmo host.
- Se a questão mencionar que uma verificação de status do sistema do EC2 falha, pense em recuperação em `StatusCheckFailed_System`, pois `StatusCheckFailed_Instance` não é um gatilho de recuperação.
- Se a questão perguntar o que permanece após uma recuperação automática bem-sucedida, pense no ID da instância e nos endereços IP público, privado e Elastic IP, pois a recuperação os mantém.

### Para lembrar

- O agente precisa de acesso HTTPS aos endpoints além das permissões de publicação.
- O EC2 publica algumas métricas de host sem um agente convidado; as métricas de leitura de disco de instance store dependem de volumes de instance store.
- A reinicialização e a recuperação tratam falhas diferentes de verificação de status do EC2.
- A recuperação bem-sucedida preserva o ID da instância e seus endereços IP público, privado e Elastic IP.

> **Pegadinha:** `StatusCheckFailed_Instance` não é um gatilho de recuperação. Use `StatusCheckFailed_System` para um alarme de recuperação do EC2.
