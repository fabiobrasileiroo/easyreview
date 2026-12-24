---
source: f301721b7c8f
title: Managed AD, AD Connector e Simple AD
facts:
  ds-directory: Diretórios armazenam informações sobre usuários, grupos e dispositivos e ajudam os administradores a gerenciar o acesso.
  ds-managed: O AWS Managed Microsoft AD cria inicialmente dois controladores de domínio em sub-redes diferentes da VPC do cliente, cada um em uma Zona de Disponibilidade diferente.
  ds-trust: O AWS Managed Microsoft AD pode estabelecer uma relação de confiança com um Active Directory existente para que os usuários acessem recursos usando suas credenciais atuais.
  ds-rds: O AWS Managed Microsoft AD oferece suporte ao RDS for SQL Server; o AD Connector e o Simple AD não são compatíveis com o RDS for SQL Server.
  ds-proxy: O AD Connector redireciona solicitações de diretório para um Active Directory existente sem armazenar informações de diretório em cache na nuvem.
  ds-one-domain: Cada domínio local (on-premises) no qual os usuários se autenticam exige seu próprio AD Connector; relações de confiança transitivas não são suportadas.
  ds-mfa: O AWS Managed Microsoft AD e o AD Connector podem usar uma solução de MFA baseada em RADIUS existente para aplicações AWS compatíveis.
  ds-radius: RADIUS é um protocolo de autenticação, autorização e contabilidade para serviços de rede.
  ds-simple: O Simple AD é um diretório gerenciado independente baseado no Samba 4 e oferece suporte a um subconjunto de recursos do Active Directory.
  ds-simple-limit: O Simple AD não oferece suporte a MFA, relações de confiança de domínio, extensões de esquema, IAM Identity Center nem RDS for SQL Server.
  ds-simple-availability: A partir de novembro de 2026, o Simple AD está fechado para novos clientes; clientes existentes podem continuar criando diretórios.
  ds-identity-center: O IAM Identity Center oferece suporte a uma origem de identidade do Active Directory, mas não oferece suporte ao Simple AD.
  ds-identity-sync: O IAM Identity Center sincroniza usuários, grupos e associações do Active Directory, mas não senhas; a autenticação ocorre no diretório de origem.
  ds-hybrid: O AWS Managed Microsoft AD Hybrid Edition estende um Active Directory autogerenciado existente para a AWS sem sincronizar identidades de usuário.
  trusts: O AWS Managed Microsoft AD oferece suporte a relações de confiança externas e de floresta unidirecionais e bidirecionais com um Active Directory local autogerenciado e com outros diretórios do AWS Managed Microsoft AD.
  ds-role-access: Perfis do IAM podem ser atribuídos a usuários e grupos do Directory Service para conceder acesso a recursos da AWS.
  ds-role-trust: Um perfil do IAM existente atribuído a usuários ou grupos do Directory Service deve confiar no Directory Service.
  ds-wildcard: Algumas ações do Directory Service exigem um recurso curinga em uma política do IAM quando não oferecem suporte a permissões no nível de recurso.
  managed-ad-administration: O AWS Managed Microsoft AD oferece suporte a extensões de esquema e administração de Group Policy com ferramentas familiares do Active Directory em um computador Windows ingressado no domínio.
  connector-placement: O AD Connector implanta instâncias em duas Zonas de Disponibilidade e associa uma interface de rede elástica a cada instância.
  connector-service-account: O AD Connector exige credenciais de uma conta no diretório existente com privilégios de serviço delegados.
  connector-domain-join: O AD Connector oferece suporte ao ingresso de uma instância EC2 em um domínio do Active Directory existente na inicialização; após o ingresso, a instância se comunica diretamente com esse diretório.
  connector-network-path: O AD Connector exige uma conexão VPN ou Direct Connect com um diretório local e acesso ao servidor de diretório a partir de ambas as sub-redes da VPC.
