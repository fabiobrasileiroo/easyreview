---
source: 426871f8f9d5
title: Workspaces, autenticação e fontes de dados
facts:
  workspace: O Amazon Managed Grafana fornece servidores Grafana isolados logicamente chamados de workspaces e gerencia seu provisionamento, configuração, escalabilidade e manutenção.
  visualization: O Managed Grafana consulta e visualiza métricas operacionais, logs e traces de múltiplas fontes.
  data-sources: Fontes de dados são backends de armazenamento consultados pelo Grafana; um painel pode combinar múltiplas fontes de dados.
  aws-sources: As fontes de dados da AWS incluem CloudWatch, OpenSearch Service, X-Ray e Amazon Managed Service for Prometheus.
  authentication: Cada workspace pode autenticar usuários com SAML 2.0, IAM Identity Center ou ambos, em vez de usar o IAM para login no console do Grafana.
  permissions: Os usuários ou seus grupos devem receber permissões de workspace, que incluem User, Editor e Admin.
  pricing: O Managed Grafana é cobrado por usuário ativo em um workspace.
  service-managed: Com permissões gerenciadas pelo serviço, o Managed Grafana cria perfis e políticas para descoberta e acesso às fontes de dados da AWS selecionadas.
  customer-managed: As permissões gerenciadas pelo cliente usam um perfil do IAM existente que confia em grafana.amazonaws.com e possui as permissões necessárias para a fonte de dados.
  add-source: Selecionar fontes de dados da AWS durante a criação do workspace habilita o provisionamento de permissões, mas as fontes de dados ainda precisam ser adicionadas no console do workspace do Grafana.
  organization: As permissões gerenciadas pelo serviço da organização criam perfis nas contas-membro usando CloudFormation StackSets e exigem acesso confiável para StackSets.
  organization-location: As permissões gerenciadas pelo serviço da organização são compatíveis apenas com workspaces criados em uma conta de gerenciamento ou de administrador delegado da organização.
  private-source: Um workspace pode se conectar a uma VPC para alcançar fontes de dados privadas; após a conexão, o tráfego é roteado por essa VPC.
  external-routing: Um workspace conectado a uma VPC precisa de roteamento para alcançar fontes de dados e destinos de alerta em outras redes ou na internet pública.
  vpc-prerequisites: A conectividade com a VPC requer sub-redes privadas em pelo menos duas Zonas de Disponibilidade e pelo menos 15 endereços IP disponíveis em cada sub-rede conectada.
  private-link: Sem uma conexão privada com a VPC, o Managed Grafana se conecta a alguns serviços da AWS na mesma Região, incluindo CloudWatch, Managed Service for Prometheus e X-Ray, usando o AWS PrivateLink.
  mixed: A fonte de dados Mixed permite que um painel (panel) consulte múltiplas fontes de dados.
  import-dashboard: Um workspace do Managed Grafana pode importar um painel a partir de um arquivo JSON, texto JSON colado ou uma URL ou ID de painel do grafana.com, e a importação permite selecionar a fonte de dados.
cards:
  managed-grafana-001:
    q: Quais métodos de autenticação os usuários podem usar para fazer login em um workspace do Amazon Managed Grafana?
    a: SAML 2.0, IAM Identity Center ou ambos.
  managed-grafana-002:
    q: Uma equipe quer que um painel do Amazon Managed Grafana exiba dados de vários backends. O que ela pode usar?
    a: Um painel que combine múltiplas fontes de dados. Cada fonte é um backend que o Grafana pode consultar.
  managed-grafana-003:
    q: Uma equipe quer visualizar dados do CloudWatch e do Amazon Managed Service for Prometheus juntos. O que ela pode usar?
    a: Amazon Managed Grafana. Seu painel pode combinar essas fontes de dados da AWS.
  managed-grafana-004:
    q: Uma equipe quer que um painel (panel) do Amazon Managed Grafana consulte mais de uma fonte de dados. Qual opção se encaixa?
    a: A fonte de dados Mixed permite que um painel (panel) consulte múltiplas fontes de dados.
  managed-grafana-005:
    q: Uma equipe precisa visualizar traces operacionais junto com métricas e logs. Qual serviço da AWS se encaixa?
    a: O Amazon Managed Grafana pode consultar e visualizar todos os três a partir de múltiplas fontes.
  managed-grafana-006:
    q: Uma equipe precisa de um painel do Amazon Managed Grafana para visualizar dados armazenados em uma VPC privada. Como o workspace pode alcançá-los?
    a: Conectar o workspace à VPC para alcançar a fonte de dados privada.
  managed-grafana-007:
    q: Uma equipe quer um servidor Grafana gerenciado para painéis operacionais sem manter o servidor por conta própria. O que ela deve usar?
    a: Um workspace do Amazon Managed Grafana. A AWS gerencia seu provisionamento, escalabilidade e manutenção.
  managed-grafana-008:
    q: Quais fontes de dados da AWS uma equipe pode visualizar com o Amazon Managed Grafana?
    a: Exemplos incluem CloudWatch, Amazon OpenSearch Service, AWS X-Ray e Amazon Managed Service for Prometheus.
  managed-grafana-009:
    q: Uma equipe tem painéis em um servidor Grafana autogerenciado e migra para o Amazon Managed Grafana. Como ela pode reutilizá-los sem reconstruir cada painel (panel)?
    a: |-
      **Exporte cada painel como JSON e importe-o no workspace**, depois selecione a fonte de dados existente lá.
      A importação não cria a fonte de dados nem suas permissões.
