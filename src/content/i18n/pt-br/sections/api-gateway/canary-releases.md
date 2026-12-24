---
source: 7f45b4824d54
title: Lançamentos canário
facts:
  split: Um lançamento canário envia aleatoriamente uma parcela configurada das requisições para uma implantação de teste, enquanto a implantação base atende ao restante no mesmo estágio.
  settings: O canarySettings do estágio inclui deploymentId, percentTraffic, stageVariableOverrides e useStageCache.
  range: A porcentagem de tráfego do canário pode ir de 0.0 a 100.0, inclusive.
  override: As variáveis de estágio do canário podem substituir as variáveis do estágio base.
  logs: As requisições do canário têm logs e métricas separados quando o registro em log está habilitado.
  log-suffix: O nome do grupo de logs de execução do canário termina em /Canary.
  cache: useStageCache habilita o armazenamento em cache do canário somente se o cache do estágio estiver habilitado.
  cache-versions: Implantações base e canário diferentes armazenam respostas em cache separadamente.
  cache-same: A mesma implantação base e canário usa uma chave de cache compartilhada para requisições equivalentes.
  promote: A promoção copia o ID da implantação canário para o estágio base.
  promote-variables: A promoção copia as variáveis de estágio do canário para o estágio base.
  promote-traffic: A promoção define o tráfego do canário como 0.0%.
  disable: A promoção não desabilita a configuração de canário do estágio.
  remove: Remova as configurações de canário do estágio para desabilitá-lo.
cards:
  api-gateway-002:
    q: Como um lançamento canário de API REST do API Gateway roteia as requisições?
    a: O canarySettings do estágio seleciona uma implantação canário e um percentTraffic de 0.0 a 100.0. As requisições são divididas aleatoriamente entre o canário e a base no mesmo estágio.
  api-gateway-008:
    q: Uma equipe quer que uma nova versão de API REST do API Gateway use configurações de backend diferentes para uma pequena parcela do tráfego. Qual recurso se encaixa?
    a: Use um lançamento canário com stageVariableOverrides e um percentTraffic pequeno. O estágio base mantém suas configurações para as requisições restantes.
  api-gateway-009:
    q: Um canário de API REST do API Gateway passou nos testes. O que a promoção altera e ela desabilita o canário?
    a: A promoção copia o ID da implantação e as variáveis de estágio para o estágio base e define o tráfego do canário como 0.0%. Remova as configurações do canário separadamente para desabilitá-lo.
  api-gateway-011:
    q: Ao testar uma nova implantação de API REST do API Gateway com um lançamento canário, como uma equipe pode monitorar o canário separadamente da implantação base?
    a: Habilite o registro em log no estágio para obter logs e métricas separados para as requisições do canário, permitindo avaliá-lo antes de promovê-lo.
diagrams:
  api-canary-split:
    title: Divisão aleatória de requisições em um estágio de API REST
    nodes:
      client:
        label: Clientes
      stage:
        label: Estágio REST
      base:
        label: Implantação base
      canary:
        label: Implantação canário
    edges:
      client>stage: requisição
      stage>base: tráfego restante
      stage>canary: percentTraffic
    steps:
      - Os clientes invocam o mesmo estágio.
      - A seleção aleatória deixa as requisições restantes na implantação base.
      - A porcentagem configurada vai para a implantação canário, com suas substituições de variáveis.
---
Um lançamento canário testa uma nova implantação de API REST com uma parcela de requisições reais em um estágio existente. O API Gateway seleciona as requisições aleatoriamente, enquanto a implantação base trata o tráfego restante.

### Como funciona

1. Adicione `canarySettings` ao estágio, incluindo o `deploymentId` do canário e `percentTraffic`.
2. Use `stageVariableOverrides` quando a implantação de teste precisar de configurações de backend diferentes.
3. Inspecione os logs e as métricas do canário. Com o registro em log habilitado, o grupo de logs de execução do canário termina em `/Canary`.
4. Promova o lançamento copiando seu ID de implantação e suas variáveis de estágio para o estágio base e definindo o tráfego do canário como 0.0%.
5. Remova as configurações de canário para desabilitar a configuração canário.

### Dicas para a prova

- Se a questão mencionar expor uma nova implantação de API REST a uma pequena parcela aleatória de requisições, pense em um canário de estágio, pois as versões base e de teste podem compartilhar um estágio.
- Se a questão mencionar que a promoção teve êxito, mas o estágio ainda tem uma configuração de canário, pense em remover as configurações de canário, pois a promoção por si só não o desabilita.
- Se a questão mencionar que o canário precisa de um valor de backend diferente, pense em `stageVariableOverrides`, pois esses valores substituem as variáveis do estágio base.

### Para lembrar

- `percentTraffic` aceita de 0.0 a 100.0, inclusive.
- O cache do canário exige tanto `useStageCache` quanto um cache de estágio habilitado.
- Implantações diferentes armazenam em cache separadamente; requisições equivalentes para a mesma implantação compartilham uma chave de cache.

> **Pegadinha:** Definir o tráfego do canário como 100% envia todas as requisições para ele, mas não executa as etapas documentadas de promoção. A promoção também atualiza a implantação e as variáveis do estágio.
