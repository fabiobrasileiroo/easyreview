---
source: 10cb7e919ae3
title: Notificações de eventos
facts:
  events-purpose: As notificações de eventos do S3 enviam mensagens quando ocorrem eventos configurados no bucket.
  events-targets: As notificações de eventos nativas do S3 podem ter como destino o Lambda, tópicos padrão do SNS ou filas padrão do SQS na Região do bucket.
  events-policy: O S3 precisa de permissão para publicar no SNS ou no SQS, ou para invocar a função do Lambda de destino.
  events-delivery: As notificações do S3 são entregues pelo menos uma vez e podem chegar duplicadas ou fora de ordem.
  events-filter: As notificações nativas podem filtrar nomes de chaves de objetos por prefixo e sufixo; caracteres curinga não são suportados nesses filtros.
  events-overlap: Filtros de prefixo ou sufixo sobrepostos para os mesmos tipos de eventos podem tornar inválida uma configuração de notificação.
  events-fifo: Notificações nativas do S3 não podem ter como destino uma fila SQS FIFO; o EventBridge pode rotear eventos do S3 para uma fila FIFO.
  events-eventbridge: Habilitar o EventBridge em um bucket do S3 envia todos os eventos suportados para o EventBridge, onde regras selecionam eventos e destinos.
  events-loop: Uma função do Lambda que grava no mesmo bucket e prefixo acionador pode se invocar repetidamente; use buckets separados ou prefixos de entrada distintos.
  events-created: s3:ObjectCreated:* inclui criação por PUT, POST, COPY e multipart uploads concluídos.
  events-object-deleted: s3:ObjectRemoved:Delete informa a exclusão de um objeto; s3:ObjectRemoved:DeleteMarkerCreated informa a criação de um marcador de exclusão em um bucket versionado. Nenhum dos eventos significa que o bucket está vazio.
  events-sqs: As filas do SQS armazenam mensagens de notificação até que os consumidores possam processá-las.
  events-idempotent: A AWS recomenda consumidores de eventos idempotentes que rastreiem eventos processados para lidar com notificações duplicadas.
  event-prefix: Um prefixo seleciona o início da chave de um objeto; um sufixo seleciona o final.
  fifo-definition: Filas FIFO preservam a ordem das mensagens dentro de cada grupo de mensagens.
  events-destination-policy: As políticas de destino do SNS e do SQS concedem à entidade principal de serviço do S3 a ação SNS:Publish ou SQS:SendMessage; os exemplos da AWS restringem pelo ARN do bucket de origem e pela conta.
  events-kms: Para um tópico do SNS ou uma fila do SQS criptografados com uma chave do KMS gerenciada pelo cliente, a política da chave deve permitir ao S3 as ações kms:GenerateDataKey e kms:Decrypt.
  events-lifecycle-delete: Notificações ObjectRemoved do S3 não informam exclusões automáticas de ciclo de vida; a expiração de ciclo de vida tem seus próprios tipos de eventos.
  acl-event: O evento s3:ObjectAcl:Put informa uma ACL de objeto nova ou alterada; uma solicitação que mantém a ACL inalterada não gera evento.
  restore-events: Os tipos de eventos ObjectRestore do S3 informam quando uma restauração do S3 Glacier Flexible Retrieval ou Deep Archive é iniciada, concluída e quando a cópia temporária restaurada expira.
  one-destination: Cada configuração de notificação de eventos do S3 especifica um único destino.
  sns-fanout: Um tópico do SNS pode entregar mensagens publicadas para múltiplas filas do SQS inscritas.
  delete-event-version: O evento ObjectRemoved:Delete do S3 informa a exclusão permanente de uma versão, enquanto ObjectRemoved:DeleteMarkerCreated informa a criação de um marcador de exclusão.
  delivery-latency: As notificações de eventos do S3 geralmente chegam em segundos, mas a entrega pode levar um minuto ou mais.
  events-no-get: As notificações de eventos do S3 não incluem GetObject entre os tipos de eventos suportados para Lambda, SNS ou SQS.
  event-size: Os eventos de objeto que o S3 envia para o EventBridge podem incluir o tamanho do objeto, além do bucket e da chave.
  numeric-pattern: Os padrões de eventos do EventBridge podem corresponder a valores numéricos, por exemplo, valores acima de um número escolhido.
