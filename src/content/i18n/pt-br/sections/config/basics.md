---
source: ea23e98118cd
title: Fundamentos do AWS Config
facts:
  inventory-history: O AWS Config mostra a configuração dos recursos da AWS, como eles se relacionam entre si e como suas configurações mudaram ao longo do tempo.
  rules-basic: As regras do AWS Config avaliam continuamente as configurações dos recursos e sinalizam como não conformes os recursos que violam uma regra.
  audit-basic: O histórico de configurações do AWS Config ajuda a comprovar conformidade durante auditorias.
  patch-history: O AWS Config pode registrar recursos de conformidade de patches do Systems Manager para reter seu histórico de conformidade.
  history-s3-delivery: O AWS Config entrega o histórico registrado de configuração de recursos para um bucket do S3 selecionado pelo cliente para retenção e auditoria.
  change-notifications: O AWS Config pode publicar alterações de configuração de recursos e alterações de conformidade de regras em um tópico do Amazon SNS.
cards:
  config-051:
    q: Uma empresa precisa saber se algum bucket do S3 em sua conta permite acesso público e continuar verificando à medida que os buckets mudam. Qual serviço é adequado?
    a: AWS Config, com uma regra que sinaliza continuamente buckets não conformes.
  config-052:
    q: Qual serviço da AWS mostra como era um grupo de segurança no mês passado?
    a: AWS Config, que mantém o histórico de configurações dos recursos.
  config-053:
    q: O AWS Config é o serviço que registra qual usuário chamou uma API?
    a: Não. O AWS CloudTrail registra chamadas de API; o AWS Config registra configurações de recursos e as verifica em relação a regras.
  config-055:
    q: Como o AWS Config ajuda uma equipe a entender dependências antes de alterar um recurso da AWS?
    a: O AWS Config mostra como os recursos da AWS se relacionam entre si, além de suas configurações e histórico de alterações.
  config-071:
    q: Qual serviço da AWS pode reter o histórico de configuração de recursos em um bucket do S3 para uma auditoria?
    a: AWS Config. Seu canal de entrega grava o histórico de configuração no bucket do S3 selecionado.
  config-072:
    q: Qual serviço da AWS registra configurações de recursos e pode notificar um tópico do SNS quando configurações ou conformidade de regras mudam?
    a: AWS Config. Configure suas notificações do SNS junto com o registro de recursos e as regras.
---
O AWS Config mantém um inventário dos recursos da AWS com seu histórico de configurações e os verifica em relação a regras de conformidade.

### Como funciona

1. O AWS Config registra cada recurso compatível e suas configurações.
2. Cada alteração se torna um novo item de configuração, formando um histórico.
3. As regras avaliam as configurações e marcam os recursos como conformes ou não conformes.

### Dicas para a prova

- Se a questão mencionar registrar configurações de recursos e notificar sobre alterações de configuração ou conformidade, pense em AWS Config com SNS, pois o Config pode publicar ambos os tipos de alteração.
- Se a questão mencionar reter histórico de configuração de recursos no S3 para conformidade, pense em AWS Config, pois seu canal de entrega grava esse histórico em um bucket.
- Se a questão mencionar manter um registro de conformidade de patches, pense no AWS Config registrando recursos de conformidade de patches do Systems Manager, pois o Config retém seu histórico de conformidade.
- Se a questão mencionar histórico de configurações ou verificar continuamente se os recursos seguem uma regra, pense em AWS Config.

### Para lembrar

- Inventário, relacionamentos e histórico de configurações de recursos.
- Regras sinalizam recursos não conformes.

> **Pegadinha:** O AWS Config rastreia como um recurso está configurado. O CloudTrail rastreia quem fez a chamada de API que o alterou.
