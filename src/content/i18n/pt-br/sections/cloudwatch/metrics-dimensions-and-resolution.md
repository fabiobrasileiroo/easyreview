---
source: d0ed2f9285cc
title: Métricas, dimensões e resolução
facts:
  error-ratio-math: A matemática de métricas do CloudWatch pode dividir uma contagem de erros por uma contagem de invocações para calcular uma taxa de erro.
  math-expression-alarm: Um alarme do CloudWatch pode avaliar uma expressão matemática de métrica em relação a um limite durante os períodos de avaliação configurados.
  metric-identity: Uma métrica tradicional do CloudWatch é uma série temporal identificada por sua combinação de namespace, nome e dimensão; seus pontos de dados registram valores medidos ao longo do tempo e cada um tem um timestamp.
  namespace: Um namespace separa métricas relacionadas de métricas em outros namespaces; namespaces de serviços da AWS comumente começam com AWS/.
  dimension: Uma dimensão é um par nome/valor que identifica uma variação de uma métrica tradicional do CloudWatch; aplicações escolhem os pares de dimensão ao publicar medições personalizadas.
  dimension-limit: Uma métrica tradicional do CloudWatch suporta até 30 dimensões.
  custom-aggregation: O CloudWatch não agrega automaticamente métricas personalizadas tradicionais em diferentes combinações de dimensões.
  metric-region: Métricas tradicionais do CloudWatch pertencem à Região em que são criadas.
  resolution: Métricas personalizadas tradicionais podem ser publicadas em resolução padrão (60 segundos) ou alta resolução (1 segundo); métricas de serviços da AWS usam resolução padrão por padrão.
  high-resolution-publish: O CloudWatch armazena uma métrica personalizada de alta resolução com resolução de 1 segundo; cada chamada PutMetricData para uma métrica personalizada é cobrada, portanto chamá-la com mais frequência aumenta a fatura.
  storage-resolution: O campo StorageResolution de PutMetricData aceita 1 para uma métrica de alta resolução ou 60 para resolução padrão de 1 minuto.
  high-resolution-alarms: Alarmes de alta resolução suportam períodos de 10, 20 ou 30 segundos e custam mais do que alarmes padrão.
  retention-subminute: Dados de métrica com períodos menores que 60 segundos ficam disponíveis por 3 horas.
  retention-minute: Dados de métrica em período de 1 minuto ficam disponíveis por 15 dias.
  retention-five-minute: Dados de métrica em período de 5 minutos ficam disponíveis por 63 dias.
  retention-hour: Dados de métrica em período de 1 hora ficam disponíveis por 455 dias, ou 15 meses.
  retention-rollup: O CloudWatch agrega dados de métrica mais antigos em períodos mais amplos antes de sua eventual expiração.
  ec2-basic: O monitoramento básico do EC2 é o padrão e não tem custo; verificações de status têm períodos de 1 minuto e outras métricas têm períodos de 5 minutos.
  ec2-detailed: O monitoramento detalhado do EC2 fornece métricas de 1 minuto com cobranças adicionais por métrica.
  percentile: A estatística p95 é o valor abaixo do qual ficam 95% das amostras; percentis descrevem uma distribuição, e não sua média.
  latency-percentile: Um percentil alto de latência expõe requisições lentas que uma média pode ocultar; alarmes do CloudWatch podem usar estatísticas de percentil para métricas que as suportam.
  otel-distinction: Métricas OpenTelemetry do CloudWatch usam rótulos em vez de dimensões tradicionais e seguem um comportamento diferente de resolução e retenção.
  quota-percent-alarm: Para serviços que publicam métricas de uso no Service Quotas, a expressão matemática de métrica m1/SERVICE_QUOTA(m1)*100 mostra o uso como porcentagem da cota, e um alarme do CloudWatch nela pode notificar antes que a cota seja atingida.
  ec2-network-bytes: NetworkIn e NetworkOut do EC2 contabilizam bytes recebidos e enviados em todas as interfaces de rede da instância.
  ec2-instance-store-bytes: DiskReadBytes e DiskWriteBytes do EC2 contabilizam bytes lidos e gravados em volumes instance store.
  cli-put-metric-data: O comando put-metric-data da AWS CLI publica dados de métricas personalizadas do CloudWatch.
  ec2-monitor-command: O comando ec2 monitor-instances da AWS CLI habilita o monitoramento detalhado para os IDs de instância fornecidos com --instance-ids.
  ec2-launch-monitoring: O parâmetro ec2 run-instances --monitoring da AWS CLI define o monitoramento detalhado ao executar uma instância.
  ec2-instance-selection: O Amazon EC2 publica CPUUtilization no namespace AWS/EC2; a dimensão InstanceId seleciona medições de uma instância.
  aws-dimension-aggregation: O CloudWatch pode agregar entre dimensões para métricas de alguns serviços da AWS, incluindo o Amazon EC2; métricas personalizadas tradicionais não recebem essa agregação automática.
  high-resolution-query-periods: GetMetricStatistics aceita períodos de 1, 5, 10, 20, 30 ou 60 segundos e múltiplos de 60 segundos para dados recentes de alta resolução.
  ec2-dimension-groups: Dimensões do CloudWatch para EC2 podem selecionar uma instância com InstanceId, uma AMI com ImageId, um tipo de instância com InstanceType ou um grupo do Auto Scaling com AutoScalingGroupName; ImageId exige monitoramento detalhado e a seleção de grupo exige pertinência a esse grupo.
