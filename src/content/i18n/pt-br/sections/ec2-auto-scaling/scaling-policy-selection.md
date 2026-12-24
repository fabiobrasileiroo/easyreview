---
source: 94f412a76552
title: Seleção de política de escalonamento
facts:
  target: O rastreamento de destino (target tracking) ajusta a capacidade do grupo em direção a um valor-alvo de métrica e gerencia os alarmes do CloudWatch associados.
  step: Com o escalonamento em etapas (step scaling), os operadores gerenciam os alarmes do CloudWatch. Os ajustes de capacidade variam conforme a magnitude da violação.
  simple: O escalonamento simples (simple scaling) executa um ajuste e aguarda um período de espera (cooldown) antes de novas atividades de escalonamento simples.
  cooldown: O período de espera (cooldown) padrão é de 300 segundos, salvo configuração diferente.
  cooldown-exceptions: O scale-out por rastreamento de destino e por escalonamento em etapas, as ações programadas e a substituição de instâncias não íntegras não aguardam o cooldown do escalonamento simples.
  recommendation: A AWS recomenda usar rastreamento de destino ou escalonamento em etapas em vez de escalonamento simples e períodos de espera (cooldowns).
  scheduled: O escalonamento programado (scheduled scaling) altera a capacidade mínima, máxima ou desejada em horários específicos e aceita agendamentos recorrentes.
  predictive: O escalonamento preditivo (predictive scaling) prevê demandas recorrentes com base em dados históricos de métricas e inicia no modo somente previsão (forecast-only).
  forecast-scale: O modo prever e escalar (forecast-and-scale) adiciona capacidade para a demanda prevista, mas não faz scale-in; políticas dinâmicas podem remover o excesso de capacidade e lidar com demandas inesperadas.
  promql-scaling: Desde novembro de 2026, alarmes PromQL do CloudWatch podem acionar políticas de escalonamento em etapas e simples do EC2 Auto Scaling, mas não políticas de rastreamento de destino.
  scheduled-desired: Uma ação programada define uma nova capacidade desejada em um horário específico, opcionalmente com novos valores mínimo e máximo, para que o grupo faça scale-out antes de um pico previsível.
  suspend-processes: Processos do Auto Scaling como Launch, Terminate, HealthCheck, ReplaceUnhealthy, AddToLoadBalancer e AZRebalance podem ser suspensos e retomados, por exemplo, para solucionar problemas sem interferência de políticas de escalonamento ou substituições por integridade.
  default-cooldown: O cooldown padrão de um grupo do Auto Scaling é de 300 segundos; políticas de escalonamento simples o aguardam, a menos que a política defina seu próprio cooldown.
  predictive-equal-capacity: O escalonamento preditivo presume que as instâncias têm capacidade igual; por isso, as previsões podem ser imprecisas quando um grupo usa tamanhos de instância desiguais.
  rebalance-suspended: Suspender o AZRebalance não interrompe outros processos de escalonamento.
  queue-step-alarm: Um alarme do CloudWatch em uma métrica de fila do SQS pode acionar uma política de escalonamento em etapas para um grupo do EC2 Auto Scaling.
  predictive-buffer: O escalonamento preditivo adiciona a capacidade de uma hora no início dessa hora. SchedulingBufferTime, ou Pre-launch instances no console, inicia as instâncias antes para que instâncias lentas já estejam prontas.
  flapping: Flapping é um ciclo contínuo de scale-in e scale-out. Uma margem adequada entre os limites de scale-out e scale-in evita esse comportamento.
  cooldown-purpose: Um cooldown de escalonamento permite que o grupo se estabilize, evitando que uma política de escalonamento simples adicione ou remova mais instâncias antes que a alteração anterior faça efeito.
