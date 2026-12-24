---
source: 6048e6edc200
title: Serviços de migração
facts:
  mgn: O AWS Application Migration Service, agora chamado AWS Transform MGN, automatiza a migração de servidores físicos, virtuais e na nuvem para a AWS com tempo de inatividade mínimo, normalmente com janelas de transição (cutover) de minutos.
  mgn-replication: O AWS Transform MGN replica continuamente os servidores de origem em nível de bloco e os converte para execução na AWS.
  mgn-rehost: O AWS Application Migration Service é o principal serviço recomendado pela AWS para migrações lift-and-shift.
  ads: O AWS Application Discovery Service planeja migrações coletando dados de uso e configuração sobre servidores e bancos de dados locais (on-premises), incluindo conexões de rede entre servidores.
  ads-closed: O AWS Application Discovery Service foi encerrado para novos clientes em 7 de novembro de 2025; o AWS Transform oferece recursos semelhantes.
  ads-collectors: O Application Discovery Service Agentless Collector é um appliance OVA implantado no VMware vCenter que reporta o desempenho e a utilização das VMs sem agentes por VM, mas não consegue visualizar processos nem conexões de rede; o Discovery Agent, instalado em cada servidor, também coleta esses dados.
  vm-export: O VM Import/Export pode exportar a maioria das instâncias EC2 como VMs para Citrix Xen, Microsoft Hyper-V ou VMware vSphere, armazenando a imagem no S3; instâncias com Windows, SQL Server ou software do AWS Marketplace não podem ser exportadas.
  datasync: O AWS DataSync move dados de arquivos e objetos para dentro, para fora e entre serviços de armazenamento da AWS.
  discovery-agent-ec2: O Application Discovery Agent pode ser executado em instâncias Amazon EC2 e em servidores locais compatíveis.
  vm-export-formats: O VM Import/Export oferece suporte aos formatos de exportação de imagem VHD, VMDK e raw.
  migration-retire: O AWS Migration Hub e o AWS Application Discovery Service serão descontinuados em 31 de março de 2027; a AWS recomenda migrar para o AWS Transform.
cards:
  cloud-adoption-023:
    q: Qual serviço da AWS é recomendado primeiro pela AWS para uma migração lift-and-shift de servidores?
    a: AWS Application Migration Service (AWS Transform MGN).
  cloud-adoption-019:
    q: Qual serviço da AWS faz rehost de servidores físicos, virtuais e na nuvem na AWS com replicação contínua em nível de bloco e transições curtas?
    a: AWS Application Migration Service, agora chamado AWS Transform MGN.
  cloud-adoption-020:
    q: Qual serviço da AWS coletava dados de configuração, uso e conexões de rede de servidores locais para planejar uma migração?
    a: AWS Application Discovery Service. Foi encerrado para novos clientes em 7 de novembro de 2025 e **será descontinuado em 31 de março de 2027**; migre para o AWS Transform.
  cloud-adoption-039:
    q: Qual serviço da AWS transfere arquivos ou objetos entre sistemas de armazenamento e serviços de armazenamento da AWS?
    a: AWS DataSync.
  cloud-adoption-040:
    q: O AWS Application Discovery Agent pode ser instalado em uma instância EC2 além de um servidor local?
    a: Sim. O agente oferece suporte a instâncias EC2 e servidores locais compatíveis.
  cloud-adoption-041:
    q: Uma empresa precisa mover servidores locais inteiros para a AWS, e não apenas seus arquivos. Ela deve usar o AWS Transform MGN ou o AWS DataSync?
    a: AWS Transform MGN. Ele replica servidores inteiros e os executa na AWS, enquanto o DataSync move dados de arquivos e objetos.
---
Os serviços de migração da AWS ajudam a descobrir servidores locais e movê-los para a AWS. Alguns foram renomeados ou encerrados para novos clientes, portanto as questões da prova podem usar os nomes antigos.

### Como funciona

1. **Descoberta:** o AWS Application Discovery Service coleta configuração, uso e conexões de rede dos servidores para planejar migrações.
2. **Mover servidores:** o AWS Application Migration Service replica os servidores continuamente e os executa na AWS com transições curtas.

| Serviço | Etapa | Status (novembro de 2026) |
|---|---|---|
| AWS Application Discovery Service | Descoberta | Sem novos clientes desde 7 de novembro de 2025; encerra em 31 de março de 2027 |
| AWS Application Migration Service | Mover servidores (rehost) | Agora chamado AWS Transform MGN |

O AWS Transform oferece recursos semelhantes aos do Application Discovery Service.

O AWS DataSync transfere dados de arquivos ou objetos entre sistemas de armazenamento. O Discovery Agent oferece suporte a EC2 e servidores locais compatíveis. O VM Import/Export suporta exportações nos formatos VHD, VMDK e raw.

### Dicas para a prova

- Se a questão mencionar lift-and-shift de servidores com tempo de inatividade mínimo, pense em AWS Application Migration Service.
- Se a questão mencionar descobrir servidores locais e suas dependências, pense em AWS Application Discovery Service.
- Se a questão mencionar transferir arquivos ou objetos entre sistemas de armazenamento, pense em AWS DataSync, pois ele move dados de arquivos e objetos para dentro, para fora e entre serviços de armazenamento da AWS.

### Para lembrar

- As transições do Application Migration Service normalmente levam minutos.
- O Application Discovery Service parou de aceitar novos clientes em 7 de novembro de 2025 e será descontinuado em 31 de março de 2027.

> **Pegadinha:** O Application Discovery Service foi encerrado para novos clientes em 7 de novembro de 2025. O AWS Transform oferece recursos semelhantes.
