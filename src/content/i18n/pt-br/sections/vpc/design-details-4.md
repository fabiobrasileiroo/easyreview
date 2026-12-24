---
source: ebfa8cac0f0d
title: Caminhos de endpoint e condições de política
facts:
  gateway-boundary: Um endpoint de gateway do S3 não pode ser estendido por VPN, peering, Transit Gateway ou Direct Connect; use um endpoint de interface para esses caminhos de acesso.
  vpc-source-ip: Para solicitações do S3 por meio de um endpoint da VPC, use aws:VpcSourceIp em vez de aws:SourceIp nas condições de endereço de origem.
  pair-source-conditions: Combine aws:VpcSourceIp com aws:SourceVpc, aws:SourceVpce ou aws:SourceVpcArn, pois VPCs não relacionadas podem usar endereços privados sobrepostos.
  interface-network: Um endpoint de interface fornece interfaces de rede com endereços privados para um serviço do PrivateLink. Os clientes precisam de conectividade de rede para esses endereços; o DNS resolve o nome do serviço para os endereços das interfaces do endpoint.
  service-public-path: O tráfego de uma sub-rede pública da VPC para o endpoint público do S3 ou do DynamoDB pode sair pelo internet gateway mantendo-se na rede da AWS.
  org-id-condition-keys: A chave de condição aws:ResourceOrgID identifica a organização da AWS da conta proprietária do recurso, enquanto aws:PrincipalOrgID identifica a organização da AWS da entidade principal solicitante.
  gateway-policy-principal: Para limitar um endpoint de gateway a um perfil do IAM, mantenha Principal definido como * e faça a correspondência do ARN do perfil com a chave de condição aws:PrincipalArn.
  s3-private-dns: Um endpoint de interface do Amazon S3 oferece suporte a DNS privado. Com o DNS privado limitado ao endpoint de entrada do Resolver, as solicitações on-premises usam o endpoint de interface, enquanto as solicitações da VPC usam seu endpoint de gateway do S3.
  interface-service-availability: Verifique os serviços do AWS PrivateLink disponíveis na Região de destino antes de escolher um endpoint de interface; a listagem de serviços dessa Região identifica os serviços compatíveis.
  gateway-proxy: Um proxy HTTP em uma VPC pode encaminhar solicitações on-premises para o S3 por meio de um endpoint de gateway do S3.
  aws-backbone: O tráfego entre dois recursos da AWS permanece na rede global da AWS mesmo quando usam endereços IP públicos, inclusive entre Regiões. As exceções são as Regiões da AWS na China e a AWS European Sovereign Cloud.
cards:
  vpc-018:
    q: Clientes on-premises precisam de acesso privado ao S3 pela VPC. Eles podem usar o endpoint de gateway do S3 via VPN?
    a: Não. Use um endpoint de interface do S3 com conectividade adequada. O acesso por endpoint de gateway não pode ser estendido por VPN, peering, Transit Gateway ou Direct Connect.
  vpc-019:
    q: Uma política do S3 deve restringir solicitações via endpoint da VPC a um endereço de origem privado. Quais chaves de condição ela deve usar?
    a: aws:VpcSourceIp junto com aws:SourceVpc, aws:SourceVpce ou aws:SourceVpcArn. aws:SourceIp não atende a solicitações de endpoint, e um endereço privado por si só não é globalmente único.
  vpc-098:
    q: Um cliente on-premises resolve o nome de host de um endpoint de interface do AWS PrivateLink para endereços IP privados. A resolução DNS por si só é suficiente para alcançá-lo?
    a: Não. O cliente também precisa de conectividade de rede com os endereços privados das interfaces de rede do endpoint.
  vpc-099:
    q: Uma instância do Amazon EC2 em uma sub-rede pública da VPC acessa o endpoint público do Amazon S3 por meio de um internet gateway. Esse tráfego sai da rede da AWS?
    a: Não. Esse tráfego de serviço permanece na rede da AWS, mesmo usando o internet gateway.
  vpc-128:
    q: Em uma política de recurso ou de endpoint da VPC, qual é a diferença entre aws:ResourceOrgID e aws:PrincipalOrgID?
    a: "`aws:ResourceOrgID` identifica a organização da conta proprietária do recurso acessado, enquanto `aws:PrincipalOrgID` identifica a organização da entidade principal solicitante."
  vpc-133:
    q: Como uma política de endpoint de gateway do S3 na Amazon VPC deve restringir o acesso a um perfil do IAM específico?
    a: Defina `Principal` como `*` e use uma condição `aws:PrincipalArn` que corresponda ao ARN do perfil.
  vpc-134:
    q: Um design do Amazon S3 exige acesso on-premises por meio de um endpoint de interface e acesso da VPC por meio de um endpoint de gateway. Qual configuração de DNS privado preserva esses caminhos?
    a: Habilite o DNS privado apenas para o endpoint de entrada do Resolver. As solicitações on-premises usam o endpoint de interface; as solicitações da VPC usam o endpoint de gateway.
  vpc-135:
    q: Uma aplicação planeja usar endpoints de interface do AWS PrivateLink em uma nova Região da AWS. Qual suporte de serviço a equipe deve verificar primeiro?
    a: Verifique se o serviço necessário aparece na listagem de serviços de endpoint de interface para essa Região.
  vpc-166:
    q: Como uma aplicação on-premises pode usar indiretamente um endpoint de gateway do Amazon S3?
    a: Envie as solicitações por meio de um proxy HTTP acessível na VPC. O proxy encaminha as solicitações do S3 pelo endpoint de gateway.
  vpc-277:
    q: Duas instâncias do EC2 em diferentes Regiões comerciais da AWS se comunicam por seus endereços IP públicos. O tráfego passa pela internet pública?
    a: |-
      Não. O tráfego que começa e termina na AWS permanece na rede global da AWS.
      As instâncias ainda precisam de uma rota pública e de endereços públicos. Use peering ou um transit gateway para endereçamento privado.
