---
source: e788a9d89115
title: URLs e cookies assinados
facts:
  signed-purpose: URLs assinadas e cookies assinados do CloudFront controlam o acesso de visualizadores a conteúdo privado.
  signed-url-choice: Use URLs assinadas para arquivos individuais ou clientes que não suportam cookies.
  signed-cookie-choice: Use cookies assinados para vários arquivos restritos ou para preservar URLs existentes.
  signed-key-group: A AWS recomenda grupos de chaves confiáveis (trusted key groups) para especificar quais chaves públicas o CloudFront aceita para acesso assinado.
  signed-key-management: Os grupos de chaves confiáveis permitem que usuários autorizados pelo IAM gerenciem e alternem chaves de assinatura do CloudFront pela API; pares de chaves legados da conta exigem o usuário-raiz e gerenciamento pelo console.
  signed-application: A aplicação determina se um visualizador tem direito ao conteúdo e retorna URLs assinadas ou cookies assinados.
  signed-keys: A aplicação assina URLs do CloudFront com uma chave privada.
  signed-public-key: O CloudFront valida uma URL assinada com a chave pública correspondente em um grupo de chaves confiáveis.
  signed-validity: O CloudFront valida a assinatura e a política de acesso antes de servir conteúdo protegido do cache ou buscá-lo na origem.
  signed-cookie-headers: A aplicação envia três cabeçalhos Set-Cookie para definir os valores necessários aos cookies assinados do CloudFront.
  signed-end: Tanto políticas de acesso assinado padrão (canned) quanto personalizadas especificam quando o acesso termina.
  signed-custom-start: Uma política personalizada pode definir opcionalmente a data e a hora de início do acesso.
  signed-custom-ip: Uma política personalizada pode restringir opcionalmente o acesso por endereço ou intervalo de IP do cliente.
  signed-custom-wildcard: Uma política personalizada pode usar um recurso curinga para abranger vários arquivos.
  signed-origin: URLs assinadas não impedem o acesso direto à origem.
  signed-s3-origin: Uma política de bucket do S3 pode permitir que o principal de serviço do CloudFront leia uma origem privada via OAC, com acesso limitado a solicitações para a distribuição pretendida.
  signed-custom-origin: Um cabeçalho personalizado secreto verificado por um ALB voltado para a internet pode restringir o acesso à origem do CloudFront, mas qualquer pessoa que descubra seu nome e valor pode enviá-lo diretamente; restrinja o grupo de segurança do ALB aos endereços do CloudFront voltados para a origem como controle adicional.
  signed-expiry: O CloudFront verifica a expiração da URL assinada no momento de cada solicitação HTTP.
  signed-download-finish: Um download iniciado antes da expiração da URL assinada pode ser concluído após a expiração.
  signed-download-retry: Uma nova tentativa ou solicitação de intervalo (range request) iniciada após a expiração da URL assinada falha.
  signed-precedence: Quando uma solicitação contém tanto uma URL assinada quanto cookies assinados, o CloudFront usa apenas a URL assinada para decidir o acesso.
  signed-options: O CloudFront não exige assinatura para solicitações OPTIONS permitidas em comportamentos que exigem acesso assinado; portanto, a origem não deve retornar conteúdo protegido para OPTIONS.
  signed-cookie-definition: Um cliente armazena valores de cookie e os retorna em um cabeçalho Cookie nas solicitações seguintes.
  legacy-active-key-limit: Uma conta da AWS pode ter no máximo dois pares de chaves de assinatura legados do CloudFront ativos gerenciados pelo usuário-raiz.
  legacy-trusted-signer: Um signatário confiável legado do CloudFront é uma conta da AWS que contém um par de chaves do CloudFront; um comportamento de cache confia nessa conta para emitir URLs assinadas ou cookies assinados.
  signed-query-fields: "Uma URL assinada do CloudFront com política personalizada transporta os parâmetros de consulta Policy, Signature, Key-Pair-Id e Hash-Algorithm: a política codificada, sua assinatura, o identificador da chave pública e SHA1 ou SHA256."
