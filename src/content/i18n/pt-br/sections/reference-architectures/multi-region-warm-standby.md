---
source: 7d3db5993290
title: Recuperação de desastres multi-Região com warm standby
facts:
  strategies: A AWS agrupa as estratégias de recuperação de desastres em quatro abordagens, desde backup e restauração de baixo custo até múltiplas Regiões ativas; estratégias ativo/passivo atendem ao tráfego em uma Região e fazem failover para outra.
  warm-standby: O warm standby mantém uma cópia reduzida, porém totalmente funcional, da produção em execução em outra Região, permitindo assumir o tráfego imediatamente em capacidade reduzida e se recuperar mais rápido que o pilot light.
  pilot-light: No pilot light, armazenamentos de dados como bancos de dados e armazenamento de objetos permanecem em execução na Região de DR, mas os servidores da aplicação não conseguem atender requisições até que ações adicionais sejam tomadas.
  iac-regions: O CloudFormation implanta a mesma definição de infraestrutura de forma consistente entre contas e Regiões, mantendo a Região de DR alinhada à produção.
  stackset: Um StackSet implanta um único template como stacks em contas e Regiões da AWS selecionadas; uma instância de stack o associa a uma conta e Região.
  r53-active-passive: As verificações de integridade do Route 53 oferecem suporte a failover ativo-passivo, no qual a política de roteamento de failover envia tráfego a um recurso secundário quando o primário está não íntegro, e a failover ativo-ativo com as demais políticas de roteamento.
  health-checks: As verificações de integridade do Route 53 monitoram a integridade de aplicações web e outros recursos, e alarmes do CloudWatch podem notificar quando o status de uma verificação muda.
  aurora-global: Um Aurora Global Database possui uma Região primária que recebe gravações e até 10 Regiões secundárias somente leitura mantidas sincronizadas pelo Aurora.
  switchover: O switchover (antes chamado de failover planejado gerenciado) sincroniza a secundária selecionada antes de alterar a Região primária e possui RPO zero.
  managed-failover: O failover gerenciado trata uma interrupção não planejada sem aguardar sincronização; o atraso da replicação assíncrona pode causar perda de gravações.
  writer-endpoint: O endpoint de gravação global mantém o mesmo nome e aponta para a nova primária após switchover ou failover; as aplicações devem observar a alteração de DNS antes de retomar as gravações.
  s3-crr: A S3 Cross-Region Replication copia objetos de forma assíncrona para um bucket em outra Região e, com versionamento, permite escolher um ponto de restauração.
  backup-copy: O AWS Backup pode copiar backups compatíveis para outras Regiões sob demanda ou por meio de ações de cópia em planos de backup.
  backup-incremental: A primeira cópia para uma nova Região é completa; cópias posteriores geralmente são incrementais se o serviço suportar backups incrementais.
  ddb-global: DynamoDB global tables são multi-ativas e multi-Região, com leituras e gravações locais rápidas em cada Região de réplica.
