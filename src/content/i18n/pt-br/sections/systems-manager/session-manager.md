---
source: 4436978d8d77
title: Session Manager
facts:
  session-access: O Session Manager oferece acesso via navegador ou CLI a nós gerenciados sem abrir portas de entrada, manter bastions ou gerenciar chaves SSH nas sessões nativas.
  session-iam: As políticas do IAM controlam quais usuários podem iniciar sessões e quais nós gerenciados eles podem acessar.
  session-tls: O Session Manager criptografa o canal entre cliente e nó com TLS 1.2 e pode adicionar criptografia do KMS.
  session-content: Os dados de sessões nativas podem ser registrados no S3 ou no CloudWatch Logs, com criptografia opcional do KMS.
  session-api: O CloudTrail registra as chamadas de API do Session Manager.
  session-tunnel: O registro de conteúdo da sessão não está disponível para sessões SSH e de encaminhamento de portas do Session Manager.
  session-notify: O EventBridge pode usar eventos de API StartSession, ResumeSession e TerminateSession do CloudTrail; um comando exit dentro de uma sessão não gera por si só um evento de API detectado.
  session-patching: Uma janela de manutenção pode agendar o AWS-RunPatchBaseline para nós gerenciados fora do horário comercial.
  term-bastion: "Bastion: um host separado usado para acessar máquinas em uma rede privada."
  term-tls: "TLS: um protocolo que criptografa dados trocados em uma conexão de rede."
  term-sudoers: "sudoers: a configuração do sistema operacional que concede aos usuários permissão para executar comandos privilegiados."
  bastion-definition: Um host bastion, ou jump box, é um servidor que atua como ponto único de acesso de uma rede externa para recursos em uma rede privada, e sua exposição à internet representa um risco de segurança.
  node-dhmc-scope: A Default Host Management Configuration fornece permissões aos nós sem perfis de instância individuais em cada conta e Região onde está habilitada.
  node-dhmc-requires: O DHMC exige que as instâncias EC2 usem IMDSv2.
  node-dhmc-requires-agent: O DHMC exige o SSM Agent 3.2.582.0 ou posterior.
  session-remote-forwarding: O Session Manager pode tunelar uma porta local do cliente por meio de um nó gerenciado até um host remoto e porta alcançáveis; esse host remoto não precisa ser gerenciado pelo Systems Manager, e o canal do nó gerenciado evita um listener público de entrada.
  session-preferences: As preferências do Session Manager permitem aos administradores configurar o usuário de sessão Linux, a criptografia de canal do KMS, os destinos de log da sessão, os tempos limite de inatividade e as configurações de inicialização do shell.
  bastion-ssh-source: Para administração via SSH de um bastion do EC2, restrinja a porta TCP 22 de entrada ao endereço público do administrador ou ao intervalo de rede de administração aprovado.
cards:
  systems-manager-028:
    q: Engenheiros precisam de acesso ao shell via Systems Manager sem SSH de entrada e com trilha de auditoria. O que deve ser configurado?
    a: Use o acesso nativo do Session Manager com autorização do IAM. Envie os dados da sessão para o S3 ou CloudWatch Logs; o CloudTrail registra as chamadas de API da sessão.
  systems-manager-029:
    q: O Systems Manager Session Manager registra comandos digitados em sessões SSH ou de encaminhamento de portas?
    a: Não. O registro de conteúdo da sessão não está disponível para essas sessões. O CloudTrail ainda registra as chamadas de API do Session Manager.
  systems-manager-035:
    q: Uma frota híbrida precisa de acesso sem SSH de entrada e aplicação de patches agendada fora do horário comercial. Quais recursos do Systems Manager se encaixam?
    a: Session Manager para acesso remoto nativo e Patch Manager por meio de uma janela de manutenção para aplicação de patches agendada.
  systems-manager-118:
    q: Administradores acessam instâncias EC2 privadas por meio de um host bastion público com SSH aberto. Qual recurso da AWS elimina a porta de entrada e o bastion?
    a: AWS Systems Manager Session Manager, com sessões autorizadas pelo IAM e registradas em log.
  systems-manager-036:
    q: Uma frota do EC2 precisa de permissões do Systems Manager sem perfis de instância individuais. O que deve ser habilitado e instalado?
    a: Habilite a Default Host Management Configuration em cada conta e Região. As instâncias devem usar IMDSv2 e SSM Agent 3.2.582.0 ou posterior.
  systems-manager-132:
    q: Um host de banco de dados privado não tem o SSM Agent, mas um nó gerenciado do EC2 consegue alcançá-lo. Como um administrador pode se conectar pelo AWS Systems Manager sem expor um listener público?
    a: Use o encaminhamento de portas do Session Manager para um host remoto. Mapeie uma porta local do cliente para o host e a porta do banco de dados por meio do nó gerenciado; o host do banco de dados não precisa ser gerenciado.
  systems-manager-135:
    q: Um administrador do AWS Systems Manager precisa de um usuário de sessão Linux designado, um tempo limite de inatividade e logs de sessão no Amazon S3. Onde esses controles devem ser configurados?
    a: Nas preferências do Session Manager. Configure lá o Run As, o tempo limite de inatividade e o destino de registro da sessão.
  systems-manager-136:
    q: Uma equipe ainda usa um bastion do EC2 para administração via SSH. Qual origem sua regra de entrada na porta TCP 22 deve permitir?
    a: O endereço IP público do administrador ou um intervalo de rede de administração aprovado.
---
O Session Manager abre sessões remotas para nós gerenciados por meio da conexão do agente. Sessões nativas eliminam a necessidade de uma porta SSH de entrada, chaves SSH ou um bastion, um host separado usado para acessar máquinas privadas.

### Como funciona

1. Use políticas do IAM para autorizar o usuário e o nó de destino. O IAM é o sistema de permissões que controla ações da AWS.
2. Abra uma sessão no navegador ou via CLI. O canal usa TLS 1.2, criptografia para dados em trânsito, com criptografia adicional opcional do KMS.
3. Configure o S3 ou o CloudWatch Logs para os dados de sessões nativas. O CloudTrail captura as chamadas de API da sessão; o EventBridge pode responder a esses eventos de API.
4. Use as preferências do Session Manager para configurar o Run As para um usuário designado do sistema operacional Linux, criptografia adicional do KMS, destinos de log, tempos limite de inatividade e configurações de inicialização do shell.

O encaminhamento de portas para um host remoto mapeia uma porta local do cliente por meio de um nó gerenciado até um host e uma porta de destino alcançáveis. O host remoto não precisa executar o SSM Agent. O canal do nó gerenciado evita expor um listener público de entrada, mas a conectividade e a resolução de nomes a partir do nó gerenciado até o destino precisam funcionar.

### Dicas para a prova

- Se a questão mencionar acesso ao shell sem portas de entrada, pense no Session Manager nativo, pois a sessão usa o canal do nó gerenciado.

### Para lembrar

- As preferências da sessão configuram Run As, criptografia, logs, tempos limite de inatividade e configurações de inicialização do shell.
- Linux e macOS usam `ssm-user` por padrão, que é adicionado ao `sudoers`, a configuração que concede acesso a comandos privilegiados.
- Registros de API do CloudTrail e logs de conteúdo de sessão são saídas diferentes.
- Um host bastion (jump box) é um ponto único de acesso exposto à internet para uma rede privada; o Session Manager elimina a necessidade dele.

> **Pegadinha:** O conteúdo de sessões SSH e de encaminhamento de portas não pode ser registrado pelo Session Manager. Use sessões nativas quando uma transcrição de comandos for exigida.
