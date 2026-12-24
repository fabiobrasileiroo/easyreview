---
source: e362fd058ea3
title: Cargas de trabalho com HSM dedicado
facts:
  dedicated: O CloudHSM fornece módulos de segurança de hardware single-tenant que processam operações criptográficas e armazenam chaves criptográficas.
  fips-level: Os HSMs em clusters no modo FIPS são validados para FIPS 140-2 nível 3 ou FIPS 140-3 nível 3.
  control: O tráfego do plano de dados do CloudHSM é criptografado de ponta a ponta e não é visível para a AWS.
  user-control: Os clientes gerenciam os usuários do CloudHSM fora do IAM.
  setup: O CloudHSM opera em uma VPC; crie um cluster, adicione HSMs, crie usuários e chaves e integre a aplicação usando SDKs de cliente.
  vpc-definition: Uma VPC é uma rede virtual logicamente isolada na qual os recursos da AWS podem ser executados.
  pkcs11: PKCS 11 é um padrão para executar operações criptográficas em HSMs.
  users: Os usuários de HSM são distintos dos usuários do IAM; operações no HSM exigem credenciais de usuário do HSM.
  cluster-sync: O CloudHSM mantém os HSMs de um cluster sincronizados.
  cluster-redundancy: Distribuir HSMs entre Zonas de Disponibilidade fornece redundância.
  durability: A AWS recomenda pelo menos três HSMs em diferentes Zonas de Disponibilidade para garantir a durabilidade de chaves recém-geradas.
  backups: O CloudHSM faz backup periódico de usuários, chaves e políticas do cluster; o HSM criptografa seus dados antes de enviar o backup.
  kms-choice: O KMS é uma opção para chaves de criptografia gerenciadas quando não é necessário operar HSMs.
  custom-store: Um armazenamento de chaves do CloudHSM no KMS usa um cluster CloudHSM de propriedade do cliente para gerar e armazenar material de chave KMS não extraível e executar operações criptográficas. Suas chaves também funcionam com serviços da AWS compatíveis com chaves KMS de criptografia simétrica.
  custom-minimum: Criar chaves KMS em um armazenamento de chaves do CloudHSM exige pelo menos dois HSMs ativos no cluster associado.
  custom-disconnect: Um armazenamento de chaves do CloudHSM desconectado não consegue criar chaves KMS nem executar operações criptográficas com suas chaves KMS.
  custom-limits: Armazenamentos de chaves do CloudHSM oferecem suporte a chaves KMS de criptografia simétrica, mas não a chaves assimétricas, material de chave importado, rotação automática nem chaves multi-Região.
  asymmetric: Uma chave KMS assimétrica representa um par de chaves pública e privada matematicamente relacionadas.
  login-lockout: Um usuário do CloudHSM que exceder cinco tentativas incorretas de login é bloqueado até que um administrador redefina a senha; clusters criados antes de fevereiro de 2018 permitem 20 tentativas.
  ssl-offload: O CloudHSM pode descarregar o processamento de chave privada SSL/TLS de servidores web e manter essas chaves no HSM.
  tde: "Para o Oracle Database em execução no Amazon EC2, o AWS CloudHSM pode manter a chave mestra de criptografia de dados transparente (TDE) no cluster por meio de sua biblioteca PKCS #11."
  backup-recovery: Um novo cluster do CloudHSM pode ser criado a partir de um backup que contenha as chaves necessárias.
  cluster-sg: O CloudHSM cria um grupo de segurança do cluster que permite portas TCP de 2223 a 2225 dentro do grupo para que instâncias clientes anexadas possam alcançar os HSMs.
  ca-signing-key: Uma autoridade certificadora emissora pode armazenar a chave privada usada para assinar certificados em um cluster do AWS CloudHSM.
  s3-symmetric-kms: A criptografia do lado do servidor do Amazon S3 com AWS KMS (SSE-KMS) exige uma chave KMS de criptografia simétrica.
  aws-no-recovery: A AWS não tem acesso às chaves nem às credenciais em seus HSMs e não pode recuperar chaves quando as credenciais são perdidas.
