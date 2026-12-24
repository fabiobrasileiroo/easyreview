---
source: ffa73b5f3ca0
title: Switchover e failover de banco de dados global
facts:
  global-full-copy: O Aurora Global Database replica o banco de dados primário para Regiões secundárias como cópias completas de seus dados.
  global: O Aurora Global Database replica de forma assíncrona de uma Região primária para Regiões secundárias para leituras regionais e recuperação de desastres.
  rpo: O objetivo de ponto de recuperação (RPO) mede a perda de dados aceitável como um intervalo de tempo.
  rto: O objetivo de tempo de recuperação (RTO) mede o tempo necessário para retomar o serviço após uma interrupção.
  switch: O switchover, antes chamado de failover planejado gerenciado, sincroniza a secundária selecionada antes de alterar a Região primária e tem RPO zero.
  switch-roles: O switchover torna a primária antiga somente leitura, promove um gravador na secundária selecionada e preserva a topologia regional existente, com uma breve interrupção.
  failover: O failover gerenciado lida com uma interrupção não planejada sem aguardar a sincronização; o atraso de replicação assíncrona pode causar perda de gravações.
  allow-loss: A operação da CLI failover-global-cluster usa --allow-data-loss para solicitar um failover que pode perder gravações não replicadas.
  versions: O switchover e o failover gerenciados exigem versões principais e secundárias iguais do mecanismo; as diferenças permitidas no nível de patch dependem da versão do mecanismo.
  lag: Escolha a secundária com o menor atraso de replicação para minimizar a perda de dados no failover.
  stop-writes: A AWS recomenda colocar as aplicações offline antes do failover gerenciado para evitar gravações na primária antiga; o bloqueio automático de gravações (write fencing) é de melhor esforço e o split-brain continua possível.
  endpoint: O endpoint gravador global mantém o mesmo nome e aponta para a nova primária após o switchover ou failover; as aplicações devem observar a alteração de DNS antes de retomar as gravações.
  configuration: Uma secundária promovida não herda os grupos de parâmetros, as configurações de monitoramento ou as integrações de serviço da primária antiga; eles devem ser alinhados para a nova Região.
  proxy-endpoint: Após o failover do Global Database, os usuários do RDS Proxy devem direcionar as gravações para o endpoint de proxy de leitura/gravação associado ao novo cluster primário.
  rebuild: O failover gerenciado reconstrói os outros clusters secundários e readiciona a primária antiga recuperada como secundária; o switchover pode retornar posteriormente a função primária à Região original.
  headless: Uma secundária sem instâncias de banco de dados precisa da adição de uma instância antes do switchover ou failover.
  snapshot-copy: Os clusters de banco de dados do Aurora não podem replicar nativamente backups automatizados entre Regiões; para recuperação, copie snapshots do cluster para uma Região diferente.
  backup-copy: O AWS Backup oferece suporte a cópias de backup entre Regiões do Aurora; cópias de backups contínuos se tornam pontos de recuperação de snapshot sem recuperação pontual (point-in-time recovery).
  event-subscription: As assinaturas de eventos do Aurora selecionam recursos de banco de dados e categorias de eventos e publicam notificações em um tópico do SNS.
  sns-permissions: A publicação de eventos do RDS exige permissões no tópico do SNS; uma política de tópico personalizada pode restringir recursos de origem ou permitir notificações entre contas.
  rpo-seconds: Um banco de dados global do Aurora replica de forma assíncrona, portanto o RPO de um failover entre Regiões não planejado é normalmente medido em segundos, e não zero.
  managed-rpo: Para um banco de dados global Aurora PostgreSQL, o parâmetro rds.global_db_rpo define um RPO de destino; quando todas as secundárias ficam atrás desse limite, a primária pausa os commits até que uma alcance.
  storage-latency: O Aurora Global Database usa replicação baseada em armazenamento com latência típica entre Regiões inferior a um segundo.
  logical-lag: O atraso da replicação por binlog entre Regiões do Aurora depende das taxas de alteração, das taxas de aplicação e dos atrasos de rede, e pode crescer sem limite.
  parallel-global: O Aurora MySQL 5.7 oferece suporte ao uso do Parallel Query em conjunto com o Aurora Global Database.
  storage-impact: O Aurora Global Database replica pelo armazenamento do cluster e não pelo mecanismo de banco de dados, portanto tem pouco impacto no desempenho do cluster primário.
  failover-you-perform: Após uma interrupção não planejada, você executa um failover entre Regiões para um cluster secundário do banco de dados global do Aurora. O tempo de recuperação pode ser da ordem de minutos.
  secondary-read-only: Um banco de dados global do Aurora aceita gravações em sua Região primária; as Regiões secundárias são somente leitura.
