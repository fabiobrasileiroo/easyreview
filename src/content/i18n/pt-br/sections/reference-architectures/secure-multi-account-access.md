---
source: 73e1c376da12
title: Acesso seguro entre várias contas da AWS
facts:
  identity-source: A fonte de identidade de uma organização define onde usuários e grupos são gerenciados; uma fonte pode ser um diretório do Identity Center, Active Directory ou um provedor de identidade externo.
  saml-sign-in: Um provedor de identidade externo usa SAML para autenticação no portal de acesso da AWS, e o Identity Center concede acesso usando suas políticas.
  scim-sync: O SCIM 2.0 sincroniza automaticamente informações de usuários e grupos de um provedor de identidade externo para o Identity Center.
  permission-set: Um conjunto de permissões é um modelo de políticas do IAM usado para atribuir acesso de usuários ou grupos às contas da AWS.
  role-provisioning: A atribuição de um conjunto de permissões cria perfis do IAM controlados pelo Identity Center nas contas e anexa as políticas especificadas; modificar o conjunto atualiza as políticas e os perfis correspondentes.
  role-selection: Um usuário pode ter vários conjuntos de permissões e escolher o perfil com menor privilégio necessário no portal de acesso.
  ds-proxy: O AD Connector redireciona solicitações de diretório para um Active Directory existente sem armazenar informações de diretório em cache na nuvem.
  controls: O AWS Control Tower aplica controles (guardrails), que são regras preventivas, de detecção ou proativas, às contas em sua landing zone.
  preventive: Controles preventivos bloqueiam ações que violam a política e usam SCPs, RCPs ou políticas declarativas do Organizations.
  detective: Controles de detecção usam regras do Config para identificar não conformidades de recursos e relatá-las no painel.
  scp-ceiling: Uma SCP limita as permissões disponíveis para entidades principais nas contas-membro e nunca concede acesso.
  scp-management: As SCPs não restringem a conta de gerenciamento, mas contas-membro de administrador delegado permanecem sujeitas a elas.
  org-trail: Trilhas organizacionais abrangem a conta de gerenciamento e as contas-membro, e os membros não podem alterar a trilha.
  trail-bucket-policy: A entrega de logs do CloudTrail exige uma política de bucket do S3 que conceda acesso ao serviço; aws:SourceArn pode restringir a concessão a trilhas específicas.
  role-caller: O chamador de AssumeRole entre contas precisa da permissão sts:AssumeRole no ARN do perfil de destino.
  role-trust: A política de confiança do perfil de destino deve confiar no chamador ou em sua conta para AssumeRole entre contas.
  both-sides: A AWS avalia cada lado de uma solicitação entre contas separadamente com seus limites de política aplicáveis; ambas as avaliações devem permitir o acesso.
  external-id: Um ID externo ajuda a evitar que um fornecedor que atende vários clientes seja enganado para usar sua autoridade para o cliente errado, o problema do representante confuso.
  external-condition: A política de confiança do cliente exige a entidade principal do fornecedor e verifica sts:ExternalId.
  key-policy: Uma política de chave é o documento de permissão de recurso que controla quem pode gerenciar ou usar sua chave do KMS.
  kms-cross-account: O compartilhamento entre contas de objetos SSE-KMS exige uma chave gerenciada pelo cliente em vez da chave do S3 gerenciada pela AWS.
  directory-mfa-default: Instâncias do IAM Identity Center criadas após 15 de novembro de 2023 habilitam a autenticação multifator (MFA) por padrão quando o diretório do Identity Center fornece identidades de usuário.
