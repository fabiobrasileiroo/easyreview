---
source: 3ffe00f98ca3
title: Tipos de volume
facts:
  running-root-persistence: O comando modify-instance-attribute do EC2 pode definir DeleteOnTermination como false para o volume raiz de uma instância em execução.
  stop-before-root-detach: Uma instância EC2 deve ser parada antes que seu volume raiz EBS possa ser desanexado.
  block-storage: Um volume EBS é anexado a uma instância EC2 e pode ser usado como um disco local; o EBS oferece tipos de volume SSD e HDD.
  gp3-independent: O gp3 permite provisionar desempenho independentemente do tamanho do volume e não usa desempenho de intermitência.
  gp3-baseline: O armazenamento gp3 inclui 3000 IOPS e 125 MiB/s de taxa de transferência; provisionar qualquer uma dessas dimensões acima dessa linha de base adiciona uma cobrança separada.
  gp2-baseline: O desempenho de linha de base do gp2 escala a 3 IOPS por GiB, com mínimo de 100 e máximo de 16000 IOPS.
  gp2-credits: Volumes gp2 pequenos com linha de base abaixo de 3000 IOPS podem atingir pico de 3000 IOPS enquanto houver créditos de E/S; BurstBalance informa os créditos restantes.
  io2: O io2 Block Express é adequado para cargas de trabalho exigentes que precisam de maior durabilidade do que o General Purpose SSD e, em instâncias baseadas em Nitro, visa latência média abaixo de 500 microssegundos para E/S de 16 KiB.
  io2-date: Desde 30 de abril de 2025, todos os volumes io2 novos e existentes usam Block Express.
  sc1: O Cold HDD (sc1) destina-se a grandes volumes de dados sequenciais acessados com pouca frequência, a um custo menor que o st1.
  elastic-change: O Elastic Volumes pode migrar um volume gp2 para gp3 e modificar tipo, IOPS e taxa de transferência sem interromper sua instância EC2.
  defaults: O console create-volume usa gp3 como padrão; ferramentas de linha de comando, API e SDK usam gp2 como padrão.
  io1: Volumes io1 são adequados para cargas de trabalho críticas e intensivas em E/S que precisam de baixa latência e taxa de IOPS provisionadas, especialmente bancos de dados que exigem desempenho consistente de armazenamento.
  auto-mode: O EKS Auto Mode não exige a instalação do controlador EBS CSI e usa o provisionador ebs.csi.eks.amazonaws.com separadamente do driver CSI padrão.
  storage-class: Uma StorageClass do EKS Auto Mode define configurações de provisionamento de volume, como tipo de volume e criptografia.
  delete-on-termination: "O atributo DeleteOnTermination decide se um volume EBS é excluído quando sua instância é encerrada: um volume raiz anexado na inicialização é excluído por padrão, enquanto um volume de dados anexado após a inicialização é preservado."
  io1-ratio: Volumes io1 permitem no máximo 50 IOPS provisionadas por GiB, de 100 a 64.000 IOPS por volume; o io2 Block Express permite 1.000 IOPS por GiB, até 256.000 IOPS.
  gp3-max: O gp3 pode ser provisionado até 80.000 IOPS (500 IOPS por GiB) e 2.000 MiB/s de taxa de transferência.
  gp-sizes: Um volume gp2 pode ter de 1 GiB a 16 TiB de tamanho. Um volume gp3 pode ter de 1 GiB a 64 TiB, ou no máximo 16 TiB no Outposts.
  piops-sizes: Volumes io1 variam de 4 GiB a 16 TiB; o io2 Block Express chega a 64 TiB e 4.000 MiB/s de taxa de transferência.
  az-replication: "Volumes EBS Single-AZ replicam entre servidores dentro de uma AZ: o io2 visa 99,999% de durabilidade, enquanto gp3 e gp2 visam de 99,8% a 99,9%. Volumes Multi-AZ replicam de forma síncrona para uma segunda AZ, com metas de durabilidade de 99,99999999% para io2 e 99,9999% para gp3."
  hdd-throughput: "Volumes st1 variam de 0,125 TiB a 16 TiB e usam um bucket de intermitência de taxa de transferência: linha de base de 40 MiB/s por TiB, com taxa de transferência limitada a 500 MiB/s por volume."
  st1-workload: O Throughput Optimized HDD (st1) é adequado para grandes cargas de trabalho sequenciais acessadas com frequência.
  elastic-attached: O Elastic Volumes pode modificar volumes anexados suportados sem desanexá-los.
  windows-nvme: Após ampliar um volume EBS NVMe no Windows sem o driver AWS NVMe, reinicie para que o Windows reconheça o novo tamanho.
  raid0-redundancy: O RAID 0 distribui dados entre volumes EBS em faixas (striping) sem espelhá-los.
  detached-cost: Um volume EBS desanexado pode continuar gerando cobranças enquanto existir.
  ebs-metric-period: O EBS envia métricas de volumes anexados ao CloudWatch a cada minuto, exceto VolumeConsumedBytes, que é enviada a cada hora.
  separate-data: A AWS recomenda volumes EBS separados para o sistema operacional e para os dados, com o volume de dados configurado para persistir após o encerramento.
  boot-piops: Volumes Provisioned IOPS SSD suportam uso para inicialização quando a configuração do volume permite.
  force-detach-risk: A desanexação forçada é o último recurso para um volume EBS travado e exige verificação e reparo do sistema de arquivos.
  ssd-io-size: O Amazon EBS contabiliza uma operação de E/S de SSD como no máximo 256 KiB; uma solicitação da aplicação maior que isso é dividida em múltiplas operações de E/S do EBS.
  adaptive-volumes: "gp3a e io2a são EBS Adaptive Volumes: tipos General Purpose e Provisioned IOPS SSD que cobram pelos dados armazenados, e não pelo tamanho provisionado."
  no-shrink: Uma modificação de volume pode aumentar o tamanho de um volume EBS, mas não diminuí-lo. Para obter um menor, crie um novo volume e copie os dados para ele.
