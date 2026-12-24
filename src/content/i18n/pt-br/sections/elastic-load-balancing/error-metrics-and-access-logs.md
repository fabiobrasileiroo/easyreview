---
source: ef10cedc7452
title: Métricas de erro e logs de acesso
facts:
  elb-errors: HTTPCode_ELB_5XX_Count conta as respostas 5XX geradas pelo ALB, excluindo as respostas geradas pelos destinos.
  target-errors: HTTPCode_Target_5XX_Count conta as respostas 5XX geradas pelos destinos, excluindo as respostas geradas pelo balanceador de carga.
  sum: Sum é a estatística útil para as métricas de contagem de 5XX do ALB e dos destinos.
  connections: TargetConnectionErrorCount conta as conexões com falha entre o ALB e os destinos e exclui conexões com falha de verificações de integridade.
  logs: Os logs de acesso do ALB são opcionais e desativados por padrão; ativá-los armazena logs de solicitação compactados em um bucket do S3 especificado.
  log-details: Os logs de acesso do ALB incluem endereços de cliente, caminhos de solicitação, latências e respostas; target_status_code registra uma resposta do destino somente se uma conexão foi estabelecida e o destino enviou uma resposta.
  xff: O X-Forwarded-For do ALB transporta informações de IP do cliente; append é o modo padrão, enquanto preserve mantém o cabeçalho inalterado e remove o exclui.
  xff-trust: As entradas de X-Forwarded-For são confiáveis apenas quando adicionadas por sistemas devidamente protegidos na rede.
  proxy: O Proxy Protocol v2 do NLB adiciona metadados binários de conexão, incluindo origem e destino, antes dos dados TCP.
  proxy-parser: Os destinos devem analisar o Proxy Protocol v2 antes de ele ser ativado; o cabeçalho é incluído nas verificações de integridade e pode quebrá-las quando não houver suporte.
  idle-timeout: O tempo limite de inatividade da conexão do ALB tem padrão de 60 segundos e pode ser definido de 1 a 4000 segundos; quadros HTTP/2 PING não o redefinem.
  log-delivery-interval: O Elastic Load Balancing publica os logs de acesso do Application Load Balancer para cada nó a cada cinco minutos.
  log-best-effort: Os logs de acesso do Application Load Balancer são entregues com base no melhor esforço e não contabilizam todas as solicitações.
  gateway-timeout: O Application Load Balancer pode gerar HTTP 504 quando não consegue se conectar a um destino dentro do tempo limite de conexão ou quando um destino conectado não responde antes do tempo limite de inatividade.
  trace-header: O ALB adiciona ou atualiza o cabeçalho de solicitação X-Amzn-Trace-Id antes de encaminhar para um destino.
  log-region: Um bucket do S3 para logs de acesso do ALB deve estar na mesma Região do balanceador de carga.
  clb-proxy-protocol: O Classic Load Balancer pode adicionar um cabeçalho Proxy Protocol com informações de IP e porta do cliente ao tráfego de backend TCP quando ativado.
  clb-proxy-parser: Um backend do Classic Load Balancer deve suportar Proxy Protocol antes que o recurso seja ativado.
  x-forwarded-proto: O ALB encaminha X-Forwarded-Proto para identificar o protocolo usado entre o cliente e o balanceador de carga.
  waf-forbidden: Uma web ACL do AWS WAF pode bloquear uma solicitação do Application Load Balancer e causar uma resposta HTTP 403.
  xff-chain: "X-Forwarded-For pode conter uma cadeia separada por vírgulas: o endereço mais à esquerda é o cliente original alegado, e cada proxy adiciona sua entrada depois dele."
  log-vended: Os logs de acesso do ALB também podem ir para o CloudWatch Logs, Amazon Data Firehose ou Amazon S3 por meio da integração com o CloudWatch Logs; a entrega para o S3 pelos atributos do balanceador de carga é a opção mais antiga.
  log-tls-fields: Cada entrada de log de acesso do ALB para um listener HTTPS tem a cifra TLS (ssl_cipher) e o protocolo (ssl_protocol) da conexão.
  metrics-60s: Enquanto as solicitações fluem, o Elastic Load Balancing envia as métricas de um Application Load Balancer para o CloudWatch a cada 60 segundos.
