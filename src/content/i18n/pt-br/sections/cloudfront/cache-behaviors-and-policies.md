---
source: a533de113d42
title: Comportamentos de cache e políticas
facts:
  cache-distribution: Uma distribuição especifica as origens e as configurações que o CloudFront usa para entregar conteúdo.
  cache-behavior: Um comportamento de cache do CloudFront seleciona as configurações de origem e de entrega para um padrão de caminho de URL, permitindo que ativos estáticos e caminhos da aplicação usem configurações de cache diferentes.
  cache-order: O CloudFront usa o primeiro comportamento de cache correspondente na ordem configurada.
  cache-default: O comportamento de cache padrão usa o padrão de caminho imutável * e é avaliado por último.
  cache-path-only: O CloudFront não considera cookies nem strings de consulta ao corresponder um padrão de caminho de comportamento.
  cache-access-order: Um comportamento correspondente anterior sem acesso assinado permite o acesso mesmo que um comportamento correspondente posterior exija assinaturas.
  cache-target: Cada comportamento de cache seleciona uma origem ou um grupo de origens.
  cache-key: Uma chave de cache identifica um objeto em cache; a chave padrão inclui o nome de domínio da distribuição e o caminho da URL.
  cache-vary: Inclua na chave de cache os valores de solicitação que alteram a resposta da origem; valores irrelevantes podem criar objetos duplicados em cache.
  cache-policy: Uma política de cache seleciona cabeçalhos, cookies e strings de consulta para a chave de cache.
  cache-policy-ttl: Uma política de cache do CloudFront define os TTLs mínimo, padrão e máximo. O padrão se aplica quando a origem não envia Cache-Control nem Expires; definir os três TTLs como zero desativa o armazenamento em cache.
  cache-hit: Um objeto válido em cache com a mesma chave de cache pode atender a uma solicitação sem contatar a origem.
  cache-origin-policy: Uma política de solicitação de origem encaminha valores de solicitação adicionais sem adicioná-los à chave de cache.
  cache-key-forwarded: Os valores incluídos na chave de cache por uma política de cache são incluídos automaticamente nas solicitações à origem.
  cache-response-ttl: O Cache-Control adicionado por uma política de cabeçalhos de resposta afeta o cache do visualizador, e não o cache de objetos do CloudFront.
  cache-geo: As restrições geográficas do CloudFront mapeiam os endereços IP dos visualizadores para países e aplicam uma lista de permissões ou de bloqueios por país em toda a distribuição; solicitações bloqueadas recebem HTTP 403.
  cache-geo-unknown: O CloudFront entrega o conteúdo solicitado se não conseguir determinar o país do visualizador.
  cache-geo-custom: Para regras de localização mais específicas do que país ou aplicadas a arquivos selecionados, uma aplicação pode usar um serviço de geolocalização e emitir URLs assinadas para visualizadores elegíveis.
  cache-geo-oac: A AWS recomenda uma origem do S3 com OAC para impedir o acesso direto à origem ao usar autorização personalizada por geolocalização.
  cache-origin-group: Um grupo de origens combina uma origem primária e uma secundária para failover.
  cache-cookie-definition: Um cliente armazena valores de cookie e os envia de volta em solicitações posteriores.
  cache-query-definition: Uma string de consulta de URL transporta valores de solicitação nomeados que uma política de cache pode incluir na chave de cache.
  custom-origin-anywhere: Uma origem personalizada pública do CloudFront pode ser um servidor HTTP ou HTTPS hospedado na AWS ou em outro lugar, incluindo um servidor local (on-premises), com um nome DNS resolvível publicamente.
  flat-rate-plans: Os planos de preços fixos do CloudFront (Free, Pro, Business e Premium) combinam a CDN com AWS WAF, proteção contra DDoS, um certificado TLS e créditos de armazenamento do S3 por um preço mensal único por distribuição, com franquias de uso e sem cobranças por excedente.
  default-root-object: Um objeto raiz padrão é o objeto que o CloudFront retorna quando um visualizador solicita a URL raiz da distribuição, o que evita expor uma listagem de seu conteúdo.
  custom-error-pages: O CloudFront pode retornar uma página de erro personalizada para códigos de status HTTP escolhidos; você paga as cobranças padrão pela página de erro em vez do objeto solicitado.
  price-class: Uma classe de preço diferente de PriceClass_All limita quais locais de borda atendem a uma distribuição para reduzir custos; visualizadores em regiões excluídas podem observar desempenho mais lento.
  standard-log-destinations: O registro de logs padrão do CloudFront (v2) pode enviar logs de acesso para o Amazon S3, CloudWatch Logs ou Data Firehose, com campos selecionáveis.
  dynamic-origin-headers: O Lambda@Edge pode selecionar uma origem do CloudFront usando valores de cabeçalhos de solicitação.
  response-policy-headers: Uma política de cabeçalhos de resposta do CloudFront adiciona ou remove cabeçalhos HTTP nas respostas aos visualizadores.
  forward-authorization: O CloudFront pode encaminhar o cabeçalho Authorization usando uma política de solicitação de origem, mas quando a origem o usa para controle de acesso, inclua Authorization na chave de cache ou desative o cache para que visualizadores não autorizados não recebam respostas em cache.
  origin-policy-cookies: Uma política de solicitação de origem do CloudFront pode encaminhar cookies selecionados do visualizador para a origem.
  device-header-cache: O CloudFront pode armazenar em cache por User-Agent, mas a AWS recomenda cabeçalhos de tipo de dispositivo para evitar as muitas variantes de User-Agent.
  query-cache-variants: Armazenar em cache apenas pelos parâmetros de consulta que alteram a resposta da origem pode reduzir variantes duplicadas e melhorar a taxa de acertos de cache do CloudFront.
  cache-api-origin: O CloudFront pode armazenar em cache respostas de uma origem do API Gateway quando uma política de cache permite o armazenamento em cache.
  optimized-minimum-ttl: A política gerenciada CachingOptimized do CloudFront tem um TTL mínimo de um segundo, portanto pode reter uma resposta por esse mínimo mesmo quando a origem envia no-cache, no-store ou private.
  query-case-order: Quando strings de consulta fazem parte da chave de cache, o CloudFront trata diferenças de maiúsculas/minúsculas ou de ordem nos nomes e valores dos parâmetros como solicitações diferentes e armazena um objeto separado para cada uma.
  origin-types: As origens do CloudFront incluem buckets do Amazon S3, Application e Network Load Balancers, API Gateway, URLs de função do Lambda e instâncias do EC2.
