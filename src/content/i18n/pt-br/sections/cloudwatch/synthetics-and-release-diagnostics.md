---
source: 6ba727ccfefe
title: Synthetics e diagnóstico de lançamentos
facts:
  canary-purpose: Os canaries do Synthetics executam verificações por script de endpoints e fluxos de usuário sem exigir tráfego de clientes.
  canary-runtime: Os scripts de canary usam Node.js, Python ou Java e criam funções Lambda na conta.
  canary-schedule: Os canaries podem ser executados uma vez ou agendados com frequência de até uma vez por minuto usando expressões cron ou rate.
  canary-browser: Os runtimes Java de canary não incluem suporte a navegador nem frameworks de navegador.
  canary-metrics: Os canaries publicam métricas no namespace CloudWatchSynthetics.
  canary-success: SuccessPercent mede a porcentagem de execuções de canary bem-sucedidas, sem falhas.
  canary-duration: Duration mede a duração da execução do canary em milissegundos.
  canary-artifacts: Os logs de execução do canary são armazenados no S3 e no CloudWatch Logs; a página de detalhes expõe etapas, capturas de tela, logs e arquivos HAR quando disponíveis.
  canary-s3: O Synthetics armazena capturas de tela, arquivos HAR e relatórios no bucket do S3 configurado.
  canary-har: Um arquivo HAR é um HTTP Archive que registra detalhes de desempenho de solicitações web.
  blue-heartbeat: O blueprint de heartbeat carrega uma URL e armazena uma captura de tela, um arquivo HAR e logs das URLs acessadas.
  blue-api: Os canaries de API testam a funcionalidade da API e podem executar múltiplas chamadas.
  blue-links: O verificador de links quebrados segue os links da página até a contagem configurada, incluindo a URL inicial nessa contagem.
  blue-visual: O monitoramento visual compara capturas de tela com uma linha de base e falha quando a diferença excede o limite percentual configurado.
  blue-visual-runtime: O blueprint de monitoramento visual exige um runtime Puppeteer compatível e não oferece suporte a runtimes Python/Selenium ou Playwright.
  canary-debug: Para um canary com falha, inspecione SuccessPercent, as etapas da execução com falha, capturas de tela, arquivos HAR e logs, e compare-os com uma execução bem-sucedida.
  rum-sessions: O CloudWatch RUM coleta informações de desempenho de sessões reais de usuários.
  term-canary: Um canary é um script que exercita um endpoint ou fluxo de usuário sem exigir tráfego de clientes.
  term-blueprint: Um blueprint de canary é um script inicial para uma verificação sintética comum.
  canary-cron-rate: As expressões rate do canary especificam um intervalo repetido; as expressões cron especificam horários agendados.
  term-endpoint: Um endpoint é a URL que um canary solicita ao chamar uma API.
  term-api: Uma interface de programação de aplicações (API) é uma interface que outros programas chamam para usar a funcionalidade da aplicação.
  network-synthetic-monitor: O CloudWatch Network Synthetic Monitor mede perda de pacotes e latência entre uma sub-rede de VPC e endereços IP on-premises por links híbridos, sem agentes para instalar.
  application-insights: O CloudWatch Application Insights examina os recursos de uma aplicação, configura métricas e logs recomendados para seus componentes e sinaliza problemas comuns.
  canary-vpc: Um canary em uma VPC sem acesso à internet precisa de um endpoint de interface da VPC para o monitoramento do CloudWatch, para enviar métricas, e de um endpoint de gateway para o Amazon S3, para armazenar artefatos.
cards:
  cloudwatch-025:
    q: Uma equipe precisa detectar um fluxo de checkout quebrado antes que os clientes o encontrem. Qual recurso do CloudWatch ela deve usar?
    a: Um canary do Synthetics que automatiza por script as ações de checkout. Os canaries são executados sem tráfego de clientes e publicam as métricas SuccessPercent e Duration no CloudWatchSynthetics.
  cloudwatch-041:
    q: Uma equipe precisa testar uma página de login enquanto não há sessões de clientes. Ela deve usar o CloudWatch RUM ou o Synthetics?
    a: Synthetics. Seu canary executa uma verificação por script de forma independente do tráfego de clientes. O RUM observa sessões reais de usuários.
  cloudwatch-090:
    q: Após uma implantação, um canary do CloudWatch Synthetics falha. Quais evidências podem ajudar a diagnosticar a falha?
    a: Inspecione as etapas com falha, capturas de tela, arquivos HAR, logs e SuccessPercent, e compare-os com uma execução bem-sucedida.
  cloudwatch-091:
    q: Um lançamento altera inesperadamente um layout web enquanto as solicitações HTTP continuam tendo sucesso. Qual verificação do CloudWatch Synthetics detecta isso?
    a: Monitoramento visual usando um runtime Puppeteer compatível. Ele compara capturas de tela com uma linha de base e falha quando a diferença excede a porcentagem configurada.
  cloudwatch-092:
    q: Um canary de checkout do CloudWatch Synthetics falha após um lançamento de aplicação. Quais evidências ajudam a isolar a operação com falha?
    a: Inspecione as etapas da execução com falha, capturas de tela, detalhes de solicitação HAR e logs; compare-os com uma execução bem-sucedida. Os logs estão disponíveis no S3 e no CloudWatch Logs.
  cloudwatch-122:
    q: Uma equipe precisa detectar um fluxo de API quebrado após a implantação sem esperar pelos clientes. Qual recurso do CloudWatch se aplica?
    a: Use um canary de API do Synthetics para executar verificações por script, incluindo múltiplas chamadas de API.
  cloudwatch-281:
    q: Um canary do CloudWatch Synthetics em uma VPC sem acesso à internet envia suas métricas, mas não armazena capturas de tela. O que está faltando?
    a: |-
      Um endpoint de gateway para o Amazon S3, para onde vão os artefatos.
      As métricas usam um endpoint de interface separado para o monitoramento do CloudWatch.
