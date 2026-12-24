---
source: d8fbe221b847
title: Conectividade com VPC
facts:
  managed-vpc: Funções do Lambda são executadas em uma VPC gerenciada pelo Lambda; uma associação à VPC do cliente fornece acesso aos recursos dessa VPC.
  public-subnet: Conectar o Lambda a uma sub-rede pública não concede à função um endereço IP público nem acesso à internet.
  ipv4-nat: Uma função do Lambda conectada a uma VPC pode acessar a internet IPv4 a partir de sub-redes privadas por meio de um NAT gateway em uma sub-rede pública com roteamento para um internet gateway.
  vpc-endpoint: Um endpoint de gateway do S3 fornece um caminho alternativo da VPC para o S3.
  eni-role: AWSLambdaVPCAccessExecutionRole concede ao perfil de execução permissões para criar e gerenciar as interfaces de rede usadas em uma associação à VPC.
  eni-invoke: Permissões de gerenciamento de interfaces de rede são necessárias para criar a associação à VPC, e não para cada invocação subsequente da função.
  efs-accesspoint: Um ponto de acesso do EFS pode limitar um cliente Lambda a um caminho específico do sistema de arquivos.
  default-internet: Por padrão, uma função do Lambda pode acessar a internet pública; após ser associada a uma VPC, ela alcança apenas o que essa VPC alcança, portanto o acesso à internet passa a exigir um caminho pela VPC, como um NAT gateway.
  ec2-throttled: EC2ThrottledException indica que o EC2 limitou (throttled) o Lambda durante a inicialização da função.
  subnet-address-limit: SubnetIPAddressLimitReachedException indica que uma sub-rede não possui endereços IP suficientes para as interfaces de rede do Lambda.
cards:
  lambda-084:
    q: Uma função do Lambda precisa acessar um recurso privado na VPC do cliente. O que a equipe deve configurar?
    a: Associe a função à VPC do cliente. O Lambda é executado em uma VPC gerenciada pelo Lambda, e a associação fornece acesso aos recursos da VPC do cliente.
  lambda-015:
    q: Colocar uma função do Lambda conectada a uma VPC em uma sub-rede pública concede a ela acesso à internet IPv4?
    a: Não. Ela não recebe um IP público. Use roteamento de sub-rede privada passando por um NAT gateway em uma sub-rede pública para acesso à internet IPv4; um endpoint de gateway do S3 pode fornecer um caminho separado para o S3.
  lambda-048:
    q: Uma equipe não consegue associar uma função do Lambda a uma VPC porque a criação de interface de rede é negada. Qual permissão do perfil ela deve inspecionar?
    a: Verifique as permissões de gerenciamento de interfaces de rede do perfil de execução, fornecidas por AWSLambdaVPCAccessExecutionRole. Essas permissões estabelecem a associação, em vez de autorizar cada invocação.
  lambda-073:
    q: Uma função do Lambda chama uma API pública com sucesso, mas, após ser associada a sub-redes privadas para acessar o RDS, as chamadas à API expiram (time out). Por quê?
    a: Associada a uma VPC, a função alcança **apenas o que a VPC alcança**. Dê às sub-redes privadas uma rota para um **NAT gateway** para acesso à internet.
diagrams:
  lambda-vpc-ipv4-egress:
    title: O acesso à internet IPv4 usa uma rota privada para pública
    nodes:
      lambda:
        label: Link do Lambda com VPC
      nat:
        label: Saída da VPC
        sub: NAT em sub-rede pública
    edges:
      lambda>nat: rota privada
      nat>internet: internet gateway
    steps:
      - A associação da função à VPC usa uma rota da sub-rede privada para um NAT gateway em uma sub-rede pública.
      - A sub-rede pública roteia por meio de um internet gateway para acesso à internet IPv4.
  lambda-cross-account-efs-path:
    title: EFS entre contas exige um caminho de rede e permissões de arquivo
    nodes:
      efs:
        label: Montagem EFS
    groups:
      - VPC da conta da função
      - VPC da conta do sistema de arquivos
    edges:
      function>efs: NFS roteado
    steps:
      - Use conectividade VPC roteada, libere a porta NFS 2049 e autorize o cliente Lambda a montar o EFS por meio de um ponto de acesso.
---
Uma associação do Lambda a uma VPC permite que o código da função alcance recursos na sua rede privada. O Lambda é executado em uma VPC gerenciada pelo Lambda; associá-lo à VPC do cliente fornece acesso aos recursos existentes nela.

### Como funciona

1. Associe a função à VPC do cliente para fornecer acesso aos recursos dela. Conceda ao perfil de execução as permissões de gerenciamento de interfaces fornecidas por `AWSLambdaVPCAccessExecutionRole` para estabelecer a associação.
2. Permissões de gerenciamento de interfaces de rede são necessárias para criar a associação à VPC, e não para cada invocação subsequente da função.
3. Para acesso à internet IPv4, roteie o tráfego da sub-rede privada por meio de um NAT gateway em uma sub-rede pública com roteamento para um internet gateway. Selecionar apenas uma sub-rede pública não dá à função nem um IP público nem acesso à internet.
4. Para acesso ao S3, um endpoint de gateway do S3 fornece um caminho da VPC até o serviço.

### Dicas para a prova

- Se a questão mencionar EC2ThrottledException durante a inicialização do Lambda, pense em limitação (throttling) do EC2, pois limites de endereços de sub-rede e de interfaces de rede usam exceções separadas.
- Se a questão mencionar que o Lambda perdeu acesso à internet IPv4 após a associação à VPC, pense em roteamento NAT em sub-rede privada, pois a associação não atribui um IP público.

### Para lembrar

- Posicionar apenas em uma sub-rede pública não fornece acesso à internet para o Lambda.
- Um ponto de acesso do EFS pode restringir o caminho acessível do sistema de arquivos.

> **Pegadinha:** Selecionar apenas uma sub-rede pública não concede a uma função do Lambda conectada a uma VPC um endereço IP público nem acesso à internet.
