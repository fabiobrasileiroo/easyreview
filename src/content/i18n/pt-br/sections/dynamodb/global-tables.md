---
source: b81546db3c81
title: Tabelas globais
facts:
  global: As tabelas globais oferecem replicação gerenciada entre Regiões e cada réplica pode atender leituras e gravações.
  default: MREC é o modo padrão; o modo de consistência não pode ser alterado após a criação nem diferir entre réplicas.
  mrec: O MREC replica de forma assíncrona e resolve atualizações simultâneas de itens pelo timestamp interno mais recente, chamado last writer wins.
  local: Leituras fortes no MREC podem perder gravações recentes em outra Região que ainda não foram replicadas localmente.
  mrsc: O MRSC replica uma gravação de forma síncrona para pelo menos outra Região antes do sucesso; leituras fortes em qualquer réplica retornam o item mais recente.
  create: Uma tabela existente de Região única pode ser convertida para MRSC mesmo que contenha dados; réplicas adicionais não podem ser adicionadas após a conversão.
  accounts: A consistência eventual multirregião (MREC) oferece suporte a tabelas globais na mesma conta e em múltiplas contas; a consistência forte multirregião (MRSC) oferece suporte apenas a tabelas na mesma conta.
  failover: As aplicações podem redirecionar o tráfego para outra réplica de tabela global se o processamento da aplicação for interrompido em uma Região.
  database-encryption-sdk: O AWS Database Encryption SDK criptografa os atributos escolhidos do DynamoDB no cliente antes do envio, de modo que a tabela armazene apenas texto cifrado para esses campos.
  create-by-replica: Na versão atual das tabelas globais (2019.11.21), recomendada pela AWS em vez da versão legada 2017.11.29, uma tabela global MREC é criada adicionando uma réplica a uma tabela existente do DynamoDB.
  mrec-latency: O MREC replica alterações de itens para as outras réplicas de forma assíncrona, normalmente em um segundo ou menos; seu RPO equivale a esse atraso de replicação, geralmente alguns segundos dependendo das Regiões.
  cli-mrec-example: O tutorial da CLI do DynamoDB para MREC cria uma tabela com o Streams habilitado e, em seguida, adiciona uma réplica.
  dynamodb-encryption-signing: O AWS Database Encryption SDK for DynamoDB criptografa valores de atributos escolhidos no cliente e calcula uma assinatura sobre atributos selecionados para proteger a integridade do item.
  aws-encryption-sdk-signing: O AWS Encryption SDK fornece criptografia autenticada no lado do cliente e assinaturas digitais opcionais para mensagens criptografadas.
cards:
  dynamodb-005:
    q: Como diferem MREC e MRSC nas tabelas globais do DynamoDB?
    a: MREC é o padrão, usando replicação assíncrona e resolução de conflitos last-writer-wins. O MRSC replica de forma síncrona antes do sucesso da gravação e oferece suporte a leituras fortes entre réplicas. O modo é fixo e não pode ser misturado.
  dynamodb-028:
    q: Uma aplicação do DynamoDB precisa continuar atendendo leituras e gravações após uma Região sofrer degradação. O que se adequa?
    a: Tabelas globais, com o tráfego da aplicação redirecionado para uma réplica regional íntegra. Cada réplica pode aceitar leituras e gravações.
  dynamodb-029:
    q: Uma réplica MREC do DynamoDB usa leituras fortes imediatamente após uma gravação remota. A leitura deve incluir essa gravação?
    a: Não. Uma leitura forte não elimina o atraso de replicação do MREC. O MRSC fornece leituras fortes entre réplicas.
  dynamodb-048:
    q: Uma tabela global do DynamoDB deve fornecer o item mais recente em leituras fortes em cada Região de réplica. Qual modo de consistência se adequa?
    a: Use a consistência forte multirregião (MRSC). Ela replica uma gravação para pelo menos outra Região antes de relatar sucesso.
  dynamodb-063:
    q: Como uma equipe de aplicação transforma uma tabela existente do Amazon DynamoDB em uma tabela global com consistência eventual multirregião (MREC) na versão atual?
    a: Adicione uma réplica em outra Região da AWS à tabela existente. O DynamoDB gerencia a replicação para a nova réplica.
  dynamodb-064:
    q: Com que rapidez uma tabela global MREC do Amazon DynamoDB geralmente copia uma gravação para as outras Regiões e o que isso significa para o RPO?
    a: |-
      Normalmente em um segundo ou menos.
      O RPO equivale a esse atraso de replicação, geralmente alguns segundos.
  dynamodb-078:
    q: Como você cria uma tabela global do DynamoDB com consistência eventual multirregião (MREC) pela AWS CLI?
    a: Crie uma tabela com o DynamoDB Streams habilitado e, em seguida, adicione uma réplica com UpdateTable.
  dynamodb-080:
    q: Uma aplicação precisa manter atributos confidenciais do DynamoDB em sigilo no cliente e detectar adulterações tanto nos atributos criptografados quanto nos atributos em texto simples. Qual SDK se adequa?
    a: |-
      O AWS Database Encryption SDK for DynamoDB.
      - Ele criptografa valores de atributos selecionados no cliente e assina atributos selecionados para verificar a integridade.
  dynamodb-081:
    q: Uma empresa deseja uma tabela global do DynamoDB com réplicas em diferentes contas da AWS. Qual modo de consistência oferece suporte a uma configuração multiconta?
    a: |-
      Consistência eventual multirregião (MREC).
      As tabelas globais oferecem suporte a configurações multiconta, enquanto o MRSC oferece suporte apenas a configurações na mesma conta.
