---
source: fd80a6a02bea
title: Agente e métricas personalizadas
facts:
  agent-purpose: Em servidores EC2 e on-premises, o agente do CloudWatch coleta métricas e logs do sistema operacional convidado.
  guest-metrics: Use o agente do CloudWatch para coletar métricas de memória e espaço em disco do convidado além do monitoramento básico do EC2.
  agent-namespace: Métricas tradicionais do CloudWatch coletadas pelo agente usam CWAgent como namespace padrão e são cobradas como métricas personalizadas.
  agent-setup: A configuração do agente consiste em conceder permissões, instalar o pacote, configurar a coleta e iniciar o agente.
  agent-server-policy: CloudWatchAgentServerPolicy concede permissões de publicação de métricas e logs e acesso GetParameter aos parâmetros AmazonCloudWatch-*.
  emf: O embedded metric format coloca definições e valores de métricas dentro de logs estruturados para que o CloudWatch possa extrair métricas personalizadas de forma assíncrona.
  emf-permissions: Publicar eventos de log no embedded metric format exige logs:PutLogEvents sem exigir cloudwatch:PutMetricData.
  emf-cardinality: Cada combinação única de dimensões no embedded metric format cria uma métrica personalizada; portanto, IDs de solicitação como dimensões podem aumentar os custos.
  otel-path: A AWS recomenda métricas OpenTelemetry para a maioria das novas cargas de trabalho; o embedded metric format é adequado para cargas de trabalho que precisam manter as métricas junto aos seus eventos de log de origem.
  agent-swap: No Linux, o agente do CloudWatch pode coletar métricas de swap, como swap_used, swap_free e swap_used_percent, que o EC2 não publica por conta própria.
  lambda-insights: O CloudWatch Lambda Insights adiciona uma camada de extensão do Lambda que relata métricas de sistema como CPU, memória, disco e rede, além de diagnósticos como inicializações a frio.
  agent-network-access: O agente do CloudWatch precisa de acesso HTTPS aos endpoints da AWS para os dados que publica.
  agent-cpu-and-io: No Linux, o agente do CloudWatch pode relatar medições de CPU para cada núcleo e medições de E/S de disco para dispositivos selecionados.
  agent-log-destination-check: Quando faltarem dados do agente do CloudWatch, compare a Região e o grupo de logs configurados com o destino visualizado no console.
  agent-file-destinations: O agente do CloudWatch aceita entradas de coleta de arquivos de log com grupos e fluxos de destino, e retenção opcional para todo o grupo; se os nomes de fluxo de log no nível da entrada e global forem omitidos, o nome do fluxo assume o padrão {instance_id}.
  agent-procstat: O plugin procstat do agente do CloudWatch monitora processos individuais no Linux e em versões compatíveis do Windows Server, selecionando-os por arquivo PID, nome do processo ou linha de comando.
  direct-custom-metrics: As aplicações podem enviar medições personalizadas ao CloudWatch por meio de PutMetricData sem usar o agente do CloudWatch.
  agent-ami: Uma AMI pode incluir o agente do CloudWatch para que as instâncias iniciadas a partir dela já tenham o agente instalado.
  agent-process-states: O agente do CloudWatch pode coletar contagens de processes_running e processes_sleeping; processes_idle está disponível apenas no FreeBSD.
  agent-admin-policy: CloudWatchAgentAdminPolicy também concede acesso PutParameter aos parâmetros AmazonCloudWatch-* para gerenciamento de configuração.
  agent-credentials: O agente oferece suporte a credenciais de perfil de instância do EC2 e perfis de credenciais compartilhadas da AWS, inclusive para instalações on-premises.
  agent-server-policy-2: CloudWatchAgentServerPolicy concede permissões de publicação de métricas e logs e acesso GetParameter aos parâmetros AmazonCloudWatch-*.
  service-log-delivery: Os serviços da AWS podem publicar logs no CloudWatch Logs por meio de integrações de serviço; a ausência das permissões de entrega obrigatórias faz a entrega de logs falhar.
  agent-metric-protocols: No Linux, o agente do CloudWatch pode receber métricas personalizadas por meio de collectd ou StatsD; uma aplicação pode enviar medições usando um cliente StatsD padrão.
  direct-log-events: PutLogEvents envia um lote de eventos de log da aplicação para um fluxo especificado do CloudWatch Logs.
  agent-metric-dimensions: O agente do CloudWatch usa append_dimensions para anexar dimensões compatíveis do EC2 às métricas coletadas e aggregation_dimensions para publicar agregações agrupadas pelas dimensões selecionadas.
  agent-collection-interval: O agente do CloudWatch coleta métricas a cada 60 segundos por padrão; definir metrics_collection_interval abaixo de 60 segundos coleta métricas de alta resolução.
  agent-memory-names: No Linux, o agente do CloudWatch relata o uso de memória como mem_used_percent. No Windows Server, as métricas seguem os contadores do Performance Monitor, portanto seus nomes são diferentes.