cards:
  directory-service-010:
    q: Como usuários e grupos do Directory Service podem obter permissões para recursos da AWS por meio de um perfil do IAM existente?
    a: Atribua o perfil do IAM aos usuários ou grupos do diretório e configure o perfil para confiar no Directory Service.
  directory-service-011:
    q: Qual recurso uma política do IAM deve especificar para uma ação do Directory Service que não oferece suporte a permissões no nível de recurso?
    a: Um recurso curinga, `*`.
  directory-service-001:
    q: Uma organização possui Active Directory local. Como o AWS Managed Microsoft AD, o AD Connector e o Simple AD diferem?
    a: O Managed Microsoft AD executa o Microsoft AD na AWS e pode estabelecer uma relação de confiança. O AD Connector encaminha solicitações para um AD existente. O Simple AD é um diretório independente baseado no Samba com menos recursos.
  directory-service-002:
    q: Qual serviço da AWS fornece Microsoft Active Directory gerenciado ou conecta aplicações AWS compatíveis a um diretório existente?
    a: AWS Directory Service. Escolha o AWS Managed Microsoft AD para um diretório gerenciado ou o AD Connector para encaminhar solicitações a um diretório existente.
  directory-service-003:
    q: Uma empresa deseja que usuários do IAM Identity Center façam login com suas credenciais existentes do Active Directory. Onde ocorre a autenticação?
    a: No Active Directory de origem. O IAM Identity Center sincroniza usuários, grupos e associações, mas não senhas.
  directory-service-004:
    q: Em uma configuração de autenticação híbrida, qual papel o AWS Directory Service AD Connector desempenha entre uma aplicação AWS e um Active Directory existente?
    a: O AD Connector encaminha solicitações de diretório para o AD existente sem armazenar informações de diretório em cache na nuvem.
  directory-service-005:
    q: Um novo cliente pode criar diretórios do Simple AD ou usar o Simple AD como origem de identidade do IAM Identity Center?
    a: Não. O Simple AD está fechado para novos clientes e não é suportado como origem de identidade do IAM Identity Center.
  directory-service-006:
    q: Uma organização precisa que usuários de dois domínios locais do Active Directory se autentiquem via AD Connector. Quantos conectores são necessários?
    a: Um conector por domínio, portanto dois. O AD Connector não oferece suporte a relações de confiança transitivas.
  directory-service-007:
    q: Quando o IAM Identity Center usa o Active Directory como origem de identidade, as senhas do Active Directory são sincronizadas com o repositório de identidades do IAM Identity Center?
    a: Não. O IAM Identity Center sincroniza usuários, grupos e associações, enquanto a autenticação ocorre no diretório de origem.
  directory-service-008:
    q: Usuários em um Active Directory local devem acessar aplicações AWS ingressadas no AWS Managed Microsoft AD, e o lado da AWS também deve confiar em identidades locais. O que conecta os diretórios?
    a: Uma **relação de confiança de floresta (ou externa) bidirecional** entre o AWS Managed Microsoft AD e o AD local.
  directory-service-012:
    q: Uma carga de trabalho Windows no AWS Managed Microsoft AD precisa de alterações de Group Policy e esquema de diretório. Os administradores podem usar ferramentas familiares do Active Directory?
    a: Sim. Use as ferramentas do Active Directory em um computador Windows ingressado no domínio para administrar Group Policy; o diretório gerenciado também oferece suporte a extensões de esquema.
  directory-service-013:
    q: Como o AWS Directory Service posiciona as instâncias do AD Connector para disponibilidade e como elas se conectam à VPC?
    a: Em duas Zonas de Disponibilidade, com uma interface de rede elástica associada a cada instância do conector.
  directory-service-014:
    q: Uma organização configura o AD Connector para seu Active Directory existente. Quais credenciais de diretório ela deve fornecer?
    a: Credenciais de uma conta de serviço no diretório existente com os privilégios delegados necessários.
  directory-service-015:
    q: Um diretório AWS Managed Microsoft AD deve adicionar um segundo fator de autenticação para aplicações AWS compatíveis. Qual infraestrutura de autenticação existente ele pode usar?
    a: Uma solução de MFA baseada em RADIUS. O AWS Managed Microsoft AD se conecta ao servidor RADIUS para a verificação adicional de autenticação.
  directory-service-016:
    q: Onde os controladores de domínio iniciais do AWS Managed Microsoft AD devem ser executados dentro da VPC do cliente?
    a: Em duas sub-redes diferentes da VPC em Zonas de Disponibilidade diferentes.
  directory-service-017:
    q: O AD Connector pode ajudar uma instância EC2 a ingressar em um domínio do Active Directory existente quando a instância é iniciada?
    a: Sim. Após o ingresso no domínio, a instância se comunica diretamente com o diretório existente e ignora o AD Connector.
  directory-service-018:
    q: O AD Connector não consegue alcançar um Active Directory local. Qual caminho de rede híbrida deve existir para ambas as sub-redes do conector?
    a: Conectividade VPN ou Direct Connect com a rede existente, com acesso ao servidor de diretório permitido a partir de ambas as sub-redes da VPC.
