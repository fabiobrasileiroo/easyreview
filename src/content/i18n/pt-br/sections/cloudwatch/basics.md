---
source: 75e4ae132042
title: Fundamentos do CloudWatch
facts:
  monitors: O Amazon CloudWatch monitora recursos da AWS e os aplicativos em execução na AWS em tempo real.
  metrics-alarms-logs: O CloudWatch fornece métricas, alarmes e dashboards para visibilidade operacional, além de coletar, armazenar e consultar logs.
  agent: O CloudWatch agent coleta métricas, logs e rastreamentos (traces) de instâncias do Amazon EC2.
  billing-alarm: Um alarme de faturamento monitora a métrica EstimatedCharges e notifica por meio do Amazon SNS; os alertas de faturamento devem ser ativados primeiro, e os dados de métricas de faturamento são armazenados em US East (N. Virginia).
  purpose: O Amazon CloudWatch monitora recursos e aplicativos da AWS em tempo real, cobrindo utilização de recursos, desempenho de aplicativos e integridade operacional.
  sensitive-logs: As políticas de proteção de dados do CloudWatch Logs detectam dados confidenciais selecionados em eventos de log recém-ingeridos e os mascaram quando visualizados.
  metric-period-statistics: O Amazon CloudWatch resume amostras de métricas ao longo de um período escolhido; Minimum e Maximum fornecem os valores mais baixo e mais alto, enquanto Average é a soma dividida pela contagem de amostras.
  cpu-alarm-sns: Um alarme de métrica do CloudWatch pode monitorar o uso de CPU do EC2 e notificar um tópico do Amazon SNS quando o limite for ultrapassado.
  sns-email-delivery: Um tópico padrão do Amazon SNS pode entregar notificações para um endereço de e-mail após o destinatário confirmar a assinatura.
  agent-hybrid-servers: O CloudWatch agent coleta métricas de instâncias EC2 e servidores locais (on-premises) e envia seus arquivos de log para o CloudWatch Logs.
cards:
  cloudwatch-132:
    q: Como uma equipe pode mascarar dados confidenciais selecionados em eventos recém-ingeridos do Amazon CloudWatch Logs?
    a: Configure uma política de proteção de dados do CloudWatch Logs para detectar e mascarar esses tipos de dados.
  cloudwatch-124:
    q: Como o Amazon CloudWatch pode dar suporte à governança de dados por meio do registro de logs?
    a: Ele coleta, armazena e consulta logs.
  cloudwatch-125:
    q: Qual serviço da AWS coleta e pesquisa arquivos de log de aplicativos de instâncias EC2?
    a: Amazon CloudWatch Logs, com o CloudWatch agent instalado nas instâncias.
  cloudwatch-126:
    q: O Amazon CloudWatch informa qual usuário alterou um security group?
    a: Não. Isso é função do AWS CloudTrail. O CloudWatch monitora métricas, logs e alarmes sobre desempenho e integridade.
  cloudwatch-113:
    q: Qual recurso do Amazon CloudWatch notifica uma equipe via Amazon SNS quando as cobranças estimadas da AWS excedem um limite escolhido?
    a: Um alarme de faturamento do CloudWatch.
  cloudwatch-114:
    q: Qual serviço da AWS monitora a utilização de recursos, o desempenho de aplicativos e a integridade operacional dos recursos da AWS?
    a: Amazon CloudWatch.
  cloudwatch-148:
    q: Um dashboard do Amazon CloudWatch deve mostrar a maior utilização de CPU do Amazon EC2 observada durante cada período selecionado. Qual estatística se aplica?
    a: Maximum. Minimum mostra a amostra mais baixa e Average resume as amostras ao longo do período.
  cloudwatch-158:
    q: Como um limite de utilização de CPU do Amazon EC2 pode acionar um alerta por e-mail?
    a: Configure um alarme de métrica de CPU do CloudWatch para notificar um tópico do SNS, com uma assinatura de e-mail confirmada nesse tópico.
  cloudwatch-159:
    q: Como uma equipe pode coletar métricas e logs de aplicativos tanto de instâncias do Amazon EC2 quanto de servidores locais (on-premises) no CloudWatch?
    a: Instale e configure o CloudWatch agent em ambos. Ele coleta métricas e envia logs para o CloudWatch Logs.
---
O Amazon CloudWatch é o serviço de monitoramento da AWS: ele coleta métricas e logs de recursos e aplicativos e age sobre eles com alarmes e dashboards.

### Como funciona

1. Os serviços da AWS publicam métricas como uso de CPU no CloudWatch; o CloudWatch agent adiciona métricas e logs de dentro das instâncias.
2. Os dashboards exibem os dados. As estatísticas de métricas resumem amostras ao longo de um período selecionado: Minimum e Maximum mostram os valores mais baixo e mais alto; Average divide a soma pela contagem de amostras. O CloudWatch Logs armazena e pesquisa linhas de log.
3. Um alarme monitora uma métrica em relação a um limite e aciona uma ação, como uma notificação do SNS ou escalonamento.

### Dicas para a prova

- Se a questão mencionar coletar métricas e logs de EC2 e servidores locais (on-premises), pense no CloudWatch agent, porque ele oferece suporte a ambos os locais de servidor.
- Se a questão mencionar enviar e-mail quando a utilização de CPU do EC2 ultrapassar um limite, pense em um alarme do CloudWatch e um tópico do SNS, porque o alarme publica uma notificação no tópico.
- Se a questão mencionar monitorar desempenho, definir um alerta de limite ou visualizar um dashboard, pense no CloudWatch.
- Se a questão mencionar coletar logs de servidores, pense no CloudWatch Logs com o CloudWatch agent.
- Se a questão mencionar mascarar dados confidenciais em novos eventos de log, pense em uma política de proteção de dados do CloudWatch Logs, porque ela detecta os tipos de dados selecionados e os mascara na saída.

### Para lembrar

- Destinatários de e-mail do SNS devem confirmar suas assinaturas antes de receber notificações do tópico.
- Métricas, alarmes, dashboards e logs.
- O agent coleta dados de dentro das instâncias EC2.

> **Pegadinha:** O CloudWatch mostra como os recursos se comportam. Ele não registra quem chamou uma API; quem faz isso é o CloudTrail.