cards:
  cloudfront-001:
    q: O que define qual origem e configurações do CloudFront processam uma solicitação?
    a: O primeiro comportamento de cache correspondente na ordem da lista. O comportamento padrão * fica por último. Uma correspondência pública anterior pode ignorar um comportamento posterior que exija acesso assinado.
  cloudfront-002:
    q: O que é uma chave de cache do CloudFront e como uma política de cache a controla?
    a: É o identificador de um objeto em cache. O padrão inclui o domínio da distribuição e o caminho da URL. Uma política de cache seleciona cabeçalhos, cookies e query strings adicionais e define os TTLs.
  cloudfront-003:
    q: Uma origem do CloudFront precisa de um cabeçalho de rastreamento que não altera sua resposta. Como a equipe pode encaminhá-lo sem dividir o cache?
    a: Use uma política de solicitação de origem. Ela encaminha valores adicionais sem alterar a chave de cache; valores que já estão na chave são encaminhados automaticamente.
  cloudfront-028:
    q: Uma origem do CloudFront retorna páginas diferentes por idioma e registra um cabeçalho de rastreamento. Como a equipe deve escolher as entradas das políticas de cache e de solicitação de origem?
    a: Inclua o valor de idioma que altera a resposta na política de cache. Encaminhe o cabeçalho de rastreamento com uma política de solicitação de origem para não criar objetos duplicados em cache.
  cloudfront-031:
    q: Uma aplicação no CloudFront licencia apenas arquivos selecionados para usuários em cidades aprovadas. Como ela deve autorizar os downloads?
    a: Faça a aplicação avaliar o resultado de um serviço de geolocalização e emitir uma URL assinada para usuários elegíveis. Para uma origem S3, use OAC para impedir acesso direto ao bucket. As restrições geográficas integradas aplicam-se a distribuições inteiras em nível de país.
  cloudfront-052:
    q: Um site dinâmico precisa permanecer em um data center on-premises nos EUA, mas carregar mais rápido para novos usuários na Ásia em poucos dias. O que se adequa?
    a: Uma distribuição do CloudFront com uma origem personalizada apontando para os servidores web on-premises. Uma origem personalizada pode ser qualquer servidor HTTP resolvível publicamente.
  cloudfront-059:
    q: Uma empresa atende visualizadores principalmente na América do Norte e Europa e quer reduzir custos de entrega do CloudFront, aceitando acesso mais lento em outros lugares. Qual configuração se adequa?
    a: Uma **classe de preço** mais barata (como Price Class 100). Ela limita os locais de borda usados; visualizadores em regiões excluídas podem perceber maior latência.
  cloudfront-060:
    q: Uma origem do CloudFront retorna conteúdo diferente para diferentes valores de consulta. Como a equipe deve evitar que essas respostas compartilhem a mesma chave de cache?
    a: Use uma política de cache para incluir as query strings relevantes na chave de cache.
  cloudfront-062:
    q: Os logs de acesso do Amazon CloudFront devem ser transmitidos para o Amazon Data Firehose em vez do S3. Isso é suportado?
    a: Sim. O Standard logging (v2) pode entregar para o S3, CloudWatch Logs ou Data Firehose.
  cloudfront-068:
    q: Uma distribuição do CloudFront deve escolher uma origem usando um cabeçalho de solicitação. O que pode realizar essa seleção?
    a: O Lambda@Edge pode selecionar uma origem a partir dos valores de cabeçalhos de solicitação. Os comportamentos de cache fazem correspondência com caminhos de URL.
  cloudfront-069:
    q: Quando uma distribuição do CloudFront usa uma política de cabeçalhos de resposta, qual parte da troca com o visualizador a política pode modificar?
    a: Uma política de cabeçalhos de resposta do CloudFront adiciona ou remove cabeçalhos HTTP nas respostas aos visualizadores.
  cloudfront-071:
    q: Uma distribuição do CloudFront encaminha o cabeçalho Authorization com uma política de solicitação de origem enquanto o cache está habilitado e Authorization é omitido da chave de cache. Que risco de segurança isso cria?
    a: |-
      Visualizadores não autorizados podem receber respostas em cache preenchidas por um usuário autorizado.
      Inclua `Authorization` na chave de cache ou desabilite o cache quando a origem o usar para controle de acesso.
  cloudfront-075:
    q: Uma distribuição do CloudFront nega acesso de países selecionados. Como ela determina o país e qual resposta um visualizador bloqueado recebe?
    a: Ela mapeia o endereço IP do visualizador para um país e retorna HTTP 403 para uma solicitação bloqueada. Use um serviço de geolocalização para regras mais granulares que o nível de país.
  cloudfront-085:
    q: Uma origem do CloudFront precisa de cookies selecionados do visualizador sem adicioná-los à chave de cache. O que a equipe deve configurar?
    a: Use uma política de solicitação de origem que selecione esses cookies.
  cloudfront-086:
    q: Uma origem do CloudFront entrega páginas diferentes para clientes móveis e desktop. Como evitar muitas variantes de cache por User-Agent?
    a: Use cabeçalhos de tipo de dispositivo do CloudFront na chave de cache.
  cloudfront-088:
    q: Como o CloudFront pode melhorar os acertos de cache quando apenas um parâmetro de consulta altera a resposta da origem?
    a: Inclua apenas o parâmetro que altera a resposta na chave de cache.
  cloudfront-097:
    q: Como o Amazon CloudFront pode reduzir solicitações repetidas a uma origem do Amazon API Gateway?
    a: Use um comportamento de cache com uma política de cache que permita o cache de respostas da API.
  cloudfront-102:
    q: Uma política de cache do CloudFront tem TTL mínimo igual a zero, mas sua origem não envia cabeçalhos de cache. O mínimo sozinho interrompe o cache?
    a: Não. O TTL padrão é aplicado. Defina os TTLs mínimo, padrão e máximo como zero para desabilitar o cache.
  cloudfront-103:
    q: Uma aplicação serve folhas de estilo públicas e páginas de conta personalizadas pelo Amazon CloudFront. Como ela pode armazenar as folhas de estilo em cache sem compartilhar respostas de conta?
    a: Use comportamentos de cache separados baseados em caminho. Armazene em cache os ativos públicos e defina os três TTLs como zero no comportamento das páginas de conta.
  cloudfront-105:
    q: "Uma origem do Amazon CloudFront envia Cache-Control: private, mas a distribuição usa a política gerenciada CachingOptimized. Por que uma resposta ainda pode ficar em cache brevemente?"
    a: Seu TTL mínimo de um segundo tem precedência por essa duração mínima, inclusive quando a origem envia private, no-cache ou no-store.
  cloudfront-155:
    q: Clientes chamam a mesma URL do Amazon CloudFront com `?Size=L&color=red` e `?color=red&size=L`. Ambas as query strings estão na chave de cache. Por que a taxa de acerto de cache é baixa e o que ajuda?
    a: |-
      **O CloudFront armazena em cache cada variação de maiúsculas/minúsculas e ordem como um objeto separado.**
      Faça os clientes usarem um único formato ou normalize a query string em uma função de solicitação do visualizador quando a origem tratar os formatos como iguais.