cards:
  cloudhsm-015:
    q: Uma equipe precisa recuperar chaves do CloudHSM em um novo cluster. O que ela deve usar?
    a: Criar o cluster a partir de um backup que contenha as chaves necessárias.
  cloudhsm-001:
    q: Uma equipe de segurança exige módulos de segurança de hardware dedicados sob seu controle. Qual serviço da AWS se adequa?
    a: O AWS CloudHSM fornece HSMs single-tenant e controle do cliente sobre usuários e chaves do HSM.
  cloudhsm-002:
    q: Qual recurso do AWS KMS armazena material de chave em um cluster CloudHSM de propriedade do cliente?
    a: Um armazenamento de chaves do CloudHSM no KMS apoiado pelo próprio cluster CloudHSM.
  cloudhsm-003:
    q: Um armazenamento de chaves do CloudHSM está desconectado do seu cluster. O AWS KMS pode usar suas chaves para criptografia?
    a: Não. Operações criptográficas usando chaves no armazenamento desconectado ficam indisponíveis.
  cloudhsm-004:
    q: Quais credenciais autenticam operações em um HSM do AWS CloudHSM?
    a: Credenciais de usuário do HSM. Usuários do HSM são distintos dos usuários do IAM.
  cloudhsm-005:
    q: Quantos HSMs ativos são necessários para criar chaves KMS em um armazenamento de chaves do CloudHSM?
    a: Pelo menos dois HSMs ativos no cluster associado.
  cloudhsm-006:
    q: Uma carga de trabalho precisa que chaves recém-geradas no CloudHSM tenham durabilidade entre Zonas de Disponibilidade. O que a AWS recomenda?
    a: Pelo menos três HSMs distribuídos em diferentes Zonas de Disponibilidade.
  cloudhsm-007:
    q: Um armazenamento de chaves do CloudHSM no KMS pode criar chaves KMS assimétricas?
    a: Não. Armazenamentos de chaves do CloudHSM oferecem suporte a chaves KMS de criptografia simétrica.
  cloudhsm-011:
    q: Um usuário do CloudHSM digita a senha incorretamente várias vezes. O que acontece com a conta?
    a: Após cinco tentativas incorretas de login, a conta é bloqueada e um administrador precisa redefinir a senha. As chaves não são excluídas.
  cloudhsm-012:
    q: Um banco de dados Oracle no EC2 precisa manter sua chave mestra TDE em um HSM single-tenant controlado pela empresa. Qual serviço se adequa?
    a: AWS CloudHSM, que armazena a chave mestra de criptografia TDE.
  cloudhsm-016:
    q: Uma carga de trabalho exige hardware validado para FIPS 140-2 ou 140-3 nível 3 e tráfego do plano de dados criptografado de ponta a ponta que a AWS não pode ver. Qual serviço atende a esse requisito?
    a: |-
      AWS CloudHSM no modo FIPS.
      Se você não precisar operar HSMs dedicados, o AWS KMS fornece chaves de criptografia gerenciadas.
  cloudhsm-017:
    q: Qual serviço da AWS permite que servidores web descarreguem operações de chave privada SSL/TLS mantendo as chaves em um HSM dedicado?
    a: AWS CloudHSM.
  cloudhsm-018:
    q: Uma empresa opera uma autoridade certificadora emissora e precisa de armazenamento em HSM dedicado para sua chave privada de assinatura de certificados. Como o AWS CloudHSM pode ajudar?
    a: Armazenando a chave de assinatura da autoridade certificadora no cluster do CloudHSM.
  cloudhsm-019:
    q: Objetos do Amazon S3 devem usar SSE-KMS enquanto a empresa controla os HSMs dedicados que guardam o material da chave KMS. Qual integração do AWS CloudHSM se adequa?
    a: Uma chave KMS simétrica em um armazenamento de chaves do CloudHSM. O S3 usa a chave por meio do KMS, e o cluster HSM de propriedade do cliente guarda seu material de chave.
  cloudhsm-036:
    q: Uma empresa perdeu as credenciais de seus usuários do AWS CloudHSM. A AWS pode recuperar as chaves?
    a: Não. A AWS não tem acesso às chaves nem às credenciais, portanto o cliente deve proteger ambas.
