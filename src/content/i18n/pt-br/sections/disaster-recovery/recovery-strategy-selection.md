---
source: 5c0ef131e293
title: Seleção de estratégia de recuperação
facts:
  backup-restore: O backup e restauração mantém backups e reimplanta infraestrutura, configuração e código da aplicação durante a recuperação.
  iac: A infraestrutura como código (IaC) define a infraestrutura em modelos implantáveis; a recuperação também precisa de código, configuração e imagens de máquina.
  pilot: O pilot light mantém dados replicados e recursos principais disponíveis, mas exige ações adicionais antes de processar requisições.
  warm: O warm standby mantém uma carga de trabalho funcional em capacidade reduzida e a escala para cima na recuperação.
  hot: Um warm standby totalmente escalado e atendendo toda a carga de produção é um hot standby.
  active: O multi-site active-active atende tráfego a partir de múltiplas Regiões e precisa lidar com sincronização de dados e conflitos de gravação.
  tradeoff: Selecione uma estratégia de recuperação que atenda aos objetivos de recuperação do negócio sem custo ou complexidade desnecessários.
  typical-backup: A AWS ilustra o backup e restauração com RPO em horas e RTO de até um dia; essas são faixas indicativas da estratégia.
  typical-pilot: A AWS ilustra o pilot light com RPO em minutos e RTO em dezenas de minutos.
  typical-warm: A AWS ilustra o warm standby com RPO em segundos e RTO em minutos.
  typical-active: A AWS ilustra o multi-site active-active levando RPO e RTO próximos a zero com o maior custo operacional.
  aurora-failover: A recuperação do Aurora Global Database pode levar minutos, com possível perda de dados determinada pelo atraso da replicação assíncrona.
  rds-promotion: A promoção de réplica de leitura do RDS reinicia a instância e pode levar vários minutos ou mais, dependendo do tamanho da réplica.
  dynamo-writes: As tabelas globais do DynamoDB aceitam gravações nas Regiões de réplica e copiam as alterações para as outras réplicas.
  mrec-conflicts: As tabelas globais do DynamoDB usam por padrão a consistência eventual multi-Região (MREC), que utiliza replicação assíncrona e resolução de conflitos last-writer-wins.
  aurora-writes: O encaminhamento de gravações do Aurora Global Database envia gravações de clusters secundários para o cluster primário; os dados são alterados primeiro no primário.
  test-capacity: Os testes de recuperação devem comprovar que o site secundário suporta a carga de failover e atende às metas de recuperação.
  rto: O RTO é o tempo máximo aceitável de inatividade entre a interrupção e a restauração do serviço.
  rpo: O RPO é o intervalo máximo aceitável entre os últimos dados recuperáveis e a interrupção.
  routing: As verificações de integridade do Route 53 e os controles de roteamento do ARC oferecem failover por meio de operações no plano de dados.
  backups: Mantenha backups point-in-time ou dados versionados no site de recuperação, pois a replicação contínua pode copiar alterações destrutivas.
  pilot-switched-off: No pilot light, os armazenamentos de dados replicam continuamente para a Região de recuperação enquanto os servidores de aplicação permanecem desligados; a AWS recomenda nem sequer implantá-los previamente e implantá-los via infraestrutura como código, como CloudFormation, quando o failover começar.
  pilot-golden-ami: Para EC2 em pilot light, golden AMIs, por exemplo de um pipeline do EC2 Image Builder, são copiadas antecipadamente para a Região de recuperação para que os servidores possam ser iniciados lá.
  pilot-promote: Fazer failover para uma réplica de leitura do RDS entre Regiões significa promovê-la a primária; para motores diferentes do Aurora, isso leva alguns minutos e inclui uma reinicialização.
  lb-reroute: Um balanceador de carga na frente de recursos de computação em várias Zonas de Disponibilidade pode enviar tráfego para instâncias íntegras quando uma zona tiver problemas.
  state-replication: Quando uma carga de trabalho mantém estado em volumes EBS ou armazenamento de instância, você mesmo deve gerenciar a replicação entre Zonas de Disponibilidade.
