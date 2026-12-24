---
source: ca50c7bda4bd
title: Políticas de controle de serviços
facts:
  organizations-scp-path: Para que uma ação seja permitida, é necessário um Allow de SCP em todo o caminho até a conta de destino, incluindo a raiz e cada OU.
  organizations-scp-deny: Um Deny explícito de SCP em qualquer ponto do caminho da conta prevalece sobre permissões Allow em outros níveis.
  organizations-scp-full: O Organizations anexa FullAWSAccess à raiz, às OUs e às contas por padrão para permitir ações na avaliação de SCPs.
  organizations-scp-remove: Remover FullAWSAccess sem outro Allow nesse nível bloqueia as ações para as entidades principais de contas-membro afetadas.
  organizations-scp-denylist: Uma estratégia de SCP de lista de negação mantém FullAWSAccess ou outra política Allow e adiciona restrições Deny.
  organizations-scp-allowlist: Uma estratégia de SCP de lista de permissão substitui permissões Allow amplas por ações selecionadas; níveis inferiores não podem ampliar o limite de um ancestral.
  organizations-scp-iam: AdministratorAccess não pode sobrescrever um Allow de SCP ausente nem um Deny explícito de SCP.
  organizations-scp-member-root: SCPs restringem usuários-raiz de contas-membro, sujeito às exceções documentadas de tarefas da conta raiz.
  organizations-scp-management: SCPs não restringem a conta de gerenciamento, mas contas-membro administradoras delegadas continuam sujeitas a elas.
  organizations-scp-linked: SCPs não restringem perfis vinculados ao serviço.
  organizations-scp-exceptions: As exceções de SCP incluem a inscrição no Enterprise Support pelo usuário-raiz e a funcionalidade de assinante confiável do CloudFront.
  organizations-scp-external: SCPs em uma conta-membro proprietária de recursos não restringem entidades principais em contas fora dessa organização.
  organizations-scp-config: Uma SCP pode negar config:DeleteConfigurationRecorder, config:DeleteDeliveryChannel, config:PutConfigurationRecorder, config:PutDeliveryChannel e config:StopConfigurationRecorder.
  organizations-scp-selective: Instruções de SCP podem usar condições para negar ações selecionadas; as permissões existentes continuam regendo as demais ações.
  organizations-scp-testing: A AWS recomenda testar o impacto da SCP em um conjunto limitado de contas antes de anexá-la amplamente na raiz.
  organizations-scp-principal: Uma entidade principal (principal) é uma identidade que pode fazer solicitações à AWS, como um usuário, perfil ou serviço.
  organizations-scp-config-recorder: Um gravador do Config captura configurações de recursos, e seu canal de entrega seleciona os destinos para os dados registrados.
  organizations-scp-region-scope: Uma política que nega ações quando aws:RequestedRegion está fora de uma lista permitida, com exceções NotAction para serviços globais, limita para onde as solicitações vão, e não quais serviços podem ser usados dentro das Regiões permitidas.
  organizations-scp-transport-leave: Um administrador da organização pode aplicar uma política que remove organizations:LeaveOrganization das contas-membro, impedindo que elas saiam da organização.
  organizations-scp-secure-transport: A chave de condição aws:SecureTransport é true ou false dependendo de a solicitação ter usado TLS, portanto uma política pode negar solicitações em que ela seja false.
  organizations-scp-request-tag: Uma SCP pode negar uma ação de criação como ec2:RunInstances quando uma tag obrigatória está ausente na solicitação, usando uma condição Null em aws:RequestTag/<key>.
  root-credentials-scp: Uma SCP pode restringir o usuário-raiz de uma conta-membro mesmo quando essa conta tem credenciais raiz habilitadas.
