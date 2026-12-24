---
source: 878a8148828c
title: Conceitos básicos do PrivateLink
facts:
  private-access: O AWS PrivateLink conecta uma VPC de forma privada a serviços como se estivessem na VPC, sem um internet gateway, dispositivo NAT ou endereço IP público.
  endpoint-service-choice: Os endpoints de gateway dão a uma VPC acesso privado ao Amazon S3 e ao DynamoDB, sem um internet gateway ou dispositivo NAT, e não usam o PrivateLink.
  sqs-interface-endpoint: O Amazon SQS está entre os serviços da AWS acessíveis por meio de um endpoint de interface da VPC com tecnologia PrivateLink.
cards:
  privatelink-011:
    q: Instâncias em uma sub-rede privada devem acessar um serviço da AWS sem que o tráfego passe pela internet. O que fornece isso?
    a: O AWS PrivateLink, por meio de um endpoint de interface da VPC.
  privatelink-016:
    q: O acesso privado ao Amazon SQS a partir de uma VPC deve usar um endpoint de gateway ou um endpoint de interface do PrivateLink?
    a: Um endpoint de interface. Os endpoints de gateway oferecem suporte apenas a S3 e DynamoDB.
---
O AWS PrivateLink permite que uma VPC acesse serviços de forma privada, sem a internet pública.

### Como funciona

1. Crie um endpoint para o serviço na VPC.
2. O tráfego para o serviço permanece na rede da AWS.
3. Não é necessário nenhum internet gateway ou dispositivo NAT.

### Dicas para a prova

- Se a questão mencionar acesso privado ao SQS, pense em um endpoint de interface do PrivateLink, pois os endpoints de gateway são limitados ao S3 e ao DynamoDB.
- Se a questão mencionar acesso privado a serviços sem a internet, pense no PrivateLink.

### Para lembrar

- Não precisa de internet gateway, NAT ou IP público.

> **Pegadinha:** O PrivateLink expõe serviços específicos; ele não conecta redes inteiras como o emparelhamento.
