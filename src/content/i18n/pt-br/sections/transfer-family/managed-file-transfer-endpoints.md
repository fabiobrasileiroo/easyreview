---
source: 82aec343e756
title: Endpoints gerenciados de transferência de arquivos
facts:
  no-servers: Com o Transfer Family, você obtém um endpoint de servidor habilitado para protocolos sem executar nenhuma infraestrutura de servidor, e os usuários finais mantêm seus clientes e configurações atuais.
  use-cases: Os usos comuns do Transfer Family são uploads de fornecedores e parceiros para um data lake no S3, distribuição de dados a clientes e trocas business-to-business via AS2 com requisitos de conformidade.
  multi-az: O Transfer Family oferece suporte a até 3 Zonas de Disponibilidade e é executado em uma frota redundante com escalonamento automático.
  workflows: Os fluxos de trabalho gerenciados do Transfer Family automatizam etapas de processamento, como copiar, aplicar tags, verificar e filtrar arquivos após o upload.
  vpc-endpoint: Um endpoint de servidor do Transfer Family pode ficar em uma VPC, acessível apenas de dentro dela, ou ser voltado para a internet ao associar endereços Elastic IP, com grupos de segurança limitando quais endereços de origem podem se conectar.
  user-role: Cada usuário gerenciado pelo serviço no Transfer Family recebe um perfil de usuário que o Transfer Family assume para esse usuário, e uma política de sessão pode restringir o usuário à sua própria pasta inicial.
  identity-providers: Os servidores do Transfer Family autenticam usuários como usuários gerenciados pelo serviço, por meio do AWS Directory Service for Microsoft Active Directory ou de um provedor de identidade personalizado acessado com Lambda ou um método do API Gateway.
  what: O AWS Transfer Family é um serviço totalmente gerenciado para transferir arquivos de e para o Amazon S3 ou Amazon EFS por SFTP, FTPS, FTP, AS2 e transferências baseadas em navegador web.
  ftps-vpc-only: Um endpoint do Transfer Family acessível publicamente não oferece suporte a FTPS nem FTP; servidores com esses protocolos precisam de um endpoint hospedado em VPC.
  ftp-internal: O FTP no Transfer Family funciona apenas com a opção de acesso interno de um endpoint hospedado em VPC; o tráfego na rede pública deve usar SFTP ou FTPS.
  public-limits: Um endpoint do Transfer Family do tipo público não pode ter endereços IP fixos; use um endpoint hospedado em VPC voltado para a internet com endereços Elastic IP.
  public-no-sg: Um endpoint público do Transfer Family não pode restringir o tráfego com grupos de segurança; para isso, o endpoint deve ser hospedado em uma VPC.
  service-managed-sftp: Usuários gerenciados pelo serviço funcionam apenas em servidores do Transfer Family habilitados somente para SFTP; servidores FTPS e FTP usam o Directory Service ou um provedor de identidade personalizado.
  pricing-protocol: Um servidor do Transfer Family é cobrado por cada hora em que cada protocolo está habilitado, além dos dados enviados e baixados.
  stopped-billing: Um servidor do Transfer Family interrompido continua acumulando cobranças de serviço até ser excluído.
  pgp-step: Os fluxos de trabalho gerenciados do Transfer Family têm uma etapa predefinida de descriptografia para arquivos criptografados com PGP enviados por SFTP, FTPS ou FTP. Os usuários criptografam os arquivos com a chave PGP correspondente à sua chave privada.
  pgp-keys: A chave privada PGP e sua senha (passphrase) para uma etapa de descriptografia do Transfer Family são armazenadas no AWS Secrets Manager.
  workflow-exceptions: Se uma etapa de um fluxo de trabalho do Transfer Family falhar, as etapas de tratamento de exceções definidas para esse fluxo são executadas, por exemplo, para notificar um administrador.
  security-policy: A política de segurança de um servidor do Transfer Family limita seus algoritmos criptográficos; servidores FTPS usam apenas a lista de cifras TLS da política e servidores SFTP apenas as listas SSH.
  avoid-nlb: "A AWS não recomenda usar um Network Load Balancer na frente de um servidor do Transfer Family: isso aumenta o custo e faz com que um servidor FTPS veja apenas o endereço do balanceador de carga e fique limitado a 300 conexões simultâneas em vez de 10.000."