cards:
  ebs-101:
    q: Como um operador pode preservar o volume EBS raiz de uma instância EC2 em execução quando ela for encerrada?
    a: Defina DeleteOnTermination como false usando modify-instance-attribute.
  ebs-102:
    q: O que deve ser feito antes de desanexar o volume EBS raiz de uma instância EC2?
    a: Parar a instância antes de desanexar seu volume raiz.
  ebs-016:
    q: Um volume EBS gp2 pequeno fica lento após um período de E/S intensa de banco de dados. Qual métrica e comportamento de armazenamento a equipe deve inspecionar?
    a: Inspecionar BurstBalance. O gp2 pode gastar créditos para exceder sua linha de base baseada em tamanho; o desempenho cai quando os créditos acabam.
  ebs-017:
    q: Uma carga de trabalho do EC2 precisa de mais IOPS do EBS sem comprar espaço extra em disco nem depender de créditos de intermitência. Qual tipo de volume de uso geral é adequado?
    a: gp3. Seu desempenho é configurado independentemente do tamanho e não usa créditos de intermitência.
  ebs-019:
    q: Qual desempenho já vem incluído no EBS gp3 antes de provisionar IOPS ou taxa de transferência extras?
    a: 3000 IOPS e 125 MiB/s.
  ebs-042:
    q: Uma carga de trabalho do EC2 precisa de mais desempenho do EBS sem aumentar o tamanho do volume. Qual tipo de volume suporta isso?
    a: Use gp3. Seu desempenho pode ser provisionado independentemente do tamanho do volume.
  ebs-047:
    q: Uma equipe precisa manter o volume raiz de uma instância após ela ser encerrada. O que ela deve alterar?
    a: Definir DeleteOnTermination como false no volume raiz; por padrão, um volume raiz anexado na inicialização é excluído junto com a instância.
  ebs-048:
    q: Qual é o máximo de IOPS que pode ser provisionado em um volume io1 de 10 GiB?
    a: 500 IOPS, pois o io1 permite no máximo 50 IOPS por GiB.
  ebs-049:
    q: Quais são os valores máximos de IOPS e taxa de transferência de um volume gp3?
    a: 80.000 IOPS (a 500 IOPS por GiB, portanto a partir de 160 GiB) e 2.000 MiB/s.
  ebs-054:
    q: Qual é a taxa de transferência máxima de um volume Amazon EBS Throughput Optimized HDD (st1) e o que limita um volume pequeno?
    a: 500 MiB/s. Um volume st1 pequeno tem uma linha de base baixa (40 MiB/s por TiB) e usa créditos de taxa de transferência para picos.
  ebs-080:
    q: O Elastic Volumes consegue modificar um volume EBS anexado sem desanexá-lo?
    a: Sim, quando a instância suporta o Elastic Volumes.
  ebs-082:
    q: Um volume Amazon EBS anexado precisa de uma alteração de capacidade. Qual recurso permite ao operador modificar um volume suportado sem desanexá-lo?
    a: O Elastic Volumes suporta a modificação de volumes anexados sem desanexá-los.
  ebs-085:
    q: Desanexar um volume EBS interrompe as cobranças de armazenamento?
    a: Desanexar por si só não interrompe as cobranças. Um volume mantido ainda pode gerar custos.
  ebs-086:
    q: Um operador precisa monitorar um volume Amazon EBS anexado. Qual serviço de monitoramento recebe as métricas desse volume?
    a: O Amazon CloudWatch recebe métricas para volumes EBS anexados.
  ebs-087:
    q: Um volume EBS Provisioned IOPS SSD pode ser usado como volume de inicialização do EC2?
    a: Sim, se sua configuração suportar uso para inicialização.
  ebs-094:
    q: Qual tipo de volume EBS HDD é adequado para dados sequenciais lidos com frequência e qual é adequado para dados sequenciais lidos com pouca frequência?
    a: Escolha st1 para acesso frequente e sc1 para acesso infrequente.
  ebs-109:
    q: Um banco de dados no Amazon EC2 precisa de armazenamento Amazon EBS com taxa de IOPS provisionadas e baixa latência consistente para E/S crítica. Qual família de volumes é adequada?
    a: Provisioned IOPS SSD, como io1 ou io2 Block Express. O io2 Block Express também visa maior durabilidade do que o General Purpose SSD.
  ebs-142:
    q: Um volume Amazon EBS é muito maior do que os dados nele armazenados. A equipe pode modificá-lo para um tamanho menor?
    a: Não. Um volume EBS pode crescer, mas não diminuir. Crie um volume menor, copie os dados e remova o antigo.
