---
source: c9a66733edfb
title: Verificações de integridade de endpoint e calculadas
facts:
  probe: As verificações de endpoint enviam solicitações HTTP, HTTPS ou TCP ao endpoint configurado na verificação de integridade.
  tcp-time: As verificações somente TCP devem estabelecer uma conexão em até dez segundos.
  check-types: As configurações de verificação de integridade suportam o monitoramento de endpoints, verificações de integridade filhas ou um fluxo de dados de alarme do CloudWatch.
  calculation: Uma verificação calculada compara a contagem de filhas íntegras com um limite; o console oferece todas, uma ou mais, ou pelo menos uma contagem escolhida.
  no-nesting: Uma verificação de integridade calculada não pode monitorar outra verificação de integridade calculada.
  configured-target: Associar uma verificação de integridade a um registro não altera o endpoint sondado; ela usa o endpoint especificado nessa verificação.
  checker-access: As regras de roteamento e firewall devem permitir que os endereços de origem dos verificadores alcancem a porta configurada no endpoint.
  prefix-list: Os grupos de segurança podem permitir a lista de prefixos gerenciada pela AWS com.amazonaws.<region>.route53-healthchecks e a lista ipv6.route53-healthchecks para endpoints IPv6.
  independent: As sondagens de endpoint são executadas periodicamente, e não quando uma consulta DNS chega.
  calculated-limit: Uma verificação de integridade calculada pode monitorar até 256 outras verificações de integridade.
  percentage-healthy: A métrica do CloudWatch HealthCheckPercentageHealthy mostra qual parcela dos verificadores de integridade do Route 53 considera o endpoint íntegro.
cards:
  route53-006:
    q: Quais opções de monitoramento o console de verificação de integridade do Route 53 oferece?
    a: Um endpoint, o status de outras verificações de integridade por meio de uma verificação calculada ou um fluxo de dados de alarme do CloudWatch.
  route53-007:
    q: Como uma verificação de integridade calculada do Route 53 determina a integridade?
    a: Ela compara a contagem de filhas íntegras com um limite. Selecione todas as filhas, uma ou mais, ou uma contagem escolhida. Ela não pode monitorar outra verificação calculada.
  route53-011:
    q: Anexar uma verificação de integridade do Route 53 a um registro DNS faz com que ela sonde o endereço desse registro?
    a: Não. Ela sonda o endpoint configurado na verificação de integridade. A associação usa esse resultado para influenciar a seleção do registro.
  route53-034:
    q: Uma aplicação responde às solicitações dos usuários, mas as verificações de integridade de endpoint do Route 53 não conseguem se conectar. Qual configuração de rede deve ser verificada?
    a: Permita que os intervalos de endereços dos verificadores de integridade do Route 53 alcancem a porta configurada no endpoint. Um grupo de segurança pode usar as listas de prefixos regionais de verificação de integridade gerenciadas pela AWS.
  route53-035:
    q: Uma equipe precisa que o Route 53 declare uma aplicação íntegra apenas quando todas as verificações dos componentes passarem. O que ela deve configurar?
    a: Uma verificação de integridade calculada com o limite de todas as filhas. Use verificações de endpoint ou de alarme como filhas, porque verificações calculadas não podem ser aninhadas.
  route53-126:
    q: A métrica `HealthCheckPercentageHealthy` do Route 53 está em 100. Isso prova que os usuários conseguem concluir uma compra no site?
    a: |-
      Não. Isso indica apenas que todos os verificadores de integridade consideram o endpoint íntegro.
      Use um canário do CloudWatch Synthetics para testar um fluxo de usuário.
---
As verificações de integridade do Route 53 fornecem um sinal de integridade para o roteamento DNS. Uma verificação de endpoint sonda um endereço e uma porta. Uma verificação calculada combina resultados dos componentes para que o DNS possa representar a integridade da aplicação.

### Como funciona

1. Escolha monitorar um endpoint, verificações de integridade filhas ou um fluxo de dados de alarme do CloudWatch. Um endpoint é o endereço de rede e a porta que recebem a sondagem.
2. Para um endpoint, permita os endereços dos verificadores nas regras de roteamento e firewall. Um grupo de segurança pode usar as listas de prefixos de verificação de integridade gerenciadas pela AWS.
3. Para uma verificação calculada, conte as filhas íntegras e compare a contagem com o limite exigido. Verificações calculadas não podem ser filhas de outra verificação calculada.
4. Anexe a verificação ao registro cuja seleção deve depender dela. A verificação continua sondando seu destino configurado independentemente das consultas DNS.

### Dicas para a prova

- Se a questão mencionar que os usuários conseguem se conectar, mas os verificadores não, pense em acesso de firewall e roteamento para os endereços dos verificadores, pois as sondagens precisam alcançar a porta configurada.
- Se a questão mencionar que todos os componentes da aplicação precisam estar íntegros, pense em uma verificação calculada com limite de todas as filhas, pois ela combina os resultados das filhas.

### Para lembrar

- A verificação de integridade sonda seu próprio destino configurado.
- Uma verificação de integridade calculada monitora no máximo 256 verificações de integridade.

> **Pegadinha:** Anexar uma verificação a um registro não faz com que a verificação sonde o endereço desse registro. Ela sonda seu próprio destino configurado.
