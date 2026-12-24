---
source: 98f686af837f
title: Time to Live
facts:
  ttl: O TTL remove itens expirados automaticamente, geralmente em alguns dias, em vez de em um prazo exato.
  timestamp: O TTL usa um atributo configurado do tipo Number contendo segundos da época Unix (Unix epoch); atributos que não são numéricos são ignorados.
  visible: Itens expirados aguardando exclusão permanecem legíveis e atualizáveis; filtros de Query e Scan podem excluí-los.
  cost: A exclusão inicial do TTL não consome capacidade de gravação localmente; exclusões replicadas em tabelas globais MREC atuais consomem unidades de gravação replicadas nas Regiões de réplica.
  deletion: Exclusões por TTL removem entradas de índice e aparecem no Streams como exclusões de serviço.
  filter: Filtros de Scan não reduzem o consumo de capacidade de leitura porque são executados após a leitura.
  mrsc: Tabelas globais MRSC não oferecem suporte ao TTL.
cards:
  dynamodb-003:
    q: O que o TTL do DynamoDB garante sobre itens expirados e o momento da exclusão?
    a: Limpeza automática, geralmente em alguns dias. Ele não promete exclusão no momento exato da expiração; itens pendentes permanecem legíveis, portanto exclua-os dos resultados quando necessário.
  dynamodb-021:
    q: Uma tabela do DynamoDB armazena registros temporários de sessão. Qual recurso pode remover os registros após o período de retenção?
    a: Use Time to Live (TTL). Itens expirados geralmente são excluídos em alguns dias, não em um prazo exato.
  dynamodb-022:
    q: Uma aplicação precisa ocultar registros expirados do DynamoDB imediatamente, mas a exclusão por TTL ainda não ocorreu. O que ela deve fazer?
    a: Filtrar itens expirados dos resultados de Query ou Scan. Itens expirados permanecem legíveis até que o TTL os exclua.
  dynamodb-023:
    q: Uma aplicação precisa ocultar registros expirados do DynamoDB imediatamente. Ela pode depender apenas da exclusão por TTL?
    a: Não. Aplique a expiração nos resultados da aplicação, incluindo filtros de Query ou Scan. O TTL é uma limpeza em segundo plano; filtros de Scan não economizam capacidade de leitura.
---
O Time to Live (TTL) é uma limpeza em segundo plano para itens do DynamoDB com timestamps de expiração. O timestamp torna um item elegível para exclusão; ele não agenda um horário exato de exclusão.

### Como funciona

1. Habilite o TTL e escolha o atributo da tabela que armazena a expiração.
2. Armazene esse atributo como um Number em segundos da época Unix (Unix epoch), os segundos desde a origem do tempo Unix. Atributos de TTL não numéricos são ignorados.
3. Após a expiração, o item pode permanecer legível e atualizável até a exclusão em segundo plano.
4. Oculte itens expirados nos resultados da aplicação quando a expiração precisar ter efeito imediato. Filtros de Query e Scan podem excluí-los, mas filtros de Scan não reduzem o custo de leitura.
5. A exclusão remove entradas de índice e aparece no Streams como uma exclusão de serviço. Tabelas globais MREC atuais replicam essa exclusão.

### Dicas para a prova

- Se a questão mencionar limpar registros obsoletos sem exclusões pela aplicação, pense em TTL, porque o DynamoDB executa a exclusão em segundo plano.
- Se a questão mencionar ocultar registros exatamente quando expiram, pense em verificações de expiração na aplicação, porque o TTL não tem prazo exato de exclusão.
- Se a questão mencionar que a expiração é ignorada, pense em Number e segundos epoch, porque strings e timestamps em milissegundos não são a representação exigida.

### Para lembrar

- A limpeza geralmente ocorre em alguns dias.
- A exclusão inicial do TTL não consome capacidade de gravação local; exclusões replicadas consomem unidades de gravação replicadas.
- Itens expirados ainda podem aparecer em leituras até serem excluídos.
- Tabelas globais MRSC não oferecem suporte ao TTL.

> **Pegadinha:** O TTL não é um temporizador exato para bloqueios (locks) ou prazos rígidos. A aplicação deve impor a expiração enquanto a exclusão está pendente.