---
O Amazon EBS fornece armazenamento em blocos por meio de volumes anexados a instâncias do EC2. Ele oferece tipos de volume SSD (unidade de estado sólido) e HDD (unidade de disco rígido).

### Como funciona

1. Identifique o padrão de acesso. IOPS significa operações de entrada/saída por segundo. Taxa de transferência é a taxa de E/S multiplicada pelo tamanho da E/S; MiB/s significa mebibytes por segundo. A taxa de transferência do volume e a largura de banda da instância podem limitar o resultado antes que a taxa de IOPS provisionadas seja atingida.
2. Escolha um tipo de volume na tabela. Provisione o tamanho e o desempenho necessários para a carga de trabalho. O gp3 cobra separadamente por IOPS ou taxa de transferência acima da linha de base incluída.
3. Verifique também os limites de desempenho de armazenamento da instância EC2. Um volume mais rápido não elimina um gargalo da instância.
4. Para alterações de desempenho no gp2, considere o Elastic Volumes para migrar para gp3 sem interromper a instância.

| Tipo | Modelo de desempenho | Uso típico |
|---|---|---|
| gp3 SSD | Desempenho independente do tamanho; sem créditos de intermitência | Discos de uso geral e volumes de inicialização |
| gp2 SSD | Linha de base por tamanho; volumes menores gastam créditos de intermitência | Discos de uso geral existentes |
| io2 Block Express SSD | Latência média abaixo de 500 microssegundos para E/S de 16 KiB em instâncias Nitro; maior durabilidade | Bancos de dados exigentes |
| io1 SSD | IOPS provisionadas para desempenho consistente e baixa latência | Bancos de dados críticos com intensa E/S |
| st1 HDD | Taxa de transferência para E/S sequencial frequente | Processamento de logs e grandes cargas sequenciais |
| sc1 HDD | Taxa de transferência de menor custo para E/S sequencial infrequente | Dados frios |