cards:
  cloudwatch-178:
    q: Como uma aplicação pode gerar alertas sobre a fração de operações malsucedidas usando o Amazon CloudWatch?
    a: Publique contagens de falhas e de operações totais, divida falhas pelo total usando matemática de métricas e crie um alarme na expressão com o limite e o período de avaliação necessários.
  cloudwatch-001:
    q: O que identifica uma métrica tradicional do CloudWatch e o que faz um novo valor de dimensão?
    a: Namespace, nome da métrica e dimensões a identificam. Uma nova combinação de dimensões cria uma métrica separada. O limite é de 30 dimensões, e métricas personalizadas não são agregadas automaticamente entre combinações.
  cloudwatch-002:
    q: Quais resoluções as métricas personalizadas tradicionais do CloudWatch podem usar e quais períodos de alarme abaixo de 1 minuto são suportados?
    a: A resolução padrão é de 60 segundos; a alta resolução é de 1 segundo com StorageResolution=1. Alarmes de alta resolução suportam 10, 20 ou 30 segundos com custo mais elevado.
  cloudwatch-003:
    q: Qual Região da AWS detém uma métrica personalizada tradicional do Amazon CloudWatch publicada em us-east-1?
    a: us-east-1. Métricas tradicionais do CloudWatch pertencem à Região em que são criadas.
  cloudwatch-004:
    q: Uma frota EC2 usa monitoramento básico, mas seu alarme de CPU no CloudWatch precisa de dados novos a cada minuto. O que deve mudar?
    a: Habilite o monitoramento detalhado. Métricas básicas de CPU usam períodos de 5 minutos; o monitoramento detalhado fornece métricas de 1 minuto por uma cobrança adicional. Verificações de status já usam períodos de 1 minuto no monitoramento básico.
  cloudwatch-046:
    q: Uma aplicação apresenta latência média aceitável no CloudWatch, mas alguns usuários relatam requisições lentas. Qual estatística os operadores devem examinar?
    a: Um percentil alto, como p95. Ele mostra a extremidade mais lenta da distribuição de latência que uma média pode ocultar.
  cloudwatch-110:
    q: Uma equipe quer um alerta do SNS quando uma métrica de uso de serviço da AWS ultrapassar 80% de sua cota de serviço. Como o CloudWatch pode fazer isso?
    a: Gere o gráfico da métrica de uso, adicione a expressão matemática de métrica m1/SERVICE_QUOTA(m1)*100 e crie um alarme nela com limite 80 que notifique o tópico do SNS.
  cloudwatch-165:
    q: Quais métricas do CloudWatch para EC2 medem bytes de rede e bytes de disco instance store?
    a: NetworkIn e NetworkOut medem bytes de rede entre interfaces. DiskReadBytes e DiskWriteBytes medem E/S do instance store.
  cloudwatch-175:
    q: Como a AWS CLI pode habilitar o monitoramento detalhado para uma instância EC2 existente?
    a: Execute aws ec2 monitor-instances com --instance-ids e o ID da instância de destino.
  cloudwatch-176:
    q: Como a AWS CLI pode configurar o monitoramento detalhado na inicialização da instância EC2?
    a: Defina o parâmetro --monitoring em ec2 run-instances.
  cloudwatch-180:
    q: Uma aplicação publica uma métrica personalizada do Amazon CloudWatch para cada ambiente de implantação. Onde ela deve colocar o nome do ambiente?
    a: Em um par nome/valor de dimensão fornecido com cada medição. Combinações diferentes de dimensões identificam métricas separadas.
  cloudwatch-182:
    q: Uma investigação de aplicação precisa da utilização de CPU de uma instância Amazon EC2 no CloudWatch. Qual namespace, métrica e dimensão a identificam?
    a: AWS/EC2, CPUUtilization e InstanceId definido com o ID da instância.
  cloudwatch-183:
    q: O Amazon CloudWatch pode agregar automaticamente todas as métricas de serviço e métricas personalizadas em dimensões omitidas?
    a: Não. Algumas métricas de serviços da AWS suportam agregação entre dimensões, incluindo métricas do EC2. Métricas personalizadas tradicionais exigem uma abordagem explícita de agregação.
  cloudwatch-185:
    q: O que representa um ponto de dados em uma métrica tradicional do Amazon CloudWatch?
    a: Um valor medido em um timestamp. A identidade da métrica especifica o namespace, o nome e a combinação de dimensões.
  cloudwatch-186:
    q: Uma métrica de serviço da AWS no Amazon CloudWatch sempre tem alta resolução por ser publicada pela AWS?
    a: Não. A resolução padrão é o comportamento padrão para métricas de serviços da AWS. Aplicações escolhem resolução padrão ou alta resolução para métricas personalizadas tradicionais.
  cloudwatch-189:
    q: Uma aplicação tem um alarme de latência média no Amazon CloudWatch, mas precisa de um alerta para requisições lentas. Qual estatística adicional ela deve considerar?
    a: Um percentil alto de latência suportado pela métrica. Um alarme de percentil pode detectar requisições lentas que uma média oculta.
