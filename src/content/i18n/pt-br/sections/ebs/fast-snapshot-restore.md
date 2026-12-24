---
source: fe7908cb06dc
title: Fast snapshot restore
facts:
  initialization: Um volume EBS restaurado de um snapshot baixa os blocos do snapshot antes de atingir o desempenho total; a inicialização pode aumentar a latência de I/O.
  fsr: O Fast snapshot restore (FSR) cria um volume totalmente inicializado a partir de um snapshot, evitando a penalidade de latência no primeiro acesso aos blocos dentro dos limites de desempenho suportados.
  placement: Habilite o FSR separadamente para cada snapshot e AZ de destino; restaure o volume em uma AZ habilitada.
  inheritance: Cópias de snapshots e novos snapshots de volumes restaurados não herdam o FSR.
  quota: O FSR tem cota de 5 snapshots habilitados por Região, incluindo snapshots próprios e compartilhados habilitados pela conta.
  billing: O FSR é cobrado por minuto para cada par snapshot-AZ habilitado, com mínimo de uma hora.
  size: O FSR suporta snapshots de até 16 TiB.
  performance: O benefício completo do FSR se aplica até 64000 IOPS provisionados e 1000 MiB/s; acima desses níveis, a AWS recomenda inicializar o volume para obter desempenho máximo.
  credits: Cada par snapshot-AZ do FSR possui créditos de criação de volume; cada volume restaurado consome um crédito e créditos insuficientes fazem o volume ser criado sem os benefícios do FSR.
  state: O estado habilitado do FSR com créditos suficientes de criação de volume fornece o benefício completo de desempenho na restauração.
  manual: Você pode inicializar manualmente um volume restaurado de snapshot lendo seus blocos antes de usá-lo na carga de trabalho.
  rate: Uma taxa de inicialização provisionada de 100 a 300 MiB/s baixa os blocos do snapshot após a criação para oferecer um tempo de inicialização previsível.
  automation: Agendamentos de snapshot do DLM podem habilitar o FSR nas AZs selecionadas e controlar por quanto tempo ou quantos snapshots o mantêm.
cards:
  ebs-008:
    q: O que o EBS Fast snapshot restore oferece, e como ele é delimitado e cobrado?
    a: Um volume restaurado totalmente inicializado dentro dos limites suportados. Habilite-o por snapshot e AZ. A cobrança é por minuto por par snapshot-AZ, com mínimo de uma hora; a cota é de 5 snapshots habilitados por Região.
  ebs-009:
    q: Uma equipe copia um snapshot EBS com FSR habilitado e cria um novo snapshot do volume restaurado. Os novos snapshots herdam o FSR?
    a: Não. Habilite o FSR explicitamente para cada snapshot em cada AZ necessária.
  ebs-014:
    q: Um banco de dados restaurado de EBS deve evitar a penalidade de desempenho na primeira leitura durante o failover. O que a equipe deve preparar?
    a: Habilite o FSR no snapshot de recuperação na AZ de recuperação antes de criar o volume, verifique o estado habilitado e os créditos de criação, e mantenha-se dentro dos limites de desempenho suportados. O DLM pode automatizar o FSR para novos snapshots.
  ebs-034:
    q: Um plano de recuperação de EBS permite tempo para inicializar os discos, mas precisa de uma taxa de download previsível. Qual alternativa ao FSR se aplica?
    a: Especifique uma taxa de inicialização provisionada de 100 a 300 MiB/s ao criar volumes a partir de snapshots. O download ainda ocorre após a criação.
---
O Fast snapshot restore (FSR) prepara um snapshot EBS para que os volumes restaurados já iniciem totalmente inicializados. Inicialização significa carregar os blocos do snapshot no volume. O FSR evita a latência de carregar um bloco no seu primeiro acesso, dentro dos limites de desempenho suportados.

### Como funciona

1. Habilite o FSR para o snapshot de recuperação específico em cada Zona de Disponibilidade (AZ) de destino.
2. Aguarde o estado `enabled` e verifique os créditos de criação de volume, que são a cota permitida para criar volumes inicializados a partir daquele snapshot naquela AZ.
3. Crie o volume na AZ habilitada. Cada restauração com FSR consome um crédito; créditos insuficientes criam o volume sem os benefícios do FSR.
4. Prepare cada novo snapshot ou cópia separadamente. O DLM pode habilitar o FSR para snapshots gerados por um agendamento.

| Método de inicialização | Quando os dados carregam | Requisito útil |
|---|---|---|
| FSR | Preparado para criação de volume já inicializado | Desempenho imediato na restauração dentro dos limites do FSR |
| Taxa de inicialização provisionada | Após a criação, de 100 a 300 MiB/s | Tempo de inicialização previsível |
| Inicialização manual | Leitura dos blocos após a criação | Preparar o disco restaurado antes da carga de trabalho |

### Dicas para a prova

- Se a questão mencionar que um banco de dados restaurado fica lento nas leituras iniciais e precisa iniciar com desempenho total, pense em FSR, pois o volume restaurado já inicia inicializado dentro dos limites suportados.
- Se a questão mencionar que a cópia de um snapshot com FSR não tem o benefício, pense em habilitação explícita, pois cópias não herdam o FSR.

### Para lembrar

- Escopo: um snapshot e uma AZ por habilitação do FSR.
- Cota: 5 snapshots habilitados por Região, incluindo snapshots compartilhados com a conta.
- Cobrança: por minuto por par snapshot-AZ, com mínimo de uma hora.
- Tamanho do snapshot: no máximo 16 TiB.
- Benefício completo de desempenho: até 64000 IOPS e 1000 MiB/s. Acima disso, inicialize o volume conforme recomendado pela AWS.

> **Pegadinha:** Uma solicitação de habilitação não basta. Verifique o estado `enabled`, os créditos, a AZ de destino e o desempenho suportado do volume antes de depender do FSR para recuperação.