cards:
  reference-architectures-090:
    q: Uma empresa com 40 contas da AWS quer que os funcionários façam login uma única vez com o provedor de identidade corporativo e tenham acesso baseado em perfis a cada conta. Qual arquitetura atende?
    a: "**IAM Identity Center** com o provedor corporativo como sua **fonte de identidade** (login via SAML, sincronização via SCIM) e **conjuntos de permissões** atribuídos a grupos por conta."
  reference-architectures-091:
    q: Uma SCP anexada a uma OU permite todas as ações do S3. Um usuário em uma conta-membro não tem política do IAM. O usuário consegue ler o S3?
    a: Não. Uma SCP apenas **limita** as permissões disponíveis nas contas-membro e **nunca concede** acesso. O usuário ainda precisa de uma política do IAM que permita.
  reference-architectures-092:
    q: Uma SCP que nega tudo exceto as Regiões aprovadas está anexada à raiz da organização. Ela impede um administrador na conta de gerenciamento de usar outra Região?
    a: Não. **SCPs não restringem a conta de gerenciamento**. Mantenha cargas de trabalho fora dela e use contas-membro cobertas pela SCP.
  reference-architectures-093:
    q: Uma aplicação na conta A precisa ler dados na conta B por meio de um perfil. O que deve estar configurado em cada lado?
    a: Na conta A, uma política que permita **sts:AssumeRole** no ARN do perfil. Na conta B, um perfil cuja **política de confiança** confie na conta A ou em seu perfil. Ambos os lados devem permitir.
  reference-architectures-094:
    q: Um fornecedor de monitoramento que atende vários clientes precisa de um perfil na conta de uma empresa. Como a empresa impede que outro cliente engane o fornecedor para usar esse perfil?
    a: Exigir um **ID externo** na política de confiança do perfil (condição sts:ExternalId). Isso protege contra o problema do **representante confuso**.
  reference-architectures-095:
    q: Objetos em um bucket estão criptografados com a chave do KMS para S3 gerenciada pela AWS, e outra conta precisa lê-los. O que precisa mudar?
    a: Criptografar com uma **chave do KMS gerenciada pelo cliente** cuja **política de chave** permita a outra conta. A chave gerenciada pela AWS não pode ser usada para compartilhamento entre contas.
  reference-architectures-096:
    q: Em uma landing zone do Control Tower, quais controles bloqueiam ações não conformes e quais apenas as relatam?
    a: Controles **preventivos** bloqueiam ações usando SCPs e políticas semelhantes. Controles **de detecção** usam regras do Config para encontrar e relatar recursos não conformes.
  reference-architectures-097:
    q: A equipe de segurança quer a atividade de API de todas as contas em um único lugar, e as contas-membro não podem desativar os logs. O que atende?
    a: Uma **trilha organizacional** entregando para um bucket central em uma conta de logs, com uma política de bucket que concede acesso ao CloudTrail. Contas-membro não podem alterá-la.
  reference-architectures-098:
    q: Usuários devem fazer login na AWS com suas contas existentes do Active Directory local, e nenhum dado de diretório pode ficar em cache na nuvem. O que atende?
    a: "**AD Connector**, que redireciona solicitações de diretório para o Active Directory existente sem armazená-lo em cache na AWS."
  reference-architectures-277:
    q: Uma empresa usa um provedor de identidade externo para funcionários que precisam acessar várias contas da AWS. Como o IAM Identity Center pode fornecer esse acesso?
    a: Usar o provedor de identidade externo para login e atribuir conjuntos de permissões a usuários ou grupos para as contas da AWS.
diagrams:
  secure-multi-account-access:
    title: Acesso da força de trabalho, de aplicações e de fornecedores governado em toda uma organização
    nodes:
      users:
        label: Funcionários
        sub: força de trabalho
      idp:
        label: Provedor de identidade
        sub: SAML e SCIM
        info: O diretório corporativo continua sendo a fonte de usuários e grupos. Com o Active Directory, o AD Connector encaminha solicitações sem armazenar o diretório em cache na AWS.
      ic:
        sub: conjuntos de permissões
      org:
        sub: SCPs em OUs
        info: SCPs limitam o que entidades principais nas contas-membro podem fazer. Elas nunca concedem acesso e não restringem a conta de gerenciamento.
      ct:
        info: Controles preventivos são aplicados com SCPs; controles de detecção usam regras do Config e relatam não conformidades.
      trail:
        sub: trilha organizacional
      logs:
        label: Bucket de logs
        sub: política de bucket
      admin:
        label: Perfil Admin
        sub: de conjunto de permissões
      app:
        label: Perfil da aplicação
        sub: no EC2
      audit:
        label: Perfil de auditoria
        sub: ID externo
      data:
        label: Perfil de dados
        sub: política de confiança
        info: Sua política de confiança especifica o perfil da aplicação de produção. O chamador também precisa de sts:AssumeRole no ARN desse perfil.
      bucket:
        label: Bucket de dados
      key:
        label: Chave KMS
        sub: política de chave
        info: Uma chave gerenciada pelo cliente, pois objetos criptografados com a chave do S3 gerenciada pela AWS não podem ser compartilhados entre contas.
      vendor:
        label: Conta do fornecedor
        sub: terceiro
    groups:
      - Rede corporativa
      - AWS Organizations
      - Conta de gerenciamento
      - Conta Log Archive
      - OU de cargas de trabalho
      - Conta de produção
      - Conta de dados
    steps:
      - "O Control Tower configura a landing zone com o Organizations: OUs, contas compartilhadas e controles preventivos aplicados como SCPs na OU de cargas de trabalho."
      - Uma trilha organizacional registra todas as contas em um bucket na conta Log Archive, cuja política de bucket concede acesso ao CloudTrail.
      - Funcionários fazem login com o provedor de identidade corporativo.
      - "O Identity Center usa esse provedor como fonte de identidade: SAML para login e SCIM para sincronizar usuários e grupos."
      - A atribuição de um conjunto de permissões cria perfis em cada conta. Os usuários escolhem o perfil com menor privilégio necessário no portal de acesso.
      - O perfil da aplicação de produção assume um perfil na conta de dados. Sua própria política permite sts:AssumeRole, e a política de confiança do perfil de destino confia nele.
      - O perfil de dados lê o bucket. Os objetos usam SSE-KMS com uma chave gerenciada pelo cliente cuja política de chave permite o perfil.
      - Um fornecedor terceiro assume o perfil de auditoria apenas enviando o ID externo exigido pela política de confiança do perfil.
      - "Se um administrador em uma conta-membro tentar alterar a trilha organizacional, a solicitação falha: contas-membro não podem alterá-la, e SCPs limitam até mesmo perfis de administrador."
