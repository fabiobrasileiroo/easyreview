---
source: fd64f8e4b50f
title: Hibernação, dados do usuário e Instance Connect
facts:
  hibernate: Hibernar uma instância EC2 salva a RAM no volume raiz EBS criptografado; ao iniciar, a RAM é recarregada, os processos são retomados, os volumes de dados são reconectados e a instância mantém seu ID.
  prewarm: A hibernação pode pré-aquecer instâncias que levam muito tempo para inicializar ou construir o uso de memória, de modo que retomem prontas para trabalhar.
  hibernate-cost: Uma instância hibernada não gera cobrança pelo uso da instância enquanto está interrompida; você paga pelos volumes EBS, incluindo o conteúdo de RAM armazenado.
  hibernate-prereqs: A hibernação do EC2 requer um volume raiz EBS criptografado com espaço para a RAM; instâncias Linux exigem menos de 150 GiB de RAM e instâncias Windows no máximo 16 GiB.
  hibernate-launch: A hibernação não pode ser habilitada nem desabilitada após o lançamento de uma instância.
  user-data-size: Os dados do usuário do EC2 são limitados a 16 KB antes da codificação base64 e, em uma instância com suporte a EBS, você pode interrompê-la para alterar os dados do usuário.
  eic: O EC2 Instance Connect autoriza SSH com políticas do IAM; a API envia uma chave pública SSH temporária para os metadados da instância, onde permanece por 60 segundos.
  key-pairs: Um par de chaves do EC2 é composto por uma chave pública que o EC2 armazena na instância e uma chave privada que você guarda; ele comprova identidade para SSH no Linux e descriptografa a senha de administrador no Windows.
  imds: O software da instância pode ler dados do usuário e metadados da instância pelo Instance Metadata Service. Seu endereço é 169.254.169.254 (ou fd00:ec2::254 em IPv6), e as solicitações são gratuitas.
  imdsv2: O IMDSv2 exige tokens de sessão, e as opções de metadados da instância podem exigir apenas IMDSv2 ou desabilitar totalmente o serviço de metadados.
  metadata-not-secret: Os metadados da instância e os dados do usuário não são protegidos por autenticação ou criptografia dentro da instância, portanto não devem conter senhas ou outros segredos.
  eic-prefix-list: O EC2 Instance Connect baseado em navegador para um endereço público exige que o grupo de segurança permita a porta 22 a partir da lista de prefixos do EC2 Instance Connect da Região (com.amazonaws.<region>.ec2-instance-connect).
  eice: O EC2 Instance Connect Endpoint permite que usuários se conectem pela internet a instâncias sem endereço IP público, sem bastion host e sem internet gateway na VPC.
  address-metadata: Os metadados da instância EC2 incluem o IPv4 local e, quando atribuídos, os endereços IPv4 públicos.
  metadata-identity-key: Os metadados da instância EC2 incluem o ID da instância e, quando fornecida na inicialização, sua chave pública.
  imds-role-credentials: Os AWS SDKs e a AWS CLI em uma instância EC2 obtêm as credenciais temporárias da função da instância no Instance Metadata Service sem nenhuma configuração.
  key-deletion-access: Excluir um par de chaves do Amazon EC2 remove a chave pública registrada no EC2, mas mantém a chave pública nas instâncias já iniciadas com ele; o acesso SSH existente não é revogado.
  eice-security-groups: O grupo de segurança de um EC2 Instance Connect Endpoint deve permitir conexões de saída para as instâncias de destino; os grupos de segurança das instâncias devem permitir tráfego de gerenciamento de entrada a partir da origem usada pelo endpoint.
  import-public-key: O Amazon EC2 pode registrar a chave pública de um par de chaves gerado com uma ferramenta externa; a chave privada permanece com seu proprietário.
  imdsv2-policy-enforcement: Políticas do IAM e políticas de controle de serviços do AWS Organizations podem exigir IMDSv2 para inicializações no EC2 e impedir a reabilitação do IMDSv1, usando chaves de condição de metadados da instância, incluindo ec2:MetadataHttpTokens.
  ebs-termination-setting: O EC2 exclui um volume EBS no encerramento da instância apenas quando sua configuração DeleteOnTermination é true; o mapeamento de dispositivos de blocos define esse padrão como true para o volume raiz e false para volumes adicionais.
  metadata-categories: Os metadados da instância EC2 incluem o ID da instância e os grupos de segurança.
  imdsv2-session: O IMDSv2 primeiro cria um token de sessão com uma solicitação PUT e depois envia esse token nas solicitações GET de metadados.
  metadata-paths: A raiz dos metadados da instância IPv4 é http://169.254.169.254/latest/meta-data/; os dados do usuário são acessados separadamente em http://169.254.169.254/latest/user-data.
  key-region: Um par de chaves do EC2 está disponível em sua Região; uma chave pública gerada externamente pode ser importada para outra Região.
  user-data-root: No Linux, os scripts de dados do usuário do EC2 são executados como root na primeira inicialização por padrão; a instância pode ser configurada para executá-los novamente em reinicializações posteriores.