cards:
  organizations-002:
    q: Como as permissões de SCP são avaliadas por meio de OUs aninhadas do AWS Organizations?
    a: A ação precisa de um Allow em todos os níveis, da raiz passando pelas OUs até a conta. Um Deny explícito em qualquer ponto desse caminho prevalece.
  organizations-003:
    q: Um administrador do AWS Organizations remove FullAWSAccess da raiz e deixa lá apenas uma SCP somente de negação. O que acontece?
    a: As entidades principais das contas-membro afetadas perdem o Allow na raiz, bloqueando suas ações. Mantenha FullAWSAccess para uma estratégia de lista de negação ou substitua-o por permissões Allow explícitas adequadas.
  organizations-004:
    q: Um administrador de conta-membro tem AdministratorAccess, mas uma operação é bloqueada por uma SCP do AWS Organizations. O IAM pode sobrescrever isso?
    a: Não. O limite da SCP continua valendo. Inspecione cada nível no caminho da conta em busca de um Allow ausente ou um Deny explícito.
  organizations-005:
    q: Uma SCP pode restringir o usuário-raiz, usuários ou perfis na conta de gerenciamento do AWS Organizations?
    a: Não. A conta de gerenciamento está fora das restrições de SCP. Contas-membro administradoras delegadas continuam sujeitas às restrições.
  organizations-006:
    q: Quais entidades principais e tarefas do AWS Organizations são isentas de restrições de SCP?
    a: A conta de gerenciamento e os perfis vinculados ao serviço são isentos. Algumas tarefas exclusivas da conta raiz, incluindo a inscrição no Enterprise Support e a funcionalidade de assinante confiável do CloudFront, também são exceções. Fora isso, usuários-raiz de contas-membro são restringidos.
  organizations-022:
    q: Uma equipe do AWS Organizations precisa preservar o registro de linha de base do Config mantendo disponível a administração não relacionada do Config. Qual abordagem de SCP se aplica?
    a: Negue as ações de modificação, exclusão e parada do gravador/canal que precisam ser protegidas, com as exceções administrativas necessárias. Evite negar todas as ações do Config.
  organizations-023:
    q: Uma lista de permissão de SCP de uma OU do AWS Organizations exclui uma ação, mas a SCP no nível da conta a permite. Isso é suficiente?
    a: Não. Um Allow em nível inferior não pode ampliar o limite de um ancestral. A ação precisa de um Allow em todos os níveis e de nenhum Deny explícito aplicável.
  organizations-043:
    q: Uma SCP do AWS Organizations nega ações fora das Regiões aprovadas, mas serviços não aprovados ainda são executados dentro dessas Regiões. Por quê?
    a: Uma negação por Região bloqueia apenas chamadas fora das Regiões aprovadas. Adicione uma restrição de serviço separada se apenas serviços específicos devem ser executados dentro dessas Regiões.
  organizations-044:
    q: Como uma SCP do AWS Organizations pode bloquear transporte não criptografado e impedir que contas-membro saiam da organização?
    a: Negue ações quando `aws:SecureTransport` for false e negue `organizations:LeaveOrganization`.
  organizations-045:
    q: Como uma SCP do AWS Organizations pode bloquear a criação de recursos compatíveis que não tenham uma chave de tag obrigatória?
    a: Negue a ação de criação quando `aws:RequestTag` para essa chave obrigatória estiver ausente, usando uma condição `Null`.
  organizations-051:
    q: Uma SCP do AWS Organizations pode restringir o usuário-raiz de uma conta-membro cujas credenciais ainda estão habilitadas?
    a: Sim. Uma SCP pode restringir ações do usuário-raiz sem remover essas credenciais.
diagrams:
  organizations-scp-path:
    title: Todos os níveis devem permitir a ação
    nodes:
      root:
        label: SCP da raiz
        sub: Allow obrigatório
      ou:
        label: SCP da OU
        sub: Allow obrigatório
      account:
        label: SCP da conta
        sub: Allow obrigatório
    steps:
      - A raiz e todas as OUs pai devem permitir a ação. Um Deny explícito aplicável a bloqueia.
      - A conta também deve permitir a ação por meio de suas SCPs; o IAM ainda precisa conceder o acesso.