diagrams:
  grafana-vpc-outbound:
    title: Conexão VPC de saída do workspace
    nodes:
      vpc:
        sub: Fontes de dados privadas
      outside:
        label: Outra rede
        sub: Fontes de dados externas
    steps:
      - O workspace se conecta à VPC para acessar fontes de dados privadas.
      - O acesso a outras redes requer roteamento a partir da VPC.
---
O Amazon Managed Grafana fornece workspaces gerenciados do Grafana para visualizar métricas operacionais, logs e traces de múltiplas fontes. Um workspace é um servidor Grafana isolado logicamente; uma fonte de dados é um backend de armazenamento consultado pelo Grafana.

### Como funciona

1. Crie um workspace. A AWS provisiona, escala e mantém seu servidor Grafana.
2. Escolha o IAM Identity Center, um provedor de identidade Security Assertion Markup Language (SAML) 2.0 ou ambos para o login dos usuários. Conceda a usuários ou grupos permissões de workspace, como User, Editor ou Admin.
3. Conceda ao workspace permissão para acessar fontes de dados da AWS. As permissões gerenciadas pelo serviço criam perfis e políticas; as permissões gerenciadas pelo cliente usam um perfil do IAM existente que confia em `grafana.amazonaws.com`.
4. Adicione fontes de dados no console do workspace e crie painéis que as consultem. As fontes incluem CloudWatch e Amazon Managed Service for Prometheus.
5. Para consultar fontes privadas, conecte o workspace a uma virtual private cloud (VPC), uma rede privada da AWS. Após a conexão, o tráfego usa essa VPC; configure o roteamento para fontes fora dela.

### Dicas para a prova

- Se a questão mencionar combinar dados do CloudWatch e do Prometheus em um painel, pense em Managed Grafana com ambas as fontes de dados, pois um painel pode consultar múltiplos backends.
- Se a questão mencionar provisionar acesso a dados da AWS entre contas automaticamente, pense em permissões gerenciadas pelo serviço da organização, pois o Managed Grafana usa CloudFormation StackSets, que implantam pilhas entre contas, para criar perfis nas contas-membro.
- Se a questão mencionar acessar uma fonte de dados privada, pense em uma conexão VPC de saída, pois o workspace pode alcançar fontes privadas pela VPC.
- Se a questão mencionar que os dados param de funcionar após conectar uma VPC, pense em roteamento de rede, pois o tráfego de saída para fontes de dados passa a usar essa VPC.
- Se a questão mencionar mover ou reutilizar um painel do Grafana existente, pense em importação de JSON, pois um workspace aceita definições de painel em JSON.

### Para lembrar

- O login no workspace usa SAML 2.0, IAM Identity Center ou ambos, e não login de usuário do IAM.
- As permissões gerenciadas pelo serviço podem ter como alvo a conta atual ou uma organização; o modo de organização requer uma conta de gerenciamento ou de administrador delegado e acesso confiável para StackSets.
- A conexão com a VPC exige sub-redes privadas em pelo menos duas Zonas de Disponibilidade e pelo menos 15 endereços IP livres por sub-rede conectada.
- Sem uma conexão privada com a VPC, alguns serviços da AWS na mesma Região usam o AWS PrivateLink em vez da internet pública.
- A cobrança é feita por usuário ativo em um workspace.

> **Pegadinha:** Selecionar uma fonte de dados durante a criação do workspace provisiona as permissões de acesso, mas você ainda precisa adicionar essa fonte no console do workspace do Grafana.
