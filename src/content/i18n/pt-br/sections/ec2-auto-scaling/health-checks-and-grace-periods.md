---
source: 064549c8e555
title: Verificações de integridade e períodos de carência
facts:
  elb: O Auto Scaling ignora os resultados de integridade do balanceador de carga por padrão; habilitar as verificações de integridade do Elastic Load Balancing faz com que ele substitua instâncias reportadas como não íntegras pelo balanceador de carga.
  impaired: O Auto Scaling aguarda alguns minutos antes de marcar uma instância como não íntegra após uma verificação de status do EC2 indicar impaired.
  insufficient-data: Um resultado insufficient-data na verificação de status do EC2, por si só, não marca uma instância como não íntegra.
  nonrunning: Uma instância que sai do estado running do EC2 é marcada como não íntegra e substituída imediatamente, mesmo durante o período de carência.
  grace: O período de carência da verificação de integridade atrasa a substituição por falta de integridade de uma instância recém-chegada ao estado InService, enquanto as verificações do balanceador de carga continuam de forma independente.
  grace-default: Um novo grupo do Auto Scaling criado no console tem por padrão um período de carência da verificação de integridade de 300 segundos.
  grace-api-default: Um novo grupo do Auto Scaling criado pela CLI ou SDK tem por padrão um período de carência da verificação de integridade de 0 segundo.
  hook-grace: Com um lifecycle hook de inicialização, o período de carência começa após a instância atingir o estado InService.
  standby: O Auto Scaling preserva o status de integridade anterior ao estado Standby de uma instância sem verificá-la novamente até que ela retorne ao serviço.
  suspend: Suspender HealthCheck e ReplaceUnhealthy pode evitar a substituição automática baseada em integridade durante a solução de problemas.
  impaired-wait: Quando uma verificação de status do EC2 passa a impaired, o Auto Scaling aguarda alguns minutos para que a AWS corrija o problema antes de marcar a instância como não íntegra, e nunca marca uma instância como não íntegra por insufficient-data.
  replace-order: Por padrão, o Auto Scaling inicia o encerramento de uma instância não íntegra e inicia a substituta em outra atividade enquanto a primeira é encerrada; uma instance maintenance policy pode fazê-lo iniciar a substituta primeiro.
  health-check-types: O EC2 Auto Scaling oferece suporte a verificações de status e eventos agendados do EC2, verificações do Elastic Load Balancing, verificações do VPC Lattice, verificações do EBS e verificações de integridade personalizadas.
  alb-health-response: Um grupo de destino do Application Load Balancer configura o caminho HTTP da verificação de integridade e os códigos de resposta considerados sucesso.
  custom-health-report: O código de monitoramento da aplicação pode chamar SetInstanceHealth do EC2 Auto Scaling para marcar uma instância como Unhealthy, fazendo com que o Auto Scaling a encerre e substitua.
  replacement-rate: Para instâncias consideradas não íntegras pelas verificações, o EC2 Auto Scaling substitui até 10% da capacidade desejada por vez por padrão, ou uma por vez em um grupo pequeno; uma instance maintenance policy altera essa taxa.
cards:
  ec2-auto-scaling-010:
    q: Um ALB marca uma instância do EC2 Auto Scaling como não íntegra, mas o grupo a mantém. O que deve ser habilitado?
    a: As verificações de integridade do Elastic Load Balancing no grupo do Auto Scaling. Por padrão, o grupo ignora o resultado de integridade do balanceador de carga.
  ec2-auto-scaling-012:
    q: O que o período de carência da verificação de integridade do EC2 Auto Scaling atrasa após um lifecycle hook de inicialização?
    a: A substituição por falta de integridade após a instância atingir o estado InService. Ele não pausa as verificações do balanceador de carga, e sair do estado running ainda causa substituição imediata.
  ec2-auto-scaling-013:
    q: Um engenheiro precisa depurar uma instância do EC2 Auto Scaling sem que as verificações de integridade a substituam. Quais opções se aplicam?
    a: Colocar a instância em Standby ou suspender os processos HealthCheck e ReplaceUnhealthy do grupo. Instâncias em Standby não recebem verificações de integridade do Auto Scaling até retornarem ao serviço.
  ec2-auto-scaling-041:
    q: Um grupo do EC2 Auto Scaling foi criado pela CLI e não tem período de carência configurado. Qual é o padrão e como o console difere?
    a: A CLI e o SDK têm padrão de 0 segundo. O console tem padrão de 300 segundos.
  ec2-auto-scaling-042:
    q: Um engenheiro interrompe uma nova instância do EC2 Auto Scaling durante o período de carência da verificação de integridade. O período de carência evitará a substituição?
    a: Não. Sair do estado running do EC2 causa marcação imediata como não íntegra e substituição, mesmo dentro do período de carência.
  ec2-auto-scaling-081:
    q: Uma verificação de status da instância acabou de mudar para impaired, mas o Auto Scaling ainda não substituiu a instância. Há algo errado?
    a: Não necessariamente. O Auto Scaling aguarda alguns minutos para que a AWS corrija um status impaired antes de marcar a instância como não íntegra. Um período de carência da verificação de integridade ainda não expirado também atrasa a substituição.
  ec2-auto-scaling-082:
    q: Em que ordem o Auto Scaling substitui uma instância não íntegra por padrão e como isso difere do rebalanceamento de AZ?
    a: "Ele começa a encerrar a instância não íntegra e inicia a substituta enquanto isso acontece, então a capacidade pode cair temporariamente. O rebalanceamento de AZ faz o oposto: inicia novas instâncias antes de encerrar as antigas."
  ec2-auto-scaling-113:
    q: Um endpoint da aplicação retorna uma resposta HTTP íntegra, mas seu destino no Application Load Balancer aparece como não íntegro. O que deve ser verificado antes que o EC2 Auto Scaling o substitua?
    a: Verifique o caminho da verificação de integridade do grupo de destino e o filtro de códigos de sucesso. O EC2 Auto Scaling só usa o resultado do balanceador de carga quando as verificações de integridade do ELB estão habilitadas.