cards:
  cloudfront-018:
    q: Quando o CloudFront deve usar URLs assinadas em vez de cookies assinados para conteúdo privado?
    a: Use URLs assinadas para arquivos individuais ou clientes sem cookies. Use cookies assinados para vários arquivos restritos ou URLs inalteradas. A AWS recomenda grupos de chaves confiáveis para as chaves públicas usadas na validação do acesso.
  cloudfront-019:
    q: Um site usa URLs assinadas do CloudFront, mas sua origem é publicamente legível. Os visualizadores conseguem contornar as restrições de acesso assinado?
    a: "Sim. Restrinja também o acesso à origem: use OAC para o S3; para um ALB voltado para a internet, exija um cabeçalho personalizado secreto e restrinja o acesso de rede ao CloudFront. URLs assinadas sozinhas não protegem URLs diretas da origem."
  cloudfront-042:
    q: Um site de assinantes serve muitos arquivos de mídia restritos pelo CloudFront e precisa manter suas URLs atuais. Qual mecanismo de acesso deve usar?
    a: Cookies assinados. A aplicação autoriza o visualizador e envia os três cabeçalhos Set-Cookie que estabelecem o acesso assinado.
  cloudfront-043:
    q: Um download no CloudFront só pode começar após um horário agendado e apenas a partir de um intervalo de IP aprovado. Qual política de acesso assinado é necessária?
    a: Uma política personalizada. Ela pode definir um horário de início opcional e restrição de IP do cliente; tanto políticas padrão (canned) quanto personalizadas suportam expiração.
  cloudfront-044:
    q: Uma URL assinada do CloudFront expira enquanto um arquivo grande está sendo baixado. O download pode ser concluído e um cliente desconectado pode tentar novamente após a expiração?
    a: O download iniciado antes da expiração pode ser concluído. Uma nova tentativa ou solicitação de intervalo iniciada após a expiração falha, porque o CloudFront verifica a validade quando cada solicitação começa.
  cloudfront-076:
    q: Um ALB voltado para a internet atrás do CloudFront aceita um cabeçalho secreto de origem. Esse cabeçalho sozinho comprova qual distribuição do CloudFront enviou a solicitação?
    a: Não. Um cliente que descubra o cabeçalho pode enviá-lo diretamente. Mantenha o cabeçalho secreto e restrinja o grupo de segurança do ALB aos endereços do CloudFront voltados para a origem.
  cloudfront-077:
    q: Uma equipe do CloudFront precisa delegar o gerenciamento de chaves de assinatura e automatizar a rotação sem acesso do usuário-raiz. Qual configuração de signatário é adequada?
    a: Grupos de chaves confiáveis. Permissões do IAM e a API do CloudFront suportam gerenciamento delegado e rotação; pares de chaves legados da conta exigem acesso do usuário-raiz ao console.
  cloudfront-109:
    q: Qual principal uma política de bucket do S3 deve permitir quando o Amazon CloudFront usa OAC para ler uma origem privada?
    a: O principal de serviço do CloudFront, cloudfront.amazonaws.com. Limite a permissão a solicitações em nome da distribuição pretendida.
  cloudfront-116:
    q: Uma aplicação emite URLs assinadas do Amazon CloudFront usando uma política personalizada. Onde trafegam as informações de autorização e qual alternativa preserva as URLs de conteúdo existentes?
    a: "Na string de consulta da URL: Policy, Signature e Key-Pair-Id. Use cookies assinados quando as URLs de conteúdo existentes precisarem permanecer inalteradas."
diagrams:
  cloudfront-signed-access-flow:
    title: A aplicação concede o acesso e o CloudFront o verifica
    nodes:
      app:
        label: Aplicação
        sub: assina com chave privada
        info: Determina se o visualizador pode acessar o conteúdo solicitado.
      viewer:
        label: Visualizador
        info: Recebe a URL assinada ou os cookies e solicita o conteúdo.
      edge:
        sub: verifica chave pública
        info: Valida a assinatura e a política antes de servir conteúdo protegido.
      origin:
        label: Origem privada
        sub: S3 com OAC
        info: Restrições de acesso à origem impedem leituras diretas contornando o CloudFront.
    edges:
      app>viewer: acesso assinado
      viewer>edge: solicitação de conteúdo
      edge>origin: falha de cache
    steps:
      - A aplicação autoriza o visualizador e emite uma URL assinada ou cookies assinados.
      - O CloudFront valida a assinatura e a política de acesso para a solicitação de conteúdo.
      - Após uma verificação bem-sucedida, um acerto de cache é servido ou o CloudFront busca na origem restrita.