---
Uma política de controle de serviços (SCP) é um limite de permissões em toda a organização para identidades de contas-membro. Uma entidade principal (principal) é a identidade que faz uma solicitação, como um usuário ou perfil. Passar pela avaliação da SCP apenas deixa uma ação elegível; o acesso ainda exige a política do IAM ou de recurso apropriada.

### Como funciona

1. Habilite todos os recursos e o tipo de política SCP. Anexe políticas à raiz, às OUs ou às contas.
2. Siga o caminho da conta a partir da raiz. Uma ação precisa de um `Allow` em todos os níveis, incluindo a conta. Qualquer `Deny` explícito aplicável prevalece.
3. Escolha uma estratégia de política. Uma lista de negação mantém `FullAWSAccess` ou outra política de permissão adequada e adiciona restrições. Uma lista de permissão substitui permissões amplas por ações selecionadas. Um nível filho não pode restaurar o que um ancestral exclui.
4. Avalie as permissões dentro desse limite. Mesmo `AdministratorAccess` não pode sobrescrever uma restrição de SCP. Usuários-raiz de contas-membro e administradores delegados continuam sujeitos a SCPs, exceto pelas exceções documentadas.
5. Teste as restrições em um conjunto limitado de contas antes de ampliar a anexação.

Para proteção do Config, negue alterações selecionadas na linha de base: `config:DeleteConfigurationRecorder`, `config:DeleteDeliveryChannel`, `config:PutConfigurationRecorder`, `config:PutDeliveryChannel` e `config:StopConfigurationRecorder`. Um gravador captura configurações de recursos; um canal de entrega as envia aos destinos configurados. Condições podem preservar exceções administrativas necessárias. Ações não relacionadas do Config continuam sujeitas às suas permissões existentes.

Barreiras de proteção comuns de SCP também negam `organizations:LeaveOrganization` para que contas-membro não possam sair, negam solicitações quando `aws:SecureTransport` é false e negam a criação de recursos quando `aws:RequestTag` para uma chave obrigatória é null. Uma SCP de negação por Região ainda deixa todos os serviços permitidos disponíveis dentro das Regiões permitidas, a menos que uma restrição de serviço separada os limite.

### Dicas para a prova

- Se a questão mencionar restringir ações do usuário-raiz de conta-membro sem remover credenciais, pense em uma SCP, pois suas restrições se aplicam enquanto essas credenciais permanecem habilitadas.
- Se a questão mencionar um administrador do IAM negado por uma SCP, pense em todo o caminho da política, pois o IAM não pode sobrescrever o limite.
- Se a questão mencionar que uma SCP somente de negação substitui `FullAWSAccess`, pense em Allow ausente, pois uma instrução Deny não fornece o Allow obrigatório.
- Se a questão mencionar proteger a linha de base do Config sem bloquear toda a administração, pense em negações de ações selecionadas, pois SCPs podem restringir operações específicas.
- Se a questão mencionar que uma SCP de negação por Região também deve limitar quais serviços executam nas Regiões permitidas, pense em uma restrição de serviço separada, pois a condição de Região sozinha deixa os serviços irrestritos lá.
- Se a questão mencionar bloquear a criação de recursos quando falta uma chave de tag obrigatória, pense em uma SCP com `aws:RequestTag` e uma condição `Null`, pois a SCP avalia a solicitação de criação.

### Para lembrar

- SCPs não concedem permissões.
- A conta de gerenciamento e os perfis vinculados ao serviço são isentos.
- Usuários-raiz de contas-membro são restringidos, com exceções documentadas como a inscrição no Enterprise Support e funcionalidades de assinante confiável do CloudFront.
- Uma SCP não restringe entidades principais externas simplesmente porque elas acessam um recurso na sua conta-membro.

> **Pegadinha:** Um administrador delegado ainda é uma conta-membro. A delegação não o isenta de SCPs.
