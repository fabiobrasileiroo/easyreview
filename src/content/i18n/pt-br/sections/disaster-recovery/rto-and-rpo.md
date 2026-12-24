---
source: b99b53faa04d
title: RTO e RPO
facts:
  rto: O objetivo de tempo de recuperação (RTO) é o maior intervalo aceitável entre a interrupção do serviço e a sua restauração.
  rpo: O objetivo de ponto de recuperação (RPO) limita a idade aceitável dos últimos dados recuperáveis quando o serviço é interrompido.
  business-targets: Defina os objetivos de recuperação com base no impacto nos negócios, custo, dependências e requisitos de conformidade.
  backup-interval: A frequência de backup determina o ponto recuperável para um plano de recuperação baseado em backup.
  async-loss: A replicação assíncrona do Aurora Global Database pode perder alterações não replicadas durante um failover não planejado; a perda depende do atraso de replicação.
  measure-recovery: Teste os caminhos de recuperação para comprovar que a carga de trabalho se recupera dentro da meta de tempo e até o estado de dados exigido.
  independent-targets: O RTO limita o tempo de inatividade, enquanto o RPO limita a perda de dados; escolher uma meta mais rígida do que o negócio exige aumenta o custo e a complexidade.
  disaster-recovery: A recuperação de desastres prepara uma carga de trabalho para responder a uma interrupção grave usando objetivos de negócios para tempo de inatividade e perda de dados.
  synchronous-zero-rpo: A replicação síncrona confirma as alterações no site de recuperação antes de concluir a gravação na origem e pode atingir RPO zero.
  synchronous-latency: A replicação síncrona adiciona a latência de rede entre os sites a cada gravação em disco.
cards:
  disaster-recovery-002:
    q: O que o RPO e o RTO medem na recuperação de desastres na AWS?
    a: O RPO limita os dados perdidos em unidades de tempo. O RTO limita por quanto tempo o serviço pode permanecer indisponível.
  disaster-recovery-008:
    q: A replicação assíncrona entre Regiões no Aurora Global Database garante perda zero de dados durante uma interrupção não planejada?
    a: Não. Alterações ainda não replicadas podem ser perdidas; avalie o atraso de replicação ao analisar a recuperação.
  disaster-recovery-016:
    q: Como uma empresa deve definir o RTO e o RPO para uma carga de trabalho na AWS?
    a: Use o impacto nos negócios e os requisitos de recuperação, incluindo dependências, custo e conformidade. Em seguida, teste o caminho de recuperação.
  disaster-recovery-017:
    q: Uma aplicação na AWS replica seus dados com frequência, mas leva horas para ser reconstruída. Um RPO baixo garante um RTO baixo?
    a: Não. O RPO limita a perda de dados; o RTO limita o tempo de inatividade. Meça todo o caminho de recuperação.
  disaster-recovery-018:
    q: Um requisito de carga de trabalho na AWS limita a idade dos dados recuperáveis e a demora até o retorno do serviço. Qual objetivo de recuperação corresponde a cada limite?
    a: O RPO limita a idade dos dados recuperáveis; o RTO limita a demora até o retorno do serviço. Teste ambos em relação às metas do negócio.
  disaster-recovery-020:
    q: Uma carga de trabalho na AWS retoma o serviço dentro da meta de tempo de inatividade, mas restaura dados mais antigos do que a janela de perda permitida. Qual objetivo não foi atingido?
    a: RPO. Atender ao RTO não garante que os dados recuperados sejam recentes o suficiente.
  disaster-recovery-040:
    q: Como a replicação síncrona pode atingir RPO zero e qual é sua contrapartida em latência?
    a: Ela confirma as alterações no site de recuperação antes de concluir a gravação na origem. Cada gravação inclui a latência de rede entre os sites.
---
A recuperação de desastres restaura uma carga de trabalho após uma interrupção grave. O objetivo de tempo de recuperação (RTO) é o tempo de inatividade que o negócio pode aceitar. O objetivo de ponto de recuperação (RPO) é a perda de dados aceitável, expressa em tempo.

### Como funciona

1. Defina ambos os objetivos a partir do impacto nos negócios, dependências e necessidades de conformidade.
2. Escolha um intervalo de backup ou design de replicação capaz de preservar dados recentes o suficiente. A replicação assíncrona copia as alterações depois que a origem as aceita, portanto algumas alterações ainda podem estar em trânsito quando ocorre uma falha.
3. Escolha um procedimento de recuperação que restaure o serviço dentro da meta de tempo de inatividade.
4. Teste o procedimento. Compare o tempo até o retorno do serviço com o RTO e a idade dos dados recuperáveis com o RPO.

### Dicas para a prova

- Se a questão mencionar RPO zero com replicação síncrona, pense em confirmação no site de recuperação antes da conclusão da gravação na origem, pois cada gravação aguarda a replicação e adiciona latência de rede.
- Se a questão mencionar que a perda de dados deve permanecer dentro de um intervalo especificado, pense em RPO, pois ele limita a idade do ponto de recuperação.
- Se a questão mencionar que o serviço deve retornar dentro de um intervalo especificado, pense em RTO, pois ele limita o tempo de inatividade.
- Se a questão mencionar que a replicação assíncrona garante nenhuma perda de gravações, pense em atraso de replicação, pois alterações não replicadas podem ser perdidas.

### Para lembrar

- O RTO mede o tempo da interrupção até a restauração.
- O RPO mede a lacuna aceitável entre os dados recuperáveis e a interrupção.
- A frequência de backup afeta o ponto recuperável. Um agendamento configurado ainda precisa de um teste de recuperação.

> **Pegadinha:** Um RPO baixo não garante restauração rápida do serviço. A atualidade dos dados e a duração da recuperação são metas distintas.
