---
source: 2a490ca74c99
title: CloudFront Functions e Lambda@Edge
facts:
  edge-functions: O CloudFront Functions e o Lambda@Edge executam código em resposta a eventos de solicitação e resposta do CloudFront.
  edge-cff-events: Para personalização de solicitações e respostas HTTP, o CloudFront Functions oferece suporte aos eventos viewer request e viewer response.
  edge-cff-runtime: O CloudFront Functions usa JavaScript e foi projetado para execução em submilissegundos.
  edge-cff-network: O CloudFront Functions para entrega HTTP pode fazer uma chamada de rede por invocação, apenas para uma origem configurada na mesma distribuição; o Lambda@Edge pode chamar qualquer destino.
  edge-cff-files: O CloudFront Functions para entrega HTTP não tem acesso ao sistema de arquivos.
  edge-cff-body: O CloudFront Functions para entrega HTTP não tem acesso ao corpo da solicitação.
  edge-cff-use: O CloudFront Functions pode normalizar chaves de cache, modificar cabeçalhos, redirecionar ou reescrever URLs e validar tokens de autorização com hash.
  edge-lambda-events: O Lambda@Edge oferece suporte aos eventos viewer request, origin request, origin response e viewer response.
  edge-lambda-runtime: O Lambda@Edge oferece suporte a Node.js e Python.
  edge-lambda-duration: O Lambda@Edge permite até 30 segundos para eventos de visualizador e de origem.
  edge-lambda-network: O Lambda@Edge oferece suporte a acesso à rede.
  edge-lambda-files: O Lambda@Edge oferece suporte a acesso ao sistema de arquivos.
  edge-lambda-body: O Lambda@Edge oferece suporte a acesso ao corpo da solicitação.
  edge-viewer-request: Um gatilho viewer-request do Lambda@Edge é executado antes da consulta ao cache, exceto para buscas de páginas de erro personalizadas e redirecionamentos automáticos de HTTP para HTTPS.
  edge-origin-request: Um gatilho origin-request do Lambda@Edge é executado quando o CloudFront encaminha para a origem e não é executado em acertos de cache.
  edge-origin-response: Um gatilho origin-response do Lambda@Edge é executado após uma resposta da origem e antes do armazenamento em cache, incluindo respostas de erro da origem; ele não é executado para uma resposta gerada por uma função origin-request.
  edge-viewer-response: Um gatilho viewer-response do Lambda@Edge é executado antes da entrega para respostas em cache e da origem, com exceções documentadas.
  edge-response-exceptions: Um gatilho viewer-response do Lambda@Edge é ignorado para respostas da origem de 400 ou superior, páginas de erro personalizadas, respostas geradas por viewer-request e redirecionamentos automáticos de HTTP para HTTPS.
  edge-lambda-region: Uma função do Lambda@Edge deve estar em US East (N. Virginia), us-east-1.
  edge-lambda-version: O Lambda@Edge exige uma versão numerada da função e não aceita $LATEST ou aliases.
  edge-deploy: Associe uma versão numerada do Lambda@Edge a um evento de comportamento de cache.
  edge-replicate: A AWS replica globalmente uma função do Lambda@Edge implantada.
  edge-deploy-ready: Uma função do Lambda@Edge processa os eventos associados após a conclusão da implantação da distribuição.
  edge-auth: O Lambda@Edge pode inspecionar cabeçalhos ou tokens de autorização antes do encaminhamento para a origem e fazer chamadas de rede externas para confirmar credenciais do usuário.
  edge-twice: Uma função origin-request do Lambda@Edge pode ser invocada duas vezes para uma solicitação de visualizador durante o failover de grupo de origens.
  edge-include-body: Selecione Include Body para expor o corpo de uma solicitação a uma função do Lambda@Edge.
  edge-body-base64: O CloudFront codifica o corpo da solicitação em base64 antes de expô-lo ao Lambda@Edge.
  edge-viewer-body-limit: O corpo da solicitação exposto a uma função viewer-request do Lambda@Edge é truncado em 40 KB.
  edge-origin-body-limit: O corpo da solicitação exposto a uma função origin-request do Lambda@Edge é truncado em 1 MB.
  edge-body-readonly: Se uma função do Lambda@Edge ler o corpo da solicitação sem substituí-lo, o CloudFront encaminhará o corpo original completo para a origem.
  edge-viewer-status: Uma função viewer-response do Lambda@Edge não pode modificar o código de status da resposta HTTP.
  edge-cff-before-cache: Uma CloudFront Function de viewer-request é executada antes da consulta ao cache.
  edge-base64: A codificação Base64 representa dados binários como texto.
  edge-connection-introduced: O CloudFront adicionou Connection Functions para TLS mútuo de visualizador em novembro de 2025.
  edge-mtls-definition: O TLS mútuo estende a autenticação TLS para que tanto o cliente quanto o servidor comprovem suas identidades usando certificados.
  edge-cognito-jwt: Uma função viewer-request do Lambda@Edge pode autorizar o acesso ao conteúdo do CloudFront verificando a assinatura e o pool de usuários de um JSON web token emitido pelo Amazon Cognito.
  edge-personalization: O Lambda@Edge pode personalizar respostas do CloudFront usando cabeçalhos de país ou dispositivo; para o Lambda@Edge, o CloudFront adiciona seu cabeçalho de país após o viewer request, portanto a lógica baseada em país usa um gatilho origin-request.
  edge-unsupported-features: O Lambda@Edge não oferece suporte à anexação de uma função a uma VPC nem ao uso de Lambda layers.
