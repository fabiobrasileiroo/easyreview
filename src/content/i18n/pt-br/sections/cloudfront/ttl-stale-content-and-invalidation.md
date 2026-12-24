---
source: d10e735524bc
title: TTL, conteúdo obsoleto e invalidação
facts:
  ttl-validity: As configurações de TTL e os cabeçalhos Cache-Control ou Expires da origem determinam por quanto tempo os objetos em cache permanecem válidos; origens S3 podem fornecer esses cabeçalhos por meio dos metadados do objeto.
  ttl-default: O TTL padrão é aplicado quando a origem não fornece nenhum cabeçalho Cache-Control ou Expires.
  ttl-legacy-default: Se nenhuma política de cache for usada, o TTL padrão inicial é de 24 horas e pode ser alterado.
  ttl-bounds: O CloudFront limita a validade de max-age ou s-maxage pelos TTLs mínimo e máximo configurados.
  ttl-shared: Se ambas as diretivas estiverem presentes, os navegadores usam max-age e o CloudFront usa s-maxage.
  ttl-expires: Quando ambos são fornecidos, Cache-Control max-age substitui Expires.
  ttl-private-positive: Um TTL mínimo maior que 0 faz o CloudFront armazenar conteúdo em cache por esse mínimo, mesmo com diretivas private, no-cache ou no-store da origem.
  ttl-private-zero: Com um TTL mínimo de 0, o CloudFront respeita as diretivas private, no-cache e no-store da origem.
  ttl-disabled: Definir os TTLs mínimo, padrão e máximo todos como 0 desativa o cache do CloudFront.
  ttl-expiry-check: Após a expiração de um arquivo em cache, o CloudFront pode verificar a origem; um arquivo inalterado retorna 304 Not Modified e um arquivo alterado retorna 200 OK com o novo conteúdo.
  ttl-eviction: O CloudFront pode remover arquivos solicitados com pouca frequência antes da expiração para liberar espaço para outros arquivos.
  ttl-swr: stale-while-revalidate permite servir conteúdo expirado enquanto o CloudFront busca uma versão atualizada em segundo plano.
  ttl-sie: stale-if-error permite servir conteúdo expirado quando a origem está inacessível ou retorna um erro entre 500 e 600.
  ttl-stale-bound: A duração da diretiva stale e o TTL máximo do CloudFront limitam a entrega de conteúdo obsoleto; o objeto fica indisponível após o TTL máximo.
  ttl-swr-bound: A entrega com stale-while-revalidate é limitada pela duração da sua diretiva e pelo TTL máximo do CloudFront.
  ttl-invalidate: A invalidação remove um arquivo dos caches de borda do CloudFront antes da expiração; a próxima solicitação busca a versão mais recente da origem.
  ttl-versioned: A AWS recomenda nomes de arquivo versionados para atualizações frequentes porque evitam cobranças de invalidação e selecionam um novo arquivo apesar de cópias antigas em caches de navegador ou proxy; manter revisões nomeadas anteriores também facilita a reversão (rollback).
  ttl-browser: A invalidação do CloudFront não limpa caches de navegador nem de proxy corporativo.
  ttl-wildcard: Os caminhos de invalidação oferecem suporte ao curinga *.
  longer-cache-hit-ratio: Uma duração prática maior de cache no CloudFront pode aumentar a proporção de solicitações atendidas pelo cache.
  cache-range-large: O CloudFront pode armazenar em cache um objeto maior que 50 GB em intervalos (ranges) de no máximo 50 GB cada.
  cache-size-limit: O CloudFront armazena em cache corpos de resposta de até 50 GB.
  logs-standard-realtime: Os logs de acesso em tempo real do CloudFront entregam registros de solicitação ao Kinesis Data Streams em questão de segundos.
  logs-edge-result-type: As classificações de resposta x-edge-result-type do CloudFront incluem Hit, Miss, RefreshHit, Error, Redirect, LimitExceeded, CapacityExceeded e LambdaExecutionError.