cards:
  s3-002:
    q: Um bucket de logs do S3 deve acionar o processamento de arquivos na chegada. Quais opções de notificação se aplicam?
    a: Notificações nativas para Lambda, SNS padrão ou SQS padrão na mesma Região, ou roteamento via EventBridge. Conceda permissões no destino; o SQS pode reter mensagens para processamento posterior.
  s3-025:
    q: Quando uma equipe de S3 deve escolher o EventBridge em vez de notificações nativas de eventos de objetos?
    a: Use o EventBridge para regras sobre o payload do evento e destinos adicionais, como SQS FIFO. As notificações nativas suportam filtragem por prefixo e sufixo e entregam pelo menos uma vez, com possível duplicação ou reordenação.
  s3-026:
    q: O S3 pode enviar uma notificação de evento nativa diretamente para uma fila SQS FIFO?
    a: Não. Habilite o EventBridge no bucket e roteie o evento para a fila FIFO por meio de uma regra do EventBridge.
  s3-070:
    q: Uma função do Lambda acionada pelo S3 grava resultados processados de volta no prefixo de entrada e continua se invocando. O que deve mudar?
    a: Grave as saídas em um bucket separado ou use um acionador limitado a um prefixo de entrada distinto. Isso interrompe o loop de notificações.
  s3-071:
    q: Um consumidor do S3 recebe o mesmo evento de objeto duas vezes. Qual comportamento da aplicação é necessário?
    a: "Processamento idempotente: aplicar o mesmo evento novamente não deve repetir seus efeitos colaterais. Rastreie os eventos processados em vez de assumir entrega exatamente uma vez."
  s3-083:
    q: Uma aplicação recebe uma notificação ObjectRemoved:Delete do S3. Isso significa que o bucket está vazio?
    a: Não. Isso sinaliza a exclusão de um objeto, não que todos os objetos do bucket foram removidos.
  s3-098:
    q: Um bucket do S3 envia notificações para um tópico do SNS em outra conta. O que a política do tópico deve permitir?
    a: Permitir à entidade principal de serviço do S3 a ação SNS:Publish, restringida pelo ARN do bucket de origem e pela conta.
  s3-099:
    q: O S3 não consegue publicar notificações em uma fila do SQS criptografada com uma chave do KMS gerenciada pelo cliente, apesar de uma política de fila permissiva. O que mais é necessário?
    a: Conceder à entidade principal de serviço do S3 as permissões kms:GenerateDataKey e kms:Decrypt na política da chave do KMS.
  s3-103:
    q: Uma notificação ObjectRemoved do S3 alertará um consumidor quando o S3 Lifecycle excluir automaticamente um objeto?
    a: Não. Inscreva-se nos eventos de expiração de ciclo de vida para exclusões automáticas do Lifecycle.
  s3-128:
    q: Uma aplicação deve processar novos arquivos enviados para um bucket do Amazon S3 usando o AWS Lambda. Como iniciar o processamento automaticamente?
    a: Configure uma notificação de eventos do S3 para criação de objetos que invoque a função do Lambda. Conceda ao S3 permissão para invocá-la.
  s3-166:
    q: Uma aplicação deve iniciar o processamento assim que uma restauração do Glacier Deep Archive terminar. Qual tipo de evento do S3 se aplica?
    a: s3:ObjectRestore:Completed, enviado para SNS, SQS, Lambda ou EventBridge.
  s3-237:
    q: Como uma única notificação de eventos do Amazon S3 pode alcançar múltiplas filas?
    a: Envie-a para um tópico do SNS e inscreva as filas do SQS no tópico.
  s3-238:
    q: Qual evento do Amazon S3 distingue a criação de um marcador de exclusão da exclusão permanente de uma versão?
    a: ObjectRemoved:DeleteMarkerCreated informa um marcador; ObjectRemoved:Delete informa a exclusão permanente de uma versão.
  s3-305:
    q: Uma aplicação trata as notificações de eventos do Amazon S3 como instantâneas e falha quando uma chega um minuto após o upload. Esse atraso é esperado?
    a: Sim. As notificações geralmente chegam em segundos, mas podem levar um minuto ou mais, portanto os consumidores não devem assumir entrega imediata.
  s3-318:
    q: Uma aplicação do Amazon S3 deve processar objetos criados por uploads, cópias e conclusão de multipart uploads. Qual seleção de notificação de eventos cobre todos eles?
    a: s3:ObjectCreated:*. Ela inclui eventos de criação de PUT, POST, COPY e CompleteMultipartUpload.
  s3-323:
    q: Uma notificação de evento nativa do S3 pode invocar o Lambda quando um objeto é lido com GetObject?
    a: Não. GetObject não é um tipo de evento de notificação suportado.
  s3-397:
    q: Apenas uploads do Amazon S3 maiores que um tamanho escolhido devem iniciar um fluxo de trabalho. Isso pode ser filtrado sem código?
    a: Sim, com o EventBridge. O evento carrega o tamanho do objeto e uma regra pode corresponder a um intervalo numérico. As notificações nativas do S3 filtram por prefixo e sufixo do nome da chave.