cards:
  cloudfront-024:
    q: Como o CloudFront Functions e o Lambda@Edge diferem em eventos, runtime e acesso?
    a: "CloudFront Functions para entrega HTTP: JavaScript, viewer request e viewer response, execução em submilissegundos, uma chamada de rede por invocação para uma origem da mesma distribuição, sem acesso ao corpo da solicitação. Lambda@Edge: Node.js ou Python, todos os quatro eventos de visualizador/origem, até 30 segundos, com acesso à rede para qualquer destino e acesso ao corpo da solicitação."
  cloudfront-025:
    q: Como uma função do Lambda@Edge deve ser implantada para um comportamento de cache do CloudFront?
    a: Crie-a em us-east-1, publique uma versão numerada e associe essa versão ao evento do comportamento. $LATEST e aliases não são aceitos. A AWS replica a função globalmente.
  cloudfront-026:
    q: Uma equipe precisa chamar uma API externa apenas quando o CloudFront encaminha uma solicitação para a origem. Qual função de borda e evento se adequam?
    a: Lambda@Edge em origin request. Ele oferece suporte a acesso à rede e ignora acertos de cache. Com um grupo de origens, o failover pode invocá-lo duas vezes para uma solicitação de visualizador.
  cloudfront-047:
    q: Uma aplicação do CloudFront deve chamar um serviço de identidade antes de entregar conteúdo protegido, incluindo acertos de cache. Qual opção de borda e evento de solicitação ela deve usar?
    a: Lambda@Edge em viewer request. O Lambda@Edge pode fazer verificações externas de credenciais, e o evento viewer request é executado antes da consulta ao cache. Uma verificação em origin request é ignorada em acertos de cache.
  cloudfront-048:
    q: Uma equipe deseja um redirecionamento leve do CloudFront e normalização de valores da solicitação antes da consulta ao cache, sem chamadas externas. Qual opção se adequa?
    a: Uma CloudFront Function em viewer request. O CloudFront Functions oferece suporte a redirecionamentos leves e normalização de chaves de cache em eventos de visualizador.
  cloudfront-049:
    q: Uma função origin-request do Lambda@Edge verifica a autorização. Essa verificação é executada para um acerto de cache válido do CloudFront?
    a: Não. Funções origin-request são executadas apenas quando o CloudFront encaminha para a origem. Coloque verificações que precisam cobrir respostas em cache antes da consulta ao cache, em viewer request.
  cloudfront-072:
    q: Um site do CloudFront usa grupos de usuários do Amazon Cognito e deve autorizar solicitações antes de retornar arquivos privados em cache. Onde a validação do token deve ser executada?
    a: Em uma função viewer-request do Lambda@Edge. Valide a assinatura do token do Cognito e o pool de usuários antes que o CloudFront entregue o conteúdo.
  cloudfront-073:
    q: Uma função do Lambda@Edge no CloudFront precisa do cabeçalho CloudFront-Viewer-Country para escolher uma resposta específica do país. Qual evento de solicitação pode usá-lo?
    a: Origin request. O CloudFront adiciona o cabeçalho de país após o viewer request; inclua o país na chave de cache quando as respostas variarem por país.
  cloudfront-074:
    q: Uma equipe planeja mover uma função Lambda com configuração de VPC e Lambda layers para o CloudFront Lambda@Edge. Ela pode manter essas configurações?
    a: Não. O Lambda@Edge não oferece suporte a anexação à VPC nem a Lambda layers; reprojete essas dependências antes de implantar na borda.