cards:
  cloudfront-004:
    q: Por quanto tempo o CloudFront armazena em cache um objeto sem Cache-Control nem Expires na resposta da origem?
    a: Pelo TTL padrão configurado. Se nenhuma política de cache for usada, o padrão inicial é de 24 horas, mas pode ser alterado.
  cloudfront-005:
    q: "Uma origem do CloudFront envia Cache-Control: private, mas a resposta é armazenada em cache. Qual configuração de cache a equipe deve inspecionar?"
    a: TTL mínimo. Um valor acima de 0 faz o CloudFront armazenar em cache por pelo menos esse mínimo, mesmo com private, no-cache ou no-store. Com mínimo de 0, ele respeita essas diretivas.
  cloudfront-006:
    q: Quais diretivas de resposta da origem do CloudFront permitem servir conteúdo obsoleto durante a atualização em segundo plano ou em erros da origem?
    a: Use stale-while-revalidate para atualização em segundo plano e stale-if-error para uma origem inacessível ou erros entre 500 e 600. A entrega de conteúdo obsoleto é limitada pela duração da diretiva e pelo TTL máximo.
  cloudfront-007:
    q: Como uma equipe pode substituir um arquivo do CloudFront antes que seu TTL expire?
    a: Invalide o caminho, que pode incluir um curinga *, ou publique um novo nome de arquivo versionado. A AWS recomenda nomes versionados para atualizações frequentes para evitar cobranças de invalidação e cópias antigas em navegadores ou proxies.
  cloudfront-008:
    q: Usuários ainda recebem um ativo antigo do CloudFront após a conclusão da invalidação. O navegador ou o proxy corporativo deles pode ser o responsável?
    a: Sim. A invalidação limpa as cópias de borda do CloudFront, não as cópias de navegador ou proxy. Publique um novo nome de arquivo versionado para selecionar o novo ativo através desses caches.
  cloudfront-032:
    q: Um site precisa de cache curto no navegador, mas de cache mais longo no CloudFront para o mesmo objeto. Quais diretivas de resposta da origem ele deve usar?
    a: Use max-age para navegadores e s-maxage para o CloudFront. O CloudFront ainda aplica seus limites de TTL mínimo e máximo.
  cloudfront-034:
    q: Como uma política de cache do CloudFront desativa completamente o armazenamento em cache?
    a: Defina os TTLs mínimo, padrão e máximo todos como 0.
  cloudfront-063:
    q: Como uma equipe pode aumentar a taxa de acertos de cache (acerto de cache ratio) do CloudFront quando seu conteúdo pode permanecer em cache por mais tempo?
    a: Aumente a duração prática do cache para que mais solicitações possam usar o conteúdo em cache.
  cloudfront-067:
    q: Como o CloudFront pode armazenar em cache um objeto do S3 maior que 50 GB?
    a: Solicite-o em intervalos (ranges) de no máximo 50 GB; o CloudFront pode armazenar cada parte em cache.
  cloudfront-079:
    q: Uma equipe de operações precisa dos logs de solicitação do CloudFront em segundos para solucionar um problema de cache em produção, em vez de aguardar a entrega de logs padrão. Qual opção de log do CloudFront se encaixa?
    a: Habilite os logs em tempo real do CloudFront, que entregam registros de solicitação ao Kinesis Data Streams em segundos, e inspecione `x-edge-result-type` buscando valores como Hit, Miss, RefreshHit ou Error.
  cloudfront-114:
    q: Uma aplicação serve ativos versionados por meio do Amazon CloudFront. Como ela pode tornar uma versão anterior disponível para reversão (rollback)?
    a: Mantenha os ativos nomeados anteriores e aponte a aplicação de volta para esses nomes. Nomes de arquivo versionados simplificam a alternância entre revisões.
  cloudfront-115:
    q: Uma aplicação serve objetos do Amazon S3 por meio do Amazon CloudFront e precisa de diferentes durações de validade por objeto. Onde ela pode definir os cabeçalhos de cache da origem?
    a: Nos metadados de cada objeto do S3, defina Cache-Control ou Expires. O CloudFront combina esses cabeçalhos com suas configurações de TTL.
---
As configurações de expiração do CloudFront controlam quando uma resposta armazenada precisa de outra verificação na origem. O Time to Live (TTL) é a sua duração de validade. Um objeto obsoleto já passou dessa duração, mas ainda pode ser utilizável durante uma atualização ou uma falha da origem.

### Como funciona