cards:
  transfer-family-001:
    q: Fornecedores precisam substituir seus clientes SFTP atuais quando uma empresa migra seu endpoint de transferência de arquivos para o AWS Transfer Family?
    a: Não. Os fornecedores podem manter seus clientes e configurações atuais com um endpoint do Transfer Family habilitado para o protocolo.
  transfer-family-002:
    q: Um endpoint SFTP do AWS Transfer Family deve ficar acessível pela internet apenas a partir de uma lista de endereços IP de parceiros. Como fazer?
    a: Hospede o endpoint em uma VPC, torne-o voltado para a internet com endereços Elastic IP e permita apenas os endereços dos parceiros em seu grupo de segurança.
  transfer-family-003:
    q: Após cada upload para um servidor do AWS Transfer Family, os arquivos devem ser verificados, receber tags e ser copiados para outro local automaticamente. Qual recurso atende?
    a: Fluxos de trabalho gerenciados do Transfer Family, que executam etapas de processamento após o upload.
  transfer-family-007:
    q: Cada fornecedor que usa um servidor SFTP do AWS Transfer Family deve ver apenas seu próprio prefixo em um bucket S3 compartilhado. O que restringe isso?
    a: O perfil de usuário do IAM do usuário combinado com uma política de sessão com escopo restrito à pasta inicial do usuário.
  transfer-family-006:
    q: Um servidor do AWS Transfer Family é um ponto único de falha em uma única Zona de Disponibilidade?
    a: Não. Ele oferece suporte a até 3 Zonas de Disponibilidade em uma frota redundante com escalonamento automático.
  transfer-family-008:
    q: Um endpoint SFTP no Transfer Family deve autenticar parceiros em um diretório Okta ou LDAP existente. Como fazer?
    a: "Use um provedor de identidade personalizado: uma função Lambda ou um método do API Gateway integrado ao Lambda que valida as credenciais."
  transfer-family-005:
    q: Quais protocolos de transferência de arquivos e método de acesso o AWS Transfer Family oferece suporte?
    a: SFTP, FTPS, FTP, AS2 e transferências baseadas em navegador web.
  transfer-family-010:
    q: Parceiros na internet precisam enviar arquivos para o AWS Transfer Family por FTPS. O servidor pode usar o tipo de endpoint acessível publicamente?
    a: |-
      Não. O tipo de endpoint público oferece suporte a SFTP, não a FTPS nem FTP.
      Hospede o endpoint em uma VPC e torne-o voltado para a internet com endereços Elastic IP.
  transfer-family-011:
    q: Um cliente legado oferece suporte apenas a FTP simples e precisa enviar arquivos para o AWS Transfer Family. De onde esse servidor pode ser acessado?
    a: |-
      Apenas de forma privada, pela opção de acesso **internal** de um endpoint hospedado em VPC.
      Transferências pela rede pública exigem SFTP ou FTPS.
  transfer-family-012:
    q: Um servidor do AWS Transfer Family deve oferecer SFTP e FTPS. Ele pode armazenar seus usuários como usuários gerenciados pelo serviço?
    a: |-
      Não. Usuários gerenciados pelo serviço funcionam apenas quando o servidor está habilitado somente para SFTP.
      Use o Directory Service ou um provedor de identidade personalizado.
  transfer-family-013:
    q: Parceiros enviam arquivos criptografados com PGP para o AWS Transfer Family, e os arquivos devem ser descriptografados na chegada sem código personalizado. O que é necessário?
    a: |-
      Um fluxo de trabalho gerenciado com a etapa predefinida **decrypt**.
      Armazene a chave privada PGP e a senha (passphrase) no AWS Secrets Manager.
  transfer-family-014:
    q: Um servidor do AWS Transfer Family é interrompido entre trocas mensais de arquivos para economizar dinheiro. Isso interrompe as cobranças por hora?
    a: |-
      Não. Um servidor interrompido continua acumulando cobranças; apenas excluí-lo encerra a cobrança.
      Cada protocolo habilitado é cobrado por hora, portanto desative também os protocolos que ninguém usa.
  transfer-family-015:
    q: Uma auditoria exige cifras mais fortes em um servidor FTPS do AWS Transfer Family. Qual é a menor alteração possível?
    a: Escolha uma política de segurança mais recente para o servidor. Ela define os algoritmos permitidos, portanto nenhum proxy ou balanceador de carga é necessário.
  transfer-family-016:
    q: Um Network Load Balancer deve ser colocado na frente de um servidor FTPS do AWS Transfer Family para obter endereços IP fixos?
    a: Não. Use um endpoint de VPC com endereços Elastic IP. Atrás de um balanceador de carga, o servidor perde o endereço do cliente e cai para o limite de 300 conexões simultâneas.
