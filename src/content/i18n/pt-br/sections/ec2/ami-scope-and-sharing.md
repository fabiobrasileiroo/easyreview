---
source: ff871f1aed16
title: Escopo e compartilhamento de AMI
facts:
  instance-type: Um tipo de instância EC2 determina a configuração de hardware do host usada para uma instância.
  region-and-zone: Uma Região da AWS é uma área geográfica separada que contém locais isolados chamados Zonas de Disponibilidade.
  regional: Uma AMI só pode inicializar instâncias em sua própria Região da AWS.
  share-launch: As permissões de inicialização de uma AMI do EC2 podem conceder acesso a contas específicas sem tornar a imagem pública; o proprietário mantém a permissão de inicialização e a propriedade.
  share-storage: A conta de origem continua pagando pelo armazenamento de uma AMI compartilhada.
  encrypted-access: O destinatário de uma AMI criptografada precisa de permissão para usar as chaves do KMS que criptografam os snapshots de apoio.
  managed-key-block: Uma AMI apoiada por snapshots criptografados com a chave padrão gerenciada pela AWS não pode ser compartilhada.
  customer-key: Uma chave gerenciada pelo cliente é uma chave do KMS que o cliente cria e controla.
  managed-key: A AWS gerencia o ciclo de vida e as permissões de uma chave do KMS gerenciada pela AWS, como aws/ebs.
  copy-owned: Copiar uma AMI compartilhada cria uma AMI de destino de propriedade da conta destinatária.
  cross-region: Para compartilhar uma AMI em outra Região, copie-a para essa Região e compartilhe a cópia lá.
  copy-permissions: A cópia de AMI não copia as permissões de inicialização da AMI de origem para a AMI de destino.
  copy-encryption: Definir Encrypted e KmsKeyId em CopyImage criptografa os snapshots do EBS de destino com a chave do KMS especificada.
  no-decryption: Um snapshot de AMI criptografado não pode se tornar descriptografado por meio da cópia da AMI.
  subnet-zone: Uma sub-rede é um intervalo de endereços IP em uma VPC que fica inteiramente dentro de uma única Zona de Disponibilidade.
  az-replacement: AWSSupport-CopyEC2Instance pode criar uma AMI e inicializar uma nova instância em uma sub-rede especificada para realocar uma instância para outra Zona de Disponibilidade.
  az-addresses: A substituição criada por AWSSupport-CopyEC2Instance recebe endereços IPv4 privados ou IPv6 públicos diferentes e exige que as referências aos endereços antigos sejam atualizadas.
  snapshot: Um snapshot do EBS é um backup pontual de um volume do EBS.
  ebs-backed-image: Uma AMI baseada em EBS usa snapshots do EBS para seus dados de imagem de disco.
  copy-creates-snapshots: Copiar uma AMI baseada em EBS para outra Região cria cópias de seus snapshots de apoio lá, cobradas como armazenamento adicional de snapshots.
  ami-bpa-default: O bloqueio de acesso público para AMIs vem ativado por padrão para novas contas e para contas existentes que nunca tiveram AMIs públicas; ele vem desativado por padrão para contas que já tiveram AMIs públicas.
  ami-bpa-existing: Ativar o bloqueio de acesso público para AMIs impede novas tentativas de tornar uma AMI pública, mas as AMIs que já são públicas permanecem públicas.
  ami-org-share: Uma AMI pode ser compartilhada com toda uma organização da AWS ou com unidades organizacionais em vez de listar IDs de conta.
  paid-ami: Uma instância inicializada a partir de uma AMI paga é cobrada pela tarifa definida pelo proprietário da AMI mais as taxas padrão de uso do EC2; o AWS Marketplace é onde esse software é vendido.
  snapshot-image: Um snapshot adequado de volume raiz do EBS pode ser usado para registrar uma nova AMI.
  instance-image: Uma instância EC2 baseada em EBS existente pode ser usada para criar uma AMI baseada em EBS.
  image-deregister-launch: Uma AMI com registro cancelado não pode inicializar novas instâncias EC2.
  image-deregister-running: Cancelar o registro de uma AMI não afeta as instâncias já inicializadas a partir dela.
  copy-independent: Uma AMI copiada tem seu próprio ID e permanece inalterada se a AMI de origem for modificada ou tiver seu registro cancelado.
  approved-launch: Permissões em nível de recurso em ec2:RunInstances podem restringir os recursos de AMI que um usuário pode usar para inicializar instâncias.
  approved-running: A regra do AWS Config approved-amis-by-id marca instâncias EC2 em execução como NON_COMPLIANT quando sua AMI está fora da lista configurada de IDs de AMI aprovados.
  image-device-mapping: Um mapeamento de dispositivos de blocos de uma AMI do EC2 especifica os dispositivos de armazenamento raiz e adicionais para inicializações, incluindo nomes de dispositivos do EC2; os nomes no sistema operacional convidado podem ser diferentes.
  launch-root-volume: Inicializar uma instância EC2 a partir de uma AMI baseada em EBS cria um novo volume raiz do EBS a partir do snapshot do volume raiz da imagem.