cards:
  disaster-recovery-003:
    q: Como as estratégias de recuperação de desastres da AWS progridem do menor custo para a recuperação típica mais rápida?
    a: Backup e restauração, pilot light, warm standby e depois multi-site active-active. Esses padrões trocam custo e complexidade por RTO e RPO típicos menores; meça a carga de trabalho.
  disaster-recovery-004:
    q: O que um plano de backup e restauração da AWS deve preservar além dos dados da aplicação?
    a: Modelos de infraestrutura, código da aplicação, configurações e imagens de máquina necessários para reimplantar a carga de trabalho.
  disaster-recovery-005:
    q: O que diferencia a recuperação de desastres pilot light da warm standby na AWS?
    a: O warm standby consegue processar tráfego imediatamente em capacidade reduzida. O pilot light precisa primeiro iniciar ou implantar recursos adicionais.
  disaster-recovery-006:
    q: Como warm standby, hot standby e multi-site active-active diferem na recuperação de desastres da AWS?
    a: O warm standby opera em capacidade reduzida. O hot standby tem capacidade total pronta. O multi-site active-active atende tráfego de múltiplas Regiões durante a operação normal.
  disaster-recovery-010:
    q: Como um plano de recuperação deve comparar o failover do Aurora Global Database com a promoção de réplica de leitura do RDS?
    a: A recuperação do Aurora pode levar minutos e perder alterações não replicadas. A promoção no RDS reinicia a réplica e pode levar vários minutos ou mais. Teste a carga de trabalho completa em vez de presumir uma duração fixa.
  disaster-recovery-011:
    q: Como as gravações em tabelas globais do DynamoDB diferem do encaminhamento de gravações do Aurora Global Database?
    a: As réplicas do DynamoDB aceitam gravações em suas próprias Regiões. Clusters secundários do Aurora encaminham gravações para um único cluster primário. Tabelas MREC padrão do DynamoDB resolvem conflitos simultâneos usando last writer wins.
  disaster-recovery-014:
    q: Uma carga de trabalho na AWS tem orçamento de recuperação apertado e tolera reconstrução a partir de backups. Qual padrão de recuperação de desastres a equipe deve avaliar primeiro?
    a: Backup e restauração. Preserve os dados de recuperação, os modelos de infraestrutura e a configuração da aplicação e, em seguida, teste se a reconstrução atende a ambos os objetivos.
  disaster-recovery-015:
    q: Uma aplicação na AWS precisa de uma Região secundária funcional antes de uma falha, mas não justifica capacidade total em standby. Qual padrão de recuperação de desastres se encaixa?
    a: Warm standby. Mantenha uma cópia funcional em capacidade reduzida e teste o escalonamento dela para a carga de failover.
  disaster-recovery-021:
    q: Uma aplicação active-active na AWS perde uma Região. A recuperação está concluída apenas porque a outra Região já estava atendendo tráfego?
    a: Não. Verifique se a implantação sobrevivente suporta a carga de failover e se a sincronização de dados e o tratamento de conflitos de gravação atendem aos requisitos.
  disaster-recovery-035:
    q: Uma empresa quer o DR de menor custo para uma camada web em EC2 e um banco de dados RDS cujo RTO permite minutos para reconstruir servidores. O que deve existir na Região de recuperação antes de um desastre e o que acontece no failover?
    a: Mantenha lá uma réplica de leitura do RDS entre Regiões e cópias das golden AMIs. No failover, implante a camada web a partir de um template do CloudFormation, promova a réplica e aponte o DNS para a nova pilha.
  disaster-recovery-057:
    q: Um balanceador de carga distribui tráfego entre instâncias EC2 em duas Zonas de Disponibilidade, e cada instância mantém dados de usuário em seu próprio volume. A carga de trabalho está preparada para a perda de uma zona?
    a: |-
      Apenas o tráfego está. O balanceador de carga move requisições para instâncias íntegras, mas os dados na zona com falha ficam ausentes.
      Mantenha o estado em um serviço que replique entre zonas.