diagrams:
  cloudfront-edge-event-order:
    title: Eventos normais do Lambda@Edge em torno do cache
    nodes:
      viewer:
        label: Visualizador
        info: Solicita conteúdo e recebe uma resposta.
      viewer-request:
        sub: antes da consulta ao cache
        info: Use este evento quando uma verificação também precisar proteger acertos de cache.
      cache:
        label: Consulta ao cache
        sub: hit ou miss
        info: Um hit ignora eventos voltados para a origem.
      origin-request:
        sub: no encaminhamento à origem
        info: Pode chamar um serviço externo antes da solicitação à origem.
      origin:
        label: Origem
        info: Recebe a solicitação e retorna sua resposta.
      origin-response:
        sub: antes do cache
        info: É executado após uma resposta da origem, incluindo um erro da origem.
      store:
        label: Resposta em cache
        sub: armazena conteúdo elegível
        info: O evento origin response é executado antes que a resposta seja armazenada em cache.
      viewer-response:
        sub: antes da entrega
        info: É executado no caminho normal da resposta para hits e misses; veja as exceções no texto.
    edges:
      viewer>viewer-request: solicitação
      viewer-request>cache: consulta
      cache>origin-request: miss
      origin-request>origin: encaminhar
      origin>origin-response: resposta
      origin-response>store: cache
      store>viewer-response: entregar
      viewer-response>viewer: resposta
      cache>viewer-response: acerto de cache
    steps:
      - O evento viewer request é executado antes da consulta ao cache no caminho normal da solicitação.
      - O CloudFront verifica seu cache.
      - Um miss encaminhado à origem invoca o evento origin request.
      - O CloudFront envia a solicitação para a origem.
      - A resposta da origem invoca o evento origin response.
      - O CloudFront pode armazenar a resposta em cache após o evento origin response.
      - O caminho normal da resposta invoca o evento viewer response.
      - O CloudFront retorna a resposta; um acerto de cache ignora o caminho voltado para a origem.
---
O CloudFront Functions e o Lambda@Edge executam código em eventos do CloudFront para que uma solicitação ou resposta possa ser alterada durante a entrega. Um gatilho é uma associação entre uma função e um evento em um comportamento de cache, a regra para um conjunto de caminhos de URL. O posicionamento do evento decide se a função também é executada para conteúdo em cache.

### Como funciona