---
URLs assinadas e cookies assinados permitem que o CloudFront aplique a decisão de uma aplicação sobre quem pode recuperar conteúdo privado. Uma assinatura é uma prova gerada com uma chave privada e verificada com sua chave pública. A aplicação concede o acesso; o CloudFront verifica essa concessão antes de entregar conteúdo protegido.

### Como funciona

1. Configure um grupo de chaves confiáveis, uma coleção de chaves públicas aceitas para acesso assinado, no comportamento de cache relevante, que é a regra para aquele caminho de URL. A AWS recomenda grupos de chaves porque as chaves podem ser gerenciadas por APIs e permissões do IAM sem o usuário-raiz da conta.
2. A aplicação determina se um visualizador pode acessar o conteúdo. Ela usa sua chave privada para assinar uma URL ou política de cookie, as regras que definem o recurso permitido e o período de acesso.
3. Para uma URL assinada, o visualizador solicita o link retornado. Com uma política personalizada, sua string de consulta transporta `Policy`, `Signature` e `Key-Pair-Id` para a política codificada, a assinatura e o identificador da chave pública. Para cookies assinados, a aplicação envia três cabeçalhos `Set-Cookie`; o cliente armazena esses valores e os retorna nas solicitações de conteúdo. Um cookie é um valor que o cliente armazena e envia em solicitações posteriores.
4. O CloudFront usa a chave pública para verificar a assinatura e avalia a política. Quando o acesso é permitido, ele serve uma cópia em cache ou busca o arquivo na origem.
5. Restrinja a origem separadamente. Para o S3, use Origin Access Control (OAC) e conceda ao principal de serviço do CloudFront acesso ao bucket para a distribuição pretendida; para um ALB voltado para a internet, exija um cabeçalho personalizado secreto e restrinja seu grupo de segurança aos endereços do CloudFront voltados para a origem. Um cabeçalho vazado pode ser enviado por outros clientes. Consulte a seção de controle de acesso à origem para origens privadas em VPC.

Use URLs assinadas para downloads individuais ou clientes que não conseguem armazenar cookies. Use cookies assinados para acessar vários arquivos preservando as URLs existentes.

| Restrição da política | Política padrão | Política personalizada |
|---|---|---|
| Horário de expiração | Sim | Sim |
| Horário de início opcional | Não | Sim |
| Faixa de IP do cliente opcional | Não | Sim |
| Recurso com curinga para vários arquivos | Não | Sim |

Um signatário confiável legado é uma conta da AWS com um par de chaves do CloudFront confiável pelo comportamento de cache. Pares de chaves legados da conta exigem gerenciamento pelo usuário-raiz no console. Grupos de chaves confiáveis suportam delegação via IAM e rotação baseada em API.

### Dicas para a prova

- Se a questão mencionar proteger muitos arquivos de mídia sem alterar URLs, pense em cookies assinados, pois uma única concessão pode abranger vários arquivos restritos.
- Se a questão mencionar que um cliente de download não pode usar cookies, pense em URL assinada, pois as informações de acesso trafegam no link.
- Se a questão mencionar que o acesso começa em um horário futuro ou é limitado a um intervalo de IP, pense em política personalizada, pois uma política padrão (canned) não possui essas restrições.

### Para lembrar

- Uma conta da AWS pode ter dois pares de chaves de assinatura legados do CloudFront ativos.
- A aplicação assina com a chave privada; o CloudFront verifica com a chave pública.
- Cookies assinados exigem três cabeçalhos `Set-Cookie`.
- Uma URL assinada tem precedência sobre cookies assinados quando ambos estão presentes.

> **Pegadinha:** A expiração é verificada no momento da solicitação. Um download iniciado antes da expiração pode ser concluído, mas uma nova tentativa ou solicitação de intervalo após a expiração falha.

> **Pegadinha:** Solicitações `OPTIONS` permitidas não exigem assinatura. Para esse método, a origem não deve retornar conteúdo protegido.