1. O CloudFront combina os TTLs mínimo, padrão e máximo da política de cache com os cabeçalhos de cache da origem. Para origens S3, defina `Cache-Control` ou `Expires` nos metadados do objeto. Ele usa o TTL padrão quando tanto `Cache-Control` quanto `Expires` estão ausentes.
2. Uma diretiva `Cache-Control` da origem é uma instrução sobre o cache. `max-age` define a validade em segundos; `s-maxage` define a validade no CloudFront separadamente do navegador. Quando ambos aparecem, o CloudFront usa `s-maxage` e o navegador usa `max-age`. O CloudFront aplica seus limites de TTL mínimo e máximo. `max-age` tem precedência sobre `Expires`, um timestamp de expiração.
3. Após a expiração, o CloudFront pode verificar com a origem. `304 Not Modified` significa que a versão em cache ainda é atual; `200 OK` fornece uma nova versão. O CloudFront também pode remover um objeto usado com pouca frequência antes da expiração para liberar espaço.
4. Diretivas de conteúdo obsoleto da origem permitem a entrega contínua a partir de uma cópia expirada. A atualização em segundo plano usa `stale-while-revalidate`; a falha da origem usa `stale-if-error`. Cada uma tem um limite de duração e permanece limitada pelo TTL máximo.
5. Para substituir um arquivo antes da expiração, invalide seu caminho no CloudFront ou publique um nome de arquivo versionado, um novo nome para uma nova revisão. A invalidação remove cópias de borda; nomes versionados também evitam selecionar cópias antigas de navegador ou proxy. Mantenha revisões nomeadas anteriores para que as referências da aplicação possam reverter para elas.
6. Para registros de solicitação em questão de segundos, use logs em tempo real entregues ao Kinesis Data Streams. O campo `x-edge-result-type` inclui classificações de cache e erro.

| Instrução da origem | Efeito no CloudFront |
|---|---|
| `max-age` | Validade dentro dos limites de TTL |
| `s-maxage` | Validade no CloudFront distinta do navegador |
| `stale-while-revalidate` | Serve conteúdo expirado enquanto busca cópia nova |
| `stale-if-error` | Serve conteúdo expirado se origem estiver inacessível ou com erro de 500 a 600 |

### Dicas para a prova


- Se a questão mencionar armazenar em cache um objeto S3 maior que 50 GB, pense em solicitações de intervalo (range requests), porque o CloudFront pode armazenar partes menores em cache.
- Se a questão mencionar melhorar os acertos de cache do CloudFront para conteúdo que muda com pouca frequência, pense em uma duração prática de cache maior, porque objetos em cache podem atender a mais solicitações.
- Se a questão mencionar que usuários veem ativos antigos após uma invalidação, pense em nomes de arquivo versionados, porque caches de navegador e proxy ficam fora dessa invalidação.
- Se a questão mencionar servir conteúdo durante falha da origem, pense em `stale-if-error`, porque uma cópia expirada em cache pode atender à solicitação dentro dos seus limites.
- Se a questão mencionar durações de validade diferentes para navegador e CloudFront, pense em `max-age` mais `s-maxage`, porque a origem pode defini-los separadamente.
- Se a questão mencionar inspecionar logs de solicitação do CloudFront em segundos, pense em logs em tempo real, porque eles entregam registros ao Kinesis Data Streams dentro desse tempo.

### Para lembrar

- O CloudFront armazena em cache corpos de resposta de até 50 GB; objetos maiores podem ser armazenados em cache em intervalos de no máximo 50 GB.
- Sem uma política de cache, o TTL padrão inicial é de 24 horas; ele é configurável.
- TTLs mínimo, padrão e máximo todos definidos como 0 desativam o cache.
- Caminhos de invalidação oferecem suporte a `*`. Nomes versionados evitam cobranças de invalidação.
- Os valores de `x-edge-result-type` do CloudFront incluem `Hit`, `Miss`, `RefreshHit`, `Error`, `Redirect`, `LimitExceeded`, `CapacityExceeded` e `LambdaExecutionError`.

> **Pegadinha:** Um TTL mínimo acima de 0 substitui `private`, `no-cache` e `no-store` da origem por esse mínimo. Defina o TTL mínimo como 0 para respeitar essas diretivas.
