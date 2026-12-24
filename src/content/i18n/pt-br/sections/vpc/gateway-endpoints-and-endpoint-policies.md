---
source: 107bf9b26ac8
title: Endpoints de gateway e políticas de endpoint
facts:
  gateway-routes: "Um endpoint de gateway adiciona uma rota de lista de prefixos do serviço às tabelas de rotas associadas. Os clientes usam o endpoint público do serviço por meio dessa rota. A AWS gerencia a rota: associe ou desassocie a tabela de rotas para adicioná-la ou removê-la; edições e exclusão diretas não são permitidas."
  gateway-controls: Os grupos de segurança do cliente e as ACLs de sub-rede devem permitir o tráfego do serviço; os grupos de segurança podem referenciar listas de prefixos do serviço, mas as ACLs não.
  policy-boundary: Uma política de endpoint controla o uso do endpoint e não substitui nem sobrepõe políticas de identidade ou de recurso.
  policy-default: A política de endpoint padrão permite acesso total pelo endpoint, sujeito a outras políticas de autorização aplicáveis.
  policy-deny: Uma negação explícita em uma política do IAM aplicável sobrepõe uma permissão.
  s3-policy-resources: Para acesso direto ao bucket em uma política de endpoint do S3, s3:ListBucket usa um ARN de bucket, enquanto s3:GetObject usa ARNs de objeto.
  s3-source-vpce: Uma política de bucket do S3 pode negar solicitações que não cheguem por meio de um ID de endpoint da VPC especificado verificando aws:SourceVpce com StringNotEquals.
cards:
  vpc-006:
    q: Uma política de endpoint de gateway do S3 permite um bucket, mas a solicitação é negada. Por que isso pode acontecer?
    a: A política de endpoint não substitui as políticas do IAM nem as políticas de bucket. Outras políticas aplicáveis devem autorizar a solicitação, e uma negação explícita sobrepõe uma permissão.
  vpc-096:
    q: Um endpoint de gateway do S3 da Amazon VPC precisa ter uma interface de rede de endpoint em cada Zona de Disponibilidade?
    a: Não. Associe as tabelas de rotas da sub-rede do cliente ao endpoint de gateway; o tráfego correspondente do serviço segue a rota do endpoint.
  vpc-097:
    q: Uma aplicação precisa alterar seu nome de host padrão do serviço Amazon S3 para usar um endpoint de gateway da VPC?
    a: Não. As solicitações ao endpoint público do serviço seguem a rota correspondente do endpoint de gateway na tabela de rotas associada.
  vpc-116:
    q: Como uma política de endpoint de gateway do Amazon S3 pode permitir acesso a buckets específicos e aos seus objetos?
    a: Liste os ARNs do bucket e dos objetos no campo Resource da política.
  vpc-127:
    q: Como uma política de bucket do Amazon S3 pode bloquear todas as solicitações, exceto as que chegam por um endpoint da VPC específico?
    a: Adicione uma instrução Deny com uma condição `StringNotEquals` em `aws:SourceVpce` correspondente ao ID do endpoint da VPC.
  vpc-136:
    q: Como uma Amazon VPC pode remover uma rota de endpoint de gateway do S3 gerenciada pela AWS de uma tabela de rotas de sub-rede?
    a: Desassocie essa tabela de rotas do endpoint de gateway. A rota do endpoint não pode ser excluída nem editada diretamente.
  vpc-137:
    q: Uma política de endpoint do Amazon S3 permite GetObject em um ARN de bucket, mas as leituras de objetos falham. Qual ARN de recurso a política deve permitir?
    a: Um ARN de objeto, como `arn:aws:s3:::example-bucket/*`. `s3:ListBucket` usa o ARN do bucket; `s3:GetObject` usa ARNs de objeto.
