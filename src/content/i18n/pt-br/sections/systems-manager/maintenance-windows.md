---
source: ec77d7095187
title: Janelas de manutenção
facts:
  window-purpose: O Maintenance Windows agenda manutenções potencialmente disruptivas em recursos selecionados.
  window-parts: Uma janela de manutenção define um agendamento, duração, alvos e tarefas registradas.
  window-cutoff: O limite de corte (cutoff) especifica quantas horas antes do término da janela o Systems Manager para de agendar novas tarefas.
  window-cancel: No cutoff, CANCEL_TASK interrompe novas invocações para Automation, Lambda e Step Functions; para Run Command, tenta o cancelamento sem garantir a interrupção do processo subjacente.
  window-patch: O AWS-RunPatchBaseline pode ser executado como tarefa de uma janela de manutenção para aplicar patches em nós gerenciados.
  window-scope: Uma janela de manutenção tem como alvo nós em um único par conta-Região; as políticas de patch do Quick Setup oferecem suporte a múltiplos pares conta-Região.
  window-baseline: Uma baseline de patches define as regras de aprovação usadas para selecionar patches para uma operação.
  patch-lb-runbook: O runbook do Automation de propriedade da AWS AWSEC2-PatchLoadBalancerInstance remove uma instância de seu Classic Load Balancer ou grupo de destino de ALB ou NLB, aguarda a drenagem de conexões, instala atualizações do sistema operacional e registra a instância novamente.
  window-task-types: Uma janela de manutenção pode executar runbooks do Automation como tarefas, além de tarefas de Run Command, Lambda e Step Functions.
  restart-runbook: O runbook do Automation AWS-RestartEC2Instance reinicia uma ou mais instâncias EC2.
cards:
  systems-manager-024:
    q: Uma equipe precisa que a instalação de patches do Systems Manager ocorra apenas durante um período de manutenção aprovado. Qual recurso controla o horário de execução?
    a: Uma janela de manutenção com agendamento, duração, cutoff, alvos e uma tarefa como AWS-RunPatchBaseline. A baseline controla os patches aprovados.
  systems-manager-034:
    q: Uma equipe precisa aplicar patches em instâncias EC2 e nós locais registrados fora do horário comercial. Como o Systems Manager pode selecionar os patches e o horário de execução?
    a: Use baselines do Patch Manager para selecionar os patches aprovados e agende o AWS-RunPatchBaseline em uma janela de manutenção.
  systems-manager-112:
    q: Instâncias atrás de um ALB devem receber patches sem receber tráfego durante a aplicação, dentro de uma janela definida. O que atende a esse requisito com o mínimo de trabalho personalizado?
    a: Execute o runbook do Automation AWSEC2-PatchLoadBalancerInstance a partir de uma janela de manutenção do Systems Manager. Ele cancela o registro de cada instância, aguarda a drenagem, aplica os patches e a registra novamente.
  systems-manager-167:
    q: Instâncias EC2 devem ser reiniciadas todo domingo à noite em uma faixa de horário aprovada, sem código personalizado. O que o Systems Manager pode usar?
    a: Uma janela de manutenção com uma tarefa do Automation que executa `AWS-RestartEC2Instance` nas instâncias.
---
Uma janela de manutenção define quando o Systems Manager deve agendar uma manutenção que pode interromper uma carga de trabalho. Ela separa o período de execução permitido do documento que realiza o trabalho.

### Como funciona

1. Defina o agendamento, a duração e o limite de corte (cutoff). O cutoff é o número de horas antes do término em que novas tarefas param de ser agendadas.
2. Registre os alvos e as tarefas. Uma tarefa de aplicação de patches pode executar `AWS-RunPatchBaseline` nos nós gerenciados.
3. Atribua prioridades às tarefas. Tarefas com a mesma prioridade são executadas em paralelo; a prioridade seguinte aguarda as tarefas anteriores atingirem um estado final.
4. Escolha o comportamento de cutoff. `CONTINUE_TASK` é o padrão. `CANCEL_TASK` tem comportamento diferente para Run Command e os demais tipos de tarefa.

| Tipo de tarefa | Executa |
|---|---|
| Run Command | Documento de comando em nós gerenciados |
| Automation | Runbook do Automation |
| Lambda | Uma função |
| Step Functions | Fluxo Standard, não Express |

### Dicas para a prova

- Se a questão mencionar aplicar patches apenas em um período de manutenção aprovado, pense em uma janela de manutenção, pois o agendamento controla os horários de início das tarefas.
- Se a questão mencionar executar tarefas em uma sequência ordenada, pense em prioridades de tarefas, pois prioridades posteriores aguardam a conclusão das tarefas anteriores.
- Se a questão mencionar que uma única configuração de patches deve abranger contas e Regiões, pense em uma política de patch do Quick Setup, pois uma janela de manutenção tem escopo de uma conta-Região.

### Para lembrar

- O cutoff interrompe o agendamento de novas tarefas; tarefas em execução continuam por padrão.
- Mesma prioridade significa execução em paralelo.
- Um estado final inclui falha; portanto, a prioridade sozinha não torna o sucesso condicional.
- Para Run Command, `CANCEL_TASK` tenta o cancelamento, mas não garante que o processo subjacente pare.
- `AWS-RestartEC2Instance` reinicia instâncias e pode ser executado como tarefa do Automation em uma janela.

> **Pegadinha:** O horário de término de uma janela não garante que todos os processos tenham parado. Considere a duração e o comportamento de cutoff.
