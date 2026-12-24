---
source: 5cdd317def3b
title: Invocação e novas tentativas
facts:
  sync-call: Uma invocação síncrona aguarda o resultado da função.
  sync-errors: O Lambda não repete automaticamente erros do código da função em invocações síncronas diretas; o chamador decide se deve tentar novamente.
  async-queue: O Lambda gerencia uma fila interna de eventos para invocações assíncronas.
  async-function-retries: Por padrão, o Lambda tenta executar novamente um erro de função assíncrona duas vezes, aguardando um minuto antes da segunda tentativa e dois minutos antes da terceira.
  async-config: MaximumRetryAttempts controla as novas tentativas de erro de função assíncrona e aceita valores de 0 a 2.
  async-duplicates: A invocação assíncrona pode entregar eventos duplicados mesmo quando a função é executada com sucesso.
  mapping-retries: Em mapeamentos de origem de eventos do SQS, o tempo limite de visibilidade da fila de origem e a política de redirecionamento controlam as novas tentativas e o tratamento de mensagens com falha.
  timeout-default: O tempo limite padrão da função do Lambda é de três segundos.
  timeout-standard: O tempo limite normal da função do Lambda pode ser definido de 1 a 1.800 segundos, em incrementos de um segundo.
  timeout-change: Em novembro de 2026, a documentação do Lambda aumentou o tempo limite máximo da função de 900 segundos (15 minutos) para 1.800 segundos (30 minutos).
  timeout-managed: As Lambda Managed Instances permitem até 5.400 segundos para invocações assíncronas e mapeamentos de origem de eventos, exceto Amazon MQ e Amazon DocumentDB.
  durable-quota-change: Em novembro de 2026, a cota padrão de execuções duráveis em andamento aumentou de um milhão para cinco milhões por conta, exceto no Norte da Virgínia, Oregon e Irlanda, onde a nova cota é o dobro.
  memory-cpu: O Lambda atribui capacidade de CPU proporcionalmente à memória configurada.
  memory-range: A memória do Lambda tem padrão de 128 MB e pode ser configurada entre 128 MB e 10.240 MB, em incrementos de 1 MB.
  memory-vcpu: Com 1.769 MB, uma função do Lambda recebe capacidade de CPU equivalente a uma vCPU.
  tmp-storage: Cada ambiente de execução tem seu próprio armazenamento temporário /tmp, com intervalo configurável de 512 a 10.240 MB e incrementos de 1 MB.
  tmp-encryption: O Lambda criptografa os dados em /tmp em repouso usando uma chave pertencente à AWS.
  alb-json: Um Application Load Balancer invoca um destino do Lambda diretamente com uma representação JSON da solicitação HTTP.
  alb-response: Uma resposta do Lambda para o ALB usa campos JSON que incluem statusCode, isBase64Encoded, headers e body.
  init-order: A inicialização do Lambda executa a inicialização de extensões, a inicialização do runtime e a inicialização da função antes de invocar o handler.
  pricing: As funções do Lambda são cobradas pelo número de solicitações e pela duração da execução do código, em GB-segundos com base na memória escolhida; o nível gratuito inclui um milhão de solicitações e 400.000 GB-segundos por mês.
  function-url: Uma URL de função do Lambda é um endpoint HTTPS dedicado para uma função, com tipo de autenticação AWS_IAM ou NONE (pública, ainda sujeita à política baseada em recursos), e funciona como um endpoint de webhook sem API Gateway.
  function-url-concurrency: A simultaneidade reservada limita invocações simultâneas de URL de função do Lambda; exceder o limite retorna HTTP 429.
  alb-multivalue: Habilitar lambda.multi_value_headers.enabled no grupo de destino do ALB preserva cabeçalhos e parâmetros de consulta repetidos como arrays; as respostas devem então usar multiValueHeaders.
  invoke-types: O Invoke do Lambda usa RequestResponse por padrão para chamadas síncronas; Event solicita invocação assíncrona.
  webhook-signature: Um webhook do Lambda pode autenticar uma solicitação comparando sua assinatura com um HMAC calculado usando um segredo compartilhado.
  synchronous-payload-quota: Uma invocação síncrona do Lambda permite uma solicitação e uma resposta em buffer de até 6 MB cada.
  api-gateway-binary-response: Uma integração de proxy do Lambda em API REST do API Gateway em buffer usa codificação base64 para respostas binárias da função.
  base64-overhead: "A codificação base64 aumenta os dados: n bytes tornam-se ceil(n/3) x 4 caracteres, cerca de um terço a mais."
