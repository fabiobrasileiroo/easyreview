---
source: 3b6a944224fb
title: Endereços de saída fixos, listas de prefixos e listas de permissão
facts:
  nat-eip: Um NAT gateway público envia tráfego para a internet usando seu Elastic IP como origem, para que um destino possa liberar esse único endereço.
  sg-source: O grupo de segurança de um banco de dados pode indicar outro grupo de segurança como origem, permitindo conexões dos recursos pertencentes a esse grupo.
  pl-quota: Uma lista de prefixos gerenciada pelo cliente tem um número máximo de entradas, e esse máximo conta para a cota de regras de cada recurso que a referencia.
  pl-scope: Uma lista de prefixos gerenciada pelo cliente contém apenas entradas IPv4 ou apenas IPv6 e se aplica à Região onde foi criada. Cada alteração cria uma nova versão, e as referências usam a mais recente.
  aws-pl: Listas de prefixos gerenciadas pela AWS cobrem serviços como S3, DynamoDB e servidores voltados à origem do CloudFront. Elas não podem ser modificadas, e algumas contam como várias regras.
  ip-ranges: A AWS publica intervalos de IP por serviço e Região em ip-ranges.json. Endereços trazidos com BYOIP não constam no arquivo.
  sns: Assinantes do tópico SNS AmazonIpSpaceChanged em us-east-1 são notificados quando os intervalos de IP da AWS mudam.
  firehose: Para o Data Firehose entregar dados a um cluster Redshift em uma VPC, o cluster deve ser acessível publicamente e permitir o bloco CIDR do Firehose da Região.
  quick-range: O AWS Quick lista, para cada Região, um intervalo de endereços IP usado para se conectar a fontes de dados.
  quick-vpc: Com uma conexão VPC, o AWS Quick alcança os dados por meio de interfaces de rede dentro da sua VPC.
  source-ip: aws:SourceIp está ausente do contexto da requisição quando a requisição usa um VPC endpoint. aws:SourceVpce e aws:SourceVpc estão presentes apenas nessas requisições.
cards:
  vpc-238:
    q: O firewall de um parceiro precisa permitir requisições de instâncias em sub-redes privadas da Amazon VPC, e as instâncias são substituídas com frequência. O que fornece um endereço de origem estável?
    a: |-
      Rotear o tráfego por um NAT gateway público e liberar seu Elastic IP.
      Com NAT gateways em várias zonas, o parceiro libera o endereço de cada um.
  vpc-239:
    q: Instâncias da aplicação em um Grupo do Auto Scaling conectam-se a um banco de dados Amazon RDS na VPC. O que o grupo de segurança do banco deve permitir como origem?
    a: |-
      O grupo de segurança da aplicação.
      Novas instâncias nesse grupo são permitidas sem editar endereços.
  vpc-240:
    q: Não é possível adicionar uma regra de grupo de segurança da VPC após referenciar uma lista de prefixos que contém apenas 3 CIDRs. Por que uma lista curta consome grande parte da cota de regras?
    a: Conta o número máximo de entradas da lista, não as entradas em uso.
  vpc-241:
    q: Uma equipe quer uma única lista de prefixos da VPC gerenciada pelo cliente para seus intervalos IPv4 e IPv6, em duas Regiões. Quantas listas são necessárias?
    a: |-
      Quatro.
      Cada lista comporta uma família de endereços e se aplica a uma Região.
  vpc-242:
    q: Uma empresa precisa atualizar seu próprio firewall on-premises sempre que os intervalos de IP de serviços da AWS mudam. O que pode acionar a atualização?
    a: |-
      Uma função Lambda inscrita no tópico SNS `AmazonIpSpaceChanged`.
      Ela lê `ip-ranges.json` e aplica os novos intervalos.
  vpc-243:
    q: O Amazon Data Firehose não consegue se conectar a um cluster Redshift em uma sub-rede privada da VPC. O que esse caminho de entrega exige?
    a: |-
      Um cluster acessível publicamente que permita o bloco CIDR regional do Firehose.
      Permitir apenas os intervalos da sua própria VPC não admite o Firehose.
  vpc-244:
    q: O AWS Quick precisa consultar um banco de dados sem acesso público em uma VPC. A equipe deve liberar o intervalo de IP público do Quick?
    a: |-
      Não. Crie uma conexão VPC do Quick.
      Assim, o Quick alcança o banco de dados por interfaces na VPC.
  vpc-245:
    q: Uma política permite requisições apenas do intervalo de IP público da empresa com `aws:SourceIp`. Requisições enviadas por um VPC endpoint passaram a falhar. Qual condição deve permiti-las?
    a: |-
      `aws:SourceVpce` ou `aws:SourceVpc`.
      `aws:SourceIp` não está presente em requisições que passam por um endpoint.
---
Muitos sistemas decidem quem pode se conectar pelo endereço. O objetivo é fornecer alguns endereços estáveis ou uma lista mantida, ou substituir a verificação de endereço por uma identidade do caminho de rede.

### Como funciona

1. Dê às cargas de trabalho privadas uma saída fixa por um NAT gateway com Elastic IP.
2. Dentro de uma VPC, libere grupos de segurança em vez de endereços.
3. Agrupe seus próprios intervalos em uma lista de prefixos e use listas gerenciadas pela AWS para serviços da AWS.
4. Acompanhe `ip-ranges.json` para sistemas que não podem usar listas de prefixos.

| Quem conecta | Permitir |
|---|---|
| Suas instâncias privadas a um parceiro | Elastic IPs do NAT gateway |
| Suas instâncias ao seu banco | Grupo de segurança |
| Serviço gerenciado via endereços públicos | Seu intervalo regional |
| Requisições por VPC endpoint | `aws:SourceVpce` ou `aws:SourceVpc` |

### Dicas para a prova

- Se a questão mencionar que um parceiro precisa de endereço de origem fixo, pense em Elastic IP do NAT gateway.
- Se a questão mencionar manter regras CIDR consistentes entre contas, pense em lista de prefixos compartilhada gerenciada pelo cliente.
- Se a questão mencionar reagir a mudanças de intervalos da AWS, pense no tópico SNS mais Lambda.

### Para lembrar

- O máximo de entradas da lista de prefixos conta nas cotas.
- Uma família de endereços e uma Região por lista do cliente.
- O tópico SNS `AmazonIpSpaceChanged` fica em `us-east-1`.
- `aws:SourceIp` fica ausente via VPC endpoints.

> **Pegadinha:** Um intervalo de IP publicado por um serviço gerenciado vale para seu caminho público. Uma conexão privada do serviço até a VPC é outra configuração.