cards:
  cloudwatch-005:
    q: Uma aplicação no EC2 precisa de uso de memória, uso de espaço em disco e arquivos de log da aplicação no CloudWatch. O que os operadores devem instalar?
    a: O agente do CloudWatch, com permissões de publicação como CloudWatchAgentServerPolicy na função da instância. Configure as métricas do convidado e os caminhos de arquivo; as métricas tradicionais do agente usam CWAgent por padrão.
  cloudwatch-006:
    q: Uma função Lambda deve publicar métricas personalizadas do CloudWatch a partir de seus logs sem fazer chamadas PutMetricData. O que se encaixa?
    a: Embedded metric format. O CloudWatch extrai métricas personalizadas de forma assíncrona dos eventos de log estruturados. Evite IDs de solicitação como dimensões, pois cada combinação de dimensões cria uma métrica personalizada.
  cloudwatch-049:
    q: Uma equipe do Lambda precisa de IDs de solicitação para investigações, mas quer evitar uma métrica separada do CloudWatch para cada solicitação. Como ela deve usar o embedded metric format?
    a: Mantenha os IDs de solicitação como detalhes do log e use dimensões estáveis para as métricas. O embedded metric format cria uma métrica para cada combinação distinta de dimensões.
  cloudwatch-121:
    q: Qual recurso do CloudWatch coleta métricas de swap de instâncias EC2 Linux?
    a: Instale o agente do CloudWatch e colete suas métricas de swap (por exemplo, swap_used_percent); o EC2 não relata swap por padrão.
  cloudwatch-123:
    q: Uma equipe precisa do uso de memória e CPU, além de dados de inicialização a frio, para suas funções Lambda no CloudWatch. O que ela deve habilitar?
    a: Lambda Insights, a extensão do CloudWatch fornecida como uma camada do Lambda.
  cloudwatch-140:
    q: Um servidor Linux precisa de medições de CPU por núcleo e E/S de disco por dispositivo no Amazon CloudWatch. Qual coletor pode fornecê-las?
    a: O agente do CloudWatch. Configure a coleta de CPU por núcleo e a coleta de E/S de disco para os dispositivos necessários.
  cloudwatch-141:
    q: Um agente do CloudWatch em execução parece não publicar logs. Quais configurações de destino devem ser verificadas junto com permissões e acesso à rede?
    a: Compare a Região e o grupo de logs configurados no agente com a visualização no console. Verifique também as permissões de publicação e a conectividade HTTPS com os endpoints necessários.
  cloudwatch-142:
    q: Um servidor EC2 deve enviar arquivos de log de aplicação e de segurança para destinos diferentes do CloudWatch Logs. Como o agente do CloudWatch deve ser configurado?
    a: Crie entradas separadas de coleta de arquivos com os grupos e fluxos de logs necessários. A retenção configurada em uma entrada se aplica a todo o grupo de logs de destino.
  cloudwatch-143:
    q: Um processo de aplicação precisa de monitoramento separado de CPU e memória no Amazon CloudWatch em um servidor Linux ou Windows. Qual plugin do agente do CloudWatch se encaixa?
    a: O plugin procstat. Selecione o processo pelo arquivo PID, nome do processo ou linha de comando.
  cloudwatch-144:
    q: Uma aplicação já mede o uso de memória em seu servidor. Ela precisa instalar o agente do CloudWatch para publicar essas medições no Amazon CloudWatch?
    a: Não. Ela pode publicar métricas personalizadas por meio de PutMetricData. O agente do CloudWatch é outra forma de coletar medições do convidado.
  cloudwatch-173:
    q: Como uma equipe pode disponibilizar o agente do CloudWatch nas instâncias EC2 assim que elas são iniciadas?
    a: Inclua o agente na AMI usada para iniciar as instâncias.
  cloudwatch-177:
    q: Qual contagem de processos do agente do CloudWatch é documentada apenas para FreeBSD?
    a: processes_idle. Contagens de processos em execução e em suspensão também estão disponíveis.
  cloudwatch-035:
    q: Como CloudWatchAgentServerPolicy e CloudWatchAgentAdminPolicy diferem para a configuração do agente no Parameter Store?
    a: ServerPolicy pode ler parâmetros AmazonCloudWatch-* e publicar telemetria. AdminPolicy também grava esses parâmetros. O EC2 pode usar credenciais de perfil de instância; agentes on-premises podem usar um perfil de credenciais compartilhadas.
  cloudwatch-191:
    q: Uma aplicação Linux já emite medições por meio de StatsD ou collectd. Como ela pode enviar essas métricas personalizadas para o Amazon CloudWatch?
    a: Configure o agente do CloudWatch para receber o protocolo correspondente. As aplicações podem usar um cliente StatsD padrão para enviar medições ao agente.
  cloudwatch-195:
    q: Qual é o intervalo padrão de coleta de métricas do agente do CloudWatch e como uma aplicação pode coletar medições de alta resolução?
    a: 60 segundos. Defina metrics_collection_interval abaixo de 60 segundos para coletar métricas de alta resolução.
  cloudwatch-248:
    q: Um alarme do CloudWatch em `mem_used_percent` funciona para instâncias Linux, mas não tem dados para instâncias Windows Server com o agente do CloudWatch. Por quê?
    a: Esse nome é para Linux. No Windows, o agente publica **contadores do Performance Monitor**, com outros nomes de métricas, portanto o Windows precisa do seu próprio alarme.
