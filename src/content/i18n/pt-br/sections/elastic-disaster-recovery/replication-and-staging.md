---
source: babcf4875155
title: Replicação e staging
facts:
  agent: O AWS Replication Agent copia continuamente as alterações de blocos de disco dos servidores de origem para uma área de staging de destino.
  staging: A sub-rede da área de staging fica em uma conta e Região da AWS selecionadas e usa armazenamento e computação mínima para replicação contínua.
  volumes: Os servidores de replicação gravam os blocos recebidos nos volumes EBS anexados.
  conversion: A orquestração de recuperação cria volumes a partir dos dados replicados e converte servidores fora da AWS para inicializar nativamente no EC2.
  rpo: O RPO mede quão recentes são os últimos dados replicados consistentes com falhas; um RPO em nível de segundos depende de largura de banda de rede e taxa de transferência de staging suficientes.
  memory: Dados de aplicações mantidos apenas na memória não são replicados até serem gravados nos volumes de origem.
  rto: O RTO é o tempo para recuperar o serviço; o tempo de recuperação do DRS depende da inicialização do SO, das aplicações, do desempenho da instância e do desempenho do volume.
  minutes: O DRS pode iniciar instâncias de recuperação em minutos usando o estado recente do servidor ou um ponto no tempo anterior.
  ports: O DRS usa TCP 1500 dos servidores de origem para os servidores de replicação para transferência de dados e TCP 443 para comunicação com o serviço.
  pit: A recuperação pontual (point-in-time) do DRS usa snapshots EBS consistentes com falhas dos volumes de origem replicados.
  minute-policy: A política fixa de snapshots por minuto retém um ponto de recuperação a cada 10 minutos durante a hora anterior.
  hour-policy: A política fixa de snapshots por hora retém pontos de recuperação horários durante as 24 horas anteriores.
  day-policy: A retenção diária de snapshots pontuais é configurável de 1 a 365 dias.
  subnet: As instâncias de simulação e recuperação usam a sub-rede especificada no modelo de execução do EC2 associado ao servidor de origem.
  lag: Atraso persistente na replicação pode indicar largura de banda de rede insuficiente e precisa de investigação.
cards:
  elastic-disaster-recovery-002:
    q: Servidores locais precisam de pontos de recuperação de dados em nível de segundos com computação limitada em execução no site de recuperação. Qual serviço da AWS se encaixa?
    a: Elastic Disaster Recovery. Ele replica continuamente blocos de disco para uma área de staging e pode iniciar instâncias de recuperação em minutos. A taxa de transferência da rede e da área de staging precisa acompanhar as gravações.
  elastic-disaster-recovery-003:
    q: Como o AWS Elastic Disaster Recovery transforma discos de servidores replicados em instâncias de recuperação em execução?
    a: O agente copia as alterações de disco para volumes EBS de staging. A orquestração de recuperação cria volumes de recuperação, converte servidores fora da AWS e inicializa instâncias EC2.
  elastic-disaster-recovery-006:
    q: Um servidor de origem protegido pelo AWS DRS grava mais rápido do que a largura de banda de replicação disponível. O que acontece com seu ponto de recuperação?
    a: Ele fica mais antigo conforme a replicação atrasa. Um RPO em nível de segundos exige largura de banda de rede e taxa de transferência de staging suficientes para acompanhar as gravações na origem.
  elastic-disaster-recovery-007:
    q: O AWS Elastic Disaster Recovery preserva atualizações de banco de dados que existem apenas na RAM quando um servidor falha?
    a: Não. O DRS replica blocos de disco. Os dados precisam chegar aos volumes de origem antes de poderem ser replicados.
  elastic-disaster-recovery-008:
    q: Uma empresa precisa recuperar um servidor com o AWS Elastic Disaster Recovery usando um estado anterior após corrupção de dados. Qual opção de recuperação se encaixa?
    a: Usar a recuperação pontual (point-in-time recovery). O Elastic Disaster Recovery pode iniciar uma instância de recuperação a partir de um ponto anterior usando snapshots consistentes com falhas.
diagrams:
  drs-replication:
    title: Alterações de disco na origem chegam ao armazenamento de staging
    nodes:
      source:
        label: Servidor de origem
      replica:
        label: Replicação
      volumes:
        label: Volumes de staging
    steps:
      - O agente transfere alterações de disco para os servidores de replicação na sub-rede de staging.
      - Os servidores de replicação gravam os blocos recebidos nos volumes EBS anexados.
---
O AWS Elastic Disaster Recovery (DRS) mantém cópias dos dados em disco de servidores compatíveis na AWS para que possam ser recuperados no EC2. Sua área de staging armazena dados replicados com computação mínima enquanto a aplicação de origem continua em execução.

### Como funciona

1. Instale o AWS Replication Agent em cada servidor de origem compatível. Ele copia continuamente alterações de blocos de disco, ou seja, mudanças em partes de um disco, para a AWS.
2. Servidores de replicação na sub-rede da área de staging gravam essas alterações em volumes EBS, os discos anexados a instâncias EC2. Libere TCP 1500 para dados de replicação e TCP 443 para comunicação com o serviço.
3. Mantenha pontos de recuperação pontuais (point-in-time), que são snapshots consistentes com falhas que preservam os dados gravados em disco. Dados mantidos apenas na memória não estão presentes.
4. Para uma simulação ou recuperação, o DRS cria volumes de recuperação e converte servidores fora da AWS para inicializar no EC2. O modelo de execução do servidor de origem seleciona a sub-rede de recuperação.

### Dicas para a prova

- Se a questão mencionar replicar servidores locais compatíveis para a AWS com computação permanente mínima, pense na área de staging do DRS, pois ela mantém o armazenamento replicado antes de iniciar as instâncias de recuperação.
- Se a questão mencionar que a replicação fica para trás após o aumento no tráfego de gravação, pense em largura de banda e taxa de transferência de staging, pois a replicação precisa acompanhar as gravações em disco na origem.
- Se a questão mencionar recuperar um estado anterior do servidor, pense em snapshots pontuais (point-in-time), pois a recuperação pode usar um ponto de recuperação em disco anterior.

### Para lembrar

- O RPO, objetivo de ponto de recuperação, mede quantos dados recentes podem ser perdidos. Pontos de recuperação em nível de segundos dependem da capacidade de replicação.
- O RTO, objetivo de tempo de recuperação, refere-se ao tempo de recuperação. O DRS pode iniciar em minutos; a inicialização do SO, as aplicações e o desempenho de destino afetam o tempo total.
- Os agendamentos fixos retêm pontos a cada 10 minutos para a hora anterior e de hora em hora para as 24 horas anteriores.
- A retenção diária de snapshots pode ser configurada de 1 a 365 dias.

> **Pegadinha:** A replicação bem-sucedida do disco não preserva o estado da aplicação existente apenas na memória. Um ponto de recuperação consistente com falhas contém os dados gravados nos volumes replicados.