---
O CloudFront entrega conteúdo da web por meio de locais de borda (edge locations), que são servidores que mantêm cópias próximas aos visualizadores, os clientes que solicitam o conteúdo. Uma origem armazena o conteúdo original. Uma distribuição é a configuração que conecta essas origens aos visualizadores; seus comportamentos de cache são regras ordenadas para diferentes caminhos de URL.

O CloudFront fornece um nome de host `cloudfront.net` para a distribuição; um nome de domínio alternativo fornece a ela um nome de host da aplicação.

Um cookie é um valor armazenado pelo cliente e enviado em solicitações posteriores. Uma string de consulta transporta valores de solicitação nomeados na URL.

### Como funciona

1. O CloudFront compara o caminho da URL solicitado com os padrões de comportamento em ordem. A primeira correspondência seleciona as configurações e a origem ou grupo de origens, um par primário e secundário usado para failover. O comportamento padrão `*` fica por último; cookies e strings de consulta não selecionam um comportamento.
2. A política de cache monta a chave de cache, o identificador usado para localizar uma resposta armazenada. Suas partes padrão são o domínio da distribuição e o caminho da URL. Adicione valores que alteram a resposta, como o idioma. A política também define o tempo de vida (TTL), por quanto tempo o conteúdo em cache permanece válido. O TTL padrão se aplica quando a origem não envia `Cache-Control` nem `Expires`; um TTL mínimo de zero por si só não desativa o cache. Defina os três TTLs como zero para desativá-lo.
3. Um acerto de cache significa que uma resposta armazenada válida corresponde à chave. O CloudFront a entrega sem contatar a origem. Em uma falha de cache, o CloudFront encaminha os valores da chave e quaisquer valores extras selecionados pela política de solicitação de origem.