cards:
  elastic-load-balancing-104:
    q: Onde deve estar localizado o bucket do S3 para os logs de acesso de um Application Load Balancer?
    a: Na mesma Região da AWS que o balanceador de carga.
  elastic-load-balancing-001:
    q: Um ALB retorna respostas 5XX após uma implantação. Como a equipe pode identificar sua origem?
    a: Compare Sum para HTTPCode_ELB_5XX_Count e HTTPCode_Target_5XX_Count. A primeira conta erros gerados pelo ALB; a segunda conta erros gerados pelos destinos. Use logs de acesso e métricas de conexão para restringir a causa.
  elastic-load-balancing-028:
    q: Um incidente no ALB exige o endereço do cliente, caminho da solicitação, latência e resposta do destino para solicitações individuais. O que a equipe deve ativar?
    a: Logs de acesso do ALB para um bucket do S3. Eles fornecem detalhes de solicitação que as métricas agregadas não oferecem.
  elastic-load-balancing-029:
    q: Um servidor web atrás de um ALB registra o endereço do balanceador de carga em vez dos endereços dos clientes. Qual cabeçalho de solicitação ajuda?
    a: X-Forwarded-For. O ALB anexa o endereço do cliente por padrão; confie apenas em entradas adicionadas por sistemas de rede protegidos.
  elastic-load-balancing-084:
    q: Os logs de acesso do Application Load Balancer podem fornecer uma contagem completa de todas as solicitações?
    a: Não. O registro de logs de acesso é de melhor esforço.
  elastic-load-balancing-100:
    q: Um Application Load Balancer tem um destino íntegro, mas retorna HTTP 504 para algumas solicitações. Quais tempos limite do lado do destino a equipe deve investigar?
    a: Verifique o estabelecimento da conexão e o tempo de resposta do destino. Um tempo limite de conexão ou uma resposta que excede o tempo limite de inatividade pode causar um 504 gerado pelo ALB.
  elastic-load-balancing-117:
    q: Como um backend TCP do Classic Load Balancer pode obter o endereço IP e a porta do cliente?
    a: Ative o Proxy Protocol e garanta que o backend consiga analisar seu cabeçalho.
  elastic-load-balancing-118:
    q: Qual cabeçalho do Application Load Balancer informa a um destino se o cliente usou HTTP ou HTTPS?
    a: X-Forwarded-Proto identifica o protocolo entre o cliente e o balanceador de carga.
  elastic-load-balancing-119:
    q: Um Application Load Balancer retorna HTTP 403 para uma solicitação. Qual serviço de segurança associado pode causar essa resposta?
    a: O AWS WAF pode bloquear a solicitação por meio de uma web ACL.
  elastic-load-balancing-152:
    q: Uma aplicação atrás de um Application Load Balancer bloqueia usuários pelo endereço mais à esquerda em X-Forwarded-For. Como um invasor pode contornar isso?
    a: |-
      Enviando uma solicitação que já tenha o cabeçalho. No modo `append`, o balanceador de carga mantém o valor falso e adiciona o endereço real depois dele.
      Confie apenas nas entradas adicionadas pelos seus próprios proxies.
  elastic-load-balancing-159:
    q: Um auditor pergunta quais clientes ainda usam uma versão antiga de TLS com um Application Load Balancer. Onde isso fica registrado?
    a: Nos logs de acesso do ALB, nos campos `ssl_protocol` e `ssl_cipher`.
  elastic-load-balancing-160:
    q: Uma equipe de segurança deseja pesquisar logs de acesso do ALB com o CloudWatch Logs Insights. Ela precisa copiá-los primeiro do S3?
    a: |-
      Não. O ALB pode entregar logs de acesso diretamente para o CloudWatch Logs.
      Data Firehose e S3 são os outros destinos.
  elastic-load-balancing-162:
    q: É necessário ativar o monitoramento detalhado para obter métricas de 1 minuto de um Application Load Balancer?
    a: |-
      Não. Ele já envia métricas a cada 60 segundos enquanto as solicitações fluem.
      O monitoramento detalhado é uma configuração de instâncias EC2.
---
As métricas do ALB mostram tendências em erros, conexões e tempo de resposta. Os logs de acesso registram solicitações individuais para que um operador possa investigar quais clientes e destinos estiveram envolvidos. Os metadados de conexão transportam as informações originais do cliente através de um balanceador de carga.

