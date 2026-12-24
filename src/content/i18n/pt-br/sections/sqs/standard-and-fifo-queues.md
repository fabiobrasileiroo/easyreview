---
source: 6a2372c1fe46
title: Filas Standard e FIFO
facts:
  queue-tag-case: As chaves de tag de filas SQS diferenciam maiúsculas de minúsculas.
  fifo-receive-attempt: ReceiveRequestAttemptId identifica uma nova tentativa de chamada ReceiveMessage em fila FIFO para deduplicação.
  queue-buffer: Filas SQS Standard desacoplam produtores de requisições de consumidores que executam trabalho em segundo plano.
  standard-delivery: As filas Standard são o tipo padrão e oferecem entrega pelo menos uma vez, ordenação por melhor esforço e chamadas de API por segundo quase ilimitadas.
  fifo-order: A ordenação FIFO aplica-se dentro de um MessageGroupId; grupos diferentes podem ser processados em paralelo sem garantia de ordenação compartilhada.
  fifo-group-required: Toda mensagem FIFO precisa de um MessageGroupId; usar um único grupo para todas as mensagens cria uma única sequência ordenada.
  fifo-name: O nome de uma fila FIFO deve terminar com .fifo.
  queue-type: O tipo da fila não pode ser alterado após a criação; alternar entre Standard e FIFO exige uma nova fila.
  fifo-dedup-window: O modo FIFO suprime envios duplicados que usam o mesmo ID de deduplicação em um intervalo de cinco minutos.
  fifo-receive-block: Um recebimento FIFO pode conter várias mensagens de um grupo; recebimentos posteriores não podem pegar mais mensagens desse grupo até que as mensagens recebidas sejam excluídas ou fiquem visíveis novamente.
  consumer-redelivery: Uma mensagem SQS não processada e excluída antes do tempo limite de visibilidade pode ficar disponível para outra tentativa, portanto efeitos de negócio duplicados devem ser evitados.
  fifo-base-tps: Partições FIFO sem alta taxa de transferência permitem 300 transações por segundo por ação de API; o envio em lote suporta até 3.000 mensagens por segundo por ação.
  fifo-high-settings: O modo FIFO de alta taxa de transferência requer DeduplicationScope=messageGroup e FifoThroughputLimit=perMessageGroupId.
  fifo-high-region: As cotas de requisição do FIFO de alta taxa de transferência variam por Região; aumentar a quantidade de grupos de mensagens distintos ajuda a distribuir o trabalho entre partições.
  temporary-queues: O SQS Temporary Queue Client mapeia várias filas temporárias gerenciadas pela aplicação para uma única fila SQS, reduzindo chamadas de API e custos em padrões de requisição e resposta.
  sse-options: O SQS criptografa mensagens em repouso com chaves gerenciadas pelo SQS (SSE-SQS), padrão para novas filas, ou com chaves gerenciadas no AWS KMS (SSE-KMS).
  fifo-content-hash: A deduplicação FIFO baseada em conteúdo usa um hash SHA-256 do corpo da mensagem, excluindo os atributos da mensagem.
  fifo-dedup-choice: Um produtor FIFO deve fornecer um MessageDeduplicationId, a menos que a deduplicação baseada em conteúdo esteja habilitada.
  message-timer: Um temporizador DelaySeconds por mensagem em fila Standard substitui o atraso da fila; filas FIFO não suportam temporizadores em mensagens individuais.
  delay-values: Um atraso da fila oculta mensagens recém-enviadas antes do primeiro recebimento, tem padrão zero e pode chegar a quinze minutos.
  https-transport: Use HTTPS com TLS para o tráfego de API do Amazon SQS; uma política de fila pode impor transporte criptografado com a condição aws:SecureTransport.
  private-queue-access: O Amazon SQS oferece suporte ao acesso via endpoints da VPC; políticas de fila podem restringir o acesso a VPCs ou endpoints da VPC específicos.
  sse-scope: A criptografia do lado do servidor do SQS protege apenas o corpo da mensagem, não o nome e os atributos da fila nem o ID, timestamp e atributos da mensagem.