cards:
  lambda-004:
    q: Quais são o tempo limite padrão e o tempo limite máximo normal de uma função do Lambda?
    a: Três segundos por padrão; normalmente até 1.800 segundos (30 minutos), aumentado de 900 segundos em novembro de 2026. As Lambda Managed Instances têm um limite maior para invocações assíncronas e de mapeamento de origem de eventos qualificadas.
  lambda-005:
    q: Quem repete erros de função do Lambda síncronos e o que acontece após um erro de função assíncrona?
    a: O chamador síncrono decide se deve tentar novamente. Na invocação assíncrona, o Lambda repete erros de função duas vezes por padrão, após esperas de um minuto e depois dois minutos. MaximumRetryAttempts pode ser de 0 a 2.
  lambda-020:
    q: Uma função do Lambda limitada por CPU tem memória suficiente, mas executa muito lentamente. Qual configuração de recurso a equipe deve testar aumentar?
    a: Memória. O Lambda aumenta a capacidade de CPU proporcionalmente à memória; 1.769 MB fornecem o equivalente a uma vCPU.
  lambda-021:
    q: Uma função do Lambda precisa de mais espaço temporário local para um objeto baixado. Qual armazenamento ela pode configurar?
    a: Aumentar o armazenamento efêmero /tmp, de 512 a 10.240 MB. Ele pertence a um ambiente de execução e é criptografado em repouso.
  lambda-055:
    q: Uma aplicação envia eventos para o AWS Lambda de forma assíncrona e não pode aguardar o término do processamento. Como o Lambda recebe o trabalho?
    a: O Lambda coloca os eventos em uma fila interna gerenciada para invocação assíncrona.
  lambda-059:
    q: Uma função do AWS Lambda processa eventos assíncronos. Ela pode receber o mesmo evento mais de uma vez após o processamento bem-sucedido?
    a: Sim. A invocação assíncrona pode entregar eventos duplicados mesmo quando a função é executada com sucesso.
  lambda-067:
    q: Um serviço de terceiros precisa chamar uma função do Lambda por meio de um webhook HTTPS. Qual é a opção mais simples?
    a: "Uma URL de função do Lambda: um endpoint HTTPS dedicado para a função, sem necessidade de configurar o API Gateway."
  lambda-094:
    q: Uma equipe precisa limitar execuções simultâneas do AWS Lambda alcançadas por uma URL de função. Qual controle deve configurar e o que acontece acima do limite?
    a: Definir simultaneidade reservada na função. Solicitações de URL de função acima desse limite de simultaneidade recebem HTTP 429.
  lambda-022:
    q: Um ALB invoca uma função do Lambda, mas parâmetros de consulta repetidos são perdidos. O que a equipe deve habilitar?
    a: Habilitar lambda.multi_value_headers.enabled no grupo de destino. A solicitação usa arrays para valores repetidos, e a função deve usar multiValueHeaders na resposta.
  lambda-144:
    q: Quais valores de InvocationType do Invoke do Lambda selecionam a execução síncrona e a assíncrona?
    a: RequestResponse é síncrono e é o padrão. Event solicita execução assíncrona.
  lambda-146:
    q: Como uma URL de função do Lambda pública pode autenticar um webhook assinado?
    a: Verificar a assinatura da solicitação usando o segredo compartilhado do remetente antes de processar o payload.
diagrams:
  lambda-async-invocation-flow:
    title: A invocação assíncrona separa a aceitação da execução
    nodes:
      caller:
        label: Chamador
      queue:
        label: Fila do Lambda
    steps:
      - O chamador envia um evento para a fila assíncrona gerenciada pelo Lambda.
      - O Lambda invoca o handler e aplica as regras de novas tentativas assíncronas.
  lambda-alb-request-flow:
    title: O ALB converte solicitações HTTP em eventos do Lambda
    nodes:
      client:
        label: Cliente HTTP
      function:
        label: Destino do Lambda
    steps:
      - O cliente envia uma solicitação HTTP para o Application Load Balancer.
      - O ALB invoca o destino do Lambda com uma solicitação JSON; a função retorna uma resposta JSON.
---
O Lambda executa o código da função em resposta a invocações, ou seja, solicitações para executar a função. Um chamador síncrono aguarda o resultado; um chamador assíncrono entrega o trabalho à fila de eventos do Lambda. O caminho de invocação determina quem é responsável pelas novas tentativas.

### Como funciona