---
Os endpoints do AWS Transfer Family complementam as transferências gerenciadas de arquivos com configuração de rede do endpoint, controles de acesso de usuários e fluxos de trabalho.

### Como funciona

1. Escolha o endpoint: público, somente VPC ou VPC voltado para a internet com endereços Elastic IP e grupos de segurança.

| Endpoint | Protocolos para clientes | Endereços IP fixos | Grupos de segurança |
|---|---|---|---|
| Público | SFTP | Não | Não |
| VPC, voltado para a internet | SFTP, FTPS | Endereços Elastic IP | Sim |
| VPC, interno | SFTP, FTPS, FTP | Só privado | Sim |

2. Atribua a cada usuário um perfil de usuário do IAM e uma política de sessão que o restrinja à sua pasta inicial.
3. Opcionalmente, anexe um fluxo de trabalho gerenciado que processa cada arquivo enviado.
4. Para uploads criptografados com PGP, adicione a etapa predefinida decrypt e mantenha a chave privada e a senha (passphrase) no Secrets Manager. Adicione etapas de tratamento de exceções para reagir quando uma etapa falhar.

### Dicas para a prova

- Se a questão mencionar permitir apenas endereços IP de parceiros conhecidos, pense em um endpoint de VPC com endereços Elastic IP e um grupo de segurança.
- Se a questão mencionar processar cada arquivo logo após o upload sem servidores, pense em um fluxo de trabalho gerenciado (ou notificações de eventos do S3).
- Se a questão mencionar FTPS pela internet, pense em um endpoint de VPC voltado para a internet, pois o tipo de endpoint público não oferece suporte a FTPS.
- Se a questão mencionar FTP simples, pense em um endpoint de VPC interno, pois o FTP não pode ser exposto à rede pública.
- Se a questão mencionar descriptografar arquivos PGP na chegada, pense na etapa de descriptografia do fluxo de trabalho com chaves no Secrets Manager.
- Se a questão mencionar bloquear cifras fracas em um servidor de transferência de arquivos, pense na política de segurança do servidor, pois ela define os algoritmos aceitos.

### Para lembrar

- Até 3 Zonas de Disponibilidade.
- Um perfil de usuário por usuário; uma política de sessão pode restringir o usuário à sua pasta inicial.
- Usuários gerenciados pelo serviço: servidores apenas com SFTP. FTPS e FTP precisam do Directory Service ou de um provedor de identidade personalizado.
- Cobrança: horas por protocolo habilitado, além dos dados enviados e baixados. Interromper um servidor não interrompe as cobranças.

> **Pegadinha:** Para restringir um usuário a uma pasta inicial, use uma política de sessão com o perfil do usuário.