cards:
  sqs-033:
    q: Qual parâmetro do SQS FIFO permite que um consumidor tente novamente uma chamada ReceiveMessage após um erro de rede?
    a: ReceiveRequestAttemptId. Ele identifica a tentativa de recebimento, em vez de deduplicar envios.
  sqs-034:
    q: O SQS trata chaves de tag de fila com capitalização diferente como a mesma chave?
    a: Não. As chaves de tag de fila diferenciam maiúsculas de minúsculas.
  sqs-001:
    q: Como as filas SQS Standard e FIFO diferem em entrega, ordenação e taxa de transferência base?
    a: A Standard oferece entrega pelo menos uma vez, ordenação por melhor esforço e chamadas de API quase ilimitadas. A FIFO ordena dentro de cada MessageGroupId e deduplica envios por cinco minutos. Partições FIFO sem alta taxa de transferência permitem 300 transações por segundo por ação; lotes elevam isso para 3.000 mensagens por segundo.
  sqs-002:
    q: A deduplicação de envio do SQS FIFO protege os efeitos colaterais do consumidor contra repetição?
    a: Não. A deduplicação suprime envios duplicados em cinco minutos. Uma mensagem recebida pode ser processada novamente se não for excluída antes do tempo limite de visibilidade, portanto os consumidores ainda precisam de operações de negócio idempotentes.
  sqs-006:
    q: Uma carga de trabalho SQS precisa de ordem por cliente, mas processamento paralelo entre clientes. Como ela deve usar grupos de mensagens FIFO?
    a: Use um MessageGroupId por cliente. O FIFO preserva a ordem dentro de cada grupo enquanto grupos diferentes podem ser processados em paralelo.
  sqs-008:
    q: Uma fila SQS Standard precisa fornecer ordenação estrita para mensagens relacionadas. A equipe pode habilitar FIFO na fila existente?
    a: Não. Crie uma fila FIFO, cujo nome termina em .fifo, e envie as mensagens relacionadas com o mesmo MessageGroupId. O tipo da fila não pode ser alterado após a criação.
  sqs-009:
    q: Uma carga de trabalho Amazon SQS FIFO precisa de maior taxa de transferência mantendo mensagens relacionadas em ordem. Como ela deve organizar o trabalho independente?
    a: Use grupos de mensagens distintos para trabalho independente. A ordenação é preservada dentro de cada grupo, e vários grupos ajudam a distribuir o trabalho entre partições.
  sqs-027:
    q: Uma aplicação precisa separar requisições recebidas do processamento em segundo plano para que seus workers processem o trabalho enfileirado. Qual tipo de fila Amazon SQS se encaixa se mensagens duplicadas ou fora de ordem ocasionais forem aceitáveis?
    a: Use uma fila SQS Standard. Ela desacopla produtores de consumidores e oferece entrega pelo menos uma vez com ordenação por melhor esforço.
  sqs-028:
    q: Uma única fila Amazon SQS Standard pode processar algumas mensagens antes de outras por prioridade?
    a: |-
      Não. Ela possui apenas ordenação por melhor esforço, portanto não consegue classificar mensagens.
      Use uma fila para cada prioridade e deixe os consumidores lerem primeiro a fila mais importante.
  sqs-029:
    q: Uma fila deve usar chaves de criptografia cujo uso a equipe de segurança possa auditar e restringir. SSE-SQS ou SSE-KMS?
    a: SSE-KMS, que usa chaves no AWS KMS controladas pela equipe por meio de políticas de chave. As chaves SSE-SQS são gerenciadas pelo próprio SQS.
  sqs-007:
    q: Um produtor SQS reenvia mensagens com corpos idênticos mas atributos diferentes sob deduplicação FIFO baseada em conteúdo. Os atributos fazem parte do hash de deduplicação?
    a: Não. O hash SHA-256 usa apenas o corpo da mensagem. Use um MessageDeduplicationId explícito quando a identidade pretendida precisar distinguir essas mensagens.
  sqs-012:
    q: Um produtor SQS FIFO precisa de um atraso inicial diferente para cada mensagem. Ele pode usar temporizadores DelaySeconds por mensagem?
    a: Não. O FIFO não suporta temporizadores individuais por mensagem. Ele pode usar um atraso em nível de fila de até quinze minutos.
  sqs-038:
    q: Uma aplicação usa SSE-KMS em uma fila Amazon SQS. Como ela também deve proteger as mensagens ao fazer requisições de API?
    a: Use HTTPS com TLS. Imponha o transporte criptografado na política da fila com `aws:SecureTransport`; o SSE-KMS protege as mensagens armazenadas.
  sqs-039:
    q: Uma aplicação deve acessar o Amazon SQS de forma privada e limitar o acesso à fila ao seu endpoint da VPC. O que ela deve configurar?
    a: Um endpoint da VPC para o SQS e uma política de fila restringindo o acesso a esse endpoint.
  sqs-046:
    q: Uma fila Amazon SQS usa SSE-KMS, e um produtor coloca um número de cliente em um atributo da mensagem. Esse número é criptografado pela fila?
    a: Não. A criptografia do lado do servidor cobre apenas o **corpo da mensagem**. Coloque valores sensíveis no corpo.
diagrams:
  sqs-fifo-independent-groups:
    title: A ordenação FIFO é local a um grupo de mensagens
    nodes:
      a:
        label: Grupo FIFO A
      b:
        label: Grupo FIFO B
      wa:
        label: Consumidor A
      wb:
        label: Consumidor B
    edges:
      a>wa: grupo A ordenado
      b>wb: grupo B ordenado
    steps:
      - O Consumidor A processa os registros recebidos do grupo A em ordem.
      - O Consumidor B pode processar o grupo B de forma independente; não há ordem compartilhada entre esses grupos.
