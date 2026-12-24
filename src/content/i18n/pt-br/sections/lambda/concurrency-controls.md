---
source: b740d1ed00a2
title: Controles de simultaneidade
facts:
  concurrency-definition: A simultaneidade contabiliza solicitações do Lambda em andamento; a simultaneidade média é a taxa média de solicitações multiplicada pela duração média em segundos.
  reserved-cap: A simultaneidade reservada dedica capacidade a uma função e limita suas execuções simultâneas.
  reserved-charge: Configurar a simultaneidade reservada não gera cobrança adicional.
  provisioned-init: A simultaneidade provisionada prepara ambientes de execução antes da invocação para reduzir a latência de inicialização e gera cobranças adicionais.
  provisioned-version: A simultaneidade provisionada se aplica a uma versão publicada ou alias, não ao $LATEST; os chamadores devem direcionar as chamadas para essa versão ou alias.
  provisioned-scaling: O Application Auto Scaling oferece suporte a agendamentos e rastreamento de destino baseado em utilização para simultaneidade provisionada.
  concurrency-default: A cota regional padrão de execuções simultâneas é de 1.000 e pode ser aumentada; contas novas podem começar com cotas reduzidas.
  unreserved-floor: O Lambda mantém 100 unidades de simultaneidade disponíveis para funções sem simultaneidade reservada.
  sync-rps: Para invocação síncrona, um ambiente de execução atende até dez solicitações por segundo, tornando o limite da taxa de solicitações da função dez vezes maior que seu limite de simultaneidade.
  reserved-zero: Uma simultaneidade reservada igual a zero impede que uma função processe novos eventos.
  async-zero: Novos eventos assíncronos vão para uma DLQ configurada da função ou destino em caso de falha sem novas tentativas quando a simultaneidade reservada é zero.
  cold-start: A simultaneidade provisionada pré-inicializa ambientes; a simultaneidade reservada apenas reserva capacidade e não executa essa inicialização.
  spillover: Solicitações acima da capacidade provisionada podem usar capacidade sob demanda quando ainda houver simultaneidade disponível e podem sofrer inicializações a frio.
  concurrent-executions-alarm: O Lambda envia métricas como ConcurrentExecutions, o número de instâncias da função processando eventos, para o CloudWatch a cada minuto, onde alarmes podem responder a alterações na utilização.
  throttle-backoff: O modo padrão de novas tentativas do AWS SDK usa backoff exponencial com jitter para erros de throttling.
  recursive-calls: A invocação recursiva do Lambda pode gerar volume de invocações indesejado e aumento de custos.
  environment-single-invocation: Para Lambda Event Functions, cada ambiente de execução processa uma invocação por vez; solicitações simultâneas usam ambientes separados.
  claimed-concurrency: "A métrica ClaimedAccountConcurrency do Lambda representa a simultaneidade indisponível para invocações sob demanda: execuções não reservadas mais a simultaneidade reservada e provisionada alocada."
cards:
  lambda-010:
    q: Qual é a diferença entre simultaneidade reservada e simultaneidade provisionada no Lambda?
    a: A simultaneidade reservada dedica capacidade e limita uma função sem custo extra. A simultaneidade provisionada prepara ambientes para uma versão publicada ou alias e tem custo adicional. A capacidade reservada sozinha não pré-inicializa ambientes.
  lambda-011:
    q: Uma automação do Lambda sobrecarrega um banco de dados. Como a equipe pode interromper novas execuções e o que acontece com novos eventos assíncronos?
    a: Defina a simultaneidade reservada como 0. A função para de processar novos eventos; novos eventos assíncronos vão para a DLQ configurada ou destino em caso de falha sem novas tentativas.
  lambda-012:
    q: Quais são a cota padrão de simultaneidade do Lambda e o requisito de capacidade não reservada?
    a: O padrão é de 1.000 execuções simultâneas por Região, com 100 unidades mantidas para funções sem simultaneidade reservada. Contas novas podem começar com menos; aumentos de cota são possíveis.
  lambda-027:
    q: Uma API do Lambda apresenta picos de latência após períodos de inatividade. A equipe já reservou simultaneidade. O que ela deve configurar?
    a: Simultaneidade provisionada na versão publicada ou alias que os clientes invocam. A simultaneidade reservada não pré-inicializa ambientes.
  lambda-028:
    q: Uma API do Lambda tem um pico diário previsível de tráfego. Como sua capacidade preparada pode acompanhar esse cronograma?
    a: Use o escalonamento agendado do Application Auto Scaling para simultaneidade provisionada. Use o rastreamento de destino quando a capacidade precisar acompanhar a utilização.
  lambda-029:
    q: Uma função do Lambda excede sua simultaneidade provisionada, mas possui capacidade de simultaneidade não utilizada. Todas as solicitações adicionais sofrem throttling necessariamente?
    a: Não. Elas podem usar ambientes de execução sob demanda e podem sofrer inicializações a frio. A simultaneidade provisionada sozinha não é o limite de simultaneidade da função.
  lambda-078:
    q: Uma função do AWS Lambda pode escalar horizontalmente rápido e sobrecarregar um banco de dados downstream. Como a equipe pode ser alertada antes que a simultaneidade fique alta demais?
    a: |-
      Crie um alarme do Amazon CloudWatch na métrica `ConcurrentExecutions` (ou `Invocations`) do Lambda com o limite esperado.
      O Lambda publica essas métricas no CloudWatch a cada minuto.
  lambda-134:
    q: Como um chamador síncrono do AWS Lambda pode lidar com throttling transitório?
    a: Tente novamente com backoff exponencial e jitter para distribuir as solicitações ao longo do tempo.
  lambda-135:
    q: Qual risco decorre de uma função do Lambda que aciona a si mesma?
    a: Isso pode gerar volume de invocações indesejado e aumento de custos.
  lambda-161:
    q: Uma AWS Lambda Event Function recebe outra solicitação enquanto seu ambiente de execução ainda está executando um handler. Esse ambiente pode processar ambas as invocações ao mesmo tempo?
    a: Não. Cada ambiente de execução processa uma invocação por vez. O Lambda usa um ambiente separado para uma solicitação simultânea.
  lambda-237:
    q: Funções do AWS Lambda sem simultaneidade reservada sofrem throttling enquanto `ConcurrentExecutions` está muito abaixo da cota da conta. Qual métrica explica isso?
    a: "`ClaimedAccountConcurrency`. Ela também contabiliza a simultaneidade reservada e provisionada alocada, mesmo quando essa capacidade está ociosa."