cards:
  ec2-auto-scaling-003:
    q: Qual política do EC2 Auto Scaling mantém a CPU média próxima a um alvo sem manter seus alarmes manualmente?
    a: Rastreamento de destino (target tracking). O Auto Scaling gerencia os alarmes do CloudWatch para o valor-alvo da métrica escolhida.
  ec2-auto-scaling-004:
    q: Como diferem o rastreamento de destino, o escalonamento em etapas e o escalonamento simples no EC2 Auto Scaling?
    a: O rastreamento de destino mantém um valor-alvo de métrica. O escalonamento em etapas escolhe um ajuste conforme a magnitude da violação do alarme. O escalonamento simples faz um ajuste e aguarda o cooldown.
  ec2-auto-scaling-005:
    q: Uma aplicação no EC2 Auto Scaling tem horário de abertura conhecido e picos diários recorrentes. Quais opções de escalonamento proativo se aplicam?
    a: O escalonamento programado altera a capacidade em horários conhecidos. O escalonamento preditivo aprende a demanda recorrente; avalie os resultados no modo somente previsão antes de ativar prever e escalar.
  ec2-auto-scaling-034:
    q: Uma política de escalonamento simples do EC2 Auto Scaling faz uma pausa após uma alteração de capacidade. Qual é o cooldown padrão?
    a: 300 segundos, salvo alteração no grupo ou na política. A AWS recomenda rastreamento de destino ou escalonamento em etapas para melhor desempenho de escalonamento.
  ec2-auto-scaling-035:
    q: Uma política preditiva do EC2 Auto Scaling adiciona capacidade para um pico matinal, mas deixa instâncias em excesso depois. O que está faltando?
    a: Uma política de escalonamento dinâmico para scale-in. O escalonamento preditivo apenas adiciona capacidade no modo prever e escalar (forecast-and-scale).
  ec2-auto-scaling-036:
    q: Um alarme do EC2 Auto Scaling deve adicionar mais instâncias para violações de limite maiores. Qual política se encaixa?
    a: Escalonamento em etapas (step scaling). Defina ajustes para diferentes magnitudes de violação e gerencie o alarme do CloudWatch que aciona a política.
  ec2-auto-scaling-070:
    q: Uma equipe quer que um alarme PromQL do CloudWatch escale um grupo do EC2 Auto Scaling em quantidades diferentes para diferentes violações de limite. Qual política oferece suporte a isso?
    a: Escalonamento em etapas (step scaling). Desde novembro de 2026, alarmes PromQL podem acionar escalonamento em etapas e simples, mas não rastreamento de destino.
  ec2-auto-scaling-083:
    q: Uma carga de trabalho tem pico em um horário conhecido no último dia de cada mês. Como deixar um grupo do Auto Scaling pronto com 10 instâncias antes do pico?
    a: Crie uma ação programada para esse horário definindo a capacidade desejada como 10. O rastreamento de destino e o escalonamento simples só reagem depois que a carga chega.
  ec2-auto-scaling-088:
    q: Engenheiros precisam solucionar problemas em uma instância de um grupo do Auto Scaling sem que o grupo a encerre ou substitua. O que eles devem fazer?
    a: "**Suspender processos do Auto Scaling** como Terminate, ReplaceUnhealthy ou HealthCheck e retomá-los após a investigação."
  ec2-auto-scaling-091:
    q: Um grupo do EC2 Auto Scaling usa uma política de escalonamento simples sem cooldown próprio. Quanto tempo ele aguarda após uma atividade de escalonamento antes da próxima ação de escalonamento simples?
    a: O cooldown padrão do grupo, de 300 segundos, salvo alteração.
  ec2-auto-scaling-095:
    q: Por que o escalonamento preditivo do EC2 Auto Scaling pode fazer previsões imprecisas para tamanhos de instância mistos?
    a: Ele presume que as instâncias do grupo têm capacidade igual.
  ec2-auto-scaling-105:
    q: Como uma métrica de fila do SQS pode acionar o escalonamento em etapas do EC2 Auto Scaling?
    a: Configure um alarme do CloudWatch na métrica da fila e associe a política de escalonamento em etapas como sua ação.
  ec2-auto-scaling-130:
    q: O escalonamento preditivo no EC2 Auto Scaling inicia instâncias às 09:00, mas elas levam dez minutos para inicializar e a carga começa às 09:00. O que você altera?
    a: |-
      Defina `SchedulingBufferTime` para que as instâncias iniciem antes da hora.
      Por padrão, o escalonamento preditivo atua no início de cada hora.
  ec2-auto-scaling-136:
    q: Um grupo do Auto Scaling com políticas de escalonamento simples continua adicionando e removendo instâncias. Quais duas configurações podem estabilizá-lo?
    a: |-
      Uma margem maior entre os limites de scale-out e scale-in e um cooldown mais longo.
      O cooldown permite que uma alteração faça efeito antes da próxima.
