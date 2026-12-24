---
source: a92c4826c602
title: Escolhas de design de distribuição
facts:
  cache-geo: As restrições geográficas do CloudFront usam uma allowlist ou denylist de países para toda a distribuição.
  cache-geo-waf: As restrições geográficas do CloudFront não encaminham solicitações bloqueadas para o AWS WAF; use o WAF geo match para combinar geografia com outras condições.
  all-methods: Quando uma distribuição permite todos os métodos HTTP, o CloudFront encaminha solicitações PUT, POST, PATCH e DELETE para a origem, de modo que uploads também trafegam pela rede de borda da AWS; ele armazena em cache apenas respostas GET, HEAD e, opcionalmente, OPTIONS.
  edge-connection-events: Connection Functions são um tipo de CloudFront Functions para verificações personalizadas de certificado de cliente durante o handshake TLS.
  edge-connection-decision: Uma CloudFront Connection Function permite ou nega uma conexão TLS.
  edge-connection-http: As CloudFront Connection Functions não podem modificar solicitações ou respostas HTTP.
  origin-transfer-free: A transferência de dados de origens da AWS, como o S3 ou um ALB, para o CloudFront não é cobrada.
  anycast-static-ips: Distribuições do CloudFront podem usar listas de IPs estáticos Anycast para inclusão em allowlist de rede.
cards:
  cloudfront-027:
    q: Quando uma distribuição do CloudFront deve usar restrições geográficas em vez do AWS WAF geo match?
    a: Use as restrições geográficas do CloudFront para uma allowlist ou denylist de países aplicada a toda a distribuição. Use o WAF geo match quando a geografia precisar ser combinada com outras condições. Solicitações bloqueadas geograficamente pelo CloudFront nunca chegam ao WAF.
  cloudfront-053:
    q: O CloudFront consegue acelerar uploads para um bucket do S3 ou apenas downloads?
    a: Ambos. Com todos os métodos HTTP permitidos, o CloudFront encaminha solicitações PUT e POST para a origem pela rede de borda. Apenas respostas GET, HEAD e, opcionalmente, OPTIONS são armazenadas em cache.
  cloudfront-050:
    q: Uma distribuição do CloudFront deve restringir o acesso por país e combinar essa restrição com outras condições. Qual recurso a equipe deve usar?
    a: Use o AWS WAF geo match. As restrições geográficas do CloudFront se aplicam a toda a distribuição, e as solicitações bloqueadas não chegam ao AWS WAF.
  cloudfront-057:
    q: "Ao entregar conteúdo do S3 pelo CloudFront em vez de diretamente pelo S3: a transferência do S3 para o CloudFront é cobrada?"
    a: Não. A transferência de origens da AWS para o CloudFront é gratuita; você paga pela entrega do CloudFront aos visualizadores.
  cloudfront-064:
    q: Uma distribuição do CloudFront encaminha uploads para sua origem. O CloudFront armazena em cache as respostas dessas solicitações de upload?
    a: Não. O CloudFront encaminha solicitações PUT e POST quando todos os métodos HTTP são permitidos, mas armazena em cache apenas respostas GET, HEAD e, opcionalmente, OPTIONS.
---
O CloudFront oferece configurações de distribuição para acesso, conectividade de origem e tratamento de solicitações. Essas escolhas ajudam a controlar quem pode se conectar, para onde vão as solicitações e quais respostas podem ser armazenadas em cache.

### Como funciona

1. Use uma lista de permissões (allowlist) ou de bloqueios (denylist) por país para restringir toda uma distribuição. Para combinar geografia com outras condições, use o AWS WAF geo match.
2. Para verificações personalizadas de certificado de cliente durante o handshake TLS, use uma CloudFront Connection Function. Ela permite ou nega a conexão e não pode modificar solicitações ou respostas HTTP.
3. Quando todos os métodos HTTP são permitidos, o CloudFront encaminha uploads e outras solicitações que usam `PUT`, `POST`, `PATCH` e `DELETE` para a origem pela rede de borda. Ele armazena em cache apenas respostas `GET`, `HEAD` e, opcionalmente, `OPTIONS`. Veja métodos HTTP.

### Dicas para a prova

- Se a questão mencionar incluir endereços da distribuição CloudFront em uma allowlist, pense em uma lista de IPs estáticos Anycast, pois uma distribuição pode usar os endereços estáticos atribuídos.
- Se a questão mencionar restringir toda uma distribuição por país, pense em restrições geográficas do CloudFront, pois elas usam uma allowlist ou denylist aplicada a toda a distribuição.
- Se a questão mencionar combinar geografia com outras condições, pense no AWS WAF geo match, pois solicitações bloqueadas geograficamente pelo CloudFront não chegam ao WAF.
- Se a questão mencionar verificar certificados de cliente durante o estabelecimento da conexão, pense em Connection Function, pois ela pode permitir ou negar a conexão TLS.
- Se a questão mencionar fazer upload pelo CloudFront, pense em permitir todos os métodos HTTP, pois `PUT` e `POST` são encaminhados para a origem.

### Para lembrar

- O CloudFront armazena em cache respostas `GET` e `HEAD` e pode armazenar respostas `OPTIONS`, mas não armazena em cache respostas aos outros métodos.
- A transferência de dados de origens da AWS para o CloudFront, como do S3 ou de um Application Load Balancer, não é cobrada.

> **Pegadinha:** Uma restrição geográfica do CloudFront bloqueia as solicitações antes que o AWS WAF as receba. Use o WAF geo match quando for necessário combinar geografia com outras condições.