---
As métricas do CloudWatch armazenam medições ao longo do tempo, como uso de CPU ou latência de requisição, o atraso que uma requisição sofre. Para métricas tradicionais, o namespace é o contêiner, o nome da métrica é a medição e as dimensões são pares de nome e valor que identificam o que foi medido.

### Como funciona

1. Publique cada valor medido com seu timestamp em um namespace, nome de métrica e combinação de dimensões. Escolha dimensões que descrevam a aplicação, como seu ambiente de implantação. Alterar uma dimensão cria uma métrica separada naquela Região.
2. Escolha resolução padrão ou alta resolução para uma métrica personalizada. Com PutMetricData, defina `StorageResolution=1` para alta resolução. Métricas de serviços da AWS usam resolução padrão por padrão. Chamadas de publicação mais frequentes podem aumentar os custos; combinar amostras em conjuntos de estatísticas reduz as chamadas.
3. Selecione um período, o intervalo de tempo sobre o qual o CloudWatch calcula uma estatística. Use a média para o valor médio ou um percentil para examinar a distribuição. O valor p95 tem 95% das amostras abaixo dele.
4. Gere gráficos ou crie alarmes sobre a estatística. GetMetricStatistics agrupa medições por timestamp dentro do período solicitado. O CloudWatch combina medições mais antigas em períodos mais amplos antes de expirarem.
5. Selecione uma métrica individual de CPU do EC2 com `AWS/EC2`, `CPUUtilization` e `InstanceId`. Outras dimensões selecionam uma AMI (`ImageId`), tipo de instância (`InstanceType`) ou grupo do Auto Scaling (`AutoScalingGroupName`). ImageId exige monitoramento detalhado; a seleção de grupo exige pertinência a esse grupo.
6. Distinga estatísticas de período de tempo da agregação entre dimensões. Algumas métricas de serviços da AWS suportam agregação automática entre dimensões. Métricas personalizadas exigem uma abordagem explícita; a função `SEARCH` de matemática de métricas pode recuperar estatísticas para várias combinações de dimensões.

### Dicas para a prova

- Se a questão mencionar alertar sobre uma fração de falhas, pense em um alarme de matemática de métricas sobre falhas divididas pelo total de operações, porque a expressão combina ambas as contagens no período escolhido.
- Se a questão mencionar habilitar monitoramento detalhado do EC2 após a inicialização, pense em `aws ec2 monitor-instances --instance-ids`, porque ele seleciona instâncias existentes.
- Se a questão mencionar habilitar monitoramento detalhado do EC2 na inicialização, pense no parâmetro `run-instances --monitoring`, porque ele configura o monitoramento para a nova instância.
- Se a questão mencionar comparar tráfego de rede e de instance store do EC2, pense em NetworkIn e NetworkOut para bytes de rede e DiskReadBytes e DiskWriteBytes para bytes de instance store.
- Se a questão mencionar publicar dados de métrica personalizada pela AWS CLI, pense em `put-metric-data`, porque ele envia medições ao CloudWatch.
- Se a questão mencionar que os dados de CPU do EC2 devem chegar a cada minuto, pense em monitoramento detalhado, porque o monitoramento básico de CPU usa períodos de 5 minutos.
- Se a questão mencionar que uma média saudável oculta requisições lentas, pense em um percentil alto de latência, porque ele expõe a parte mais lenta da distribuição.
- Se a questão mencionar alertar antes de atingir uma cota de serviço, pense em um alarme do CloudWatch sobre uso dividido por SERVICE_QUOTA, porque a matemática de métricas converte o uso em uma porcentagem da cota.

### Para lembrar

- Dados recentes de alta resolução suportam períodos de GetMetricStatistics de 1, 5, 10, 20, 30 ou 60 segundos e múltiplos de 60 segundos.
- Um percentil alto de latência pode ser usado em um alarme quando a métrica suporta estatísticas de percentil.

| Período da métrica tradicional | Retenção |
| --- | --- |
| Abaixo de 60 s | 3 horas |
| 1 minuto | 15 dias |
| 5 minutos | 63 dias |
| 1 hora | 455 dias (15 meses) |

- Resolução padrão: 60 segundos. Alta resolução: 1 segundo. Máximo de dimensões: 30.
- Períodos de alarme de alta resolução incluem 10, 20 e 30 segundos.
- Verificações de status básicas do EC2 já usam períodos de 1 minuto. O monitoramento detalhado adiciona cobranças para outras métricas de 1 minuto.

> **Pegadinha:** Um período de alarme mais curto não faz as métricas básicas de CPU do EC2 chegarem com mais frequência. Altere a configuração de monitoramento.

> **Pegadinha:** Essas regras de namespace, dimensão e retenção descrevem métricas tradicionais do CloudWatch. Métricas OpenTelemetry usam rótulos e têm comportamento de armazenamento diferente.
