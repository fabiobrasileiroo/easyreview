---
source: 0707516fe7d9
title: Integridade de destinos e fail open
facts:
  check-settings: As verificações de integridade do ALB usam por padrão HTTP GET na porta de tráfego, com o caminho / para grupos de destino HTTP.
  fail-open: Se todos os destinos registrados em um grupo de destino do ALB estiverem não íntegros nas zonas habilitadas, o ALB roteia para todos eles independentemente da integridade.
  health-defaults: A contagem mínima padrão de destinos íntegros é 1 tanto para failover de DNS quanto para roteamento em estado não íntegro; os limites percentuais vêm desativados por padrão.
  health-order: Os limites de failover de DNS do ALB devem ser pelo menos tão altos quanto os limites de failover de roteamento; se tanto a contagem quanto a porcentagem estiverem configuradas, a violação de qualquer uma aciona a ação.
  nlb-udp-check: As verificações de integridade ativas do NLB para destinos de instância e IP oferecem suporte a TCP, HTTP e HTTPS, com TCP como padrão; para serviços UDP e QUIC, o endpoint verificado deve refletir a disponibilidade da aplicação.
  success-codes: Um destino do ALB só passa na verificação de integridade se o código de resposta estiver nos códigos de sucesso do grupo de destino, sendo 200 por padrão.
  alb-check-protocols: As verificações de integridade de destino do Application Load Balancer oferecem suporte a HTTP e HTTPS.
  target-health-counts: As métricas HealthyHostCount e UnHealthyHostCount do ALB contabilizam destinos íntegros e não íntegros de um balanceador de carga e grupo de destino.
  instance-status-checks: As verificações de status do EC2 relatam problemas que afetam instâncias individuais e seus sistemas subjacentes.
  shared-dependency: Uma verificação de integridade que também testa uma dependência compartilhada, como um banco de dados, pode fazer vários servidores falharem juntos quando essa dependência sofre uma falha breve, embora os servidores estejam saudáveis.
  local-checks: Verificações de integridade rasas do balanceador de carga que testam apenas a própria instância, e não suas dependências, evitam a substituição de instâncias durante um erro transitório de dependência.
cards:
  elastic-load-balancing-111:
    q: Quais métricas uma equipe deve usar para verificar a integridade de um grupo de destino do ALB em vez do status de uma instância EC2 individual?
    a: Use HealthyHostCount e UnHealthyHostCount para o ALB e o grupo de destino. As verificações de status do EC2 avaliam instâncias individuais e seus sistemas.
  elastic-load-balancing-005:
    q: Todos os destinos registrados em um grupo de destino do ALB falham nas verificações de integridade em todas as zonas habilitadas. Para onde vai o tráfego?
    a: Para todos os destinos registrados, independentemente da integridade. O ALB atua em fail open, portanto as verificações de integridade não fornecem um controle de acesso fail-closed.
  elastic-load-balancing-039:
    q: Um NLB roteia tráfego UDP para um serviço. Como a equipe deve fazer a verificação de integridade detectar falhas no serviço UDP?
    a: Use um endpoint de verificação de integridade TCP, HTTP ou HTTPS que informe a disponibilidade do serviço UDP.
  elastic-load-balancing-059:
    q: Os destinos do ALB estão não íntegros embora a aplicação responda ao caminho de verificação de integridade com um redirecionamento 302. Por quê?
    a: O código de sucesso padrão é 200; adicione 302 aos códigos de sucesso ou aponte a verificação para um caminho que retorne 200.
  elastic-load-balancing-083:
    q: Quais protocolos um Application Load Balancer pode usar para verificações de integridade de destino?
    a: HTTP e HTTPS.
  elastic-load-balancing-098:
    q: Quais protocolos de verificação de integridade ativa um Network Load Balancer pode usar para destinos de instância ou IP, e qual é o padrão?
    a: TCP, HTTP e HTTPS; TCP é o padrão. Para serviços UDP ou QUIC, faça com que o endpoint verificado reflita a disponibilidade real do serviço.
---
Uma verificação de integridade do ALB avalia a resposta de um destino em relação aos códigos de sucesso configurados. Se todos os destinos registrados estiverem não íntegros nas zonas habilitadas, o ALB atua em fail open e roteia para todos eles, independentemente da integridade.

### Como funciona

1. Configure o protocolo, a porta e o caminho da verificação de integridade para o grupo de destino. O ALB oferece suporte a HTTP e HTTPS. O padrão é HTTP GET na porta de tráfego e caminho `/` para grupos de destino HTTP.
2. O código de resposta deve corresponder aos códigos de sucesso configurados, cujo padrão é 200.
3. Se todos os destinos registrados estiverem não íntegros nas zonas habilitadas, o ALB atua em fail open: continua enviando requisições a eles independentemente da integridade.
4. As verificações ativas do NLB para destinos de instância e IP oferecem suporte a TCP, HTTP e HTTPS; TCP é o padrão. Para serviços UDP e QUIC, faça com que o endpoint de verificação reflita a integridade real do serviço.

### Dicas para a prova

- Se a questão comparar o status da instância EC2 com a integridade de destino do ALB, pense em verificações de instância e métricas de grupo de destino, pois cobrem escopos diferentes.
- Se a questão mencionar que instâncias são substituídas sempre que um banco de dados compartilhado fica lento, pense em uma verificação de integridade rasa, pois uma verificação que consulta o banco falha em todas as instâncias ao mesmo tempo.
- Se a questão mencionar que todos os destinos registrados falharam nas verificações de integridade, pense em fail open, pois o ALB ainda tenta enviar tráfego aos destinos.
- Se um serviço UDP no NLB falhar enquanto seu endpoint de integridade continua respondendo com sucesso, faça esse endpoint informar o estado do serviço UDP.

### Para lembrar

- As verificações de integridade do Application Load Balancer oferecem suporte a HTTP e HTTPS.
- As verificações de integridade do NLB para destinos de instância e IP oferecem suporte a TCP, HTTP e HTTPS; TCP é o padrão.
- A contagem mínima padrão de destinos íntegros é 1 para failover de DNS e roteamento em estado não íntegro; os limites percentuais vêm desativados por padrão.
- Os limites de failover de DNS devem ser pelo menos tão altos quanto os limites de failover de roteamento. Se limites de contagem e porcentagem estiverem definidos, a violação de qualquer um aciona a ação.

> **Pegadinha:** Verificações de integridade não são um limite de segurança que bloqueia todo acesso a destinos não íntegros. O ALB pode atuar em fail open.