---
As políticas de escalonamento alteram a capacidade desejada de um grupo do EC2 Auto Scaling conforme a demanda muda. O scale-out adiciona capacidade; o scale-in a remove. Escolha uma política com base em se o gatilho é a utilização atual, um horário conhecido ou um padrão de demanda recorrente.

### Como funciona

1. Para a demanda atual, escolha um valor-alvo de métrica ou limites de alarme. O rastreamento de destino (target tracking) gerencia seus alarmes; os escalonamentos em etapas (step scaling) e simples (simple scaling) usam alarmes gerenciados por você.
2. Para um horário conhecido, crie uma ação programada que altere a capacidade mínima, máxima ou desejada.
3. Para padrões recorrentes, deixe o escalonamento preditivo (predictive scaling) analisar o histórico no modo somente previsão (forecast-only). Analise a previsão antes de ativar prever e escalar (forecast-and-scale).
4. Combine o escalonamento preditivo com uma política dinâmica para demandas inesperadas e scale-in. O escalonamento preditivo não remove capacidade.
5. Um alarme do CloudWatch usando PromQL, a linguagem de consulta do Prometheus, pode acionar uma política de escalonamento em etapas ou simples. Alarmes PromQL não oferecem suporte a políticas de rastreamento de destino.

| Opção | Gatilho e comportamento |
|---|---|
| Target tracking | Ajusta capacidade até alvo de métrica |
| Step scaling | Ajusta conforme tamanho da violação |
| Simple scaling | Faz um ajuste e depois aguarda o cooldown |
| Scheduled scaling | Altera capacidade em horários fixos |
| Predictive scaling | Adiciona capacidade antes da demanda prevista |

### Dicas para a prova

- Se a questão mencionar escalar workers usando um alarme de métrica do SQS, pense em uma política de escalonamento em etapas (step scaling), pois um alarme do CloudWatch pode acioná-la.
- Se a questão mencionar que o escalonamento preditivo usa tamanhos de instância mistos, pense na precisão da previsão, pois a política presume capacidade igual entre as instâncias.
- Se a questão mencionar manter a CPU média próxima a um alvo, pense em rastreamento de destino (target tracking), pois ele ajusta a capacidade e gerencia os alarmes.
- Se a questão mencionar adicionar progressivamente mais instâncias para violações maiores, pense em escalonamento em etapas (step scaling), pois cada faixa de violação tem um ajuste.
- Se a questão mencionar abertura em um horário conhecido, pense em escalonamento programado (scheduled scaling), pois seu gatilho é um agendamento.
- Se a questão mencionar que uma demanda recorrente deve ser aprendida com o histórico, pense em escalonamento preditivo mais escalonamento dinâmico, pois a previsão adiciona capacidade e o escalonamento dinâmico pode removê-la.

### Para lembrar

- O cooldown do escalonamento simples tem padrão de 300 segundos. O scale-out de rastreamento de destino e de escalonamento em etapas, ações programadas e substituição de instâncias não íntegras não o aguardam.
- A AWS recomenda rastreamento de destino ou escalonamento em etapas em vez de escalonamento simples.
- Somente previsão (forecast-only) é o modo inicial.
- Desde novembro de 2026, alarmes PromQL oferecem suporte a escalonamento simples e em etapas, não a rastreamento de destino.
- Cooldown padrão: 300 segundos; uma política de escalonamento simples pode definir o seu próprio.
- O escalonamento preditivo atua no início da hora, a menos que um tempo de buffer seja definido.

> **Pegadinha:** Ativar o escalonamento preditivo não ativa o escalonamento imediatamente, e o modo prever e escalar (forecast-and-scale) não faz scale-in.