---
O agente do CloudWatch coleta medições e arquivos de log de dentro de um servidor. Ele preenche a lacuna entre o monitoramento do host do EC2 e o que o sistema operacional ou a aplicação conhece, como uso de memória e espaço livre em disco.

### Como funciona

1. Conceda ao servidor permissão para publicar telemetria, isto é, medições e eventos operacionais.
2. Instale o agente e configure quais métricas do convidado e caminhos de arquivo coletar. No Linux, ele pode coletar medições de CPU por núcleo e E/S de disco por dispositivo. Use procstat para medições de processos selecionados no Linux ou em servidores Windows compatíveis.
3. Informe a cada entrada de coleta de arquivos de log seu grupo e fluxo de destino. A configuração de retenção de uma entrada se aplica a todo o grupo de logs de destino. Sem um nome de fluxo no nível da entrada ou global, o agente usa `{instance_id}`. Inicie o agente para enviar os dados.
4. Para métricas de aplicação transportadas em logs, emita embedded metric format (EMF), dados de log estruturados contendo definições de métricas. O CloudWatch extrai essas métricas de forma assíncrona sem uma chamada PutMetricData separada. As aplicações também podem publicar medições personalizadas diretamente por meio de PutMetricData.
5. No Linux, configure o agente para receber medições da aplicação por meio de StatsD ou collectd. O intervalo padrão de coleta de métricas é de 60 segundos; defina `metrics_collection_interval` abaixo de 60 segundos para coleta de alta resolução. Use `append_dimensions` para dimensões compatíveis do EC2 e `aggregation_dimensions` para agregações selecionadas.
6. As aplicações podem enviar lotes de eventos de log diretamente com PutLogEvents. Integrações de serviços da AWS também podem entregar logs ao CloudWatch Logs; conceda as permissões de entrega que cada integração exige.
7. Se faltarem dados, compare a Região e o grupo de logs configurados com a visualização no console e, em seguida, verifique as permissões de publicação e o acesso aos endpoints.

### Dicas para a prova

- Se a questão mencionar inspecionar estados de processo com o agente do CloudWatch, pense em contagens de processos em execução e em suspensão, porque `processes_idle` está disponível apenas no FreeBSD.
- Se a questão mencionar iniciar instâncias com o agente do CloudWatch já instalado, pense em uma AMI personalizada contendo o agente, porque cada nova instância já inicia com esse software.
- Se a questão mencionar monitorar um processo de aplicação específico, pense em procstat, porque ele coleta medições de processos usando um arquivo PID, nome do processo ou linha de comando para selecionar a carga de trabalho.
- Se a questão mencionar que o agente está em execução, mas os logs estão ausentes, pense nas configurações de destino além de permissões e conectividade, porque a Região ou o grupo de logs configurado pode diferir da visualização no console.
- Se a questão mencionar que o agente do CloudWatch não consegue enviar dados, pense em acesso HTTPS aos endpoints de serviço da AWS, porque o agente precisa desse acesso para publicar dados.
- Se a questão mencionar que memória e espaço em disco do EC2 estão ausentes, pense no agente do CloudWatch, porque ele coleta medições do convidado.
- Se a questão mencionar que o Lambda deve emitir métricas sem PutMetricData, pense em EMF, porque a extração ocorre a partir dos eventos de log.

### Para lembrar

- O agente coleta métricas a cada 60 segundos por padrão; intervalos menores coletam métricas de alta resolução.
- Os nomes de fluxo de log assumem o padrão `{instance_id}` quando nenhum dos níveis de configuração fornece um nome.
- Entradas de coleta de arquivos podem usar grupos e fluxos de logs diferentes; a retenção se aplica a todo o grupo.
- PutMetricData permite que uma aplicação publique suas próprias medições sem instalar o agente.
- Métricas tradicionais do agente usam `CWAgent` por padrão e incorrem em cobranças de métricas personalizadas.
- Publicar EMF exige `logs:PutLogEvents`, sem `cloudwatch:PutMetricData`.
- Cardinalidade significa o número de combinações distintas de dimensões. Cada combinação de EMF cria uma métrica personalizada.
- A AWS recomenda métricas OpenTelemetry para a maioria das novas cargas de trabalho; o EMF mantém as medições com seus detalhes de log de origem.
- CloudWatchAgentServerPolicy lê a configuração do agente e publica telemetria; CloudWatchAgentAdminPolicy também pode gravar a configuração no Parameter Store.
- Métrica de memória do agente no Linux: `mem_used_percent`. O Windows usa nomes do Performance Monitor.

> **Pegadinha:** Um ID de solicitação é útil em um log, mas caro como dimensão de EMF quando cada solicitação cria outra métrica.
