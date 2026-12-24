---
source: bb9a1caefe93
title: Noções básicas de segurança da VPC
facts:
  sg-basic: "Um grupo de segurança atua como um firewall virtual para uma instância: apenas o tráfego permitido por suas regras chega até ela, e ele é stateful, portanto as respostas são permitidas de volta automaticamente."
  nacl-basic: Uma network ACL permite ou nega tráfego de entrada e saída no nível da sub-rede.
  flow-scope: Os flow logs podem abranger uma VPC, sub-rede ou interface de rede; logs de VPC e sub-rede monitoram suas interfaces de rede.
  flow-destinations: Os VPC Flow Logs publicam no CloudWatch Logs, S3 ou Data Firehose.
  flow-no-payload: Os VPC Flow Logs não capturam o conteúdo dos pacotes.
  flow-outside-path: A coleta de flow logs ocorre fora do caminho do tráfego de rede e não afeta sua taxa de transferência nem sua latência.
  sg-scope: Os grupos de segurança controlam qual tráfego de entrada e saída é permitido para recursos associados e suas interfaces de rede.
  sg-stateful: Os grupos de segurança rastreiam conexões e permitem automaticamente o tráfego de resposta para solicitações permitidas, independentemente das regras na direção oposta.
  sg-allows: Os grupos de segurança têm apenas regras de permissão; as regras de vários grupos anexados se combinam em um único conjunto de permissões.
  acl-subnet: Cada sub-rede da VPC tem uma network ACL, e uma ACL pode atender a várias sub-redes. Criar uma ACL personalizada não a anexa a uma sub-rede; associe-a explicitamente para aplicar suas regras.
  acl-stateless: As network ACLs não rastreiam conexões. O tráfego entre sub-redes deve passar pelas regras de saída da origem e de entrada do destino; as respostas devem passar por ambas as ACLs das sub-redes na direção inversa.
  acl-order: As regras de ACL permitem ou negam tráfego em ordem crescente de número da regra; a primeira correspondência vence, e as regras numeradas variam de 1 a 32766.
  sg-rule-parts: Uma regra de grupo de segurança especifica um protocolo, uma porta ou intervalo de portas e uma origem (entrada) ou um destino (saída).
cards:
  vpc-062:
    q: O que um grupo de segurança faz em uma Amazon VPC?
    a: Um grupo de segurança atua como um firewall virtual para uma instância e controla qual tráfego pode chegar até ela.
  vpc-063:
    q: Qual controle de segurança da Amazon VPC permite ou nega tráfego no nível da sub-rede?
    a: Uma network ACL controla o tráfego de entrada e saída no nível da sub-rede.
  vpc-007:
    q: Por que os grupos de segurança da VPC não exigem uma regra na direção oposta para o tráfego de retorno quando uma solicitação de entrada é permitida?
    a: "Os grupos de segurança são stateful: eles rastreiam conexões e permitem automaticamente o tráfego de resposta de volta."
  vpc-001:
    q: Como os grupos de segurança e as network ACLs da VPC se diferenciam?
    a: Grupos de segurança protegem recursos associados, rastreiam conexões e têm apenas regras de permissão. Network ACLs protegem sub-redes, não rastreiam conexões e processam regras de permissão ou negação do menor número até a primeira correspondência. Uma sub-rede tem uma ACL.
  vpc-279:
    q: O que uma regra de um grupo de segurança da Amazon VPC especifica?
    a: |-
      Um protocolo, uma porta ou intervalo de portas e uma origem para tráfego de entrada ou um destino para tráfego de saída.
      Assim, uma regra pode abrir uma porta para um intervalo de endereços.
---
Uma VPC possui dois filtros de rede integrados: grupos de segurança ao redor de instâncias e network ACLs ao redor de sub-redes.

### Como funciona

1. O tráfego que entra em uma sub-rede passa por sua network ACL.
2. O tráfego que chega a uma instância passa por seu grupo de segurança.
3. Grupos de segurança permitem o retorno das respostas automaticamente; network ACLs exigem regras nos dois sentidos.

### Dicas para a prova

- Se a questão mencionar firewall no nível da instância, pense em grupo de segurança.
- Se a questão mencionar regras de permissão e negação no nível da sub-rede, pense em network ACL.

### Para lembrar

- Grupo de segurança: nível da instância, stateful.
- Network ACL: nível da sub-rede, permissão e negação.

> **Pegadinha:** Uma network ACL não é o filtro no nível da instância. Grupos de segurança controlam o tráfego para recursos associados, enquanto network ACLs filtram no nível da sub-rede.