diagrams:
  dr-failover-pilot-warm:
    title: Failover para uma Região de recuperação (pilot light ou warm standby)
    nodes:
      app1:
        label: Frota da aplicação
        sub: capacidade total
        info: Atende todo o tráfego durante a operação normal.
      db1:
        label: Banco de dados primário
        sub: leitura/gravação
        info: O banco de dados primário aceita gravações. Este exemplo usa replicação assíncrona para uma Região de recuperação.
      dns:
        sub: roteamento de failover
        info: Verificações de integridade do Route 53 podem fazer failover automaticamente. Controles de roteamento do **Application Recovery Controller** fornecem uma chave liga/desliga no plano de dados para failover manual.
      app2:
        label: Aplicação em standby
        sub: desligada ou reduzida
        info: "**Pilot light**: os servidores não estão em execução, apenas peças principais existem, então você os inicia e escala. **Warm standby**: uma pequena frota funcional já está em execução, então você apenas escala para cima."
      db2:
        label: Banco de dados réplica
        sub: sempre ativo
        info: A réplica recebe alterações de forma assíncrona. Alterações não replicadas podem ser perdidas durante o failover. Mantenha também backups point-in-time.
    groups:
      - Região primária
      - Região de recuperação
    edges:
      db1>db2: replicação assíncrona
      dns>app1: normal
      dns>app2: failover
    steps:
      - Replique dados continuamente mantendo a infraestrutura principal pronta na Região de recuperação.
      - Durante a operação normal, o Route 53 direciona os clientes para a Região primária.
      - No failover, promova a réplica, escale para cima a frota em standby e redirecione o tráfego para a Região de recuperação.
---
Uma estratégia de recuperação de desastres define quanto de uma carga de trabalho fica pronto no site de recuperação antes de uma falha. Escolha-a considerando o tempo de inatividade aceitável, a perda de dados aceitável e o custo de manter essa prontidão.

### Como funciona

1. Defina o objetivo de tempo de recuperação (RTO), que é a inatividade aceitável, e o objetivo de ponto de recuperação (RPO), que é a perda de dados aceitável em tempo.
2. Selecione o nível de preparação abaixo. Infraestrutura como código (IaC) significa modelos capazes de recriar a infraestrutura; mantenha também código da aplicação, configurações e imagens de máquina disponíveis.
3. Teste a recuperação de dados e a capacidade da aplicação de suportar a carga de failover. As faixas abaixo descrevem padrões, não um resultado garantido para a carga de trabalho.

| Estratégia | Pronto antes da falha | Ação de recuperação | RPO / RTO indicativos |
|---|---|---|---|
| Backup e restauração | Backups e material de implantação | Reconstruir e restaurar | Horas / até um dia |
| Pilot light | Replicação de dados e infraestrutura principal | Implantar ou iniciar os recursos de aplicação ausentes e depois escalar | Minutos / dezenas de minutos |
| Warm standby | Carga de trabalho funcional em capacidade reduzida | Escalar para cima | Segundos / minutos |
| Multi-site active-active | Cargas atendendo tráfego em múltiplas Regiões | Usar Regiões sobreviventes | Próximo a zero / próximo a zero, com maior custo |

O hot standby é um warm standby escalado para atender toda a carga de produção. O multi-site active-active também exige sincronização de dados e tratamento de conflitos de gravação simultânea. Tabelas globais do DynamoDB aceitam gravações regionais. O modo padrão de consistência eventual multi-Região (MREC) copia alterações de forma assíncrona e resolve conflitos simultâneos com last writer wins, que mantém a versão do item com o carimbo de data/hora interno mais recente. O encaminhamento de gravações do Aurora Global Database envia gravações secundárias para o cluster primário.

### Dicas para a prova

- Se a questão mencionar que a cópia de recuperação não consegue processar requisições até que os recursos da aplicação sejam iniciados, pense em pilot light, pois apenas os recursos principais estão prontos.
- Se a questão mencionar que uma pequena pilha funcional já atende requisições, pense em warm standby, pois a recuperação precisa principalmente de mais capacidade.
- Se a questão mencionar que cada Região precisa aceitar gravações no banco de dados, pense em tabelas globais do DynamoDB, pois o encaminhamento de gravações do Aurora ainda altera os dados no primário.
- Se a questão mencionar que o orçamento é apertado e a reconstrução atende às metas, pense em backup e restauração, pois uma estratégia mais rígida gera custo desnecessário.
- Se a questão mencionar DR de menor custo em que apenas os dados e imagens de servidor podem existir na Região de recuperação, pense em pilot light com infraestrutura como código, pois os servidores são implantados a partir de modelos apenas no failover.

### Para lembrar

- O warm standby se torna hot standby quando totalmente escalado e atendendo toda a carga de produção.
- A recuperação não planejada do Aurora pode levar minutos e perder alterações não replicadas. A promoção de réplica de leitura do RDS inclui reinicialização e pode levar vários minutos ou mais.
- Meça a recuperação completa, incluindo dados, capacidade da aplicação e movimentação de tráfego.
- Um balanceador de carga move tráfego, não dados.

> **Pegadinha:** O RTO típico de uma estratégia não é uma garantia. O tempo de promoção do banco de dados por si só não define o RTO da aplicação.
