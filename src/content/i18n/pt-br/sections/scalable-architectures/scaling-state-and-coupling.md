---
source: 315e2ba68fcf
title: Escalabilidade, estado e baixo acoplamento
facts:
  horizontal: O AWS Well-Architected recomenda escalar horizontalmente, substituindo um recurso grande por vários pequenos para que uma falha isolada tenha menor impacto e as requisições não compartilhem um ponto único de falha.
  vertical: O escalonamento vertical no EC2 consiste em redimensionar uma instância alterando seu tipo de instância, por exemplo, de t2.micro para t2.large, passando a pagar a tarifa do novo tipo.
  stateless: Um sistema stateless não mantém dados de sessão em disco local nem em memória entre requisições, permitindo substituir servidores livremente e fazendo com que qualquer instância ou função Lambda atenda a qualquer requisição, o que viabiliza o escalonamento horizontal.
  offload: Para tornar os sistemas stateless, a AWS sugere armazenar grandes volumes de dados não estruturados, como imagens, no Amazon S3 e dados como perfis de usuário no Amazon DynamoDB, em vez de na memória do servidor.
  sticky: As sessões persistentes (sticky sessions) em um Application Load Balancer mantêm o cliente em uma mesma instância, mas a sessão é perdida se essa instância falhar e a carga pode ficar desbalanceada.
  shared-store: A AWS recomenda armazenar o estado da sessão em um repositório compartilhado, como Amazon DynamoDB, Amazon RDS ou Amazon ElastiCache, para que a aplicação escale entre instâncias sem perder sessões.
  loose: O baixo acoplamento por meio de filas, streams, fluxos de trabalho e balanceadores de carga isola o comportamento de um componente daqueles que dependem dele, evitando que uma alteração ou falha se propague.
  async: Tornar as interações assíncronas, por exemplo com Amazon SQS, AWS Step Functions, Amazon EventBridge ou Amazon SNS, é ideal para componentes que não precisam de uma resposta imediata do componente chamado.
cards:
  scalable-architectures-001:
    q: Uma aplicação web no EC2 mantém sessões de usuário na memória da instância, desconectando usuários quando o Auto Scaling remove uma instância. Qual é a correção recomendada?
    a: Mover o estado da sessão para um armazenamento compartilhado, como **Amazon ElastiCache** ou **Amazon DynamoDB**, tornando a camada web stateless.
  scalable-architectures-002:
    q: Por que sessões persistentes (sticky sessions) são uma solução fraca para estado de sessão em um Application Load Balancer?
    a: Se a instância falhar, a sessão é perdida, e a carga pode ficar desbalanceada entre as instâncias.
  scalable-architectures-003:
    q: Escalonamento horizontal versus vertical para uma camada web no EC2. O que cada um significa e qual o AWS Well-Architected prefere para disponibilidade?
    a: |-
      - Horizontal: adicionar mais instâncias (atrás de um balanceador de carga).
      - Vertical: alterar para um tipo de instância maior.
      O Well-Architected prefere horizontal: vários recursos pequenos, sem ponto único de falha.
  scalable-architectures-004:
    q: Um front-end de pedidos chama um serviço lento de atendimento de forma síncrona, e indisponibilidades no atendimento derrubam o front-end. Qual mudança de arquitetura os isola?
    a: "Desacoplar com uma fila (Amazon SQS) ou eventos (Amazon EventBridge): o front-end registra o pedido e responde, e o atendimento consome no próprio ritmo."
  scalable-architectures-005:
    q: Quais dois serviços da AWS o Well-Architected sugere para retirar o estado dos servidores, para arquivos e para dados de perfil de usuário?
    a: Amazon S3 para grandes volumes de dados não estruturados, como imagens; Amazon DynamoDB para dados como perfis de usuário.
  scalable-architectures-006:
    q: O que uma camada web stateless torna possível?
    a: Substituir servidores livremente e escalar horizontalmente, pois qualquer instância ou função Lambda pode atender a qualquer requisição.
---
A maioria das questões de arquitetura do SAA testa as mesmas ideias: escalar horizontalmente em vez de verticalmente, manter a computação stateless e desacoplar camadas para que uma parte lenta ou com falha não derrube o restante.

### Como funciona

1. Coloque várias instâncias pequenas (ou contêineres, ou funções) atrás de um balanceador de carga em vez de um único servidor grande.
2. Mova dados de sessão, arquivos e perfis para fora dos servidores, usando ElastiCache, DynamoDB, RDS ou S3.
3. Sem estado local, o Auto Scaling pode adicionar e remover instâncias livremente.
4. Entre camadas que não precisam de resposta imediata, coloque uma fila, stream ou barramento de eventos para que cada lado escale e falhe de forma independente.

| Abordagem | Como funciona | Trade-off |
|---|---|---|
| Escala vertical | Redimensiona uma instância EC2 mudando seu tipo | Mantém uma instância; cobrança segue o novo tipo |
| Escala horizontal | Mais instâncias atrás de um balanceador | Exige design stateless |
| Sticky sessions | ALB mantém cliente em uma instância | Sessão perdida se a instância falhar |
| Sessão compartilhada | ElastiCache, DynamoDB ou RDS | Recomendado; qualquer instância atende qualquer usuário |

### Dicas para a prova

- Se a questão mencionar que usuários perdem sessões quando instâncias reduzem ou falham, pense em armazenamento compartilhado de sessão (ElastiCache ou DynamoDB).
- Se a questão mencionar que uma camada sobrecarrega ou bloqueia outra, pense em SQS (ou EventBridge, SNS, Step Functions) entre elas.
- Se a questão mencionar evitar ponto único de falha, pense em escalonamento horizontal entre Zonas de Disponibilidade.

### Para lembrar

- Escale horizontalmente; mantenha a computação stateless.
- Estado de sessão vai para ElastiCache, DynamoDB ou RDS; arquivos para o S3.
- Use comunicação assíncrona quando uma confirmação de recebimento bastar.

> **Pegadinha:** Sticky sessions parecem resolver a perda de sessão, mas apenas fixam usuários a uma instância. Quando essa instância cai, a sessão também se perde.
