---
source: 0b7ed79ca5f1
title: Noções básicas de tipos de volume
facts:
  general-purpose: A AWS recomenda volumes General Purpose SSD para a maioria das cargas de trabalho.
  provisioned-iops: Volumes Provisioned IOPS SSD atendem a cargas de trabalho que precisam de desempenho sustentado de IOPS.
  iops-meaning: IOPS mede operações de entrada e saída por segundo.
  throughput-hdd: Volumes Throughput Optimized HDD atendem a cargas de trabalho sequenciais grandes e acessadas com frequência, como processamento de logs.
  cold-hdd: Volumes Cold HDD atendem a dados sequenciais grandes e acessados com pouca frequência.
  no-hdd-boot: Volumes Throughput Optimized HDD e Cold HDD não podem ser usados como volumes de inicialização.
  ssd-boot: Volumes General Purpose SSD oferecem suporte ao uso como volumes de inicialização.
  io-patterns: Volumes EBS SSD lidam com E/S pequena ou aleatória, enquanto volumes HDD são otimizados para E/S sequencial grande.
cards:
  ebs-063:
    q: Qual família de volumes do Amazon EBS a AWS recomenda para a maioria das cargas de trabalho?
    a: General Purpose SSD. É a escolha inicial para uma ampla variedade de cargas de trabalho.
  ebs-064:
    q: Uma carga de trabalho de banco de dados no Amazon EBS precisa de IOPS alto sustentado. Qual família de volumes se encaixa?
    a: Provisioned IOPS SSD. Ela atende a cargas de trabalho que precisam de desempenho sustentado de IOPS.
  ebs-067:
    q: Um volume Throughput Optimized HDD ou Cold HDD do Amazon EBS pode inicializar uma instância EC2?
    a: Não. Use um volume de inicialização compatível, como o General Purpose SSD.
  ebs-058:
    q: Qual tipo de volume EBS HDD se encaixa em dados sequenciais acessados com frequência e qual se encaixa em dados acessados com menos frequência?
    a: Throughput Optimized HDD atende a acesso frequente; Cold HDD atende a acesso menos frequente.
  ebs-059:
    q: Qual família de volumes EBS se encaixa em E/S aleatória pequena e qual favorece E/S sequencial grande?
    a: Volumes SSD lidam com E/S pequena ou aleatória; volumes HDD favorecem E/S sequencial grande.
  ebs-018:
    q: Um trabalho lê grandes arquivos de log em ordem a cada hora, e um arquivo de dados sequenciais é lido duas vezes por ano. Qual tipo de volume HDD do Amazon EBS se encaixa em cada caso?
    a: st1 para cargas de trabalho sequenciais acessadas com frequência; sc1 para dados sequenciais acessados com pouca frequência onde o custo menor importa.
---
O Amazon EBS oferece famílias de volumes para diferentes cargas de trabalho de armazenamento. Escolha com base na frequência de acesso aos dados e no desempenho de que a carga de trabalho precisa.

### Como funciona

1. Comece com General Purpose SSD para a maioria das cargas de trabalho.
2. Considere Provisioned IOPS SSD quando a carga de trabalho precisar de IOPS alto sustentado, ou seja, operações de entrada e saída por segundo.
3. Considere um volume HDD para dados sequenciais grandes. O acesso sequencial lê ou grava dados em ordem.
4. Verifique se o volume precisa inicializar uma instância. As opções HDD não podem ser volumes de inicialização.

| Família de volumes | Indicado para |
|---|---|
| General Purpose SSD | Maioria das cargas de trabalho |
| Provisioned IOPS SSD | IOPS alto sustentado |
| Throughput Optimized HDD | Acesso frequente a dados sequenciais grandes, como logs |
| Cold HDD | Acesso pouco frequente a dados sequenciais grandes |

### Dicas para a prova

- Se a questão mencionar um banco de dados que precisa de IOPS alto sustentado, pense em Provisioned IOPS SSD, pois atende a cargas de trabalho com IOPS sustentado.
- Se a questão mencionar leituras sequenciais grandes e frequentes de logs, pense em Throughput Optimized HDD, pois atende a dados sequenciais acessados com frequência.
- Se a questão mencionar dados sequenciais grandes raramente acessados, pense em Cold HDD, pois atende a acesso pouco frequente.
- Se a questão mencionar E/S pequena ou aleatória, pense em um volume SSD, pois volumes HDD são feitos para E/S sequencial grande.
- Se a questão mencionar que uma instância precisa de um volume de inicialização, pense em General Purpose SSD, pois oferece suporte a volumes de inicialização.

### Para lembrar

- General Purpose SSD é a escolha inicial recomendada para a maioria das cargas de trabalho.
- Throughput Optimized HDD e Cold HDD não podem ser volumes de inicialização.

> **Pegadinha:** Uma carga de trabalho pode se adequar ao armazenamento HDD para seus dados, mas precisa de um tipo de volume compatível para inicializar a instância.