cards:
  ec2-233:
    q: Como uma aplicação em uma instância EC2 faz solicitações de metadados com IMDSv2?
    a: Primeiro obtenha um token de sessão com PUT e depois inclua-o nas solicitações GET de metadados.
  ec2-234:
    q: Como um usuário do EC2 pode reutilizar um par de chaves gerado externamente em outra Região?
    a: Importe a chave pública nessa Região e mantenha a chave privada.
  ec2-235:
    q: Quais caminhos distinguem os metadados da instância EC2 dos dados do usuário sobre IPv4?
    a: Use /latest/meta-data/ para metadados e /latest/user-data para dados do usuário em 169.254.169.254.
  ec2-067:
    q: Uma aplicação Java no EC2 leva 20 minutos para carregar caches após a inicialização. As instâncias são interrompidas à noite e precisam retornar prontas para atender pela manhã. Qual recurso do EC2 se aplica?
    a: "**Hibernação do EC2**: a RAM é salva no volume raiz EBS e restaurada na inicialização."
  ec2-068:
    q: Do que uma instância EC2 precisa para ser hibernada?
    a: Hibernação habilitada na inicialização, um volume raiz EBS criptografado grande o suficiente para a RAM e (no Linux) menos de 150 GiB de RAM.
  ec2-069:
    q: Você paga taxas da instância EC2 enquanto ela está hibernada?
    a: Não há cobrança pelo uso da instância enquanto ela está interrompida; você continua pagando pelos volumes EBS, incluindo a RAM salva.
  ec2-071:
    q: Administradores precisam acessar instâncias EC2 Linux via SSH sem distribuir pares de chaves de longa duração, com acesso controlado pelo IAM. Qual recurso se aplica?
    a: EC2 Instance Connect, que envia uma chave pública de uso único válida por 60 segundos.
  ec2-072:
    q: Uma instância EC2 leva muito tempo para construir seu estado em memória e é interrompida de forma programada. Qual recurso ajuda a retomá-la pronta para trabalhar?
    a: Use a hibernação. Ela salva a memória no volume raiz EBS criptografado e a recarrega na inicialização.
  ec2-100:
    q: Uma equipe espera hibernar uma instância EC2 mais tarde. Quando ela deve habilitar a hibernação?
    a: Na inicialização. A hibernação não pode ser habilitada após a instância ser iniciada.
  ec2-101:
    q: Uma carga de trabalho no EC2 precisa preservar o estado dos processos em execução após uma interrupção. Ela deve ser interrompida normalmente ou hibernada?
    a: Hiberne a instância. A RAM é salva no volume raiz EBS criptografado e os processos são retomados na inicialização.
  ec2-102:
    q: De qual endereço IP o software em uma instância lê seus metadados?
    a: "169.254.169.254, o endereço link-local do IMDS (fd00:ec2::254 para IPv6)."
  ec2-107:
    q: Uma equipe planeja hibernar instâncias EC2 com grande capacidade de memória. Qual requisito de armazenamento ela deve considerar?
    a: O volume raiz EBS criptografado deve ter espaço suficiente para a RAM.
  ec2-121:
    q: Uma aplicação no EC2 deve rejeitar solicitações de metadados da instância sem token, enquanto outra instância não deve expor nenhum endpoint de metadados. Quais configurações se aplicam?
    a: Exigir IMDSv2 na primeira instância e desabilitar o IMDS na segunda por meio das opções de metadados da instância.
  ec2-135:
    q: Onde o software em uma instância EC2 pode encontrar seu endereço IPv4 local e o endereço IPv4 público atribuído?
    a: Nos metadados da instância, em local-ipv4 e public-ipv4.
  ec2-151:
    q: Após o serviço de metadados da instância ser desativado em uma instância EC2, chamadas da AWS CLI que dependiam do perfil do IAM da instância falham. Por quê?
    a: A CLI e os SDKs leem as credenciais temporárias da função nos metadados da instância. Com o serviço de metadados desativado, eles não encontram credenciais da função.
  ec2-152:
    q: Uma chave privada SSH do Amazon EC2 foi exposta. Excluir seu par de chaves do EC2 impede que essa chave se autentique em instâncias já iniciadas com ela?
    a: Não. Excluir o par de chaves registrado no EC2 mantém a chave pública nas instâncias existentes, portanto não revoga o acesso SSH delas.
  ec2-153:
    q: Um túnel do EC2 Instance Connect Endpoint não consegue alcançar a porta de gerenciamento de uma instância de destino. Quais direções de grupo de segurança devem permitir a conexão?
    a: Saída a partir do endpoint e entrada para a instância. A regra de entrada da instância deve permitir o endereço de origem usado pelo endpoint.
  ec2-156:
    q: Uma equipe gera um par de chaves SSH com ferramentas próprias para o Amazon EC2. Qual parte ela deve importar para o EC2?
    a: A chave pública. Mantenha a chave privada com seu proprietário para autenticação.
  ec2-159:
    q: Uma equipe precisa impedir inicializações no Amazon EC2 que permitam IMDSv1. Qual controle de política pode impor esse requisito de metadados?
    a: Uma política do IAM ou política de controle de serviços usando chaves de condição de metadados do EC2, incluindo ec2:MetadataHttpTokens, para exigir o IMDSv2.
  ec2-198:
    q: Uma instância Amazon EC2 será encerrada e seus dados no EBS devem ser retidos. Qual configuração por volume o operador deve verificar?
    a: "DeleteOnTermination. Um valor true exclui esse volume quando a instância é encerrada."
  ec2-070:
    q: Um script de dados do usuário em uma instância EC2 usa sudo, e um administrador espera que ele execute em toda reinicialização. O que há de errado com ambas as suposições?
    a: No Linux, os dados do usuário são executados como root e apenas na primeira inicialização por padrão. Configure a execução repetida se precisarem rodar em reinicializações posteriores.