diagrams:
  directory-connector-authentication:
    title: Autenticação do AD Connector
    nodes:
      application:
        label: Aplicação AWS
      directory:
        label: AD existente
    steps:
      - A aplicação AWS envia uma solicitação de diretório ao AD Connector.
      - O AD Connector encaminha a solicitação ao diretório existente.
---
O AWS Directory Service oferece maneiras de usar diretórios, que armazenam usuários, grupos e dispositivos, com aplicações AWS. Escolha entre um diretório gerenciado e um gateway para um diretório existente.

### Como funciona

1. O AWS Managed Microsoft AD cria inicialmente dois controladores de domínio em diferentes sub-redes da VPC do cliente e em diferentes Zonas de Disponibilidade. Administre Group Policy com ferramentas familiares do Active Directory em um computador Windows ingressado no domínio; extensões de esquema também são suportadas.
2. Uma relação de confiança permite que usuários em um Active Directory existente acessem recursos no diretório gerenciado com suas credenciais atuais. Com o Hybrid Edition, um diretório autogerenciado existente é estendido sem sincronização de identidades.
3. O AD Connector é um proxy, ou intermediário, que encaminha solicitações para o AD existente sem armazenar informações de diretório em cache na AWS. Suas instâncias abrangem duas Zonas de Disponibilidade, cada uma com uma interface de rede na VPC. Forneça uma conta de serviço com privilégios delegados no diretório existente e permita que ambas as sub-redes do conector o alcancem via VPN ou Direct Connect quando ele estiver local (on-premises).
4. O Simple AD é um diretório separado baseado no Samba com recursos básicos do Active Directory. A partir de novembro de 2026, está fechado para novos clientes, mas clientes existentes podem criar mais diretórios.

O IAM Identity Center pode usar uma origem de identidade do Active Directory para atribuir acesso a contas e aplicações. Ele sincroniza usuários, grupos e associações para seu repositório de identidades, mas não senhas; a autenticação de login usa o diretório de origem.

O AD Connector pode ingressar uma instância EC2 no domínio existente na inicialização. Após o ingresso, a instância se comunica diretamente com o diretório. Para aplicações AWS compatíveis, tanto o AD Connector quanto o AWS Managed Microsoft AD podem usar uma solução de MFA baseada em RADIUS para uma verificação adicional de login.

| Opção | Escolha para | Limite importante |
| --- | --- | --- |
| AWS Managed Microsoft AD | Recursos do Microsoft AD, relações de confiança e RDS for SQL Server | Cria um diretório gerenciado. |
| AD Connector | Credenciais do AD existente para aplicações AWS compatíveis | Um conector por domínio; sem RDS for SQL Server. |
| Simple AD | Recursos básicos de diretório para clientes existentes | Sem relações de confiança, MFA, IAM Identity Center ou RDS for SQL Server. |

### Dicas para a prova

- Se a questão mencionar que o AD Connector não consegue autenticar no AD local, pense em privilégios da conta de serviço e conectividade a partir de ambas as sub-redes do conector, pois ele depende do diretório existente.
- Se a questão mencionar para adicionar MFA a aplicações AWS compatíveis usando o AWS Managed Microsoft AD, pense em uma solução RADIUS existente, pois o diretório gerenciado pode usá-la para o segundo fator.
- Se a questão mencionar para atribuir permissões da AWS a usuários do diretório, pense em um perfil do IAM que confie no Directory Service, pois usuários e grupos do diretório podem receber esse perfil.
- Se uma ação do Directory Service não oferecer suporte a permissões no nível de recurso, use um recurso curinga na política.
- Se a questão mencionar para usar credenciais locais sem copiar dados do diretório, pense no AD Connector, pois ele encaminha solicitações para o diretório existente.
- Se a questão mencionar que o RDS for SQL Server precisa do Active Directory, pense no AWS Managed Microsoft AD, pois as outras duas opções não oferecem suporte a essa integração.
- Se a questão mencionar para conectar um diretório existente ao IAM Identity Center, pense no Managed Microsoft AD ou no AD Connector, não no Simple AD.

### Para lembrar

- O AWS Managed Microsoft AD cria inicialmente dois controladores de domínio em sub-redes e Zonas de Disponibilidade diferentes.
- O AD Connector exige um conector por domínio e uma conta de serviço nesse diretório.
- O AWS Managed Microsoft AD e o AD Connector oferecem suporte à autenticação multifator (MFA) baseada em RADIUS para aplicações AWS compatíveis.
- O Simple AD não oferece suporte a relações de confiança nem a MFA.

> **Pegadinha:** O AD Connector é um proxy, não um novo Microsoft Active Directory gerenciado. O Simple AD não é uma origem de identidade do IAM Identity Center.
