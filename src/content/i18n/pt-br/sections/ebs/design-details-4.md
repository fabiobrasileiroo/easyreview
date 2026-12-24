---
source: 91076f249ae6
title: Desempenho e custo de volumes EBS
facts:
  gp3-independent: O gp3 permite provisionar desempenho de forma independente do tamanho do volume e não usa desempenho em burst.
  io2: O io2 Block Express atende a cargas de trabalho exigentes que precisam de maior durabilidade do que General Purpose SSD e, em instâncias baseadas em Nitro, busca latência média abaixo de 500 microssegundos para I/O de 16 KiB.
  gp3-baseline: O armazenamento gp3 inclui 3000 IOPS e 125 MiB/s de taxa de transferência; provisionar qualquer uma dessas dimensões de desempenho acima dessa linha de base gera uma cobrança separada.
  iops: IOPS conta operações de entrada/saída por segundo. Taxa de transferência é a taxa de I/O multiplicada pelo tamanho da I/O, limitada pelo limite de taxa de transferência do volume e pela largura de banda do EBS disponível na instância EC2.
  instance-limit: O desempenho real do EBS depende da configuração da instância e da demanda de I/O, não apenas do desempenho selecionado para o volume.
cards:
  ebs-010:
    q: Quando uma carga de trabalho do EC2 deve escolher EBS gp3 em vez de io2 Block Express?
    a: Use gp3 para armazenamento SSD de uso geral com desempenho configurado de forma independente. Escolha io2 Block Express para maior durabilidade e latência média abaixo de 500 microssegundos para I/O de 16 KiB em instâncias baseadas em Nitro.
  ebs-105:
    q: Uma aplicação precisa de mais IOPS do Amazon EBS gp3 sem aumentar a capacidade de armazenamento. O desempenho acima da linha de base incluída é gratuito?
    a: Não. O gp3 inclui 3000 IOPS e 125 MiB/s; IOPS ou taxa de transferência provisionada extras geram uma cobrança adicional.
  ebs-107:
    q: Por que uma aplicação no Amazon EBS pode atingir o limite de taxa de transferência de armazenamento antes de usar todos os IOPS provisionados?
    a: I/O maior transfere mais dados por operação. A taxa de I/O multiplicada pelo tamanho da I/O pode atingir primeiro o limite de taxa de transferência do volume ou de largura de banda do EBS da instância.
---
Escolher um tipo de volume EBS significa alinhar desempenho, durabilidade e custo. Os limites do volume são apenas parte do cenário, pois o tamanho da I/O e a largura de banda da instância também limitam o que a aplicação percebe.

### Como funciona

1. O gp3 define IOPS e taxa de transferência de forma independente do tamanho e não usa créditos de burst. Todo volume gp3 inclui 3.000 IOPS e 125 MiB/s; ultrapassar qualquer uma dessas linhas de base gera uma cobrança separada.
2. O io2 Block Express é voltado para cargas de trabalho exigentes que precisam de mais durabilidade do que General Purpose SSD. Em instâncias baseadas em Nitro, ele busca latência média abaixo de 500 microssegundos para I/O de 16 KiB.
3. IOPS conta operações por segundo. A taxa de transferência equivale à taxa de I/O multiplicada pelo tamanho da I/O, sendo limitada pelo limite de taxa de transferência do volume e pela largura de banda do EBS da instância.
4. O desempenho entregue depende da configuração da instância e do padrão de I/O, não apenas do que o volume provisiona.

### Dicas para a prova

- Se a questão exigir desempenho que não dependa de créditos de burst, pense em gp3, que define IOPS e taxa de transferência separados do tamanho; se exigir a maior durabilidade e latência submilissegundo, pense em io2 Block Express.
- Se a questão pedir mais IOPS sem mais armazenamento, pense em IOPS provisionados no gp3 e espere cobrança acima da linha de base.
- Se a questão mencionar que a taxa de transferência atinge o teto antes dos IOPS, pense em tamanhos grandes de I/O esbarrando no limite de taxa de transferência do volume ou da instância.

### Para lembrar

- Linha de base do gp3: 3.000 IOPS e 125 MiB/s incluídos.
- Taxa de transferência = IOPS × tamanho da I/O, dentro dos limites do volume e da instância.

> **Pegadinha:** Aumentar os IOPS provisionados não ajuda quando o gargalo é a largura de banda do EBS da instância.