---
Três recursos do Amazon EC2 ajudam a gerenciar o estado e o acesso da instância: a hibernação mantém a memória após uma interrupção, os dados do usuário podem ser alterados em uma instância com suporte a EBS interrompida e o EC2 Instance Connect usa chaves SSH temporárias.

### Como funciona

1. Hibernação: habilite-a na inicialização; ao hibernar, o sistema operacional grava a RAM no volume raiz EBS criptografado e a instância é interrompida.
2. Ao iniciar, o volume raiz é restaurado, a RAM é recarregada e os processos continuam de onde pararam.
3. Dados do usuário: mantenha-os dentro de 16 KB antes da codificação base64. Interrompa uma instância com suporte a EBS para alterar seus dados do usuário.
4. EC2 Instance Connect: uma chamada de API autorizada pelo IAM envia uma chave pública temporária; você acessa via SSH em até 60 segundos.
5. Defina as opções de metadados para exigir tokens IMDSv2 ou desabilitar totalmente o serviço de metadados.
6. Use políticas do IAM ou políticas de controle de serviços para impor o IMDSv2 nas inicializações e impedir a reabilitação do IMDSv1.
7. Para administração por endereço privado, use o EC2 Instance Connect Endpoint. Permita tráfego de gerenciamento de saída no grupo de segurança do endpoint e tráfego de entrada no grupo de segurança da instância.

Antes do encerramento, verifique `DeleteOnTermination` em cada volume EBS. O mapeamento de dispositivos de blocos define por padrão a exclusão do volume raiz e a retenção dos volumes adicionais; a configuração definida controla o resultado.

Os limites de memória da hibernação variam conforme o sistema operacional: Linux requer menos de 150 GiB de RAM, enquanto Windows permite no máximo 16 GiB.

### Dicas para a prova

- Se a questão mencionar ler o ID da instância ou os grupos de segurança a partir do EC2, pense em metadados da instância, pois essas são categorias de metadados.
- Se a questão mencionar ler metadados do EC2 com IMDSv2, pense primeiro no token de sessão, pois as solicitações subsequentes o incluem.
- Se a questão mencionar reutilizar um par de chaves do EC2 em outra Região, pense em importar a chave pública para lá, pois pares de chaves são regionais.
- Se a questão mencionar falha no acesso pelo EC2 Instance Connect Endpoint, pense nas regras de saída do endpoint e de entrada da instância, pois ambos os grupos de segurança precisam permitir tráfego de gerenciamento.
- Se a questão mencionar que o código em uma instância EC2 perdeu as credenciais da função após o IMDS ser desativado, pense em metadados da instância, pois os SDKs e a CLI leem as credenciais da função a partir dele.
- Se a questão mencionar que uma aplicação no EC2 precisa dos próprios endereços, pense em metadados da instância, pois eles expõem os endereços IPv4 locais e IPv4 públicos atribuídos.
- Se a questão mencionar longo tempo de aquecimento e instâncias interrompidas em um cronograma, pense em hibernação.
- Se a questão mencionar alterar dados do usuário em uma instância EC2 com suporte a EBS, pense em interromper a instância, pois os dados do usuário podem ser editados enquanto ela está interrompida.
- Se a questão mencionar SSH com controle pelo IAM e sem chaves compartilhadas, pense em EC2 Instance Connect, pois ele autoriza o acesso com o IAM e envia uma chave temporária.
- Se a questão mencionar que um script de dados do usuário precisa ser executado em toda reinicialização, pense em configurar execução repetida, pois no Linux os dados do usuário são executados como root apenas na primeira inicialização por padrão.

### Para lembrar

- Hibernação: habilitar na inicialização, volume raiz EBS criptografado, RAM abaixo de 150 GiB no Linux ou no máximo 16 GiB no Windows.
- Os dados do usuário são limitados a 16 KB antes da codificação base64; interrompa uma instância com suporte a EBS para alterá-los.
- A chave do EC2 Instance Connect permanece por 60 segundos nos metadados da instância.

> **Pegadinha:** A hibernação não pode ser adicionada a uma instância em execução que foi iniciada sem ela. Ela precisa ser habilitada na inicialização.
