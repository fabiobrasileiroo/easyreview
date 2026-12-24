---
source: fa7de729e94e
title: Métricas e aquecimento no rastreamento de destino
facts:
  metric-rule: Uma métrica de rastreamento de destino deve representar a utilização e variar proporcionalmente conforme a capacidade do grupo muda.
  cpu: ASGAverageCPUUtilization mede a utilização média de CPU do grupo.
  network-in: ASGAverageNetworkIn mede a média de bytes recebidos nas interfaces de rede das instâncias.
  network-out: ASGAverageNetworkOut mede a média de bytes enviados nas interfaces de rede das instâncias.
  alb: ALBRequestCountPerTarget mede a média de requisições por destino e exige ResourceLabel identificando o grupo de destino do balanceador de carga.
  invalid: RequestCount total e Latency do balanceador de carga não são adequados para rastreamento de destino porque não variam proporcionalmente com a capacidade do grupo.
  queue: ApproximateNumberOfMessagesVisible bruto do SQS não é adequado para rastreamento de destino; uma métrica personalizada de mensagens por instância pode funcionar.
  multiple: Com múltiplas políticas de rastreamento de destino, qualquer política pode acionar o scale-out; todas as políticas com scale-in habilitado precisam concordar antes do scale-in.
  warmup: Novas instâncias são excluídas das métricas agregadas de instância até o término do aquecimento.
  pending-capacity: Um scale-out adicional do rastreamento de destino considera as instâncias ainda em aquecimento como parte da capacidade desejada.
  scale-in-block: O scale-in orientado por políticas é bloqueado durante o scale-out até que as novas instâncias concluam o aquecimento.
  monitoring: As métricas do EC2 usam intervalos de cinco minutos por padrão; o monitoramento detalhado fornece intervalos de um minuto, recomendados pela AWS para rastreamento de destino.
  missing: Quando dados de métrica ausentes causam INSUFFICIENT_DATA, o rastreamento de destino não pode escalar até que novos dados cheguem.
  alarms: O Auto Scaling cria e gerencia os alarmes do CloudWatch de rastreamento de destino; os operadores não devem criar, editar nem excluir esses alarmes.
  step-metric-alarm: Uma política de escalonamento em etapas do EC2 Auto Scaling é acionada por um alarme de métrica do CloudWatch configurado e seleciona um ajuste de capacidade de acordo com o tamanho da violação do limite.
  backlog-math: Uma política de rastreamento de destino pode calcular o backlog por instância com matemática de métricas, dividindo ApproximateNumberOfMessagesVisible por GroupInServiceInstances, sem precisar publicar uma métrica personalizada.
  backlog-goal: O destino para backlog por instância é o maior atraso que a aplicação aceita dividido pelo tempo médio que uma instância leva para processar uma mensagem.
  group-metrics-first: GroupInServiceInstances só chega ao CloudWatch após a habilitação das métricas de grupo para o grupo do Auto Scaling.
cards:
  ec2-auto-scaling-001:
    q: Quais métricas de rastreamento de destino do EC2 Auto Scaling funcionam para servidores web ou workers de fila?
    a: Use CPU média, tráfego de rede médio, ALBRequestCountPerTarget ou uma métrica personalizada de mensagens por instância. A métrica deve refletir a utilização por instância.
  ec2-auto-scaling-006:
    q: Quais métricas predefinidas o rastreamento de destino do EC2 Auto Scaling suporta?
    a: ASGAverageCPUUtilization, ASGAverageNetworkIn, ASGAverageNetworkOut e ALBRequestCountPerTarget. A métrica do ALB exige ResourceLabel para o grupo de destino do balanceador de carga.
  ec2-auto-scaling-007:
    q: Por que RequestCount total e Latency do balanceador de carga não são adequados para o rastreamento de destino do EC2 Auto Scaling?
    a: Eles não variam proporcionalmente conforme a capacidade do grupo muda. Use uma métrica de utilização, como CPU média ou requisições por destino.
  ec2-auto-scaling-008:
    q: Duas políticas de rastreamento de destino do EC2 Auto Scaling discordam sobre a direção do escalonamento. O que acontece?
    a: Qualquer política pode acionar o scale-out. O scale-in exige concordância de todas as políticas com scale-in habilitado.
  ec2-auto-scaling-009:
    q: Uma aplicação no EC2 Auto Scaling inicia lentamente e suas novas instâncias distorcem as medições de utilização. Qual configuração ajuda?
    a: Aquecimento de instância (instance warmup). Novas instâncias ficam fora das métricas agregadas até o término do aquecimento, enquanto um scale-out posterior considera sua capacidade pendente.
  ec2-auto-scaling-023:
    q: Um grupo do EC2 Auto Scaling processa uma fila SQS cuja quantidade de workers muda. Qual métrica de rastreamento de destino é adequada?
    a: Mensagens por instância, também chamado de backlog por instância. ApproximateNumberOfMessagesVisible bruto não reflete a utilização por worker.
  ec2-auto-scaling-039:
    q: Um alarme de rastreamento de destino do EC2 Auto Scaling entra em INSUFFICIENT_DATA. Dados ausentes devem ser tratados como permissão para scale-in?
    a: Não. O rastreamento de destino não pode escalar até que novos dados de métrica cheguem.
  ec2-auto-scaling-040:
    q: Um grupo do EC2 Auto Scaling reage lentamente a mudanças de CPU porque usa monitoramento básico. O que melhora a frequência das métricas?
    a: Habilite o monitoramento detalhado do EC2 para publicar métricas de um minuto em vez do intervalo padrão de cinco minutos.
  ec2-auto-scaling-114:
    q: Uma frota de workers do Amazon SQS usa EC2 Auto Scaling. Como o escalonamento em etapas acionado por alarme e o rastreamento de destino usam as medições da fila de formas diferentes?
    a: O escalonamento em etapas usa um alarme de métrica de fila do CloudWatch para acionar ajustes de capacidade. O rastreamento de destino precisa de backlog por instância; o tamanho bruto da fila não mede a utilização de cada worker.
  ec2-auto-scaling-132:
    q: Um grupo do EC2 Auto Scaling processa uma fila SQS. Como o rastreamento de destino pode acompanhar o trabalho por instância sem um script que publique uma métrica?
    a: |-
      Use matemática de métricas na política: mensagens visíveis divididas por `GroupInServiceInstances`.
      Habilite as métricas de grupo primeiro, ou o segundo valor ficará sem dados.
  ec2-auto-scaling-133:
    q: Uma instância processa uma mensagem SQS em 0,5 segundo, e as mensagens podem aguardar 60 segundos. Qual destino de backlog por instância o rastreamento de destino usa?
    a: "120 mensagens: 60 dividido por 0,5."