---
As verificações de integridade permitem que o EC2 Auto Scaling identifique instâncias que precisam ser substituídas. As verificações do EC2 cobrem problemas de instância e host; verificações opcionais de serviços de tráfego permitem que o grupo também reaja quando uma aplicação não consegue atender requisições.

### Como funciona

1. O Auto Scaling avalia as verificações de status e os eventos agendados do EC2. Essas verificações estão sempre incluídas.
2. Habilite verificações adicionais compatíveis com a aplicação. Para um Application Load Balancer, configure o caminho da verificação de integridade e os códigos de sucesso no grupo de destino para testar a resposta da aplicação. Por padrão, o grupo ignora os resultados de integridade do balanceador de carga, mesmo quando ele reporta um destino não íntegro.
3. Após uma nova instância atingir o estado InService, ou seja, entrar em serviço, o período de carência atrasa a substituição por falhas de integridade enquanto a inicialização termina. Um lifecycle hook de inicialização é concluído antes do início desse período.
4. As verificações do balanceador de carga continuam de forma independente. Se uma instância sair do estado running do EC2, o Auto Scaling a substitui imediatamente, inclusive durante o período de carência.
5. Para diagnóstico, use Standby para suspender as verificações de integridade do Auto Scaling nessa instância ou suspenda os processos HealthCheck e ReplaceUnhealthy do grupo. O estado Standby preserva o status de integridade anterior até que a instância retorne ao serviço.
6. O código de monitoramento da aplicação pode reportar uma falha em verificação personalizada com `SetInstanceHealth` e `Unhealthy`, permitindo que o Auto Scaling substitua a instância.

| Sinal | Configuração |
|---|---|
| Status do EC2 e eventos programados | Sempre incluídos |
| Elastic Load Balancing | Opcional para integridade do alvo |
| VPC Lattice | Opcional para integridade do grupo de destino |
| EBS | Opcional para acesso e I/O do volume |
| Personalizado | Reporta falhas da aplicação |

### Dicas para a prova

- Se a questão mencionar que um ALB detecta um destino não íntegro, mas o grupo o mantém, pense em habilitar as verificações de integridade do ELB, pois o grupo as ignora por padrão.
- Se a questão mencionar que uma aplicação lenta é substituída durante a inicialização, pense em um período de carência adequado ou em um launch hook, pois a inicialização deve terminar antes que a falha de integridade dispare a substituição.
- Se a questão pedir para inspecionar uma instância com falha sem substituí-la, pense em Standby, pois o Auto Scaling não faz verificações de integridade nela até que retorne ao serviço.

### Para lembrar

- Target groups do ALB definem o caminho HTTP da verificação de integridade e os códigos de resposta de sucesso.
- Padrões do período de carência: console 300 segundos; CLI e SDK 0 segundo.
- Verificações do EC2 em status impaired recebem um curto prazo para recuperação; insufficient-data por si só não marca uma instância como não íntegra.
- Sair do estado running causa substituição imediata.
- Substituição por falta de integridade: até 10% da capacidade desejada por vez por padrão.

> **Pegadinha:** O período de carência não pausa as verificações do balanceador de carga nem protege uma instância interrompida.
