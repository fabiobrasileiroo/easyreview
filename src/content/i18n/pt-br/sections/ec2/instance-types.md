---
source: 8129753fc344
title: Tipos de instância
facts:
  instance-type: Um tipo de instância EC2 determina os recursos de hardware do host; as famílias agrupam diferentes recursos de computação, memória e armazenamento, e a seleção deve corresponder aos requisitos da aplicação.
  general: Instâncias de uso geral equilibram computação, memória e rede, sendo ideais para aplicações que utilizam esses recursos em proporções iguais, como servidores web e repositórios de código.
  compute: Instâncias otimizadas para computação são adequadas para aplicações com uso intensivo de computação que se beneficiam de processadores de alto desempenho, como processamento em lote, transcodificação de mídia, servidores web de alto desempenho, modelagem científica, servidores dedicados de jogos e inferência de machine learning.
  memory: Instâncias otimizadas para memória oferecem desempenho rápido para cargas de trabalho que processam grandes conjuntos de dados na memória.
  storage: Instâncias otimizadas para armazenamento atendem a cargas de trabalho que exigem alto acesso sequencial de leitura e gravação a conjuntos de dados muito grandes no armazenamento local, entregando dezenas de milhares de IOPS aleatórios de baixa latência; os IOPS do armazenamento local variam conforme a família e o tamanho da instância.
  accelerated: Instâncias de computação acelerada usam aceleradores de hardware, ou coprocessadores, para executar funções como cálculos de ponto flutuante, processamento gráfico ou correspondência de padrões de dados com mais eficiência do que CPUs.
  hpc: Instâncias de computação de alto desempenho (HPC) oferecem o melhor custo-desempenho para cargas de trabalho HPC em escala, como simulações grandes e complexas e deep learning.
  ec2-purpose: O Amazon EC2 fornece capacidade de computação escalável na Nuvem AWS como servidores virtuais (instâncias) que você configura e gerencia, incluindo o sistema operacional.
  mac-instances: Instâncias EC2 Mac executam macOS em hardware Apple para compilar, testar e assinar aplicações para plataformas Apple, como iPhone, iPad e Mac; elas executam apenas em Dedicated Hosts, com alocação mínima de 24 horas.
  stop-loss: Parar, hibernar ou encerrar uma instância apaga os dados do seu instance store.
  temporary-use: O instance store é adequado para dados temporários, como caches, buffers e arquivos temporários.
  copy-durable: Para preservar dados do instance store além do ciclo de vida da instância, copie-os para um armazenamento persistente, como EBS, S3 ou EFS.
  host-disks: O instance store é um armazenamento em blocos temporário em discos fisicamente anexados ao computador host, adequado para buffers, caches e dados temporários.
  no-charge: Volumes de instance store não têm custo adicional; eles estão incluídos no custo de uso da instância.
  ami-template: Uma Amazon Machine Image (AMI) fornece o software usado para configurar e inicializar uma instância EC2.
  compatible-type: Uma AMI deve ser compatível com o tipo de instância selecionado para a inicialização.
  launch-user-data: Os dados do usuário (user data) do EC2 podem fornecer scripts para configuração automatizada na inicialização da instância.
  instance-metadata: Os metadados da instância descrevem uma instância EC2 em execução e podem ser usados para configurá-la ou gerenciá-la.
  metadata-examples: Os metadados da instância EC2 incluem o ID da instância e, quando disponíveis, o ID do kernel e as credenciais do perfil da instância.
  optional-elastic-ip: Um endereço Elastic IP é opcional para uma instância EC2 e fornece um endereço IPv4 público persistente.
  windows-rdp: A Área de Trabalho Remota (Remote Desktop) pode se conectar a uma instância EC2 Windows.
  environment-tags: As tags de recursos do EC2 podem categorizar instâncias por ambiente.
  ami-copy-region: Uma AMI do EC2 pode ser copiada para outra Região e usada lá para inicializar instâncias com uma configuração consistente.
  ebs-console-data-termination: Um volume de dados EBS anexado na inicialização pelo console do EC2 persiste por padrão após o encerramento da instância e continua gerando cobranças.
  ami-instance-recovery: Uma AMI criada a partir de uma instância EC2 personalizada pode inicializar outra instância com essas personalizações.
  instance-store-root: Uma AMI apoiada pelo Amazon S3 pode inicializar uma instância Linux com um volume raiz de instance store em tipos de instância compatíveis.
  network-limits: A largura de banda de rede do EC2 varia de acordo com o tipo e o tamanho da instância.
  credits-earn: Instâncias EC2 com capacidade de intermitência (burstable) em execução acumulam créditos de CPU a uma taxa determinada pelo tipo e tamanho da instância.
  credits-spend: Instâncias EC2 burstable consomem créditos de CPU quando usam capacidade de CPU.
  credits-standard: No modo Standard, instâncias EC2 burstable usam créditos acumulados para operar acima da linha de base.
  credits-size: Uma instância EC2 burstable maior pode ter uma linha de base de CPU mais alta e acumular créditos mais rapidamente.
  guest-security: O cliente aplica patches no sistema operacional convidado e configura a segurança das cargas de trabalho do EC2.
  source-dest-check: As verificações de origem e destino ficam habilitadas por padrão e impedem que uma instância EC2 receba tráfego não endereçado a ela.
  describe-all: A ação DescribeInstances do EC2 pode listar instâncias sem uma lista de IDs de instância.
  web-app: Uma instância EC2 pode executar uma aplicação web Apache e PHP que se conecta a um banco de dados Aurora MySQL.
  browser-ssh: O EC2 Instance Connect abre uma sessão SSH para uma instância Linux a partir do console do EC2 ou de um cliente SSH. Políticas do IAM controlam o acesso, dispensando o compartilhamento de chaves SSH.
  root-volume-default: Por padrão, o volume raiz EBS anexado na inicialização é excluído quando a instância EC2 é encerrada.