cards:
  ec2-027:
    q: Uma equipe precisa identificar instâncias EC2 em execução cujos IDs de AMI estão fora da sua lista aprovada. Qual regra do AWS Config se aplica?
    a: approved-amis-by-id. Configure os IDs de AMI aprovados; a regra marca como NON_COMPLIANT as instâncias em execução que usam outras imagens.
  ec2-026:
    q: Uma equipe precisa restringir quais AMIs um usuário pode usar para inicializar instâncias EC2. Qual permissão deve ter o escopo limitado aos recursos de imagem aprovados?
    a: ec2:RunInstances na política do IAM do usuário. Permissões em nível de recurso podem restringir quais AMIs o usuário pode inicializar.
  ec2-004:
    q: Compartilhar uma AMI do EC2 cria uma cópia de propriedade da conta destinatária?
    a: Não. Ele concede permissão de inicialização; a conta de origem mantém a propriedade e os encargos de armazenamento. Copiar a AMI cria uma imagem de propriedade do destinatário.
  ec2-005:
    q: Uma AMI do EC2 é compartilhada com uma conta que precisa de instâncias em outra Região. O que deve acontecer antes da inicialização?
    a: Copiar a AMI para a Região de destino e conceder permissão de inicialização lá. Compartilhar a imagem de origem não a disponibiliza em outra Região.
  ec2-007:
    q: Uma AMI do EC2 usa snapshots do EBS criptografados com aws/ebs. Como seu proprietário pode disponibilizar uma imagem para outra conta?
    a: Copiar a AMI usando uma chave do KMS gerenciada pelo cliente, depois compartilhar a cópia e conceder ao destinatário acesso à chave. A chave padrão gerenciada pela AWS não oferece suporte a esse compartilhamento.
  ec2-008:
    q: Uma equipe precisa realocar uma instância EC2 para outra Zona de Disponibilidade em sua Região atual. Qual procedimento baseado em imagem se aplica?
    a: Criar uma AMI e inicializar uma substituta em uma sub-rede na zona de destino. AWSSupport-CopyEC2Instance pode automatizar isso. Atualize as referências aos endereços IP alterados.
  ec2-011:
    q: O CopyImage do EC2 pode transformar uma AMI baseada em EBS criptografada em uma AMI não criptografada?
    a: Não. A cópia pode criptografar ou recriptografar os snapshots de apoio, mas não pode remover a criptografia deles.
  ec2-082:
    q: Uma AMI criada a partir de um snapshot na Região A é copiada para a Região B, e uma instância é inicializada a partir dela na Região B. O que existe na Região B?
    a: Uma instância, uma AMI e um snapshot. Copiar uma AMI baseada em EBS também copia seu snapshot de apoio para a Região de destino.
  ec2-099:
    q: Copiar uma AMI do EC2 também copia suas permissões de inicialização para a nova AMI?
    a: Não. A cópia de AMI não copia as permissões de inicialização da AMI de origem.
  ec2-104:
    q: O que acontece com as AMIs do EC2 que já são públicas quando o bloqueio de acesso público para AMIs é ativado?
    a: Elas permanecem públicas. A configuração bloqueia novas tentativas de tornar uma AMI pública.
  ec2-123:
    q: Uma equipe inicializa instâncias EC2 a partir de uma AMI do AWS Marketplace que inclui software comercial. O que ela paga?
    a: A tarifa de software definida pelo proprietário da AMI mais as taxas padrão de uso do EC2.
  ec2-178:
    q: Uma instância EC2 inicializada a partir de uma AMI com registro cancelado pode continuar em execução?
    a: Sim. As instâncias existentes não são afetadas, mas a AMI com registro cancelado não pode inicializar novas instâncias.
  ec2-179:
    q: Uma AMI do EC2 baseada em EBS teve seu registro cancelado, mas restou um snapshot adequado do volume raiz ou uma instância baseada em EBS inicializada a partir dela. Como uma AMI substituta pode ser criada?
    a: Registrar uma nova AMI a partir do snapshot raiz retido ou criar uma AMI a partir da instância baseada em EBS sobrevivente.
  ec2-205:
    q: Uma AMI do Amazon EC2 precisa definir seu volume raiz e volumes adicionais de inicialização. Qual configuração da imagem descreve esses dispositivos?
    a: O mapeamento de dispositivos de blocos. Ele especifica os dispositivos e seus nomes de dispositivo do EC2; os nomes dentro do sistema convidado podem ser diferentes.
  ec2-207:
    q: Duas instâncias do Amazon EC2 são inicializadas a partir da mesma AMI baseada em EBS. Elas compartilham o snapshot raiz da AMI como um disco raiz gravável?
    a: Não. Cada inicialização cria um novo volume raiz do EBS a partir do snapshot.
  ec2-218:
    q: Uma AMI do Amazon EC2 precisa poder ser inicializada por uma outra conta da AWS sem ser exposta publicamente. Como seu proprietário deve conceder acesso?
    a: Conceder permissão de inicialização a essa conta específica. O proprietário mantém a propriedade e a permissão de inicialização.