Use comportamentos separados para ativos estáticos públicos e caminhos personalizados da aplicação. Desative o cache nos caminhos cujas respostas não devem ser compartilhadas. A compactação automática pode reduzir arquivos elegíveis para visualizadores que oferecem suporte a conteúdo compactado.

Para solicitações elegíveis armazenáveis em cache, uma falha de cache na borda pode usar um cache de borda regional antes de contatar a origem. Uma resposta da origem pode preencher ambas as camadas. Solicitações dinâmicas ignoram o cache regional.

| Política | Controla | Uso típico |
|---|---|---|
| Política de cache | Chave de cache e TTLs | Manter variantes de idioma |
| Política de solicitação de origem | Valores extras enviados à origem | Encaminhar informações de rastreamento |

Para arquivos selecionados ou regras em nível de cidade, uma aplicação pode consultar um serviço de geolocalização e emitir uma URL assinada, um link que carrega uma prova de permissão. Use o controle de acesso à origem (OAC) com uma origem do S3 para impedir o acesso direto contornando essa verificação. Restrições geográficas integradas aplicam-se a toda a distribuição em nível de país.

O CloudFront mapeia os endereços IP dos visualizadores para países em sua restrição geográfica de toda a distribuição. Uma solicitação bloqueada por essa restrição recebe HTTP `403`.

