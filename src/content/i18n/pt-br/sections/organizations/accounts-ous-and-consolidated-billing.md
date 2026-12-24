---
source: 7480b21ed980
title: Contas, OUs e faturamento consolidado
facts:
  organizations-accounts-tree: Uma organização agrupa contas da AWS sob uma única raiz, com unidades organizacionais (OUs) que podem conter contas e outras OUs.
  organizations-accounts-parent: Uma conta pertence a apenas uma organização e tem apenas um pai nessa hierarquia organizacional.
  organizations-accounts-inherit: As contas herdam as políticas organizacionais aplicáveis de suas OUs pai e da raiz.
  organizations-accounts-management: A conta de gerenciamento administra a organização e paga as cobranças de suas contas membro.
  organizations-accounts-separate: O faturamento consolidado combina o pagamento, mas não concede à conta de gerenciamento acesso aos recursos de outras contas.
  organizations-accounts-discount: O uso combinado pode se qualificar para preços por volume, descontos de Reserved Instance e descontos de Savings Plans.
  organizations-accounts-sharing: O compartilhamento de descontos exige que tanto a conta compradora quanto a conta beneficiária tenham o compartilhamento habilitado.
  organizations-accounts-sharing-controls: A conta de gerenciamento controla as preferências de compartilhamento de descontos das contas da organização.
  organizations-accounts-bill: O faturamento consolidado gera uma fatura por Seller of Record e não tem custo adicional.
  organizations-accounts-default: All features é o conjunto de recursos padrão e inclui faturamento consolidado e gerenciamento avançado da organização.
  organizations-accounts-create-role: O AWS Organizations cria o perfil OrganizationAccountAccessRole por padrão nas contas membro recém-criadas para que usuários autorizados da conta de gerenciamento possam assumi-lo para acesso administrativo.
  organizations-accounts-invite-role: Contas convidadas não recebem automaticamente o perfil OrganizationAccountAccessRole; ele pode ser criado manualmente.
  organizations-accounts-assume: Usar o perfil OrganizationAccountAccessRole exige que o chamador na conta de gerenciamento tenha permissão para assumi-lo.
  organizations-accounts-old-trust: Perfis de acesso que confiam na antiga conta de gerenciamento não são removidos automaticamente quando uma conta sai da organização.
  organizations-accounts-dependency: A preparação para migração de conta inclui verificar políticas dependentes da organização e cancelar o registro de permissões de administrador delegado.
  organizations-accounts-events-region: O monitoramento do Organizations no EventBridge é configurado na região Leste dos EUA (Norte da Virgínia), us-east-1.
  organizations-accounts-events: Uma trilha do CloudTrail e uma regra do EventBridge podem monitorar ações de API do Organizations e rotear notificações para o SNS.
  organizations-accounts-root-user: O usuário raiz da conta da AWS é a identidade da conta criada com acesso a todos os seus serviços e recursos, sujeito aos controles aplicáveis.
  tag-policies: As Tag policies do AWS Organizations padronizam as tags nos recursos das contas da organização, incluindo maiúsculas e minúsculas das chaves e dos valores das tags.
  tag-report: Os relatórios de conformidade das Tag policies do Organizations omitem recursos totalmente sem tags.
  tag-policy-enforcement-scope: Tag policies impostas do AWS Organizations rejeitam valores de tags não conformes apenas para tipos de recursos e operações compatíveis.
  account-email: Criar uma conta membro no AWS Organizations exige um endereço de e-mail não utilizado por nenhuma outra conta da AWS; ele se torna o nome de login do usuário raiz dessa conta.
  account-invitation: A conta de gerenciamento convida uma conta da AWS existente, e um administrador autorizado da conta convidada deve aceitar para que ela ingresse.
  create-account-caller: A operação CreateAccount do Organizations só pode ser chamada a partir da conta de gerenciamento.
  create-account-role: O parâmetro RoleName de CreateAccount nomeia o perfil de administrador que o Organizations cria na nova conta; o padrão é OrganizationAccountAccessRole.
