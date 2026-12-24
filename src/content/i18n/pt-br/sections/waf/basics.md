---
source: 748cb4499d40
title: Fundamentos do WAF
facts:
  web-firewall: O firewall de aplicação web AWS WAF monitora requisições HTTP(S) enviadas a recursos compatíveis, incluindo APIs REST do API Gateway e distribuições do CloudFront. Ele permite ou bloqueia requisições de acordo com regras.
  geo-match: Uma declaração de regra de correspondência geográfica do AWS WAF permite ou bloqueia requisições web pelo país ou região de origem.
  sqli: Uma declaração de regra de injeção de SQL do AWS WAF inspeciona requisições web em busca de código SQL malicioso.
  scope: As web ACLs do AWS WAF podem proteger distribuições do CloudFront e recursos regionais compatíveis.
  request-components: As declarações de regra do AWS WAF podem inspecionar cabeçalhos de requisição HTTP e caminhos de URI.
  eks-alb: Uma aplicação do Amazon EKS exposta por meio de um Application Load Balancer pode usar uma web ACL do AWS WAF.
  application-layer: O AWS WAF aplica filtragem de requisições na camada de aplicação (camada 7), onde operam HTTP e HTTPS.
  resource-types: Uma web ACL pode proteger distribuições do CloudFront, Application Load Balancers, APIs REST do API Gateway, APIs GraphQL do AppSync, Cognito user pools e alguns outros tipos de recurso; instâncias EC2 não estão na lista.
  pricing-change: O AWS WAF cobra por cada web ACL, cada regra e pelas requisições inspecionadas até 31 de janeiro de 2027. A partir de 1º de fevereiro de 2027, passa a cobrar por recursos protegidos e requisições, e as web ACLs e regras passam a ser gratuitas.
  waf-scope: O AWS WAF é global quando protege distribuições do CloudFront, com sua web ACL criada em US East (N. Virginia). Para outros recursos, a web ACL fica na Região do recurso.
cards:
  waf-025:
    q: Qual serviço da AWS filtra requisições HTTP(S) para proteger uma aplicação contra ataques na web?
    a: AWS WAF.
  waf-020:
    q: Uma empresa precisa bloquear requisições web para sua aplicação vindas de países específicos. Qual serviço da AWS e tipo de regra atendem ao requisito?
    a: AWS WAF com uma declaração de regra de correspondência geográfica.
  waf-021:
    q: Quando o AWS WAF protege uma aplicação web, qual declaração de regra inspeciona requisições em busca de padrões de injeção de SQL?
    a: Uma declaração de regra de injeção de SQL do AWS WAF.
  waf-029:
    q: O AWS WAF consegue inspecionar o cabeçalho ou o caminho de URI de uma requisição web em uma distribuição do CloudFront?
    a: Sim. Associe uma web ACL à distribuição e configure regras para os componentes da requisição.
  waf-030:
    q: Como uma aplicação do Amazon EKS atrás de um Application Load Balancer pode filtrar requisições HTTP com o AWS WAF?
    a: Associe uma web ACL do AWS WAF ao Application Load Balancer.
  waf-042:
    q: Qual camada de rede o AWS WAF inspeciona ao filtrar requisições HTTP e HTTPS?
    a: Camada 7, a camada de aplicação.
  waf-047:
    q: Uma aplicação web roda em uma instância Amazon EC2 e precisa do AWS WAF. A web ACL pode ser anexada à instância?
    a: |-
      Não. Instâncias EC2 não são um recurso compatível.
      Coloque um **Application Load Balancer** ou uma **distribuição do CloudFront** na frente e anexe a web ACL a ele.
  waf-054:
    q: Pelo que você paga no AWS WAF e o que muda em 1º de fevereiro de 2027?
    a: |-
      - Até 31 de janeiro de 2027: cada web ACL, cada regra e as requisições inspecionadas.
      - A partir de 1º de fevereiro de 2027: cada recurso protegido e as requisições inspecionadas. Web ACLs e regras não têm cobrança.
  waf-056:
    q: O AWS WAF é um serviço global ou regional?
    a: Ambos. É global para o Amazon CloudFront e regional para outros recursos, como um Application Load Balancer.
---
O AWS WAF filtra requisições web antes que cheguem a uma aplicação.

### Como funciona

1. Anexe uma web ACL a um recurso protegido, como uma distribuição do CloudFront ou uma API REST do API Gateway.
2. As regras inspecionam cada requisição HTTP(S).
3. As requisições correspondentes são permitidas, bloqueadas ou contadas.

### Dicas para a prova

- Se a questão mencionar filtrar HTTP ou HTTPS na camada 7, pense em AWS WAF, porque ele inspeciona requisições de aplicação.
- Se a questão mencionar proteger uma aplicação do EKS atrás de um Application Load Balancer, pense em uma web ACL do AWS WAF, porque o WAF pode inspecionar requisições no balanceador de carga.
- Se a questão mencionar filtrar requisições do CloudFront por cabeçalho ou caminho de URI, pense em uma web ACL do AWS WAF, porque suas regras inspecionam esses componentes da requisição.
- Se a questão mencionar bloquear injeção de SQL, cross-site scripting ou endereços IP na camada web, pense em AWS WAF.
- Se a questão mencionar proteger uma aplicação no EC2 com WAF, pense em um balanceador de carga ou CloudFront na frente dela, porque o WAF não pode ser anexado a uma instância.

### Para lembrar

- Funciona em requisições HTTP(S).
- Anexa-se ao CloudFront, Application Load Balancers, APIs REST do API Gateway, AppSync e Cognito user pools, não a instâncias EC2.
- O AWS WAF não é gratuito: ele cobra por web ACLs, regras e requisições e, a partir de 1º de fevereiro de 2027, por recursos protegidos e requisições.

> **Pegadinha:** O WAF filtra requisições web; grupos de segurança filtram o tráfego de rede para instâncias.
