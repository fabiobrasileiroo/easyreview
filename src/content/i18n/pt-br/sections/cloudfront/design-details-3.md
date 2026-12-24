---
source: c0796e9e6a33
title: Compactação, caches regionais e domínios do CloudFront
facts:
  automatic-compression: O CloudFront pode compactar automaticamente tipos de arquivo compatíveis quando o comportamento de cache ativa a compactação e o visualizador aceita conteúdo compactado.
  regional-edge-cache: Para solicitações qualificadas passíveis de cache, um local de borda do CloudFront pode consultar um cache de borda regional antes da origem; uma resposta da origem pode preencher ambas as camadas de cache. Solicitações dinâmicas ignoram caches de borda regionais.
  distribution-domain: O CloudFront atribui a uma distribuição um nome de domínio terminado em cloudfront.net; um nome de domínio alternativo permite que uma aplicação use seu próprio hostname.
  default-certificate: Para o nome de domínio cloudfront.net atribuído, o CloudFront fornece o certificado TLS, portanto exigir HTTPS requer apenas uma alteração na política de protocolo do visualizador; um nome de domínio alternativo requer um certificado do ACM ou um certificado importado por você.
  proxy-methods: Solicitações PUT, POST, PATCH, OPTIONS e DELETE vão do local de borda diretamente para a origem e ignoram caches de borda regionais.
  load-test-dns: Um teste de carga do CloudFront deve enviar solicitações de várias regiões geográficas, fazer com que cada cliente realize sua própria solicitação de DNS e distribuir as solicitações por todos os endereços IP que o DNS retornar.
cards:
  cloudfront-104:
    q: Como o Amazon CloudFront pode reduzir o tamanho de arquivos qualificados entregues a visualizadores que aceitam conteúdo compactado?
    a: Ative a compactação automática no comportamento de cache. O CloudFront compacta tipos de arquivo compatíveis para visualizadores compatíveis.
  cloudfront-106:
    q: Toda falha de cache na borda do Amazon CloudFront exige uma solicitação à origem da aplicação?
    a: Não. Um cache de borda regional pode atender a solicitações qualificadas. Se houver falha de cache em ambas as camadas, a resposta da origem pode preencher ambos os caches; solicitações dinâmicas ignoram o cache regional.
  cloudfront-107:
    q: Qual hostname uma aplicação pode usar para solicitar conteúdo de uma nova distribuição do Amazon CloudFront antes de configurar seu próprio domínio?
    a: O hostname cloudfront.net atribuído. Um nome de domínio alternativo permite um hostname personalizado da aplicação.
  cloudfront-156:
    q: Uma aplicação usa apenas o nome de domínio `cloudfront.net` atribuído de uma distribuição do Amazon CloudFront e deve aceitar somente HTTPS. Ela precisa de um certificado do ACM?
    a: |-
      **Não.** O CloudFront fornece o certificado para esse nome.
      Defina a política de protocolo do visualizador para redirecionar HTTP ou apenas HTTPS. Um certificado próprio é necessário para um nome de domínio alternativo.
  cloudfront-166:
    q: Um teste de carga envia todo o seu tráfego para um único endereço IP que o DNS retornou para uma distribuição do Amazon CloudFront. Por que o resultado é enganoso?
    a: |-
      Ele testa apenas uma pequena parte dos recursos do CloudFront.
      Use clientes em várias regiões, com solicitações de DNS separadas, e distribua a carga por todos os endereços retornados.
---
Uma distribuição do CloudFront recebe seu próprio hostname, pode compactar arquivos para visualizadores que aceitam compactação e adiciona uma camada de cache regional entre os locais de borda (edge locations) e a origem.

### Como funciona

1. Cada distribuição recebe um nome de domínio terminado em `cloudfront.net`, que funciona imediatamente. Um nome de domínio alternativo permite que a aplicação forneça conteúdo sob seu próprio hostname.
2. Quando um comportamento de cache ativa a compactação e o visualizador aceita conteúdo compactado, o CloudFront pode compactar automaticamente os tipos de arquivo compatíveis.
3. Para solicitações qualificadas passíveis de cache, um local de borda que sofre falha de cache pode consultar um cache de borda regional antes de ir para a origem. A resposta da origem pode preencher ambas as camadas.
4. Solicitações dinâmicas ignoram o cache de borda regional e vão para a origem.

### Dicas para a prova

- Se a questão perguntar como reduzir o tamanho de arquivos qualificados para os visualizadores sem alterar a origem, pense na compactação automática no comportamento de cache.
- Se a questão perguntar se toda falha de cache na borda chega à origem, a resposta é não para conteúdo passível de cache, porque um cache de borda regional pode atendê-lo.
- Se a questão perguntar qual hostname funciona antes que um domínio personalizado seja configurado, pense no domínio `cloudfront.net` da distribuição.
- Se a questão mencionar exigir HTTPS no nome padrão `cloudfront.net`, pense apenas na política de protocolo do visualizador, pois o CloudFront fornece esse certificado.

### Para lembrar

- A compactação requer tanto a configuração no comportamento de cache quanto um visualizador que aceite conteúdo compactado.
- Caches de borda regionais ajudam apenas solicitações passíveis de cache.
- `PUT`, `POST`, `PATCH`, `OPTIONS` e `DELETE` também ignoram caches de borda regionais.
- Faça testes de carga no CloudFront a partir de várias regiões, com solicitações de DNS independentes.

> **Pegadinha:** Solicitações dinâmicas não usam caches de borda regionais, portanto adicionar um não reduz a carga na origem para elas.