diagrams:
  cloudhsm-kms-store:
    title: Armazenamento de chaves do CloudHSM no KMS
    nodes:
      client:
        label: Aplicação
    steps:
      - Solicita uma operação criptográfica usando uma chave KMS no armazenamento de chaves do CloudHSM.
      - O KMS usa o cluster conectado para a operação.
---
O AWS CloudHSM fornece módulos de segurança de hardware (HSMs) dedicados, dispositivos que armazenam chaves criptográficas e executam operações criptográficas. Ele é adequado para cargas de trabalho que exigem controle sobre seus HSMs e chaves.

### Como funciona

1. Crie um cluster em uma nuvem privada virtual (VPC), uma rede virtual isolada, e adicione HSMs. O CloudHSM sincroniza os HSMs no cluster.
2. Crie usuários e chaves do HSM, anexe o grupo de segurança do cluster (que permite portas TCP de 2223 a 2225 dentro do grupo) às instâncias clientes e integre as aplicações usando os kits de desenvolvimento de software (SDKs) do cliente. Credenciais de usuário do HSM, e não credenciais de usuário do AWS Identity and Access Management (IAM), autenticam operações no HSM. O CloudHSM faz backup periódico de usuários, chaves e políticas.
3. Opcionalmente, conecte um armazenamento de chaves do CloudHSM no KMS a um cluster de propriedade do cliente. O KMS gera material de chave não extraível nele e envia as operações criptográficas para os HSMs.

| Necessidade | Escolha |
|---|---|
| HSMs dedicados com usuários gerenciados pelo cliente | CloudHSM |
| Chaves gerenciadas sem operar HSMs | KMS |
| Integração do KMS com cluster HSM gerenciado pelo cliente | Armazenamento de chaves do CloudHSM no KMS |

### Dicas para a prova

- Se a questão mencionar hardware dedicado sob controle do cliente, pense em CloudHSM, pois ele fornece HSMs single-tenant e usuários gerenciados pelo cliente.
- Se a questão mencionar integração com o KMS e HSMs controlados pelo cliente, pense em um armazenamento de chaves do CloudHSM, pois o material de chave KMS e as operações usam o cluster do cliente.
- Se a questão mencionar que chaves recém-geradas precisam de durabilidade entre zonas, pense em pelo menos três HSMs em diferentes Zonas de Disponibilidade, pois a AWS recomenda essa configuração.
- Se a questão mencionar recuperar chaves em um novo cluster do CloudHSM, pense em um backup contendo essas chaves, pois um novo cluster pode ser criado a partir dele.
- Se a questão mencionar que uma instância cliente do CloudHSM não consegue alcançar o cluster, pense no grupo de segurança do cluster, pois ele permite portas TCP de 2223 a 2225 dentro do grupo.

### Para lembrar

- O Amazon S3 SSE-KMS usa chaves KMS de criptografia simétrica. Um armazenamento de chaves do CloudHSM fornece chaves KMS apoiadas em HSM para essa integração.
- Uma autoridade certificadora emissora pode manter sua chave privada de assinatura de certificados no CloudHSM.
- A integração documentada de criptografia de dados transparente (TDE) do Oracle usa o Oracle Database no EC2 e a biblioteca PKCS #11 do CloudHSM.
- A AWS recomenda pelo menos três HSMs em diferentes Zonas de Disponibilidade para garantir a durabilidade de chaves recém-geradas.
- Criar chaves KMS em um armazenamento de chaves do CloudHSM exige pelo menos dois HSMs ativos.
- Armazenamentos de chaves do CloudHSM oferecem suporte a chaves KMS de criptografia simétrica, não a chaves KMS assimétricas, material de chave importado, rotação automática nem chaves multi-Região.
- Uma chave KMS assimétrica usa um par de chaves pública e privada relacionadas.

> **Pegadinha:** Um armazenamento de chaves do CloudHSM desconectado não consegue executar operações criptográficas com suas chaves KMS, mesmo que as chaves KMS ainda existam.
