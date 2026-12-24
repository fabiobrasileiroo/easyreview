---
source: a8dd3d67481e
title: Noções básicas do Compute Optimizer
facts:
  rightsizing: O AWS Compute Optimizer analisa a configuração e a utilização de recursos da AWS para recomendar o dimensionamento adequado (rightsizing) e identificar recursos ociosos.
  resource-coverage: As recomendações do Compute Optimizer abrangem recursos como instâncias do EC2 e grupos do Auto Scaling, funções do Lambda e volumes do EBS; sua lista de suporte não inclui sistemas de arquivos do EFS nem buckets do S3.
cards:
  compute-optimizer-009:
    q: Uma empresa suspeita que muitas instâncias do EC2 estão superdimensionadas. Qual serviço recomenda tamanhos melhores a partir de dados de uso?
    a: AWS Compute Optimizer.
  compute-optimizer-010:
    q: O AWS Compute Optimizer pode recomendar configurações para EC2, grupos do Auto Scaling, EBS e Lambda, ou para EFS e S3?
    a: Ele oferece suporte a EC2, grupos do EC2 Auto Scaling, EBS e Lambda, entre outros recursos. EFS e S3 estão fora da sua lista de recursos suportados.
---
O AWS Compute Optimizer recomenda tamanhos de recursos com base em como os recursos são realmente usados.

### Como funciona

1. Habilite a adesão ao Compute Optimizer.
2. Ele analisa métricas de utilização.
3. Ele recomenda o dimensionamento adequado e sinaliza recursos ociosos.

### Dicas para a prova

- Se a questão mencionar a cobertura de recursos do Compute Optimizer, pense em EC2, grupos do Auto Scaling, EBS e Lambda, entre outros, pois EFS e S3 não são listados como recursos suportados.
- Se a questão mencionar recomendações de dimensionamento adequado (rightsizing), pense em Compute Optimizer.

### Para lembrar

- Dimensionamento adequado e recursos ociosos.

> **Pegadinha:** O Compute Optimizer recomenda; ele não redimensiona os recursos por conta própria.