### Como funciona

1. Compare as métricas de erro usando a estatística `Sum`.

   | Sinal | O que mede |
   |---|---|
   | `HTTPCode_ELB_5XX_Count` | Respostas 5XX geradas pelo ALB |
   | `HTTPCode_Target_5XX_Count` | Respostas 5XX geradas pelos destinos |

2. Ative os logs de acesso e selecione um bucket do S3. Os logs compactados incluem endereços de cliente, caminhos, latências e respostas.
3. Para endereços de cliente HTTP, use `X-Forwarded-For`, um cabeçalho de solicitação contendo informações de endereço. O padrão do ALB é `append`; `preserve` mantém o cabeçalho inalterado e `remove` o exclui. Com vários proxies, o cabeçalho é uma lista, com o primeiro endereço do cliente à esquerda. Confie nas entradas apenas quando sistemas de rede protegidos as adicionaram.
4. Para metadados de conexão TCP do NLB, ative o Proxy Protocol v2 somente depois que o destino conseguir analisar seu cabeçalho binário. O NLB adiciona esse cabeçalho antes dos dados TCP e também o inclui nas conexões de verificação de integridade.
5. Para respostas HTTP 504 geradas pelo ALB, investigue o estabelecimento da conexão e o tempo de resposta do destino. Um destino íntegro ainda pode falhar uma solicitação quando uma conexão atinge o tempo limite ou sua resposta excede o tempo limite de inatividade.

### Dicas para a prova

- Se a questão mencionar recuperar o protocolo do cliente em um destino do ALB, pense em X-Forwarded-Proto, porque ele registra o protocolo da conexão do cliente.
- Se a questão mencionar que um ALB retorna HTTP 403, pense em uma web ACL do AWS WAF, porque uma regra pode bloquear a solicitação.
- Se a questão mencionar que um backend TCP do Classic Load Balancer precisa de detalhes da conexão do cliente, pense em Proxy Protocol, porque seu cabeçalho transporta o endereço e a porta do cliente.
- Se a questão mencionar rastrear uma solicitação do ALB, pense em `X-Amzn-Trace-Id`, porque o ALB adiciona ou atualiza esse cabeçalho.
- Se a questão mencionar escolher um bucket do S3 para logs de acesso do ALB, pense na Região do balanceador de carga, porque o bucket deve estar nessa Região.
- Se a questão mencionar que um ALB retorna HTTP 504 apesar de destinos íntegros, pense em tempos limite de conexão e de resposta, porque as verificações de integridade não garantem o tratamento oportuno de cada solicitação.
- Se a questão mencionar contar todas as solicitações usando logs de acesso do Application Load Balancer, pense em melhor esforço, porque os logs podem omitir solicitações.
- Se a questão mencionar que as respostas 5XX aumentaram após a implantação, pense em comparar os contadores do ALB e dos destinos, porque eles distinguem a origem da resposta.
- Se a questão mencionar investigar a solicitação com falha de um cliente específico, pense em logs de acesso do S3, porque eles contêm detalhes da solicitação.
- Se a questão mencionar recuperar endereços de cliente para HTTP atrás do ALB, pense em `X-Forwarded-For`, porque ele transporta endereços através do proxy.
- Se a questão mencionar que um backend TCP precisa de metadados de origem e destino, pense em Proxy Protocol v2, porque seu cabeçalho binário transporta informações de conexão.
- Se a questão mencionar encontrar clientes com versões desatualizadas de TLS em um ALB, pense em logs de acesso, porque cada entrada HTTPS registra o protocolo e a cifra.

### Para lembrar

- Os logs de acesso do Application Load Balancer são publicados para cada nó a cada cinco minutos.
- Os logs de acesso do ALB são desativados por padrão.
- Os contadores 5XX do ALB e dos destinos excluem as respostas um do outro.
- Modo padrão de `X-Forwarded-For`: `append`.
- O Proxy Protocol v2 exige um analisador (parser) compatível no destino.

> **Pegadinha:** Um 5XX gerado pelo ALB identifica quem produziu a resposta. Uma conexão com falha em um destino ainda pode estar envolvida; inspecione as métricas de conexão e os logs de solicitação.