1. No caminho normal da solicitação, o evento `viewer request` ocorre antes da consulta ao cache. Use esse ponto para normalizar, ou tornar consistentes, os valores da solicitação que formam uma chave de cache, o identificador do conteúdo armazenado.
2. Um acerto de cache ignora eventos de origem. Quando o CloudFront encaminha para a origem, o evento `origin request` pode alterar a solicitação ou chamar um serviço externo. Um token de autorização é uma informação enviada por um cliente para comprovar acesso; o Lambda@Edge pode inspecioná-lo ou chamar um serviço de identidade para confirmar credenciais.
3. Um evento `origin response` é executado após a origem responder e antes do armazenamento em cache. Ele também é executado para erros da origem, mas não para uma resposta gerada por uma função `origin-request`.
4. O evento `viewer response` é executado antes da entrega para respostas normais em cache e da origem. O Lambda@Edge o ignora para respostas da origem de `400` ou superior, páginas de erro personalizadas, respostas geradas por `viewer-request` e redirecionamentos automáticos de HTTP para HTTPS. O `viewer request` também é ignorado para buscas de páginas de erro personalizadas e redirecionamentos automáticos.
5. Para implantar o Lambda@Edge, crie a função em `us-east-1`, publique uma versão numerada e associe-a ao evento do comportamento. A AWS a replica globalmente; ela processa eventos após a implantação da distribuição.

A tabela a seguir compara as funções de solicitação e resposta HTTP.

| Recurso | CloudFront Functions | Lambda@Edge |
|---|---|---|
| Eventos | Viewer request e viewer response | Viewer e origin request e response |
| Runtime | JavaScript | Node.js ou Python |
| Duração de execução | Submilissegundo | Até 30 segundos |
| Rede | Uma chamada por invocação, para uma origem da mesma distribuição | Qualquer destino |
| Sistema de arquivos, corpo da solicitação | Sem acesso | Acesso suportado |

Para expor o corpo da solicitação, os dados enviados com uma solicitação, ao Lambda@Edge, selecione `Include Body`. O CloudFront o expõe como base64, uma codificação de texto para dados binários, e o trunca em 40 KB para `viewer request` ou 1 MB para `origin request`. Ler sem substituir ainda encaminha o corpo original completo para a origem.

Para grupos de usuários do Amazon Cognito, uma função `viewer-request` pode verificar um JSON web token (JWT), um token assinado que carrega declarações de identidade, antes que o conteúdo protegido seja entregue. Verifique sua assinatura e o pool de usuários. Para seleção de resposta baseada em país com o Lambda@Edge, use `origin request`: o CloudFront adiciona seu cabeçalho de país após o `viewer request`. O Lambda@Edge não pode usar anexação à VPC nem Lambda layers.

### Dicas para a prova

- Se a questão pedir para rotear solicitações de origem do CloudFront por país, pense em uma função `origin-request` do Lambda@Edge, pois o CloudFront adiciona seu cabeçalho de país após o `viewer request`.
- Se a questão pedir para validar um JWT antes que o CloudFront entregue conteúdo em cache, pense em uma CloudFront Function de `viewer-request`, pois ela é executada antes da consulta ao cache.
- Se a questão pedir redirecionamentos leves ou chaves de cache consistentes, pense no CloudFront Functions em `viewer request`, pois esses são usos suportados antes da consulta ao cache.
- Se a questão pedir para chamar um serviço externo apenas antes do encaminhamento à origem, pense em `origin request` do Lambda@Edge, pois o CloudFront Functions só pode chamar uma origem da mesma distribuição, uma vez por invocação, e o `origin request` ignora acertos de cache.
- Se a questão pedir para consultar um serviço de identidade antes de entregar conteúdo privado em cache, pense em `viewer request` do Lambda@Edge, pois a autorização em `origin-request` nunca vê acertos de cache.

### Para lembrar

- O Lambda@Edge usa `us-east-1` e uma versão numerada, não `$LATEST` nem um alias.
- Uma função `origin-request` pode ser executada duas vezes durante o failover de grupo de origens.
- Funções `viewer-response` do Lambda@Edge não podem alterar o código de status HTTP.

> **Pegadinha:** A autenticação em `origin-request` protege o encaminhamento para a origem. Ela não é executada quando o CloudFront entrega um acerto de cache.