cards:
  reference-architectures-014:
    q: Uma empresa precisa que sua aplicação continue respondendo a requisições em poucos minutos após uma falha de Região, com custo menor do que manter duas Regiões completas. Qual estratégia de DR atende?
    a: "**Warm standby**: uma cópia reduzida, mas totalmente funcional, fica em execução na Região de DR, assume o tráfego imediatamente e escala horizontalmente."
  reference-architectures-015:
    q: Na Região de DR, os bancos de dados estão replicados e em execução, mas nenhum servidor da aplicação consegue atender ao tráfego até ser iniciado. Qual estratégia é essa e como o warm standby difere?
    a: "**Pilot light.** O warm standby mantém a aplicação em execução com capacidade reduzida, atendendo ao tráfego imediatamente."
  reference-architectures-016:
    q: O tráfego deve ir para a Região primária e mudar automaticamente para uma Região de DR quando o endpoint primário estiver não íntegro. Qual configuração do Route 53 atende?
    a: "**Roteamento de failover** (ativo-passivo) com uma **verificação de integridade** no registro primário e um registro secundário para a Região de DR."
  reference-architectures-017:
    q: Um banco Aurora MySQL precisa ser legível em uma segunda Região e promovível lá durante uma interrupção regional. Qual recurso atende?
    a: "**Aurora Global Database**: uma Região primária para gravações e até 10 Regiões secundárias somente leitura mantidas em sincronia."
  reference-architectures-018:
    q: Uma aplicação multi-Região precisa aceitar gravações em todas as Regiões com baixa latência local. Qual recurso de banco de dados se encaixa melhor que o Aurora Global Database?
    a: "**DynamoDB global tables**, que são multi-ativas: toda Região de réplica aceita leituras e gravações. Um Aurora Global Database grava apenas na Região primária."
  reference-architectures-019:
    q: Um plano de DR replica objetos do S3 para outra Região, mas um job em lote defeituoso sobrescreveu milhares de objetos e as sobrescritas também foram replicadas. O que protege contra isso?
    a: "**Versionamento** nos buckets, permitindo restaurar versões anteriores. A replicação sozinha também copia dados corrompidos."
  reference-architectures-020:
    q: Como uma equipe pode manter a infraestrutura da Região de DR idêntica à produção conforme a produção muda?
    a: Definir uma vez no **CloudFormation** e implantar o mesmo template em ambas as Regiões (e contas), por exemplo com um **StackSet**.
  reference-architectures-077:
    q: Uma empresa executa um teste de DR planejado que move seu Aurora Global Database para a Região de DR sem poder perder dados. Qual operação atende?
    a: "**Switchover** (antes chamado de failover planejado gerenciado): sincroniza a secundária antes de alterar a Região primária, com RPO zero."
  reference-architectures-078:
    q: A Região primária de um Aurora Global Database caiu. A equipe executa um failover gerenciado. Gravações recentes podem ser perdidas?
    a: Sim. O failover gerenciado não aguarda sincronização, portanto gravações ainda em replicação assíncrona podem ser perdidas. Apenas um switchover garante RPO zero.
  reference-architectures-079:
    q: Após um Aurora Global Database fazer failover para a Região de DR, a aplicação precisa alterar o hostname do banco para o qual grava?
    a: "Não, se usar o **endpoint de gravação global**: o nome permanece o mesmo e aponta para a nova primária. A aplicação deve captar a mudança de DNS antes de gravar novamente."
  reference-architectures-080:
    q: Além da replicação ativa, uma empresa precisa de backups point-in-time de seus bancos armazenados na Região de DR, caso dados corrompidos sejam replicados. O que atende?
    a: Um plano do **AWS Backup** com uma **ação de cópia** para um vault na Região de DR. A primeira cópia é completa; cópias posteriores geralmente são incrementais.
diagrams:
  multi-region-warm-standby:
    title: Warm standby em uma segunda Região com failover de DNS
    nodes:
      users:
        label: Usuários
      dns:
        sub: roteamento de failover
        info: Registro primário com verificação de integridade e registro secundário para a Região de DR.
      hc:
        label: Verificação de integridade
        sub: endpoint primário
        info: Sonda o balanceador de carga primário. Um alarme do CloudWatch pode notificar quando o status muda.
      albp:
        sub: primário
      asgp:
        sub: capacidade total
      dbp:
        sub: cluster primário
        info: Recebe todas as gravações do banco global. As aplicações usam o endpoint de gravação global.
      s3p:
        label: Bucket S3
        sub: versionado
      backup:
        sub: plano de backup
        info: A ação de cópia do plano envia cada ponto de recuperação para um vault na Região de DR.
      dbd:
        sub: cluster secundário
        info: Somente leitura até ser promovido por um switchover ou failover.
      asgd:
        sub: reduzido
        info: Em execução com tamanho reduzido. No failover, aumente a capacidade para o tamanho de produção.
      s3d:
        label: Bucket S3
        sub: réplica
      vault:
        label: Vault de backup
        sub: cópias de DR
      cfn:
        info: Um template, uma instância de stack por Região, mantendo a Região de DR igual à produção.
    groups:
      - Região primária
      - Região de DR
    steps:
      - Ambas as Regiões são implantadas a partir do mesmo template do CloudFormation por meio de um StackSet, mantendo a Região de DR igual à produção. Seu grupo do Auto Scaling executa em tamanho reduzido.
      - Os usuários resolvem o domínio no Route 53.
      - Uma verificação de integridade do Route 53 sonda o balanceador de carga primário, e a política de roteamento de failover responde com o registro primário enquanto ele está íntegro.
      - A Região primária atende todo o tráfego com capacidade total.
      - O Aurora Global Database mantém um cluster secundário somente leitura sincronizado na Região de DR.
      - A S3 Cross-Region Replication copia objetos para um bucket versionado na Região de DR.
      - Um plano do AWS Backup realiza backups e sua ação de cópia os envia para um vault na Região de DR, para restaurações em um ponto anterior no tempo.
      - Se a verificação de integridade falhar, o Route 53 responde com a Região de DR. O standby já atende em tamanho reduzido e escala horizontalmente para a capacidade de produção.
      - O failover gerenciado do Aurora promove o cluster secundário para aceitar gravações. O endpoint de gravação global mantém seu nome e passa a apontar para a nova primária.