diagrams:
  vpc-s3-gateway-path:
    title: O tráfego do S3 segue a rota do endpoint de gateway
    nodes:
      client:
        label: Instância EC2
    edges:
      client>vpc: rota de prefixo
      vpc>s3: para o S3
    steps:
      - A sub-rede do cliente usa uma tabela de rotas associada ao endpoint de gateway do S3.
      - A rota de lista de prefixos do S3 gerenciada pela AWS envia o tráfego correspondente pelo endpoint.
---
Um endpoint de gateway adiciona uma rota de lista de prefixos do serviço gerenciada pela AWS às tabelas de rotas associadas, para que os clientes alcancem um serviço por meio de seu endpoint público. Sua política de endpoint é uma camada de autorização, não uma substituição para políticas de identidade ou de recurso.

### Como funciona

1. Associe as tabelas de rotas ao endpoint de gateway. A AWS adiciona uma rota cujo destino é a lista de prefixos do serviço e cujo alvo é o endpoint. Os clientes continuam usando o endpoint público do serviço.
2. A AWS gerencia a rota do endpoint. Associe ou desassocie uma tabela de rotas para adicioná-la ou removê-la; a rota não pode ser editada nem excluída diretamente.
3. Permita o tráfego do serviço nos grupos de segurança do cliente e nas ACLs de sub-rede. Os grupos de segurança podem referenciar listas de prefixos do serviço, mas as ACLs não.
4. Aplique a política de endpoint em conjunto com políticas de identidade e de recurso, como políticas do IAM e políticas de bucket do S3. A política de endpoint padrão permite acesso total pelo endpoint, sujeito a outras políticas aplicáveis, e uma negação explícita aplicável sobrepõe uma permissão.
5. Corresponda os recursos da política do S3 à ação: `s3:ListBucket` usa um ARN de bucket, enquanto `s3:GetObject` usa ARNs de objeto. Uma política de bucket pode negar solicitações que não cheguem por um ID de endpoint da VPC especificado usando `aws:SourceVpce` e `StringNotEquals`.

### Dicas para a prova

- Se a questão mencionar remover uma rota de endpoint gerenciada pela AWS de uma tabela de rotas, pense em desassociar essa tabela de rotas, porque a rota não pode ser editada nem excluída diretamente.
- Se a questão mencionar usar o nome de host padrão do serviço com um endpoint de gateway, pense na entrada correspondente da tabela de rotas, porque os clientes alcançam o endpoint público do serviço por meio dessa rota.
- Se a questão mencionar permitir tráfego por um endpoint, mas uma solicitação do S3 for negada, pense na avaliação das políticas de identidade e de recurso, porque a política de endpoint não substitui essas políticas.
- Se a questão mencionar permitir listagem de bucket do S3 e leitura de objetos, pense no ARN do bucket para `s3:ListBucket` e em ARNs de objeto para `s3:GetObject`, porque as ações usam tipos de recurso diferentes.
- Se a questão mencionar permitir acesso ao bucket do S3 apenas por um endpoint da VPC, pense em uma política de bucket com `Deny` usando `StringNotEquals` em `aws:SourceVpce`, porque ela nega solicitações que não cheguem por esse ID de endpoint.

### Para lembrar

- As rotas de endpoint de gateway são gerenciadas pela AWS; associe ou desassocie tabelas de rotas para adicioná-las ou removê-las.
- Grupos de segurança podem referenciar listas de prefixos do serviço; ACLs de sub-rede não.
- A política de endpoint padrão permite acesso total ao endpoint, sujeito a outras políticas aplicáveis.
- `s3:ListBucket` usa um ARN de bucket; `s3:GetObject` usa ARNs de objeto.
- Uma política de bucket pode usar `aws:SourceVpce` com `StringNotEquals` para negar solicitações fora de um endpoint especificado.

> **Pegadinha:** Uma permissão em uma política de endpoint não sobrepõe uma política de identidade ou de recurso aplicável. Uma negação explícita ainda sobrepõe uma permissão.
