---
source: bb111b3c3f10
title: Fundamentos do Systems Manager
facts:
  manage-nodes: O AWS Systems Manager visualiza, gerencia e opera nós em escala de forma centralizada na AWS, on-premises e em outras nuvens.
  agent-required: Um nó é gerenciado pelo Systems Manager quando o SSM Agent está instalado nele e consegue acessar o serviço.
  no-ssh: O Systems Manager gerencia nós remotamente sem bastion hosts, SSH ou PowerShell remoto, e suas ferramentas incluem Run Command, Session Manager, Automation e Parameter Store.
  patch-windows: O Systems Manager Patch Manager pode verificar se há patches ausentes e instalar patches em nós gerenciados do Windows Server.
  compliance-view: O Systems Manager Compliance exibe dados atuais de conformidade de patches e de associações do State Manager para nós gerenciados.
  run-command-hybrid: O Systems Manager Run Command pode executar comandos remotamente em nós gerenciados em ambientes híbridos.
  launch-wizard: O AWS Launch Wizard orienta o dimensionamento, a configuração e a implantação de recursos da AWS para aplicações de terceiros.
  appconfig-changes: O AWS AppConfig gerencia e implanta alterações de configuração de aplicações sem reimplantar o código da aplicação.
  opscenter-alarm: Um alarme do CloudWatch pode criar um OpsItem no Systems Manager OpsCenter quando entra no estado ALARM.
  opscenter-purpose: O Systems Manager OpsCenter centraliza a investigação e a resolução de itens de trabalho operacionais chamados OpsItems.
  central-view: O Systems Manager oferece uma visualização centralizada para ver e gerenciar instâncias EC2, servidores on-premises e outros nós gerenciados nas contas de uma organização.
  patch-fleet: O Patch Manager aplica patches de segurança e outras atualizações em nós gerenciados no Linux, macOS e Windows Server e, após uma verificação, informa quais nós estão com patches ausentes.
  session-shell: O Session Manager fornece um shell interativo em um nó gerenciado, no navegador ou pela AWS CLI.
  run-send: O Run Command envia comandos para nós gerenciados pelo console, pela AWS CLI ou por um SDK, para automatizar tarefas comuns em escala.
cards:
  systems-manager-114:
    q: A equipe de operações precisa aplicar patches em centenas de instâncias EC2 e servidores on-premises a partir de um único lugar. Qual serviço da AWS se encaixa?
    a: AWS Systems Manager, que gerencia nós na AWS e on-premises por meio do SSM Agent.
  systems-manager-115:
    q: Como administradores podem abrir um shell em instâncias EC2 sem abrir portas SSH nem executar um bastion host?
    a: Systems Manager Session Manager.
  systems-manager-116:
    q: Qual serviço da AWS ajuda uma empresa a gerenciar servidores de forma centralizada na AWS, on-premises e em outras nuvens?
    a: O AWS Systems Manager gerencia e opera nós de forma centralizada nesses ambientes.
  systems-manager-108:
    q: O AWS Systems Manager pode dar a uma equipe de operações uma visualização única de servidores em várias contas da AWS e ambientes on-premises?
    a: Sim. O Systems Manager oferece uma visualização centralizada para ver e gerenciar instâncias EC2, servidores on-premises e outros nós gerenciados nas contas de uma organização.
  systems-manager-120:
    q: Qual ferramenta do Systems Manager verifica se há patches ausentes e instala patches em nós gerenciados do Windows Server?
    a: Patch Manager.
  systems-manager-121:
    q: Qual ferramenta do Systems Manager exibe a conformidade de patches e de associações de configuração para nós gerenciados?
    a: Compliance.
  systems-manager-122:
    q: Como um administrador pode executar comandos remotamente em servidores on-premises gerenciados com o AWS Systems Manager?
    a: Use o Run Command.
  systems-manager-123:
    q: Quais quatro ferramentas do AWS Systems Manager ajudam as equipes a executar comandos, abrir shells, automatizar tarefas e armazenar valores de configuração sem SSH ou bastion hosts?
    a: Run Command, Session Manager, Automation e Parameter Store.
  systems-manager-125:
    q: Como um alarme do CloudWatch pode criar um item de trabalho operacional no AWS Systems Manager?
    a: Configure o alarme para criar um OpsItem no OpsCenter quando entrar em ALARM.
  systems-manager-126:
    q: Qual ferramenta do AWS Systems Manager acompanha itens de trabalho operacionais para investigação?
    a: O OpsCenter gerencia OpsItems.
  systems-manager-160:
    q: O AWS Systems Manager Patch Manager funciona apenas para Windows Server?
    a: |-
      Não. Ele aplica patches em nós **Linux, macOS e Windows Server**.
      Uma verificação também mostra quais nós estão fora de conformidade e quais patches estão faltando.
  systems-manager-161:
    q: Um administrador precisa explorar um nó gerenciado manualmente e digitar comandos um após o outro. AWS Systems Manager Run Command ou Session Manager?
    a: |-
      **Session Manager**. Ele fornece um shell interativo no nó.
      O Run Command envia comandos preparados, para um nó ou para vários.
---
O AWS Systems Manager é o hub de operações para servidores: ele aplica patches, executa comandos, abre sessões e armazena parâmetros para instâncias EC2 e máquinas on-premises.

### Como funciona

1. Instale o SSM Agent no nó e permita que ele acesse o Systems Manager; ele se torna um nó gerenciado.
2. Use ferramentas como Run Command, Session Manager, Automation e Parameter Store em um nó ou em vários.
3. O mesmo console abrange nós na AWS, on-premises e em outras nuvens.

### Dicas para a prova

- Se a questão mencionar instalar patches do sistema operacional em servidores Windows gerenciados, pense no Patch Manager, porque ele verifica e instala patches.
- Se a questão mencionar relatar conformidade de patches e de associações de configuração, pense no Systems Manager Compliance, porque ele exibe ambos os tipos de dados.
- Se a questão mencionar executar comandos em servidores on-premises gerenciados, pense no Run Command, porque ele oferece suporte a nós gerenciados híbridos.
- Se a questão mencionar dimensionamento e implantação guiados de uma aplicação de terceiros, pense no AWS Launch Wizard, porque ele orienta a seleção de recursos da AWS.
- Se a questão mencionar implantar alterações de configuração da aplicação sem reimplantar código, pense no AWS AppConfig, porque ele gerencia implantações de configuração.
- Se a questão mencionar criar um item de trabalho operacional a partir de um alarme do CloudWatch, pense no OpsCenter, porque o alarme pode criar um OpsItem.
- Se a questão mencionar gerenciar ou aplicar patches em uma frota de servidores, incluindo on-premises, pense no Systems Manager.
- Se a questão mencionar acesso via shell sem SSH ou bastion hosts, pense no Session Manager.
- Se a questão mencionar executar os mesmos comandos em vários nós, pense no Run Command, porque ele os envia sem uma sessão interativa.
- Se a questão mencionar aplicar patches em uma frota mista de servidores Linux e Windows e relatar conformidade, pense no Patch Manager, porque ele abrange ambos e lista os patches ausentes.

### Para lembrar

- Exige o SSM Agent em cada nó.
- Funciona para nós na AWS, on-premises e multicloud.

> **Pegadinha:** O Systems Manager não serve apenas para o EC2: servidores on-premises também se tornam nós gerenciados.