diagrams:
  ec2-ami-zone-replacement:
    title: Realocar na mesma Região inicializando a partir de uma AMI
    nodes:
      source:
        label: Instância de origem
        sub: sub-rede atual
      image:
        label: AMI regional
        sub: software da instância
      target:
        label: Nova instância
        sub: sub-rede de destino
    groups:
      - Zona de origem
      - Zona de destino
    steps:
      - Crie uma AMI a partir da instância de origem.
      - Inicialize uma nova instância na sub-rede de destino e atualize as referências aos endereços alterados.
---
Uma Amazon Machine Image (AMI) é um modelo de software para configurar e inicializar instâncias EC2. O compartilhamento permite que outra conta inicialize instâncias a partir do seu modelo; a cópia cria uma imagem separada. Uma AMI baseada em EBS usa snapshots do EBS, que são backups pontuais de volumes de disco.

### Como funciona

1. Selecione uma AMI na Região de inicialização que ofereça suporte ao tipo de instância escolhido, a configuração de hardware da instância. Uma Região é uma área geográfica separada que contém locais isolados chamados Zonas de Disponibilidade.
2. Para permitir que outra conta inicialize a partir da sua AMI, conceda a ela permissão de inicialização. A AMI de origem continua sendo sua.
3. Para snapshots criptografados, conceda acesso também às suas chaves de criptografia do KMS. Use uma chave gerenciada pelo cliente, que você cria e controla. Uma chave gerenciada pela AWS, cujas permissões a AWS controla, não oferece suporte ao compartilhamento de AMI entre contas.
4. Para dar ao destinatário sua própria imagem, permita que ele copie a AMI compartilhada.
5. Para outra Região, copie a AMI para lá e defina permissões de inicialização na cópia. A cópia não transfere essas permissões. Para selecionar uma chave de criptografia diferente para a cópia, defina `Encrypted` e `KmsKeyId` em `CopyImage`.
6. Para outra Zona de Disponibilidade na mesma Região, crie uma AMI e inicialize uma substituta na sub-rede de destino. Uma sub-rede é um intervalo de endereços em sua virtual private cloud (VPC) dentro de uma única zona. `AWSSupport-CopyEC2Instance` automatiza esse procedimento. Atualize as referências aos endereços alterados.

| Requisito | Mecanismo | Propriedade ou escopo |
|---|---|---|
| Outra conta precisa inicializar | Compartilhe a AMI e as chaves necessárias | A conta de origem possui a imagem |
| Outra conta precisa de imagem própria | Copie a AMI compartilhada | O destinatário possui a cópia |
| Instâncias devem rodar em outra Região | Copie a AMI para essa Região | Inicialize da imagem de destino |
| Instância deve rodar em outra zona | Inicialize substituta de uma AMI na sub-rede de destino | Nova instância e endereços alterados |

O mapeamento de dispositivos de blocos da AMI descreve seus volumes raiz e adicionais de inicialização. Trate os nomes de dispositivo do EC2 como entradas de mapeamento; o sistema operacional convidado pode apresentar um nome de volume diferente.

Cada inicialização a partir de uma AMI baseada em EBS cria um novo volume raiz do EBS a partir do snapshot da imagem. A imagem é um modelo de inicialização reutilizável, não um disco raiz gravável compartilhado.

Conceda permissão de inicialização a IDs de conta específicos quando o acesso precisar permanecer limitado. O proprietário mantém a permissão de inicialização mesmo se outras permissões de inicialização forem removidas.

### Dicas para a prova

- Se a questão mencionar cancelar o registro da AMI de origem, pense que a AMI copiada permanece utilizável, pois é uma imagem distinta.
- Se a questão mencionar recuperar um modelo de inicialização após o cancelamento do registro, pense em registrar um snapshot raiz retido adequado ou gerar uma imagem de uma instância sobrevivente, pois a AMI com registro cancelado não pode inicializar instâncias.
- Se a questão mencionar que uma AMI compartilhada criptografada não consegue inicializar, pense em acesso à chave do KMS, pois apenas a permissão da imagem não autoriza o uso das chaves de criptografia.
- Se a questão mencionar realocar uma instância para outra Zona de Disponibilidade, pense em uma AMI e uma inicialização substituta, pois a sub-rede de destino determina a zona.

### Para lembrar

- AMIs são regionais; o compartilhamento não estende seu escopo de inicialização.
- A conta de origem paga pelo armazenamento da imagem compartilhada; o destinatário possui a AMI que ele copia.
- `aws/ebs` é uma chave gerenciada pela AWS. Uma AMI criptografada com a chave padrão gerenciada pela AWS não pode ser compartilhada.
- Cópias precisam de suas próprias permissões de inicialização. Snapshots criptografados não podem se tornar descriptografados por meio de cópia.
- AMIs pagas: tarifa do software do proprietário mais taxas padrão do EC2.

> **Pegadinha:** Uma AMI compartilhada é uma permissão para usar a imagem do proprietário. Ela não cria uma imagem de propriedade do destinatário.