### Dicas para a prova

- Se a questão mencionar que respostas repetidas do API Gateway devem ser entregues perto dos visualizadores, pense em uma política de cache do CloudFront, pois ela pode armazenar respostas da origem em cache.
- Se a questão mencionar encaminhar cookies selecionados sem variar a chave de cache, pense em uma política de solicitação de origem, pois ela pode encaminhar cookies separadamente.
- Se a questão mencionar armazenar em cache por tipo de dispositivo com menos variantes, pense nos cabeçalhos de dispositivo do CloudFront, pois User-Agent tem muitos valores.
- Se a questão mencionar que parâmetros de consulta criam cópias idênticas em cache, pense em armazenar em cache apenas pelos parâmetros que alteram a resposta, pois menos variantes podem melhorar os acertos de cache.
- Se a questão mencionar escolher uma origem a partir de um cabeçalho de solicitação, pense em Lambda@Edge, pois comportamentos de cache correspondem a caminhos.
- Se a questão mencionar que um cabeçalho de rastreamento precisa chegar à origem sem criar cópias extras em cache, pense em política de solicitação de origem, pois o encaminhamento e a identidade do cache são separados.
- Se a questão mencionar encaminhar `Authorization` para uma origem que aplica controle de acesso, pense em incluir `Authorization` na chave de cache ou desativar o cache, pois encaminhá-lo apenas em uma política de solicitação de origem permite que respostas em cache vazem para visualizadores não autorizados.
- Se a questão mencionar autorizar downloads selecionados por cidade, pense em geolocalização na aplicação com URLs assinadas e uma origem do S3 protegida por OAC, pois as restrições geográficas integradas cobrem toda a distribuição em nível de país.
- Se a questão mencionar que os mesmos parâmetros de consulta chegam com maiúsculas/minúsculas ou ordem diferentes e os acertos de cache estão baixos, pense em normalizá-los antes da consulta ao cache, pois o CloudFront armazena cada forma como um objeto separado.

### Para lembrar

- O primeiro comportamento correspondente vence; a regra padrão `*` fica por último.
- Origens: S3, balanceadores de carga, API Gateway, URLs de função do Lambda, EC2 ou qualquer servidor HTTP público.
- Os TTLs mínimo, padrão e máximo devem ser todos zero para desativar o cache.
- A política `CachingOptimized` tem TTL mínimo de um segundo, mesmo com diretivas `private`, `no-cache` ou `no-store` da origem.
- Os valores da chave de cache são encaminhados automaticamente.
- Os logs padrão (v2) vão para S3, CloudWatch Logs ou Data Firehose.
- Maiúsculas/minúsculas e a ordem dos parâmetros de consulta importam na chave de cache.

> **Pegadinha:** Adicionar `Cache-Control` com uma política de cabeçalhos de resposta altera o cache do visualizador. Isso não define o TTL do objeto no CloudFront.
> **Pegadinha:** Encaminhar `Authorization` apenas por meio de uma política de solicitação de origem com o cache ativado pode entregar a resposta em cache de um usuário autorizado a visualizadores não autorizados. Inclua `Authorization` na chave de cache ou desative o cache.