diagrams:
  dynamodb-mrec-replication:
    title: Replicação MREC entre Regiões
    nodes:
      a:
        label: Réplica Região A
      b:
        label: Réplica Região B
    steps:
      - Uma gravação aceita na Região A é replicada de forma assíncrona para a Região B; ambas as réplicas aceitam gravações da aplicação.
---
As tabelas globais do DynamoDB replicam dados entre Regiões para que as aplicações possam ler e gravar por meio de réplicas regionais. Uma réplica é uma tabela regional que participa dessa replicação.

### Como funciona

1. Escolha o modo de consistência na criação; ele é fixo em toda a tabela global. Para criar uma tabela global MREC, adicione uma réplica em outra Região a uma tabela existente do DynamoDB.
2. A consistência eventual multirregião (MREC) aceita uma gravação local e a copia de forma assíncrona. Alterações simultâneas em um item são resolvidas para a versão com o timestamp interno mais recente.
3. A consistência forte multirregião (MRSC) copia uma gravação de forma síncrona para outra Região antes do sucesso. Leituras fortes em qualquer réplica retornam o item mais recente.
4. Se o processamento da aplicação for prejudicado em uma Região, redirecione o tráfego para outra réplica que possa atender leituras e gravações.

| Propriedade | MREC | MRSC |
| --- | --- | --- |
| Replicação | Assíncrona | Síncrona antes do sucesso |
| Leitura forte | Pode perder gravações remotas em trânsito | Item mais recente entre réplicas |

### Dicas para a prova

- Se a questão mencionar criar uma tabela global MREC com a sequência documentada da CLI, pense em habilitar o Streams e adicionar uma réplica, porque o exemplo começa com uma tabela com Streams habilitado.
- Se a questão mencionar gravações regionais com convergência eventual, pense em MREC, porque a replicação é assíncrona.
- Se a questão mencionar que leituras fortes devem incluir gravações remotas, pense em MRSC, porque o sucesso da gravação exige replicação síncrona.
- Se a questão mencionar criptografar e assinar atributos selecionados do DynamoDB no cliente, pense no AWS Database Encryption SDK, porque ele criptografa campos escolhidos e assina atributos selecionados antes da gravação.
- Se a questão mencionar criptografia autenticada no lado do cliente com assinatura de mensagem, pense no AWS Encryption SDK, porque ele oferece suporte a criptografia autenticada e assinaturas digitais opcionais.

### Para lembrar

- Padrão: MREC. O modo não pode mudar nem diferir entre réplicas.
- A conversão para MRSC aceita uma tabela com dados; réplicas adicionais não podem ser adicionadas depois.
- O MRSC aceita apenas configurações na mesma conta. O MREC também aceita configurações multiconta.
- Versão atual (2019.11.21): crie uma tabela global MREC adicionando uma réplica a uma tabela existente.
- Replicação MREC: normalmente um segundo ou menos; o RPO equivale a esse atraso, geralmente alguns segundos.

> **Pegadinha:** Leituras fortes em uma réplica MREC não tornam a replicação entre Regiões síncrona. Uma gravação remota ainda pode estar ausente.