---
Questões de segurança multiconta combinam quatro caminhos de acesso: pessoas de um diretório corporativo, aplicações que cruzam limites de contas, fornecedores externos e guardrails que nenhuma conta pode desativar. O design coloca identidade e política na conta de gerenciamento, logs em uma conta separada e cargas de trabalho em contas-membro sob uma OU.

### Como funciona

1. O Control Tower cria a landing zone com o Organizations. Controles preventivos tornam-se SCPs na OU de cargas de trabalho, e controles de detecção relatam drift.
2. Uma trilha organizacional envia a atividade de API de todas as contas para um bucket na conta Log Archive.
3. O Identity Center faz federação com o provedor de identidade corporativo e transforma conjuntos de permissões em perfis em cada conta.
4. Aplicações cruzam contas assumindo um perfil: o chamador tem permissão para chamar sts:AssumeRole, e a política de confiança de destino especifica o chamador.
5. Políticas de recurso, como políticas de bucket e de chave, decidem quem mais pode usar um recurso. O compartilhamento SSE-KMS exige uma chave gerenciada pelo cliente.
6. Fornecedores assumem um perfil que exige seu ID externo.

| Necessidade | Escolha |
|---|---|
| Login da força de trabalho em várias contas | Identity Center com conjuntos de permissões |
| Manter o Active Directory atual como fonte | AD Connector ou provedor externo como fonte de identidade |
| Limitar o que qualquer conta pode fazer | SCPs em OUs |
| Linha de base da conta e guardrails | Landing zone do Control Tower |
| Aplicação em uma conta usa dados em outra | Perfil entre contas ou política de recurso |
| Acesso de terceiros | Perfil com condição de ID externo |
| Log de auditoria central inviolável | Trilha organizacional para conta de logs |

### Dicas para a prova

- Se a questão mencionar login único (single sign-on) em várias contas, pense em IAM Identity Center, pois os conjuntos de permissões viram perfis em cada conta.
- Se a questão mencionar limitar o que até mesmo administradores de conta podem fazer, pense em SCPs, pois elas limitam permissões nas contas-membro.
- Se a questão mencionar que um fornecedor ou parceiro precisa de acesso, pense em um perfil entre contas com um ID externo.
- Se a questão mencionar compartilhar objetos criptografados com outra conta, pense em uma chave do KMS gerenciada pelo cliente com uma política de chave que permita essa conta.
- Se a questão mencionar que os usuários mantêm suas credenciais do Active Directory local, pense em AD Connector ou Identity Center com esse diretório como fonte de identidade.

### Para lembrar

- SCPs nunca concedem acesso e não restringem a conta de gerenciamento.
- O acesso entre contas precisa de permissão nos dois lados.
- Com o diretório do Identity Center como fonte de identidade, instâncias criadas após 15 de novembro de 2023 habilitam MFA por padrão.
- Um ID externo não é um segredo; ele evita o problema do representante confuso.
- Controles preventivos bloqueiam; controles de detecção relatam.

> **Pegadinha:** Anexar uma SCP de permissão (allow) não dá acesso a ninguém. O acesso ainda precisa de uma política de identidade ou de recurso que o permita, dentro do limite deixado pelas SCPs.