---
O rastreamento de destino ajusta a capacidade do EC2 Auto Scaling em direção a um valor de utilização escolhido. Sua métrica deve descrever o quão ocupada cada instância está, de modo que adicionar capacidade reduza a carga medida por instância.

### Como funciona

1. Selecione uma métrica predefinida ou uma métrica de utilização personalizada. Para workers de fila, use backlog por instância, ou seja, mensagens na fila divididas pela quantidade de workers.
2. Defina um destino. O Auto Scaling cria e gerencia os alarmes do CloudWatch; deixe esses alarmes sob o controle dele.
3. Durante o scale-out, exclua as novas instâncias das métricas agregadas de instância até o término do aquecimento. Um scale-out posterior ainda conta essas instâncias como capacidade pendente.
4. Bloqueie o scale-in orientado por políticas até que as novas instâncias concluam o aquecimento. Com múltiplas políticas de rastreamento de destino, qualquer política pode solicitar scale-out, mas todas as políticas com scale-in habilitado precisam concordar para executar o scale-in.

| Métrica | Significado |
|---|---|
| ASGAverageCPUUtilization | Utilização média de CPU do grupo |
| ASGAverageNetworkIn | Média de bytes recebidos |
| ASGAverageNetworkOut | Média de bytes enviados |
| ALBRequestCountPerTarget | Média de requisições por destino; exige ResourceLabel do grupo de destino |

Para ajustes de capacidade acionados por alarme, o escalonamento em etapas usa um alarme de métrica do CloudWatch e escolhe um ajuste pelo tamanho da violação. Um alarme de tamanho da fila pode acionar essa política; o rastreamento de destino precisa de backlog por instância para que a métrica reflita a utilização conforme a capacidade de workers muda.

### Dicas para a prova

- Se a questão mencionar escalar workers de fila conforme a frota muda, pense em mensagens por instância, pois o tamanho bruto da fila não mede a utilização de cada worker.
- Se a questão mencionar que medições de inicialização causam escalonamento excessivo, pense em aquecimento de instância (instance warmup), pois as métricas das novas instâncias ficam fora da agregação enquanto a capacidade pendente ainda é contada.
- Se a questão mencionar que uma política de CPU quer scale-in enquanto uma política de requisições quer scale-out, pense em scale-out, pois a disponibilidade tem prioridade.
- Se a questão mencionar dados de métrica ausentes, pense em INSUFFICIENT_DATA, pois o rastreamento de destino aguarda novos dados antes de escalar.

### Para lembrar

- O monitoramento básico do EC2 publica a cada 5 minutos; o monitoramento detalhado publica a cada minuto.
- RequestCount total, Latency e ApproximateNumberOfMessagesVisible bruto do SQS são métricas inadequadas para rastreamento de destino.
- Destino de backlog = atraso aceitável dividido pelo tempo de processamento por mensagem.

> **Pegadinha:** O total de requisições de um balanceador de carga não equivale a requisições por destino. Use ALBRequestCountPerTarget com o ResourceLabel do grupo de destino.
