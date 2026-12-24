---
source: d09677f30acc
title: Noções básicas do CloudFront
facts:
  cdn: O Amazon CloudFront acelera a entrega de conteúdo web estático e dinâmico distribuindo-o a partir de uma rede global de locais de borda (edge locations).
  cache-delivery: O CloudFront entrega conteúdo por meio de locais de borda e busca conteúdo ausente em uma origem configurada.
  oac-auth: O Origin Access Control autentica solicitações do CloudFront para uma origem de bucket do S3.
  oac-principal: A política do bucket do S3 concede acesso ao principal de serviço do CloudFront cloudfront.amazonaws.com.
  oac-source-arn: Uma condição AWS:SourceArn restringe a concessão da política do bucket do S3 à distribuição que contém a origem.
  oac-read: A política de bucket OAC somente leitura concede s3:GetObject nos objetos do bucket.
  oac-private: Remova permissões que permitem que outros usuários leiam os objetos do S3 diretamente para evitar contornar o CloudFront.
  edge-availability: Cópias em cache nos locais de borda melhoram a disponibilidade e a confiabilidade do CloudFront.
  s3-origin-storage: O CloudFront oferece suporte a origens do Amazon S3 em todas as classes de armazenamento do S3.
  archived-restore: Objetos arquivados no S3, na classe de armazenamento S3 Glacier Deep Archive ou S3 Glacier Flexible Retrieval, precisam ser restaurados antes que alguém possa lê-los.
  origin-load: As solicitações que o CloudFront responde a partir de seus caches de borda não vão para a origem, o que reduz a carga no servidor de origem.
cards:
  cloudfront-058:
    q: Como os locais de borda do Amazon CloudFront beneficiam usuários em todo o mundo?
    a: Eles aceleram a entrega de conteúdo web estático e dinâmico por meio de uma rede mundial.
  cloudfront-055:
    q: Um site precisa entregar conteúdo em cache a partir de locais próximos aos visualizadores. Qual serviço da AWS se encaixa?
    a: O Amazon CloudFront entrega conteúdo por meio de locais de borda e busca o conteúdo ausente na origem configurada.
  cloudfront-009:
    q: Uma equipe pode usar o Amazon CloudFront para servir conteúdo do Amazon S3 sem permitir acesso público direto ao bucket do S3?
    a: Sim. O Origin Access Control permite que o CloudFront se autentique na origem do S3 enquanto as permissões de leitura pública direta são removidas.
  cloudfront-065:
    q: Como os locais de borda do CloudFront podem melhorar a disponibilidade na entrega de conteúdo?
    a: O CloudFront mantém cópias em cache nos locais de borda, melhorando a disponibilidade e a confiabilidade.
  cloudfront-066:
    q: O Amazon CloudFront entrega apenas arquivos estáticos ou também pode acelerar conteúdo web dinâmico?
    a: Ele entrega conteúdo web estático e dinâmico a partir de uma rede mundial de locais de borda.
  cloudfront-070:
    q: O que acontece quando um usuário solicita conteúdo do Amazon CloudFront que ainda não está em cache no local de borda mais próximo?
    a: O CloudFront busca o conteúdo ausente na origem configurada e o entrega por meio do local de borda.
  cloudfront-170:
    q: Como o cache no Amazon CloudFront ajuda o servidor de origem?
    a: |-
      Ele reduz a carga.
      Os locais de borda respondem às solicitações em cache, então menos solicitações chegam à origem.
---
O Amazon CloudFront é a rede de entrega de conteúdo (CDN) da AWS: cópias do conteúdo são servidas a partir de locais de borda próximos aos usuários.

### Como funciona

1. Um usuário solicita conteúdo.
2. O local de borda mais próximo o entrega se estiver em cache.
3. Caso contrário, ele busca na origem, armazena em cache e retorna o conteúdo.

### Dicas para a prova

- Se a questão mencionar servir um objeto arquivado do S3 via CloudFront, pense em restaurá-lo primeiro, porque objetos do Glacier Flexible Retrieval e do Deep Archive não são imediatamente acessíveis.
- Se a questão mencionar melhorar a disponibilidade do conteúdo, pense no cache de borda do CloudFront, porque cópias são mantidas nos locais de borda.
- Se a questão mencionar entrega de conteúdo com baixa latência para usuários globais, pense em CloudFront.

### Para lembrar

- Locais de borda em todo o mundo.

> **Pegadinha:** O CloudFront armazena conteúdo em cache; o Global Accelerator acelera caminhos de rede sem fazer cache.