cards:
  ec2-236:
    q: Uma solicitação DescribeInstances do EC2 precisa informar IDs de instância?
    a: Não. Ela pode descrever instâncias sem informar IDs.
  ec2-030:
    q: Uma empresa executa um servidor web que usa CPU, memória e rede em proporções praticamente iguais. Qual categoria de instância EC2 se encaixa?
    a: Uso geral.
  ec2-031:
    q: Uma empresa de mídia transcodifica vídeos e precisa de processadores rápidos. Qual categoria de instância EC2 se encaixa?
    a: Otimizada para computação.
  ec2-032:
    q: Um banco de dados em memória processa conjuntos de dados muito grandes na RAM. Qual categoria de instância EC2 se encaixa?
    a: Otimizada para memória.
  ec2-033:
    q: Qual perfil de carga de trabalho a categoria de instâncias Amazon EC2 otimizadas para armazenamento atende?
    a: Instâncias Amazon EC2 otimizadas para armazenamento atendem a cargas de trabalho que exigem alto acesso sequencial de leitura e gravação a conjuntos de dados locais muito grandes.
  ec2-034:
    q: Uma equipe treina modelos de machine learning e renderiza gráficos em GPUs. Qual categoria de instância EC2 se encaixa?
    a: Computação acelerada, que usa aceleradores de hardware como GPUs.
  ec2-035:
    q: Escolher uma instância EC2 de uso geral maior dá o mesmo resultado que escolher uma otimizada para memória para um grande conjunto de dados em memória?
    a: Não. Instâncias otimizadas para memória são projetadas para grandes conjuntos de dados em memória; a categoria, e não apenas o tamanho, deve corresponder à carga de trabalho.
  ec2-056:
    q: Uma empresa precisa de servidores virtuais na AWS onde controle o sistema operacional e o software instalado. Qual serviço se encaixa?
    a: Amazon EC2, que fornece servidores virtuais (instâncias) que você configura e gerencia.
  ec2-084:
    q: Uma equipe precisa de máquinas na nuvem para compilar e assinar sua aplicação iOS. Qual opção do EC2 se encaixa?
    a: Instâncias EC2 Mac, que executam macOS em hardware Apple. Elas executam em Dedicated Hosts, cobradas por host com mínimo de 24 horas.
  ec2-001:
    q: O que acontece com os dados do instance store do EC2 quando a instância é parada, hibernada ou encerrada?
    a: Eles são apagados. Use o instance store para dados temporários e copie tudo o que precisar sobreviver para um armazenamento persistente.
  ec2-050:
    q: Uma aplicação precisa de armazenamento em blocos temporário muito rápido para dados temporários, sem custo extra de armazenamento. Qual opção de armazenamento do EC2 se encaixa?
    a: |-
      Instance store.
      Seus discos ficam anexados ao host e estão incluídos no preço da instância, mas os dados são perdidos quando a instância para ou é encerrada.
  ec2-009:
    q: O que uma AMI do EC2 fornece e qual compatibilidade a inicialização deve atender?
    a: O software para configurar e inicializar uma instância. A AMI deve ser compatível com o tipo de instância escolhido.
  ec2-129:
    q: Uma equipe quer que uma instância EC2 execute scripts de configuração na inicialização. Ela deve usar user data ou metadados da instância?
    a: O user data fornece scripts de configuração na inicialização. Os metadados da instância descrevem a instância em execução.
  ec2-130:
    q: Qual recurso do EC2 pode categorizar instâncias por ambiente?
    a: Tags de recursos.
  ec2-131:
    q: Qual protocolo cliente pode se conectar à área de trabalho de uma instância EC2 Windows?
    a: Remote Desktop Protocol (RDP).
  ec2-137:
    q: Como uma equipe pode inicializar uma instância EC2 com a mesma configuração de AMI em outra Região?
    a: Copiar a AMI para a Região de destino e inicializar uma instância a partir da cópia.
  ec2-138:
    q: O que acontece por padrão com um volume de dados EBS anexado na inicialização do EC2 pelo console quando a instância é encerrada?
    a: O volume persiste e continua gerando cobranças.
  ec2-140:
    q: Como inicializar uma instância EC2 com as mesmas personalizações de uma instância existente?
    a: Criar uma AMI a partir da instância personalizada e inicializar uma substituta a partir dessa AMI.
  ec2-232:
    q: Uma aplicação no Amazon EC2 precisa de altos IOPS aleatórios do instance store local. Selecionar qualquer instância otimizada para armazenamento basta para determinar seus IOPS?
    a: Não. Compare a família e o tamanho específicos da instância; os IOPS do armazenamento local variam entre configurações.
  ec2-301:
    q: Como um usuário pode se conectar a uma instância Linux do EC2 pelo console da AWS sem gerenciar chaves SSH?
    a: |-
      EC2 Instance Connect.
      Ele funciona no navegador pelo console do EC2, e políticas do IAM decidem quem pode se conectar. Instâncias Windows usam RDP.
  ec2-303:
    q: O que acontece por padrão com o volume raiz EBS quando uma instância EC2 é encerrada?
    a: Ele é excluído, encerrando a cobrança pelo seu armazenamento.
