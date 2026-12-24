---
source: 7bb183121a4b
title: Conceitos básicos do Application Auto Scaling
facts:
  beyond-ec2: O Application Auto Scaling escala recursos de serviços individuais da AWS além do EC2, como réplicas do Aurora e tabelas do DynamoDB.
cards:
  application-auto-scaling-011:
    q: Qual serviço escala automaticamente a capacidade de uma tabela do DynamoDB ou o número de réplicas do Aurora?
    a: Application Auto Scaling.
---
O Application Auto Scaling traz escalabilidade automática para serviços da AWS além do EC2.

### Como funciona

1. Registre um recurso escalável, como uma tabela do DynamoDB.
2. Defina uma política de escalabilidade.
3. A capacidade muda conforme a carga.

### Dicas para a prova

- Se a questão mencionar escalar um recurso que não seja EC2, como DynamoDB ou réplicas do Aurora, pense em Application Auto Scaling.

### Para lembrar

- Cobre serviços além do EC2.

> **Pegadinha:** Instâncias do EC2 escalam com o EC2 Auto Scaling; outros serviços usam o Application Auto Scaling.