diagrams:
  s3-eventbridge-fifo:
    title: Roteamento de eventos do S3 para uma fila FIFO
    nodes:
      source:
        label: Bucket do S3
      queue:
        label: Fila FIFO
    steps:
      - Habilitar o EventBridge envia eventos suportados do S3 para o barramento de eventos.
      - Uma regra do EventBridge seleciona eventos correspondentes e os envia para a fila FIFO.
---
As notificações de eventos do S3 iniciam tarefas quando eventos selecionados do bucket ocorrem. Elas permitem que a chegada de um arquivo acione o processamento sem que uma aplicação precise listar o bucket repetidamente.

### Como funciona

1. Selecione um evento como `s3:ObjectCreated:*` e, opcionalmente, restrinja-o com um prefixo ou sufixo de chave de objeto. Um prefixo é o início do nome do objeto; um sufixo é o seu final.
2. Escolha Lambda, SNS padrão ou SQS padrão na mesma Região para uma notificação nativa. Conceda permissão ao S3 no destino.
3. Para roteamento via EventBridge, habilite o EventBridge no bucket. Todos os eventos suportados vão para o barramento; as regras selecionam os eventos e os destinos. Esse caminho suporta filas first-in, first-out (FIFO), que preservam a ordem das mensagens dentro de um grupo de mensagens.
4. Torne o processamento idempotente, o que significa que um evento repetido não duplica seus efeitos. As notificações do S3 podem chegar mais de uma vez ou fora de ordem.
5. Mantenha as gravações de saída fora do bucket acionador ou do prefixo de entrada para que o processamento não se acione recursivamente.
6. Para SNS ou SQS, conceda à entidade principal de serviço do S3 acesso de publicação ou envio na política de destino, com escopo limitado ao ARN do bucket de origem e à conta. Uma chave do KMS gerenciada pelo cliente também precisa de uma política de chave que conceda ao S3 geração de chave de dados e descriptografia.

### Dicas para a prova

- Se a questão mencionar invocar o Lambda em uma solicitação GetObject do S3, pense em outro design, porque as notificações nativas do S3 não incluem leituras de objetos.
- Se a questão mencionar detectar um marcador de exclusão do S3, pense em ObjectRemoved:DeleteMarkerCreated, porque a exclusão permanente de versão usa ObjectRemoved:Delete.
- Se a questão mencionar enviar a mesma notificação para múltiplas filas, pense em fanout com SNS, porque cada fila do SQS inscrita recebe a mensagem.
- Se a questão mencionar distribuir um evento do S3 para vários consumidores, pense em um tópico do SNS com assinantes, porque cada notificação do S3 especifica um único destino.
- Se a questão mencionar que chegadas no S3 devem alcançar uma fila SQS FIFO, pense no EventBridge, porque as notificações nativas não suportam esse destino.
- Se a questão mencionar que o processamento do S3 deve resistir à indisponibilidade do consumidor, pense no SQS, porque a fila armazena as notificações até que os consumidores possam processá-las.
- Se a questão mencionar um Lambda acionado pelo S3 processando repetidamente sua própria saída, pense em isolamento por prefixo de entrada ou buckets separados, porque uploads de saída podem acionar a mesma notificação.
- Se a questão mencionar que chegou uma notificação `s3:ObjectRemoved:Delete`, pense na exclusão de um objeto, e não em um bucket vazio, porque o evento descreve o objeto removido.
- Se uma notificação precisar informar exclusões do S3 Lifecycle, selecione eventos de expiração de ciclo de vida, porque ObjectRemoved exclui exclusões automáticas de ciclo de vida.
- Se a questão mencionar que uma notificação do S3 chegou com um minuto de atraso, pense em comportamento esperado, porque a entrega geralmente leva segundos, mas pode levar um minuto ou mais.
- Se a questão mencionar reagir apenas a objetos acima de um tamanho, pense em uma regra do EventBridge com correspondência numérica, porque as notificações nativas filtram pelo nome da chave.

### Para lembrar

- `s3:ObjectRemoved:DeleteMarkerCreated` informa um novo marcador de exclusão; `s3:ObjectRemoved:Delete` informa a exclusão de um objeto.
- Destinos nativos de Lambda, SNS e SQS devem estar na Região do bucket. Destinos SNS e SQS devem ser dos tipos padrão.
- A entrega é pelo menos uma vez, com possíveis duplicações e reordenações.
- Filtros de prefixo e sufixo não suportam caracteres curinga; filtros sobrepostos para os mesmos tipos de eventos podem ser inválidos.
- `s3:ObjectCreated:*` inclui PUT, POST, COPY e multipart uploads concluídos.
- `s3:ObjectAcl:Put` requer uma alteração na ACL; enviar a mesma ACL novamente não gera evento.

> **Pegadinha:** Um destino FIFO não faz retroativamente com que o S3 emita eventos na ordem das operações nos objetos.
