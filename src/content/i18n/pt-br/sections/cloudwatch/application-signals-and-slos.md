---
source: ee4954af8255
title: Application Signals e SLOs
facts:
  app-purpose: O Application Signals coleta métricas e traces de aplicações e descobre um mapa de serviços e dependências.
  app-languages: O Application Signals oferece suporte a aplicações Java, Python, Node.js e .NET.
  app-eks: No EKS, o add-on CloudWatch Observability oferece suporte à instrumentação do Application Signals.
  app-restart: A instrumentação pelo console do EKS pode reiniciar os pods da aplicação imediatamente; sem o Auto restart, o Auto monitor entra em vigor na próxima implantação da carga de trabalho.
  app-namespace: O Application Signals publica métricas padrão de aplicação no namespace ApplicationSignals.
  app-latency: A métrica Latency mede o atraso da solicitação em milissegundos.
  app-error: A métrica Error contabiliza erros de cliente HTTP 4xx.
  app-fault: A métrica Fault contabiliza falhas de servidor HTTP 5xx e erros de status de span do OpenTelemetry.
  app-availability: A disponibilidade no painel do Application Signals é (1 - Faults/Total) * 100, com Total derivado de SampleCount(Latency); respostas HTTP 4xx não são falhas de serviço.
  slo-components: Um SLO define uma porcentagem-alvo para um indicador de nível de serviço, uma medição de desempenho, para atingir um limite durante um intervalo de calendário ou móvel.
  slo-period: Um SLO baseado em período mede os períodos de tempo saudáveis divididos pelo total de períodos de tempo.
  slo-request: Um SLO baseado em solicitação mede as boas solicitações divididas pelo total de solicitações.
  slo-budget: O orçamento de erro de um SLO baseado em período é o tempo não saudável permitido mantendo o cumprimento da meta.
  slo-request-budget: O orçamento de erro de um SLO baseado em solicitação é a quantidade de solicitações não saudáveis permitida mantendo o cumprimento da meta e varia conforme a proporção entre boas solicitações e o total de solicitações.
  slo-burn: A taxa de consumo (burn rate) mede o consumo do orçamento de erro em relação à meta; uma taxa sustentada acima de 1 consome o orçamento mais rápido do que o permitido.
  slo-alarms: Os SLOs podem ter alarmes do CloudWatch de violação, aviso e taxa de consumo.
  term-instrumentation: A instrumentação adiciona código que registra as operações da aplicação e envia dados de monitoramento.
  term-trace: Um trace registra o trabalho realizado pelos componentes da aplicação para atender a uma solicitação.
  term-dependency: Uma dependência de serviço é outro serviço ou recurso que uma aplicação chama para concluir seu trabalho.
  term-namespace: Um namespace de métricas mantém métricas relacionadas juntas e as separa de outras coleções de métricas.
  term-pod: Um pod é a menor unidade implantável do Kubernetes e contém um ou mais contêineres.
  term-calendar: Um intervalo de calendário segue limites fixos do calendário quando um objetivo é avaliado.
  term-rolling: Um intervalo móvel avalia a janela de tempo recente conforme essa janela avança.
  app-runtimes: Além do Amazon EKS, o Application Signals coleta dados de aplicações executadas no Amazon ECS, Amazon EC2 e AWS Lambda.
  app-ecs-setup: Para o Application Signals no Amazon ECS, você configura o agente do CloudWatch e o AWS Distro for OpenTelemetry por conta própria. O agente é executado como sidecar em cada tarefa ou como serviço daemon na capacidade do EC2; o Fargate oferece suporte apenas ao sidecar.
  app-lambda-layer: O Application Signals instrumenta funções Lambda automaticamente por meio de uma camada do Lambda que contém as bibliotecas do AWS Distro for OpenTelemetry.
  xray-request: O X-Ray mostra os detalhes de uma única solicitação rastreada, incluindo as chamadas que a aplicação fez a outros recursos, serviços e bancos de dados da AWS.
  app-dependencies-tab: A aba Dependencies de um serviço do Application Signals mostra latência, volume de chamadas, taxa de falhas e taxa de erros para cada dependência, para uma operação ou para todas, e um ponto em um gráfico abre os traces correlacionados do X-Ray.