cards:
  organizations-039:
    q: Um relatório de conformidade de Tag policies do AWS Organizations sinalizará recursos totalmente sem tags?
    a: Não. Recursos sem tags não aparecem como não conformes no relatório.
  organizations-009:
    q: O faturamento consolidado do AWS Organizations concede acesso aos recursos de outra conta membro?
    a: Não. Ele combina cobranças e descontos elegíveis. A administração entre contas ainda exige um perfil de acesso e permissão para assumi-lo.
  organizations-013:
    q: Como o AWS Organizations organiza as contas e aplica políticas herdadas?
    a: As contas ficam sob a raiz da organização ou uma OU. OUs podem ser aninhadas, e as políticas aplicáveis seguem o caminho dos pais até cada conta.
  organizations-014:
    q: Uma equipe convida uma conta existente para o AWS Organizations, mas não encontra o perfil OrganizationAccountAccessRole. Por quê?
    a: O Organizations cria esse perfil por padrão para contas recém-criadas, não para contas convidadas. Crie-o manualmente se necessário e autorize os chamadores a assumi-lo.
  organizations-018:
    q: Uma conta sai do AWS Organizations, mas um perfil ainda confia na antiga conta de gerenciamento. Esse perfil é removido automaticamente?
    a: Não. Remova ou altere o perfil de acesso antigo intencionalmente; sair da organização não o exclui automaticamente.
  organizations-019:
    q: Como um administrador do AWS Organizations pode receber um alerta quando uma OU é criada ou uma conta tenta sair?
    a: Configure uma trilha do CloudTrail e uma regra do EventBridge em us-east-1, com o SNS como destino de notificação.
  organizations-034:
    q: Os relatórios de alocação de custos falham porque as equipes aplicam tags aos recursos como CostCenter, costcenter e cost-center. Qual recurso do AWS Organizations impõe um único padrão?
    a: "**Tag policies**."
  organizations-046:
    q: Uma Tag policy imposta do AWS Organizations falha em rejeitar um valor de tag não conforme em um recurso. O que limita a imposição de Tag policies?
    a: Tag policies impostas bloqueiam valores de tags não conformes apenas para tipos de recursos e operações compatíveis.
  organizations-047:
    q: Uma equipe cria uma conta membro por meio do AWS Organizations. Ela pode reutilizar o endereço de e-mail raiz de uma conta da AWS existente?
    a: Não. Forneça um endereço de e-mail que não esteja associado a outra conta da AWS; ele se torna o novo nome de login do usuário raiz.
  organizations-048:
    q: Um usuário da conta de gerenciamento precisa de acesso de administrador a uma conta membro recém-criada do AWS Organizations. Qual perfil padrão o usuário pode assumir com a permissão necessária?
    a: O perfil OrganizationAccountAccessRole na nova conta membro fornece acesso administrativo.
  organizations-049:
    q: Como uma conta da AWS existente ingressa em uma organização do AWS Organizations por convite?
    a: A conta de gerenciamento envia um convite e um administrador autorizado da conta convidada o aceita.
  organizations-080:
    q: Qual conta pode chamar a operação `CreateAccount` do AWS Organizations e o que `RoleName` define?
    a: |-
      Apenas a conta de gerenciamento pode chamá-la.
      `RoleName` nomeia o perfil de administrador que o Organizations cria na nova conta.
diagrams:
  organizations-policy-tree:
    title: A herança de políticas segue o caminho da conta
    nodes:
      root:
        label: Raiz da organização
        sub: topo do caminho da política
      ou:
        label: OU de carga de trabalho
        sub: políticas herdadas
      member:
        label: Conta membro
        sub: políticas da conta
    steps:
      - As políticas de autorização da raiz aplicam-se de cima para baixo na hierarquia da organização até as contas membro.
      - A conta membro herda as políticas aplicáveis da OU além das políticas anexadas diretamente a ela.
---
O AWS Organizations agrupa contas para gerenciamento e faturamento centralizados. Uma unidade organizacional (OU) é uma pasta para contas ou outras OUs; políticas herdadas por essa hierarquia de pastas aplicam-se às suas contas.

### Como funciona

1. Comece com a raiz da organização, a pasta superior, e uma conta de gerenciamento, que administra a organização e paga as cobranças das contas membro. Cada conta tem um pai e pertence a uma única organização. A raiz da organização é diferente do usuário raiz de uma conta, que é a identidade proprietária da conta.
2. Agrupe contas em OUs e anexe políticas aplicáveis no nível da raiz, da OU ou da conta. OUs aninhadas herdam as políticas de seus pais.
3. Crie uma nova conta ou convide uma existente. Contas criadas recebem `OrganizationAccountAccessRole` por padrão; contas convidadas não. O acesso entre contas exige um perfil de acesso e permissão do chamador para assumi-lo.
4. Escolha o conjunto de recursos. All features é o padrão e inclui faturamento.
5. Combine o uso para obter descontos elegíveis. A conta de gerenciamento controla o compartilhamento de Reserved Instance e Savings Plans; tanto a conta compradora quanto a conta recebedora devem ter o compartilhamento habilitado. O faturamento consolidado não tem custo adicional e gera uma fatura por Seller of Record, a entidade da AWS que emite a fatura.

Quando uma conta sair, revise os perfis que confiam na antiga conta de gerenciamento. Eles não são excluídos automaticamente.

Para alertas de atividade, configure uma trilha do CloudTrail e uma regra do EventBridge em `us-east-1`, com o SNS como destino de notificação.

### Dicas para a prova

- Se a questão mencionar que uma conta existente precisa ingressar em uma organização, pense em convite e aceitação, porque a conta convidada precisa aceitar.
- Se a questão mencionar encontrar recursos totalmente sem tags em um relatório de conformidade de Tag policies, pense em uma busca separada, porque o relatório não os sinaliza como não conformes.
- Se a questão mencionar que uma Tag policy imposta ainda deixa passar um valor de tag não conforme, pense em tipo de recurso ou operação incompatível, porque a imposição de Tag policies se aplica apenas a tipos e operações compatíveis.
- Se a questão mencionar que uma conta convidada não tem o perfil de acesso administrativo, pense em criar o perfil explicitamente, porque o convite não o cria.
- Se a questão mencionar que os descontos não são compartilhados, pense nas configurações de compartilhamento de ambas as contas, porque apenas um lado habilitado não é suficiente.

### Para lembrar

- Uma nova conta membro precisa de um endereço de e-mail não utilizado por outra conta da AWS.
- O perfil padrão `OrganizationAccountAccessRole` fornece acesso administrativo para chamadores autorizados da conta de gerenciamento.

- All features é o padrão.
- O faturamento combina cobranças e descontos, sem conceder acesso a recursos.
- O monitoramento de atividades da organização usa `us-east-1`.
- `CreateAccount`: apenas a conta de gerenciamento. `RoleName` define o perfil de administrador da nova conta.

> **Pegadinha:** Mover uma conta não exclui automaticamente um perfil que confia na sua antiga conta de gerenciamento.
