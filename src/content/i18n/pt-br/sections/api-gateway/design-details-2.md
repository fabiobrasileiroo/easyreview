---
source: fdc1fbaeef04
title: Conectividade de API privada
facts:
  cloudfront-forward-headers: Quando o CloudFront fica na frente de um endpoint Regional do API Gateway para conteúdo dinâmico sem cache, configure seu comportamento de cache para encaminhar todos os cabeçalhos da requisição.
  regional: Um endpoint Regional do API Gateway destina-se a clientes na mesma Região, como chamadores em EC2, e pode ficar atrás da sua própria distribuição CloudFront ou usar roteamento por latência do Route 53 entre Regiões.
  private: Uma REST API privada do API Gateway é acessada por meio de um VPC endpoint de interface; uma rede local também pode alcançá-la por uma conexão Direct Connect para a VPC.
  private-dns-public-api: Quando o DNS privado está habilitado em um VPC endpoint de interface execute-api, os hostnames públicos padrão da API nessa VPC são resolvidos para o endpoint privado; um nome de domínio personalizado público evita isso.
  private-sg-443: O grupo de segurança em um VPC endpoint de interface do API Gateway deve permitir entrada na porta TCP 443 a partir do CIDR ou grupo de segurança do cliente na VPC.
cards:
  api-gateway-047:
    q: Uma distribuição Amazon CloudFront fica na frente de um endpoint Regional do API Gateway para conteúdo dinâmico sem cache. Como você deve configurar o comportamento de cache?
    a: Configure o CloudFront para encaminhar todos os cabeçalhos da requisição para a origem Regional do API Gateway.
  api-gateway-056:
    q: Uma VPC possui um VPC endpoint de interface `execute-api` com DNS privado habilitado, e cargas de trabalho dentro dela não conseguem mais acessar a URL padrão de uma API pública do API Gateway. Por quê, e qual é uma solução alternativa?
    a: |-
      O DNS privado sobrescreve `*.execute-api.<region>.amazonaws.com` na VPC para apontar para o VPC endpoint de interface.
      Coloque um nome de domínio personalizado público na frente da API pública ou desabilite o DNS privado no endpoint.
  api-gateway-057:
    q: Instâncias EC2 em uma VPC sofrem timeout ao chamar uma REST API privada do API Gateway por meio de um VPC endpoint de interface. Qual regra de grupo de segurança é necessária no endpoint?
    a: Permitir tráfego de entrada na porta TCP 443 a partir do intervalo CIDR ou do grupo de segurança do cliente solicitante.
  api-gateway-060:
    q: Uma aplicação local deve chamar uma REST API privada do Amazon API Gateway por uma conexão Direct Connect existente com uma VPC. Qual caminho de acesso se aplica?
    a: Use o VPC endpoint de interface do API Gateway na VPC conectada. O acesso à API privada pode se estender à rede local por meio do Direct Connect.
---
As REST APIs privadas do API Gateway usam um VPC endpoint de interface para acesso. Endpoints Regionais destinam-se a clientes na mesma Região e também podem ficar atrás da sua distribuição CloudFront.

### Como funciona

1. Acesse uma REST API privada por meio de um VPC endpoint de interface. Uma rede local (on-premises) pode alcançá-la por uma conexão Direct Connect para a VPC.
2. Permita entrada na porta TCP 443 a partir do CIDR do cliente na VPC ou do grupo de segurança no grupo de segurança do endpoint.
3. Se o DNS privado estiver habilitado no endpoint, os hostnames públicos padrão do API Gateway serão resolvidos para esse endpoint dentro da VPC. Um nome de domínio personalizado público evita esse comportamento para uma API pública.
4. Um endpoint Regional pode atender clientes na mesma Região, ficar atrás da sua distribuição CloudFront ou usar roteamento por latência do Route 53 entre Regiões.
5. Para conteúdo dinâmico sem cache atrás do CloudFront, configure o comportamento de cache para encaminhar todos os cabeçalhos da requisição ao endpoint Regional.

### Dicas para a prova

- Se uma carga de trabalho na VPC precisar chamar uma API privada, pense em VPC endpoint de interface, pois esse é o caminho de acesso privado à API.
- Se uma aplicação local precisar chamar uma API privada via Direct Connect, pense em VPC endpoint de interface na VPC conectada.
- Se a URL padrão de uma API pública parar de funcionar dentro de uma VPC após habilitar o DNS privado, pense em resolução de hostname para o VPC endpoint de interface; use um nome de domínio personalizado público.
- Se conteúdo dinâmico usar uma API Regional atrás do CloudFront sem cache, pense em encaminhar todos os cabeçalhos da requisição para a origem.

### Para lembrar

- O grupo de segurança do endpoint precisa permitir entrada na porta TCP 443 vinda dos clientes.
- O DNS privado altera como os hostnames padrão do API Gateway são resolvidos dentro da VPC.
- Encaminhe todos os cabeçalhos da requisição quando o CloudFront estiver na frente de uma API Regional para conteúdo dinâmico sem cache.

> **Pegadinha:** Com o DNS privado habilitado, os hostnames públicos padrão do API Gateway na VPC são resolvidos para o VPC endpoint de interface. Use um nome de domínio personalizado público para acessar uma API pública.