---
Questões de recuperação de desastres informam um tempo de recuperação e um orçamento, e pedem a estratégia mais barata que os atenda. Warm standby é o meio-termo mais cobrado nas provas: uma segunda Região já executa a stack completa em tamanho reduzido, os dados replicam continuamente, os backups são copiados para lá e o DNS redireciona os usuários quando a primária falha.

### Como funciona

1. Um único template do CloudFormation, implantado em ambas as Regiões por meio de um StackSet, mantém a Região de DR idêntica à produção em tamanho menor.
2. Uma verificação de integridade do Route 53 monitora o balanceador de carga primário, e o roteamento de failover responde com a Região primária enquanto ela está íntegra.
3. O Aurora Global Database mantém um cluster somente leitura na Região de DR, e a S3 Cross-Region Replication copia objetos para um bucket versionado lá.
4. O AWS Backup copia pontos de recuperação para um vault na Região de DR, garantindo um ponto de restauração mesmo quando dados corrompidos replicam.
5. Quando a primária falha na verificação de integridade, o Route 53 responde com a Região de DR. O standby assume o tráfego imediatamente e escala horizontalmente.
6. O failover gerenciado do Aurora promove a secundária. Um teste planejado usa switchover, que não perde dados. O endpoint de gravação global acompanha a nova primária.

| Estratégia | Região de DR antes do evento | Recuperação |
|---|---|---|
| Backup e restauração | Apenas backups | Mais lenta: recria infra, restaura dados |
| Pilot light | Armazenamentos de dados em execução, servidores de aplicação desligados | Iniciar ou implantar os servidores de aplicação e depois alternar |
| Warm standby | Stack completa em execução com tamanho reduzido | Assume o tráfego imediatamente e depois aumenta a escala |
| Multi-site ativo/ativo | Stack completa atendendo | Tráfego já distribuído entre Regiões |

| Decisão | Escolher | Quando |
|---|---|---|
| Mudança planejada de Região sem perda de dados | Switchover do Aurora | Testes e manutenção |
| Indisponibilidade da Região | Failover gerenciado do Aurora | Primária indisponível; aceitar a possível perda de gravações |
| Gravações em toda Região | DynamoDB global tables | Cargas multi-ativas |
| Pontos de restauração na DR | Ação de cópia do AWS Backup | Proteção contra corrupção replicada |

### Dicas para a prova

- Se a questão mencionar a opção mais barata e horas de inatividade aceitáveis, pense em backup e restauração, pois nada fica em execução na Região de DR.
- Se a questão mencionar que os dados devem estar ativos na Região de DR, mas a computação pode iniciar após o evento, pense em pilot light.
- Se a questão mencionar recuperação em minutos a custo reduzido, pense em warm standby, pois a stack já está em execução.
- Se a questão mencionar gravações em todas as Regiões, pense em DynamoDB global tables, pois o Aurora Global Database grava em uma única Região primária.
- Se a questão mencionar failover automático de DNS, pense em roteamento de failover do Route 53 com verificações de integridade.
- Se a questão mencionar mudança planejada de Região com perda zero de dados, pense em switchover do Aurora; para uma interrupção, failover gerenciado.

### Para lembrar

- Aurora Global Database: uma Região primária, até 10 secundárias somente leitura.
- Switchover: RPO zero. Failover gerenciado: pode perder gravações ainda em replicação.
- DynamoDB global tables: multi-ativas, multi-Região.
- S3 CRR é assíncrona; o versionamento fornece pontos de restauração.
- Ações de cópia do AWS Backup colocam pontos de recuperação em outra Região.
- Pilot light não atende sem ação prévia; warm standby atende.

> **Pegadinha:** Replicação não é backup. Dados corrompidos e exclusões também são replicados; mantenha versionamento, recuperação point-in-time ou cópias do AWS Backup em paralelo.