---
Um tipo de instância EC2 define a CPU, a memória, o armazenamento e a rede de um servidor virtual. Os tipos são agrupados em categorias pelo que fazem melhor, portanto a primeira escolha é a categoria que corresponde à carga de trabalho.

### Como funciona

1. Identifique o gargalo da carga de trabalho: CPU, memória, disco local ou cálculo especializado, como gráficos.
2. Escolha a categoria correspondente e, em seguida, uma família de instâncias adequada à carga de trabalho.
3. Verifique o desempenho de armazenamento local para a família e o tamanho selecionados. Os IOPS (operações de E/S por segundo) do disco local variam entre configurações.

| Categoria | Ponto forte | Exemplos de uso |
|---|---|---|
| Uso geral | CPU, memória e rede equilibrados | Servidores web, repositórios de código |
| Otimizada para computação | Processadores de alto desempenho | Processamento em lote, transcodificação de mídia, servidores de jogos, inferência de ML |
| Otimizada para memória | Grandes dados na memória | Bancos em memória, analytics em tempo real |
| Otimizada para armazenamento | Alta E/S sequencial no armazenamento local | Data warehousing, grandes conjuntos de dados em discos locais |
| Computação acelerada | Aceleradores de hardware, como GPUs | Gráficos, treinamento de ML, correspondência de padrões |
| Computação de alto desempenho | Custo-benefício para HPC em escala | Grandes simulações, deep learning |

### Dicas para a prova

- Se a questão mencionar listar instâncias EC2 sem IDs conhecidos, pense em DescribeInstances, pois os IDs de instância são opcionais.
- Se a questão mencionar hospedar uma aplicação Apache e PHP com banco compatível com MySQL, pense em EC2 com Aurora MySQL, pois a aplicação pode se conectar a esse banco.
- Se a questão mencionar uma AMI do EC2 apoiada pelo S3, pense em volume raiz de instance store em tipos de instância Linux compatíveis, pois essa imagem usa um volume raiz local.
- Se a questão mencionar selecionar uma instância EC2 para taxa de transferência de rede, pense em tipo e tamanho da instância, pois a largura de banda varia entre eles.
- Se a questão mencionar que uma instância EC2 precisa encaminhar tráfego para outro host, pense em desabilitar as verificações de origem e destino, pois elas vêm habilitadas por padrão.
- Se a questão mencionar aplicar patches no sistema operacional convidado de uma instância EC2, pense em responsabilidade do cliente, pois a AWS gerencia a infraestrutura subjacente.
- Se a questão mencionar que uma instância EC2 precisa de um endereço IPv4 público persistente, pense em um endereço Elastic IP, pois ele fornece esse endereço e é opcional.
- Se a questão mencionar inicializar uma substituta com as personalizações de uma instância EC2, pense em uma AMI criada a partir da instância, pois ela pode inicializar outra instância.
- Se a questão mencionar inicializar a mesma imagem do EC2 em outra Região, pense em copiar a AMI, pois a cópia pode inicializar instâncias lá.
- Se a questão mencionar configurar uma instância EC2 na inicialização, pense em user data, pois ele pode executar scripts de configuração.
- Se a questão mencionar carga de trabalho web geral ou equilibrada, pense em uso geral.
- Se a questão mencionar processamento limitado por CPU, pense em otimizada para computação.
- Se a questão mencionar grandes conjuntos de dados em memória, pense em otimizada para memória.
- Se a questão mencionar alta E/S em armazenamento local, pense em otimizada para armazenamento.
- Se a questão mencionar GPUs ou gráficos, pense em computação acelerada.
- Se a questão mencionar conectar-se a uma instância Linux pelo navegador, pense em EC2 Instance Connect, pois o console abre a sessão SSH.

### Para lembrar

- Seis categorias: uso geral, computação, memória, armazenamento, computação acelerada e HPC.

> **Pegadinha:** Instâncias otimizadas para armazenamento são ideais para cargas de trabalho que exigem alto acesso sequencial a grandes conjuntos de dados no armazenamento local.