---
Endpoints de gateway e de interface fornecem caminhos diferentes para os serviços da AWS. Escolha um endpoint com base em de onde os clientes se conectam e, quando necessário, use condições de política que identifiquem a VPC ou o endpoint de origem.

### Como funciona

1. Um endpoint de gateway do S3 é limitado a clientes que usam o caminho da VPC. Ele não pode ser estendido por VPN, peering, Transit Gateway ou Direct Connect. Um proxy HTTP na VPC pode encaminhar solicitações on-premises do S3 por meio dele.
2. Um endpoint de interface fornece interfaces de rede com endereços privados para um serviço do PrivateLink. O DNS pode resolver o nome do serviço para esses endereços, mas os clientes também precisam de conectividade de rede até eles.
3. O tráfego de uma sub-rede pública para o endpoint público do S3 ou do DynamoDB pode passar por um internet gateway e ainda assim permanecer na rede da AWS.
4. Para o S3, o DNS privado pode ser limitado ao endpoint de entrada do Resolver. Nesse design, as solicitações on-premises usam o endpoint de interface e as solicitações da VPC usam o endpoint de gateway.
5. Antes de escolher um endpoint de interface, verifique se o serviço está disponível por meio do AWS PrivateLink na Região de destino.
6. Para solicitações ao endpoint do S3, use `aws:VpcSourceIp` em vez de `aws:SourceIp` nas condições de endereço de origem. Combine-o com `aws:SourceVpc`, `aws:SourceVpce` ou `aws:SourceVpcArn`.
7. `aws:ResourceOrgID` identifica a organização da conta proprietária do recurso; `aws:PrincipalOrgID` identifica a organização da entidade principal solicitante. Para restringir uma política de endpoint de gateway do S3 a um perfil do IAM, mantenha `Principal` como `*` e faça a correspondência do ARN do perfil com `aws:PrincipalArn`.

### Dicas para a prova

- Se a questão mencionar que um cliente on-premises precisa de acesso privado ao S3 por meio de uma VPC, pense em endpoint de interface, porque um endpoint de gateway não pode ser estendido por VPN ou Direct Connect.
- Se a questão mencionar que um cliente S3 on-premises deve usar indiretamente um endpoint de gateway, pense em proxy HTTP na VPC, porque ele pode encaminhar as solicitações por esse endpoint.
- Se a questão mencionar que o DNS resolve o nome de host de um endpoint de interface para endereços IP privados, pense que conectividade de rede ainda é necessária, porque a resolução por si só não alcança as interfaces do endpoint.
- Se a questão mencionar que o tráfego de uma sub-rede pública chega ao endpoint público do S3 por um internet gateway, pense que ele pode permanecer na rede da AWS, porque esse caminho é compatível.
- Se a questão mencionar que clientes on-premises e da VPC precisam de caminhos de endpoint do S3 diferentes, pense em DNS privado apenas para o endpoint de entrada do Resolver, porque ele envia solicitações on-premises ao endpoint de interface e solicitações da VPC ao endpoint de gateway.
- Se a questão mencionar que um endpoint de interface está planejado em uma nova Região, pense em verificar a listagem de serviços do PrivateLink dessa Região, porque ela identifica os serviços compatíveis lá.
- Se a questão mencionar restringir solicitações de endpoint por endereço de origem privado, pense em `aws:VpcSourceIp` combinado com uma chave de VPC ou de endpoint, porque endereços privados podem se sobrepor entre VPCs.
- Se a questão mencionar distinguir a organização do proprietário do recurso da organização do chamador, pense em `aws:ResourceOrgID` para o proprietário e `aws:PrincipalOrgID` para a entidade principal.
- Se a questão mencionar restringir um endpoint de gateway do S3 a um único perfil do IAM, pense em `Principal: *` com uma condição `aws:PrincipalArn` que corresponda ao ARN do perfil.

### Para lembrar

- O acesso por endpoint de gateway não pode ser estendido por VPN, peering, Transit Gateway ou Direct Connect.
- Clientes de endpoint de interface precisam tanto de resolução DNS quanto de conectividade de rede para os endereços privados.
- Verifique o suporte do serviço na Região de destino antes de selecionar um endpoint de interface.
- Use `aws:VpcSourceIp` com `aws:SourceVpc`, `aws:SourceVpce` ou `aws:SourceVpcArn`.
- `aws:ResourceOrgID` identifica a organização do proprietário do recurso; `aws:PrincipalOrgID` identifica a organização do chamador.
- Uma política de endpoint de gateway do S3 pode corresponder ao ARN de um perfil por meio de `aws:PrincipalArn` mantendo `Principal` como `*`.
- Um endereço IP público não significa um caminho pela internet quando ambas as pontas estão na AWS.

> **Pegadinha:** Um endereço IP de origem privado não identifica uma VPC de forma exclusiva. Combine `aws:VpcSourceIp` com uma chave de condição de VPC ou de endpoint.