1. Para uma solicitação síncrona direta, o Lambda executa o handler, a função que processa o evento, e retorna seu resultado. O chamador decide se deve repetir um erro de função.
2. Para invocação assíncrona, o Lambda enfileira o evento e posteriormente executa a função. Erros de função têm duas novas tentativas por padrão, após esperas de um minuto e depois dois minutos.
3. Defina `MaximumRetryAttempts` para erros de função. Um evento pode chegar duas vezes mesmo após o sucesso, portanto o processamento deve ser idempotente: repetir o mesmo evento não deve gerar efeitos extras.
4. Um mapeamento de origem de eventos, recurso do Lambda que lê uma fila ou stream, segue as regras de novas tentativas específicas da sua origem. Para SQS, configure o tempo limite de visibilidade e a política de redirecionamento da fila de origem, que move mensagens recebidas repetidamente para uma fila de falhas.
5. Defina o tempo limite, a memória e o armazenamento temporário para o trabalho. Mais memória também fornece mais capacidade de CPU. Cada ambiente tem seu próprio diretório temporário `/tmp` criptografado.
6. A simultaneidade reservada limita execuções simultâneas de URL de função; solicitações excedentes recebem HTTP 429.
7. Quando um Application Load Balancer (ALB) invoca uma função, habilite cabeçalhos com vários valores no grupo de destino para manter cabeçalhos e parâmetros de consulta repetidos como arrays; a função deve então responder com `multiValueHeaders`.

| Caminho de invocação | Entrega do resultado | Responsável pelas tentativas |
|---|---|---|
| Síncrono direto | Chamador aguarda resultado | Chamador |
| Assíncrono | Lambda enfileira o evento | Lambda |
| Mapeamento SQS | Lambda lê lote da fila | Config. do mapeamento e fila |

Um Application Load Balancer (ALB) invoca um destino do Lambda diretamente com uma solicitação JSON, em vez de abrir uma conexão de rede com a função. Retorne uma resposta JSON com `statusCode`, `isBase64Encoded`, `headers` e `body`.

### Dicas para a prova

- Se a questão mencionar que uma resposta binária em buffer de proxy é grande demais, pense na sobrecarga do base64 e na cota de payload do Lambda, porque a resposta codificada ocupa mais espaço.
- Se a questão mencionar invocar o Lambda sem aguardar o resultado, pense em InvocationType Event, porque o Lambda enfileira o evento para execução assíncrona.
- Se a questão mencionar que um chamador do Lambda usa o obsoleto InvokeAsync, pense em Invoke com Event, porque essa API oferece suporte a solicitações assíncronas.
- Se a questão mencionar que um webhook público do Lambda deve autenticar o remetente, pense na verificação de assinatura no handler, porque a autenticação NONE não verifica a assinatura do webhook.
- Se a questão mencionar que valores de consulta repetidos desaparecem em um destino do Lambda no ALB, pense na configuração de vários valores, porque o padrão mantém apenas o último valor.
- Se a questão mencionar que a lógica da aplicação no Lambda é difícil de testar unitariamente, pense em separá-la do handler, porque assim a lógica pode ser testada de forma independente.
- Se a questão mencionar que uma chamada síncrona do Lambda falhou, pense na lógica de novas tentativas do chamador, porque o Lambda não repete automaticamente esse erro de função.
- Se a questão mencionar que o processamento do Lambda limitado por CPU está lento, pense em aumentar a memória, porque a capacidade de CPU escala com a memória.
- Se a questão mencionar que uma função invocada pelo ALB perde parâmetros de consulta repetidos, pense nos cabeçalhos com vários valores no grupo de destino, porque essa configuração os passa como arrays.

### Para lembrar

- Solicitações síncronas do Lambda e respostas em buffer: 6 MB cada.
- Limites de simultaneidade de URL de função usam a simultaneidade reservada da função.
- Novas tentativas de erro de função: 2 por padrão, configuráveis de 0 a 2.
- Tempo limite: 3 segundos por padrão, normalmente de 1 a 1.800 segundos (900 até novembro de 2026). As Lambda Managed Instances permitem até 5.400 segundos para invocações assíncronas e de mapeamento de origem de eventos, exceto Amazon MQ e Amazon DocumentDB.
- Memória: 128 MB por padrão, de 128 a 10.240 MB em incrementos de 1 MB. Com 1.769 MB, a capacidade de CPU equivale a uma CPU virtual (vCPU).
- Armazenamento temporário: de 512 a 10.240 MB em incrementos de 1 MB, por ambiente.
- Preços do Lambda: solicitações mais duração (GB-segundos); nível gratuito de 1 milhão de solicitações e 400.000 GB-segundos por mês.

> **Pegadinha:** Desabilitar as novas tentativas de erro de função assíncrona não impede eventos duplicados.