diagrams:
  cloudwatch-canary-run-evidence:
    title: Um canary exercita um endpoint e registra sua execução
    nodes:
      canary:
        sub: execução Lambda
      endpoint:
        sub: solicitações por script
      metrics:
        sub: sucesso + duração
      artifacts:
        label: Artefatos S3
        sub: capturas + relatórios
    edges:
      canary>endpoint: exercitar
      canary>metrics: publicar métricas
      canary>artifacts: armazenar evidências
    steps:
      - O canary executa seu script contra o endpoint de forma independente do tráfego de clientes.
      - O canary publica SuccessPercent e Duration no CloudWatch.
      - O S3 armazena capturas de tela, arquivos HAR e relatórios para diagnóstico.
---
O CloudWatch Synthetics executa canaries, scripts que exercitam endpoints, os endereços que as aplicações chamam, ou ações de usuário sem esperar pelos clientes. Um canary atua como um usuário de teste agendado e registra medições e evidências de execução para diagnóstico.

### Como funciona

1. Escreva um script ou escolha um blueprint, um script inicial para uma verificação comum. Os canaries usam Node.js, Python ou Java e são executados por meio de funções Lambda criadas na sua conta. Runtimes Java não incluem suporte a navegador.
2. Execute o canary uma vez ou agende-o usando cron, uma expressão de agendamento em estilo de calendário, ou rate, um intervalo repetido. As verificações podem ser executadas com frequência de até uma vez por minuto.
3. Leia `SuccessPercent` e `Duration` no namespace `CloudWatchSynthetics`. A primeira mede as execuções bem-sucedidas sem falhas; a segunda mede o tempo de execução em milissegundos.
4. Investigue uma execução com falha usando etapas, capturas de tela, logs e arquivos HTTP Archive (HAR), que registram detalhes de desempenho de solicitações web. Os logs são armazenados no S3 e no CloudWatch Logs; capturas de tela, arquivos HAR e relatórios vão para o S3. Compare as evidências da execução com falha com uma execução bem-sucedida ao diagnosticar um problema de lançamento.

| Blueprint | O que verifica |
|---|---|
| Heartbeat | Carrega uma URL e armazena captura de tela, arquivo HAR e logs de URL |
| Canary de API | Exercita uma interface de programação de aplicações (API), a interface que outros programas chamam, inclusive com várias chamadas |
| Verificador de links quebrados | Segue links até a contagem configurada, incluindo a URL inicial |
| Monitoramento visual | Compara capturas de tela com uma linha de base e falha acima do limite configurado |

### Dicas para a prova

- Se a questão mencionar provar que o checkout funciona sem tráfego de clientes, pense em Synthetics, porque um canary gera as ações do usuário.
- Se a questão mencionar que as páginas ainda respondem, mas os links estão quebrados, pense no verificador de links quebrados, porque ele segue os links e registra suas falhas.
- Se a questão mencionar detectar alterações visuais inesperadas após um lançamento, pense em monitoramento visual, porque as capturas de tela são comparadas com uma linha de base.
- Se a questão mencionar que um lançamento quebrou uma etapa do checkout, pense nos detalhes da execução com falha e na comparação com uma execução bem-sucedida, porque os artefatos mostram a ação e as solicitações com falha.
- Se a questão mencionar um canary em uma VPC isolada, pense em endpoints de VPC para o CloudWatch e para o S3, porque métricas e artefatos seguem caminhos diferentes.

### Para lembrar

- Frequência máxima de agendamento: uma vez por minuto.
- As métricas do canary usam `CloudWatchSynthetics`; `Duration` é em milissegundos.
- O monitoramento visual precisa de um runtime Puppeteer compatível; runtimes Python/Selenium e Playwright não oferecem suporte a esse blueprint.
- Os limites de links quebrados incluem a URL inicial.

> **Pegadinha:** Uma resposta HTTP bem-sucedida não garante que a página esteja com a aparência correta. Uma comparação visual pode detectar uma alteração de layout enquanto as solicitações ainda têm sucesso.
