---
source: dc784adf4b36
title: Origin Shield
facts:
  shield-cache: O Origin Shield adiciona uma camada de cache do CloudFront entre os caches de borda regionais e a origem.
  shield-regional: Caches de borda regionais são uma camada intermediária de cache que atende a falhas de cache da borda e consolida solicitações de áreas geográficas próximas.
  shield-collapse: O Origin Shield consolida falhas de cache simultâneas para o mesmo objeto, podendo reduzi-las a uma única solicitação à origem.
  shield-region: Escolha a Região do Origin Shield com a menor latência em relação à origem.
  shield-origin-setting: O Origin Shield é configurado separadamente para cada origem em uma distribuição.
  shield-external: O Origin Shield oferece suporte a origens dentro e fora da AWS.
  shield-multi-cdn: Usar uma distribuição do CloudFront com Origin Shield como origem para outras CDNs pode reduzir solicitações duplicadas à origem do conteúdo.
  shield-use-case: O Origin Shield pode beneficiar visualizadores distribuídos globalmente e origens que executam processamento de imagens ou empacotamento de vídeo ao vivo.
  shield-poor-fit: Conteúdo com baixa capacidade de cache, solicitações pouco frequentes ou solicitações dinâmicas encaminhadas por proxy à origem podem não ser adequados ao Origin Shield.
  shield-charges: O Origin Shield gera cobranças adicionais.
  shield-grpc: Solicitações gRPC ignoram o Origin Shield mesmo quando ele está habilitado na distribuição.
  shield-failover: Quando habilitado para ambas as origens em um grupo de origens, as solicitações usam o Origin Shield da origem primária e, se houver failover, o Origin Shield da origem secundária.
  shield-lambda: Acionadores do Lambda@Edge voltados à origem são executados na Região em que o Origin Shield está habilitado; acionadores voltados ao visualizador não são afetados.
  shield-grpc-definition: gRPC é um framework para chamadas de procedimento remoto, que invocam funções de aplicação em um sistema remoto.
cards:
  cloudfront-017:
    q: O que o CloudFront Origin Shield adiciona entre os caches de borda regionais e a origem?
    a: Outra camada de cache que pode atender a acertos e consolidar falhas de cache simultâneas para o mesmo objeto em apenas uma solicitação à origem. Isso gera cobranças adicionais.
  cloudfront-039:
    q: Uma origem do CloudFront está fora da AWS e a maioria dos visualizadores está distante. Como a equipe deve escolher a Região do Origin Shield?
    a: Escolha a Região com a menor latência até a origem. O Origin Shield oferece suporte a origens fora da AWS e é configurado por origem.
  cloudfront-040:
    q: Várias CDNs solicitam repetidamente os mesmos objetos de vídeo de uma origem com capacidade limitada. Como o CloudFront Origin Shield pode reduzir o trabalho duplicado na origem?
    a: Use a distribuição do CloudFront com Origin Shield como origem para as outras CDNs. Seu cache compartilhado e a consolidação de solicitações reduzem buscas repetidas na origem do conteúdo.
  cloudfront-041:
    q: Habilitar o CloudFront Origin Shield garante melhores resultados para conteúdo raramente armazenável em cache ou pouco solicitado?
    a: Não. Conteúdo dinâmico, pouco armazenável em cache ou raramente solicitado pode não ser adequado, e o Origin Shield gera cobranças adicionais.
diagrams:
  cloudfront-origin-shield-flow:
    title: Falhas de caches regionais convergem para o Origin Shield
    nodes:
      regional-a:
        label: Cache regional A
        info: Um cache intermediário do CloudFront que atende a falhas da borda.
      regional-b:
        label: Cache regional B
        info: Outra área geográfica pode solicitar o mesmo objeto.
      shield:
        info: Um acerto evita a origem. Falhas simultâneas para o mesmo objeto podem ser consolidadas.
      origin:
        label: Origem
        info: Recebe menos solicitações duplicadas para conteúdo armazenável em cache.
    edges:
      regional-a>shield: falha de cache
      regional-b>shield: mesmo objeto
      shield>origin: falha no Shield
    steps:
      - Um cache de borda regional sofre falha e solicita o objeto por meio do Origin Shield.
      - Solicitações de outros caches de borda regionais podem usar o mesmo cache do Origin Shield.
      - Em uma falha no Shield, solicitações simultâneas para o mesmo objeto podem ser consolidadas em uma única solicitação à origem.
---
O Origin Shield é um cache extra do CloudFront entre os caches de borda regionais e uma origem. Caches de borda regionais são armazenamentos intermediários que atendem a falhas de cache de locais de borda próximos. O Origin Shield permite que solicitações de diferentes regiões compartilhem outra cópia em cache e reduz o trabalho duplicado na origem.

### Como funciona

1. Habilite o Origin Shield para cada origem que precisar dele. Escolha a Região da AWS com a menor latência, isto é, o menor atraso de rede, até essa origem. A origem pode estar dentro ou fora da AWS.
2. Solicitações que sofrem falha nos caches de borda regionais podem convergir para o Origin Shield. Um acerto no cache do Shield evita outra solicitação à origem.
3. Se o objeto não estiver presente, o Origin Shield pode consolidar solicitações simultâneas para o mesmo objeto em apenas uma busca na origem. Isso ajuda em tarefas custosas, como processamento de imagens ou empacotamento de vídeo ao vivo.
4. Em uma arquitetura multi-CDN, na qual várias redes de entrega de conteúdo atendem aos visualizadores, use a distribuição do CloudFront como origem para as outras CDNs para que compartilhem esse cache.

O Origin Shield também é compatível com grupos de origens. Quando habilitado em ambas as origens, as solicitações usam o Shield da origem primária; após um failover, usam o Shield da secundária. Acionadores do Lambda@Edge voltados à origem são executados na Região do Shield, enquanto acionadores voltados ao visualizador não são afetados.

### Dicas para a prova

- Se a questão mencionar que visualizadores em várias regiões causam buscas duplicadas na origem, pense em Origin Shield, pois os caches regionais podem compartilhar outra cópia em cache e consolidar falhas.
- Se a questão pedir para escolher uma Região do Shield para uma origem on-premises, pense na menor latência até a origem, pois o Shield oferece suporte a origens fora da AWS.
- Se a questão mencionar que várias CDNs sobrecarregam uma origem de empacotamento, pense no CloudFront com Origin Shield como origem delas, pois isso centraliza as solicitações em um cache compartilhado.

### Para lembrar

- Configure o Origin Shield por origem.
- O Origin Shield gera cobranças adicionais.
- O gRPC, um protocolo para chamar funções remotas de aplicação, ignora o Origin Shield.

> **Pegadinha:** Conteúdo dinâmico, respostas com baixa capacidade de cache e solicitações pouco frequentes podem se beneficiar pouco de outro cache. O Origin Shield ainda assim gera cobranças adicionais.
