---
source: 54b9f5c3c903
title: Conceitos básicos do ACM
facts:
  certificates: O AWS Certificate Manager cria, armazena e renova certificados SSL/TLS públicos e privados que protegem sites e aplicações na AWS.
  integrated: Os certificados do ACM são implantados em serviços integrados da AWS, como Elastic Load Balancing e CloudFront.
  import-external: O ACM pode importar certificados SSL/TLS obtidos fora da AWS.
cards:
  acm-023:
    q: Um site atrás de um Application Load Balancer precisa de um certificado HTTPS com renovação automática. Qual serviço da AWS fornece isso?
    a: AWS Certificate Manager (ACM), que emite e renova o certificado para o balanceador de carga.
  acm-024:
    q: Qual serviço da AWS gerencia certificados SSL/TLS para que a equipe não precise acompanhar datas de vencimento manualmente?
    a: AWS Certificate Manager, que renova os certificados emitidos pelo ACM.
  acm-025:
    q: Uma equipe já possui um certificado SSL/TLS de terceiros para uma carga de trabalho na AWS. O que o AWS Certificate Manager pode fazer com esse certificado?
    a: O AWS Certificate Manager pode importar certificados SSL/TLS obtidos fora da AWS.
---
O AWS Certificate Manager (ACM) fornece certificados SSL/TLS para HTTPS e os renova, mantendo as conexões criptografadas em funcionamento.

### Como funciona

1. Solicite um certificado público ou privado no ACM.
2. Anexe-o a um serviço integrado, como um balanceador de carga ou o CloudFront.
3. O ACM renova os certificados que emite.

### Dicas para a prova

- Se a questão mencionar usar um certificado existente de outro emissor, pense em importação no ACM, pois o ACM aceita certificados obtidos fora da AWS.
- Se a questão mencionar certificado HTTPS para um balanceador de carga ou CloudFront, pense no ACM.

### Para lembrar

- Emite, armazena e renova certificados SSL/TLS.

> **Pegadinha:** O ACM criptografa dados em trânsito com certificados; a criptografia de dados armazenados usa o AWS KMS.
