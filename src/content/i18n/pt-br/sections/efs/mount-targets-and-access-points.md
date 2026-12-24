---
source: 4bdfe1a7345e
title: Mount targets e access points
facts:
  target-endpoint: Um mount target fornece o endereço do endpoint NFS para um sistema de arquivos EFS em uma VPC.
  target-placement: O EFS Regional permite um mount target por AZ, e um sistema de arquivos tem mount targets em apenas uma VPC por vez.
  target-port: O cliente precisa de TCP 2049 de saída, e o mount target precisa de TCP 2049 de entrada a partir do cliente.
  routed-clients: Clientes em VPCs conectadas ou redes on-premises podem alcançar mount targets do EFS por meio de conectividade privada adequada.
  ap-root: Um access point pode impor um diretório como raiz do cliente, restringindo essa montagem ao diretório e seus descendentes.
  ap-identity: Um access point pode substituir os IDs de usuário e grupo do cliente por IDs de usuário e grupo POSIX configurados para operações de arquivo.
  ap-target: Access points exigem pelo menos um mount target; grupos de segurança são anexados a mount targets, e não a access points.
  ap-enforce: Políticas do IAM podem exigir um access point específico usando elasticfilesystem:AccessPointArn.
  ap-helper: Montagens via access point usam o EFS mount helper com as opções tls e accesspoint=; a autorização do IAM também exige o helper.
  iam-combination: O EFS avalia políticas de identidade do IAM e políticas de recurso do sistema de arquivos para permissões de cliente NFS; uma permissão allow pode vir de qualquer uma delas, sujeita a negações explícitas aplicáveis.
  default-policy: Sem uma política de sistema de arquivos configurada pelo usuário, o padrão permite clientes anônimos que consigam se conectar por meio de um mount target; as permissões de arquivo ainda se aplicam.
  lambda-ap: A configuração de sistema de arquivos do Lambda monta o EFS por meio de um access point para que as invocações da função possam compartilhar arquivos.
  cross-account-lambda: O Lambda pode usar o EFS por meio de um caminho de VPC entre contas quando o roteamento, os grupos de segurança, as permissões do IAM, o acesso ao access point e as permissões de arquivo permitirem.
  policy-options: Uma política de sistema de arquivos do EFS pode impedir acesso root, impor acesso somente leitura, impedir acesso anônimo e exigir criptografia em trânsito para todos os clientes.
  policy-tls: A chave de condição aws:SecureTransport em uma política de sistema de arquivos do EFS exige que os clientes se conectem com TLS.
  helper-fstab: O EFS mount helper, instalado com amazon-efs-utils, pode montar um sistema de arquivos com TLS e montá-lo a cada inicialização por meio de uma entrada em /etc/fstab no EC2 Linux.
  launch-mount: O assistente de inicialização do EC2 pode gerar user data que monta um sistema de arquivos EFS na primeira inicialização e a cada reinicialização da instância.
  netdev: A AWS recomenda usar a opção _netdev em montagens automáticas do EFS, porque sem ela a instância EC2 pode parar de responder quando a montagem iniciar antes da rede.
cards:
  efs-003:
    q: Quais controles um access point do EFS pode impor e ele substitui o mount target?
    a: Um diretório raiz da aplicação e uma identidade POSIX opcional de usuário e grupo. Ele ainda usa um mount target para conectividade. Use o EFS mount helper com as opções tls e accesspoint=; o IAM pode exigir o access point escolhido.
  efs-013:
    q: Duas aplicações compartilham o EFS, mas precisam usar diretórios separados e identidades Unix fixas. Como o acesso deve ser configurado?
    a: Forneça a cada aplicação um access point com sua própria raiz imposta e identidade POSIX. Exija o access point apropriado nas políticas do IAM.
  efs-014:
    q: Um cliente EFS tem permissão do IAM e um access point, mas sua conexão de montagem atinge o tempo limite. O que a equipe deve verificar?
    a: Conectividade privada até um mount target, TCP 2049 de saída a partir do cliente e TCP 2049 de entrada no mount target. Um access point não fornece conectividade de rede.
  efs-017:
    q: Uma função Lambda precisa compartilhar arquivos persistentes por meio do EFS em uma conta conectada. Apenas as permissões do access point são suficientes?
    a: Não. Ela também precisa de conectividade VPC roteada, acesso por grupo de segurança, permissões apropriadas do IAM e permissões de arquivo. Configure o access point do EFS do Lambda.
  efs-040:
    q: Todo cliente NFS de um sistema de arquivos Amazon EFS deve criptografar os dados em trânsito, independentemente de suas opções de montagem. Como isso é imposto?
    a: |-
      Com uma **política de sistema de arquivos** que nega clientes sem TLS, usando `aws:SecureTransport`.
      Montar com a opção `tls` criptografa um cliente; isso não impede que outros se conectem sem ela.
  efs-041:
    q: Instâncias EC2 Linux montam o Amazon EFS manualmente e perdem a montagem após uma reinicialização. O que torna a montagem persistente?
    a: |-
      Uma entrada em `/etc/fstab` que usa o EFS mount helper de amazon-efs-utils, com a opção `_netdev`.
      Para novas instâncias, coloque os comandos de montagem no user data.
  efs-042:
    q: Por padrão, qualquer cliente que alcance um mount target do Amazon EFS pode montar o sistema de arquivos anonimamente. Qual controle impede isso e também pode remover o acesso root?
    a: |-
      Uma **política de sistema de arquivos** do EFS. Ela pode impedir o acesso anônimo, remover o acesso root e impor acesso somente leitura.
      Um grupo de segurança limita o caminho de rede, não o que um cliente pode fazer.