cards:
  cloudwatch-037:
    q: Qual recurso do CloudWatch fornece métricas de latência, erro e falha de aplicações, um mapa de serviços e SLOs?
    a: Application Signals. Ele oferece suporte a Java, Python, Node.js e .NET; o add-on CloudWatch Observability oferece suporte à instrumentação no EKS.
  cloudwatch-038:
    q: Uma equipe precisa de visibilidade das solicitações da aplicação e dos serviços que elas chamam. Qual recurso do CloudWatch se aplica?
    a: O Application Signals coleta métricas e traces de aplicações e descobre um mapa de serviços e dependências.
  cloudwatch-074:
    q: Uma equipe precisa medir o atraso das solicitações da aplicação com o CloudWatch Application Signals. Qual métrica ela deve usar?
    a: Use a métrica Latency, que mede o atraso da solicitação em milissegundos.
  cloudwatch-075:
    q: Uma equipe precisa entender o trabalho que os componentes da aplicação realizam para uma solicitação. O que o CloudWatch Application Signals pode coletar?
    a: O Application Signals coleta traces. Um trace registra o trabalho que os componentes realizam para atender a uma solicitação.
  cloudwatch-076:
    q: Uma equipe quer visibilidade do CloudWatch Application Signals para uma aplicação no Amazon EKS. O que dá suporte à sua instrumentação?
    a: O add-on CloudWatch Observability oferece suporte à instrumentação do Application Signals no EKS.
  cloudwatch-246:
    q: Os serviços são executados no Amazon ECS e no AWS Lambda, e a equipe quer o CloudWatch Application Signals sem instrumentar o código manualmente. O EKS é obrigatório?
    a: |-
      Não. O Application Signals também cobre ECS, EC2 e Lambda.
      No ECS, você adiciona o agente do CloudWatch e o **AWS Distro for OpenTelemetry** por conta própria. No Lambda, uma camada instrumenta a função.
  cloudwatch-247:
    q: Um SLO do CloudWatch Application Signals mostra que um serviço não está atingindo sua meta de latência. Qual ferramenta mostra por que uma solicitação específica foi lenta?
    a: O **trace do X-Ray** dessa solicitação. O Application Signals avalia a integridade do serviço em relação à sua meta; um trace mostra as chamadas que aquela solicitação fez.
  cloudwatch-287:
    q: Uma operação de um serviço ficou lenta, e o CloudWatch Application Signals está ativado. Como descobrir qual chamada downstream está causando isso?
    a: |-
      Abra a aba Dependencies, escolha a operação e compare a latência de cada dependência.
      Selecione um ponto no gráfico para abrir os traces correlacionados.
---
O Application Signals conecta medições de integridade da aplicação a um mapa de dependências de serviço, os outros serviços que uma aplicação chama. Um objetivo de nível de serviço (SLO) transforma uma expectativa de desempenho em uma meta que o CloudWatch pode acompanhar ao longo do tempo.

### Como funciona

1. Ative a instrumentação da aplicação, o código que registra medições e traces. Um trace registra o trabalho que os componentes da aplicação realizam para uma solicitação. As linguagens com suporte são Java, Python, Node.js e .NET. No EKS, use o add-on CloudWatch Observability. A instrumentação pelo console pode reiniciar os pods, as unidades em execução de uma aplicação, imediatamente; o Auto monitor sem Auto restart aguarda a próxima implantação da carga de trabalho.
2. Leia as métricas padrão no namespace `ApplicationSignals`, uma coleção nomeada de métricas. `Latency` mede o atraso em milissegundos; `Error` contabiliza respostas HTTP 4xx; `Fault` contabiliza respostas HTTP 5xx e erros de status de span do OpenTelemetry, falhas registradas pela instrumentação de rastreamento.
3. Escolha um indicador de nível de serviço (SLI), a medição usada para avaliar o desempenho. Defina seu limite, a porcentagem-alvo e o intervalo de calendário ou móvel. Um intervalo de calendário segue limites fixos do calendário; um intervalo móvel avança com o tempo.
4. Selecione o tipo de avaliação abaixo. Acompanhe o orçamento de erro, a margem restante para tempo ou solicitações não saudáveis, e use alarmes de violação, aviso ou taxa de consumo (burn rate). A taxa de consumo mede a velocidade com que essa margem é gasta em relação à meta.

| Avaliação | O que o atingimento mede |
|---|---|
| Por período | Períodos saudáveis divididos pelo total |
| Por solicitação | Boas solicitações divididas pelo total |

### Dicas para a prova

- Se a questão mencionar mapear dependências de serviço e encontrar latência ou falhas da aplicação, pense em Application Signals, pois ele conecta medições de integridade às relações entre serviços.
- Se a questão mencionar que uma fração das solicitações deve atingir uma meta de latência, pense em SLO baseado em solicitação, pois as solicitações determinam o atingimento.
- Se a questão mencionar que cada período de tempo deve atingir uma meta, pense em SLO baseado em período, pois os períodos determinam o atingimento.
- Se a questão mencionar alertar antes que o orçamento de erro acabe, pense em alarme de taxa de consumo (burn rate), pois a taxa de consumo mede o gasto do orçamento.
- Se a questão perguntar se o serviço está cumprindo seu objetivo, pense em Application Signals; se perguntar por que esta solicitação falhou, pense em um trace do X-Ray, pois um trace acompanha uma única solicitação.
- Se a questão perguntar qual dependência deixa uma operação lenta, pense na aba Dependencies do Application Signals, pois ela separa a latência por dependência e operação.

### Para lembrar

- A disponibilidade no painel é `(1 - Faults/Total) * 100`; o total de respostas vem de `SampleCount(Latency)`.
- Respostas HTTP 4xx não são falhas de serviço no cálculo de disponibilidade.
- Uma taxa de consumo sustentada acima de 1 consome a margem mais rápido do que o SLO permite.
- Um orçamento de erro baseado em solicitação pode mudar conforme a composição das solicitações muda.

> **Pegadinha:** Uma contagem alta de erros de cliente não reduz necessariamente a disponibilidade do Application Signals. Diferencie `Error` de `Fault`.