Créditos de intermitência são uma reserva para desempenho acima da linha de base de um volume. O gp2 os utiliza; o gp3 não. Desde abril de 2025, todos os volumes io2 usam Block Express.

O EBS contabiliza E/S de SSD em operações de até 256 KiB. Solicitações maiores da aplicação são divididas em várias operações, portanto a taxa de solicitações da aplicação pode diferir da taxa de IOPS do EBS.

O EKS Auto Mode gerencia o armazenamento em blocos sem instalar o controlador EBS CSI padrão. Sua StorageClass, um conjunto de regras para provisionamento de discos, usa o provisionador separado `ebs.csi.eks.amazonaws.com` para definir o tipo de volume e a criptografia.

### Dicas para a prova

- Se a questão mencionar reter o volume raiz de uma instância em execução após o encerramento, pense em `modify-instance-attribute` com `DeleteOnTermination` como `false`, pois o mapeamento de dispositivos de bloco pode ser alterado com a instância em execução.
- Se a questão mencionar desanexar o volume raiz de uma instância EC2, pense em parar a instância primeiro, pois uma instância em execução não pode desanexar seu volume raiz.
- Se a questão mencionar que um volume travado precisa de desanexação forçada, pense em último recurso e reparo do sistema de arquivos, pois a desanexação forçada pode danificar os dados.
- Se a questão mencionar separar o sistema operacional e os dados duráveis, pense em volumes EBS separados, pois o volume de dados pode persistir após o encerramento.
- Se a questão mencionar que um volume desanexado ainda gera custos, pense em cobranças de armazenamento retido, pois desanexar não exclui o volume.
- Se a questão mencionar que um disco gp2 pequeno fica lento após E/S sustentada, pense em `BurstBalance`, pois o desempenho acima da linha de base consome créditos.
- Se a questão mencionar que o tamanho do armazenamento é suficiente, mas o desempenho precisa aumentar, pense em gp3, pois IOPS e taxa de transferência podem ser provisionados independentemente do tamanho.
- Se a questão mencionar que o provisionamento de EBS no EKS falha com `UnauthorizedOperation`, pense nas permissões do controlador CSI, pois o driver chama APIs da AWS.
- Se a questão mencionar reduzir o tamanho de um volume EBS, pense em um novo volume e cópia de dados, pois a modificação apenas aumenta o tamanho.

### Para lembrar

- Adaptive Volumes (`gp3a`, `io2a`) são tipos de SSD que cobram pelos dados armazenados, não pelo tamanho provisionado.
- O gp3 inclui 3000 IOPS e 125 MiB/s; desempenho adicional provisionado gera custo extra.
- O io2 Block Express visa latência média abaixo de 500 microssegundos para E/S de 16 KiB em instâncias baseadas em Nitro.
- Solicitações de SSD maiores que 256 KiB consomem múltiplas operações de E/S do EBS.
- A linha de base do gp2 é de 3 IOPS por GiB, limitada entre 100 e 16000 IOPS. Volumes pequenos elegíveis podem atingir pico de 3000 IOPS.
- Na criação direta de volumes, o console usa gp3 como padrão; ferramentas de linha de comando, API e SDK usam gp2 como padrão.

> **Pegadinha:** Uma configuração de IOPS do EBS por si só não define o desempenho da aplicação. O tamanho da E/S, os limites da instância e a demanda da carga de trabalho também importam.