---
Um mount target do EFS fornece conectividade de rede; um access point define como uma aplicação enxerga e se identifica para o sistema de arquivos compartilhado. Um diretório raiz é a pasta principal visível por meio dessa montagem. Uma identidade POSIX é um usuário e grupo no estilo Unix usado para operações de arquivo.

### Como funciona

1. Crie mount targets na VPC do sistema de arquivos. Sistemas de arquivos Regionais permitem um por AZ, e todos os mount targets de um sistema de arquivos pertencem a uma única VPC por vez.
2. Estabeleça conectividade privada. O grupo de segurança do cliente permite TCP 2049 de saída e o grupo do mount target permite TCP 2049 de entrada a partir dos clientes. VPCs conectadas e redes on-premises precisam de caminhos privados adequados.
3. Configure o diretório raiz do access point e, opcionalmente, o usuário e o grupo impostos.
4. Monte usando o EFS mount helper com `tls` e `accesspoint=`. O TLS criptografa a conexão em trânsito. A autorização do IAM também usa o helper.
5. Avalie as políticas de identidade e do sistema de arquivos e, em seguida, as permissões de arquivo. Exija o access point pretendido com `elasticfilesystem:AccessPointArn` quando as aplicações não puderem contornar esse ponto de entrada.
6. Use a política do sistema de arquivos para bloquear clientes anônimos, remover o acesso root, impor acesso somente leitura ou exigir TLS para todos.
7. Para uma montagem que sobreviva a reinicializações, adicione uma entrada em `/etc/fstab` para o mount helper com `_netdev`, para que a montagem aguarde a rede. Coloque a montagem no user data para novas instâncias.

| Controle | O que controla |
|---|---|
| Mount target e grupo de segurança | Caminho de rede e clientes permitidos |
| Access point | Diretório raiz da aplicação e identidade POSIX opcional imposta |
| Autorização de cliente IAM | Permissões de cliente NFS |
| Permissões de arquivo | Acesso aos arquivos |

### Dicas para a prova

- Se a questão mencionar que aplicações compartilham o EFS, mas precisam de diretórios visíveis diferentes, pense em access points mais imposição via IAM, porque cada montagem pode expor sua própria raiz e identidade.
- Se a questão mencionar que a montagem atinge o tempo limite apesar das permissões, pense no caminho de rede privado do mount target e na porta TCP 2049, porque a autorização não cria conectividade.
- Se a questão mencionar que todo cliente deve criptografar em trânsito, pense em uma política de sistema de arquivos com `aws:SecureTransport`, porque uma opção de montagem cobre apenas o cliente que a utiliza.
- Se a questão mencionar que uma função Lambda precisa de arquivos persistentes compartilhados em uma conta conectada, pense na configuração de access point do EFS mais verificações de rede e permissão, porque cada camada é obrigatória.

### Para lembrar

- Grupos de segurança são anexados a mount targets, não a access points.
- O EFS avalia tanto políticas de identidade quanto políticas de sistema de arquivos; a permissão não exige universalmente um allow em ambas.
- Sem uma política de sistema de arquivos configurada pelo usuário, o padrão permite clientes anônimos alcançáveis. As permissões de arquivo POSIX ainda se aplicam.

> **Pegadinha:** Um access point não substitui um mount target. Tanto o caminho de rede quanto a autorização da aplicação precisam funcionar.