cards:
  aurora-059:
    q: Dados com restrição regional podem permanecer dentro de um Aurora Global Database se uma Região secundária estiver fora dos locais permitidos?
    a: Não. O banco de dados global replica os dados primários para suas Regiões secundárias. Mantenha os dados restritos fora desse banco de dados replicado ou escolha Regiões permitidas.
  aurora-003:
    q: Um Aurora Global Database deve mover sua Região primária durante uma manutenção planejada sem perda de dados. Como isso difere do failover de desastre?
    a: "Use o switchover: ele sincroniza o destino e tem RPO zero. O failover não planejado não aguarda a sincronização e pode perder gravações; --allow-data-loss aceita explicitamente esse risco."
  aurora-004:
    q: O que uma equipe do Aurora Global Database deve preparar antes e depois de um failover gerenciado?
    a: Interrompa as gravações na primária antiga, escolha a secundária com menor atraso e use o endpoint gravador global. Verifique a compatibilidade do mecanismo, as alterações de DNS, os grupos de parâmetros, o monitoramento e as integrações regionais antes de retomar as gravações.
  aurora-019:
    q: Um projeto de recuperação entre Regiões do Aurora propõe replicação nativa de backups automatizados. Isso é compatível?
    a: Não. Use snapshots de cluster copiados, cópias compatíveis do AWS Backup ou replicação do Global Database. Um backup contínuo copiado torna-se um ponto de recuperação de snapshot sem PITR.
  aurora-020:
    q: Uma equipe do Aurora precisa de notificações de eventos de banco de dados para fluxos de trabalho de recuperação. O que ela deve configurar?
    a: Uma assinatura de eventos selecionando recursos e categorias de eventos, direcionada a um tópico do SNS com permissão para o RDS publicar.
  aurora-021:
    q: Um Aurora Global Database realizou failover, mas os clientes usam um RDS Proxy na Região primária antiga. Qual alteração de conexão é necessária?
    a: Direcione as gravações para o endpoint de leitura/gravação do proxy associado ao novo cluster primário.
  aurora-022:
    q: Um Aurora Global Database pode promover imediatamente uma secundária headless durante um switchover ou failover?
    a: Não. Adicione primeiro uma instância de banco de dados a essa secundária. Headless significa que a secundária tem armazenamento, mas nenhuma instância de banco de dados.
  aurora-047:
    q: Um banco de dados global do Aurora garante atraso de replicação inferior a um segundo, de modo que um failover de Região não planejado não perca dados?
    a: |-
      Não. A replicação é assíncrona; o RPO de um failover não planejado costuma ser de alguns segundos.
      Um switchover sincroniza primeiro e tem RPO zero.
  aurora-048:
    q: Uma equipe planeja uma estratégia de recuperação do Aurora Global Database. O que RPO e RTO medem?
    a: O RPO mede a perda de dados aceitável em tempo. O RTO mede o tempo necessário para retomar o serviço após uma interrupção.
  aurora-054:
    q: O Aurora Global Database garante atraso de replicação entre Regiões inferior a um segundo?
    a: Não. A replicação baseada em armazenamento normalmente leva menos de um segundo, mas esse valor não é uma garantia.
  aurora-055:
    q: A Região primária de um Aurora Global Database falha. Como a equipe deve escolher uma Região secundária para minimizar a perda de dados?
    a: Escolha a secundária com o menor atraso de replicação. Gravações não replicadas podem ser perdidas durante o failover.
  aurora-056:
    q: Depois que um Aurora Global Database conclui um failover gerenciado para uma Região secundária, o que acontece com as outras secundárias e com a primária antiga recuperada?
    a: |-
      O failover gerenciado reconstrói os outros clusters secundários e readiciona a primária antiga recuperada como secundária.
      Você pode usar o switchover posteriormente para retornar a função primária à Região original.
  aurora-085:
    q: Um cluster Amazon Aurora movimentado precisa de cópias em outras Regiões sem carga extra em seu gravador. Por que preferir o Aurora Global Database à replicação por binlog?
    a: |-
      **A camada de armazenamento replica os dados, não o mecanismo de banco de dados**, portanto as instâncias de banco de dados mantêm seus recursos para a aplicação.
      Seu atraso costuma ser inferior a um segundo, enquanto o atraso do binlog pode crescer sem limite.
  aurora-091:
    q: A Região primária de um banco de dados global do Aurora falha e o Route 53 envia os usuários para outra Região. A aplicação pode gravar lá?
    a: |-
      Não até que alguém, ou uma automação, inicie o failover entre Regiões.
      O cluster secundário fica somente leitura até então. A recuperação pode levar minutos.
diagrams:
  aurora-global-switchover:
    title: O switchover planejado sincroniza antes de alterar o gravador
    nodes:
      n0:
        label: Região primária
        sub: gravador atual
      n1:
        label: Região secundária
        sub: sincronizar primeiro
      n2:
        label: Nova primária
        sub: promover gravador de destino
      n3:
        label: Endpoint global
        sub: acompanha nova primária
    steps:
      - O Aurora sincroniza a secundária selecionada antes de um switchover planejado.
      - A primária antiga torna-se somente leitura e o destino assume a função primária.
      - O endpoint gravador global aponta para a nova primária; observe a alteração de DNS antes de retomar as gravações.