---
A simultaneidade do Lambda é o número de solicitações que uma função processa ao mesmo tempo. A simultaneidade reservada protege e limita a capacidade; a simultaneidade provisionada prepara ambientes de execução para que as solicitações evitem atrasos de inicialização chamados inicializações a frio.

### Como funciona

1. Cada ambiente de execução de Lambda Event Function processa uma invocação por vez. Solicitações simultâneas usam ambientes separados. Estime a simultaneidade média como solicitações por segundo multiplicadas pela duração média em segundos. Verifique a cota regional, pois as funções compartilham essa capacidade da conta.
2. Reserve simultaneidade para uma função que precisa de capacidade dedicada ou de um teto para proteger um banco de dados. Outras funções não podem pegar essa reserva emprestada, mesmo quando ela não está sendo usada.
3. Para obter latência de resposta previsível, aloque simultaneidade provisionada a uma versão publicada ou alias. Envie solicitações para essa versão ou alias para usar os ambientes preparados.
4. Escale a simultaneidade provisionada com o Application Auto Scaling usando agendamentos ou uma utilização de destino. Solicitações além da capacidade preparada podem usar ambientes sob demanda quando ainda houver capacidade, portanto ainda podem ter inicializações a frio.
5. Para interromper novos processamentos durante uma automação descontrolada, defina a simultaneidade reservada como 0. Novos eventos assíncronos vão para uma DLQ configurada ou destino em caso de falha sem novas tentativas.

### Dicas para a prova
- Se a questão mencionar que chamadas do Lambda recebem throttling temporário, pense em novas tentativas com backoff exponencial e jitter, pois distribuir as novas tentativas ajuda a reduzir o throttling repetido.
- Se a questão mencionar que uma função do Lambda aciona a si mesma repetidamente, pense em um loop de invocação recursiva, pois o volume de invocações e o custo podem crescer.
- Se a questão mencionar proteger um banco de dados contra excesso de chamadas simultâneas do Lambda, pense em simultaneidade reservada, pois ela limita as execuções.
- Se a questão mencionar eliminar atraso de inicialização para uma API interativa, pense em simultaneidade provisionada, pois ela prepara ambientes antes da invocação.
- Se a questão mencionar que a capacidade preparada deve seguir o horário comercial, pense em escalonamento agendado, pois o Application Auto Scaling pode alterar a simultaneidade provisionada em um cronograma.

### Para lembrar

- Cota regional de execuções simultâneas: 1.000 por padrão, ajustável. Contas novas podem começar com menos.
- Mantenha 100 unidades disponíveis para funções sem simultaneidade reservada.
- A simultaneidade reservada não tem custo extra. A simultaneidade provisionada tem custo adicional e não pode usar `$LATEST` como destino.
- A taxa de solicitações síncronas tem um teto separado de 10 vezes o limite de simultaneidade. Não aplique esse teto síncrono à invocação assíncrona.
- Cada ambiente de execução de Event Function processa uma invocação por vez.
- Simultaneidade é trabalho simultâneo; taxa de solicitações é trabalho que chega por segundo.
- `ConcurrentExecutions` no CloudWatch mostra quantas instâncias da função estão processando eventos; crie um alarme sobre ela para detectar escalonamento descontrolado.
- `ClaimedAccountConcurrency` contabiliza a simultaneidade reservada e provisionada alocada, não apenas solicitações em execução.

> **Pegadinha:** Reservar simultaneidade não prepara ambientes de runtime. Isso por si só não elimina inicializações a frio.