---
As filas SQS atuam como buffer de trabalho entre produtores, que enviam mensagens, e consumidores, que as recebem e processam. Filas Standard atendem trabalhos que toleram entrega duplicada e reordenação ocasional. Filas FIFO (first-in, first-out) preservam a ordem dentro de cada grupo de mensagens.

### Como funciona

1. Escolha o tipo de fila ao criá-la. Standard é o padrão. Alterar o tipo depois exige uma nova fila; o nome de uma fila FIFO deve terminar em `.fifo`.
2. Para FIFO, atribua `MessageGroupId`, o identificador de uma sequência ordenada, a toda mensagem. Grupos diferentes podem ser executados em paralelo. Um único grupo para todas as mensagens cria uma única sequência.
3. O modo FIFO suprime envios repetidos com o mesmo ID de deduplicação em cinco minutos. Isso não torna a operação de negócio do consumidor idempotente, ou seja, segura para repetir sem efeitos extras. Uma mensagem recebida pode ficar disponível novamente se não for excluída antes do tempo limite de visibilidade.
4. Um recebimento FIFO pode retornar várias mensagens de um grupo. Recebimentos posteriores não podem pegar mais mensagens desse grupo até que as mensagens recebidas sejam excluídas ou fiquem visíveis novamente. Grupos diferentes podem avançar de forma independente.
5. Para maior taxa de transferência FIFO, defina `DeduplicationScope=messageGroup` e `FifoThroughputLimit=perMessageGroupId`. Use grupos distintos para trabalho independente para que o SQS possa distribuí-lo entre partições, as alocações de armazenamento que guardam mensagens da fila. Cotas regionais ainda se aplicam.

Proteja mensagens armazenadas com SSE-SQS ou SSE-KMS e o tráfego de API com HTTPS (TLS). A condição de política de fila `aws:SecureTransport` pode impor transporte criptografado. Para acesso privado, use um endpoint da VPC e restrinja a política da fila à VPC ou ao endpoint necessário.

| Propriedade | Standard | FIFO |
|---|---|---|
| Ordenação | Melhor esforço | Dentro de cada grupo |
| Tratamento de duplicatas | Entrega pelo menos uma vez | Envios duplicados suprimidos em até cinco minutos |
| Taxa de transferência | Chamadas de API quase ilimitadas | Cotas por partição e Região |
| Trabalho paralelo | Consumidores processam trabalho livre | Grupos diferentes avançam independentes |

### Dicas para a prova

- Se a questão mencionar tentar novamente um recebimento FIFO incerto, pense em ReceiveRequestAttemptId, porque ele identifica a tentativa de recebimento.
- Se a questão mencionar comparar chaves de tag de fila SQS, pense em correspondência sensível a maiúsculas e minúsculas, porque a capitalização importa.
- Se a questão mencionar ordem por cliente com clientes em paralelo, pense em FIFO com um grupo por cliente, porque a ordenação é por grupo.
- Se a questão mencionar taxa de transferência máxima de fila e duplicatas forem aceitáveis, pense em Standard, porque ordenação estrita é desnecessária para esse requisito.
- Se a questão mencionar que a taxa de transferência FIFO precisa crescer, pense em grupos independentes e modo de alta taxa de transferência, porque um único grupo ordenado limita o trabalho paralelo.
- Se a questão mencionar que mensagens FIFO com corpos idênticos mas atributos diferentes são descartadas como duplicadas, pense em um `MessageDeduplicationId` explícito, porque a deduplicação baseada em conteúdo faz hash apenas do corpo.
- Se a questão mencionar dados sensíveis em uma mensagem SQS, pense no corpo da mensagem, porque a criptografia do lado do servidor não cobre atributos da mensagem.

### Para lembrar

- A criptografia em repouso e o transporte HTTPS protegem partes diferentes do caminho da mensagem. Endpoints da VPC fornecem acesso privado à fila.
- Nome da fila FIFO: sufixo `.fifo`. Todo envio FIFO precisa de `MessageGroupId`.
- Intervalo de deduplicação de envio: 5 minutos.
- FIFO sem alta taxa de transferência: 300 transações por segundo por ação por partição; lotes elevam isso para 3.000 mensagens por segundo.
- Cotas de alta taxa de transferência variam por Região. Transações por segundo contam requisições de API; o envio em lote aumenta as mensagens por requisição.
- Filas FIFO não têm temporizadores por mensagem; apenas um atraso em nível de fila de até 15 minutos.
- A criptografia do lado do servidor cobre o corpo da mensagem, não os atributos.

> **Pegadinha:** A supressão de envios duplicados do FIFO não faz com que um pagamento externo ou atualização de banco de dados ocorra apenas uma vez. Um consumidor pode falhar após seu efeito colateral e receber a mensagem novamente.