---
O Aurora Global Database mantém cópias de um banco de dados em várias Regiões usando replicação assíncrona, o que significa que uma gravação pode ser confirmada antes de uma secundária recebê-la. O switchover move a função primária durante uma operação planejada; o failover recupera de uma interrupção que impede a sincronização normal.

O objetivo de ponto de recuperação (RPO) mede quantos dados recentes podem ser perdidos, expressos em tempo. O objetivo de tempo de recuperação (RTO) mede quanto tempo o serviço leva para ser retomado.

### Como funciona

1. Prepare uma secundária com instâncias de banco de dados e versões compatíveis do mecanismo. As operações gerenciadas exigem versões principais e secundárias correspondentes; as diferenças de patch permitidas dependem da versão. Uma secundária headless, ou seja, armazenamento sem instâncias de banco de dados, precisa de uma instância antes da promoção.
2. Para uma movimentação planejada, use o switchover. O Aurora sincroniza o destino, torna a primária antiga somente leitura e promove um gravador na Região de destino. A topologia permanece intacta e o RPO é zero, embora a troca de função interrompa brevemente o serviço.
3. Em caso de interrupção, interrompa as gravações da aplicação na primária antiga e selecione a secundária com menor atraso. O failover gerenciado não aguarda a sincronização e pode perder gravações não replicadas. O write fencing, tentativa do Aurora de bloquear gravações na primária antiga, é de melhor esforço; split-brain significa que ambos os lados podem aceitar gravações.
4. Use o endpoint gravador global, o nome de host estável que acompanha a Região primária. Confirme as alterações de DNS, garantindo que o nome de host resolva para o novo destino, antes de retomar as gravações. Com o RDS Proxy, use o endpoint de proxy de leitura/gravação associado à nova primária.
5. Alinhe grupos de parâmetros, monitoramento e integrações de serviço regionais. Eles não são herdados. O failover gerenciado reconstrói as outras secundárias e readiciona a primária antiga recuperada como secundária; um switchover posterior pode retornar a função primária.

| Opção de recuperação | Comportamento dos dados e da operação |
|---|---|
| Switchover | Sincroniza antes; troca planejada com RPO zero |
| Failover gerenciado | Promove sem esperar a sincronização; possível perda de dados |
| Snapshot de cluster copiado | Restaura dados de backup em outra Região |
| Cópia entre Regiões do AWS Backup | Gera um ponto de recuperação copiado; cópias contínuas viram snapshots sem PITR |

A recuperação pontual (PITR) significa restaurar para um horário selecionado dentro do histórico de backup retido. O Aurora não pode replicar nativamente backups automatizados entre Regiões. Use snapshots de cluster copiados, cópias compatíveis do AWS Backup ou replicação de banco de dados para recuperação regional.

Para notificações de eventos, configure uma assinatura de eventos do Aurora com recursos, categorias de eventos e um tópico do SNS. O tópico deve permitir a publicação de eventos do RDS; sua política pode restringir recursos de origem ou permitir notificações entre contas.

### Dicas para a prova

- Se a questão mencionar que os dados devem permanecer em Regiões permitidas, pense em cada secundária do Aurora Global Database, pois cada uma recebe uma cópia dos dados primários.
- Se a questão mencionar combinar o Parallel Query do Aurora MySQL 5.7 com um banco de dados global, pense em uma configuração compatível, pois a AWS oferece suporte a esses recursos juntos.
- Se a questão mencionar que a replicação por binlog entre Regiões está ficando para trás, pense em carga de trabalho e atraso de rede, pois o atraso da replicação lógica pode crescer sem limite.
- Se a questão mencionar que o Aurora Global Database deve replicar entre Regiões, pense em replicação baseada em armazenamento, pois sua latência típica é inferior a um segundo, mas não é um máximo garantido.
- Se a questão mencionar que uma movimentação planejada da Região primária deve evitar perda de dados, pense em switchover, pois o destino sincroniza primeiro.
- Se a questão mencionar que uma Região primária está indisponível, pense em failover para a secundária com menor atraso, pois aguardar a sincronização da Região com falha não é o caminho de recuperação.
- Se a questão mencionar recuperação regional a partir de backup, pense em snapshots de cluster copiados ou cópias compatíveis do AWS Backup, pois o Aurora não tem replicação nativa de backup automatizado entre Regiões.
- Se a questão mencionar que eventos do banco de dados devem notificar fluxos de trabalho de recuperação, pense em assinaturas de eventos para o SNS, pois elas publicam categorias de eventos selecionadas a partir de recursos selecionados.

### Para lembrar

- RPO do switchover: 0. O failover pode perder gravações não replicadas; --allow-data-loss aceita isso.
- Grupos de parâmetros, alarmes e integrações de serviço precisam de alinhamento regional.
- RPO de failover não planejado: normalmente segundos.
- A replicação do Global Database ocorre na camada de armazenamento e tem pouco impacto no cluster primário.

> **Pegadinha:** A replicação global é assíncrona. Um nome de endpoint inalterado não elimina a perda na replicação nem as preocupações com propagação de DNS durante o failover.
