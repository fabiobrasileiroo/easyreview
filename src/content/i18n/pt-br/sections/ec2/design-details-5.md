---
source: 6b3b80649966
title: Dimensionamento de instâncias e desempenho de CPU
facts:
  instance-size: Cada tamanho em uma família de instâncias EC2 tem sua própria quantidade de vCPUs e memória, que aumentam conforme o tamanho cresce nas especificações por tamanho.
  processor-architecture: As famílias de instâncias EC2 oferecem processadores Intel ou AMD usando x86_64, ou processadores AWS Graviton usando a arquitetura Arm (arm64).
  fixed-cpu-performance: A AWS recomenda instâncias EC2 de desempenho fixo para aplicações que precisam de utilização de CPU consistentemente alta; instâncias burstable usam créditos de CPU para exceder sua linha de base.
cards:
  ec2-228:
    q: Uma aplicação no Amazon EC2 precisa de mais CPU e memória permanecendo na mesma família de instâncias. Qual seleção de instância o desenvolvedor deve comparar?
    a: Tamanhos maiores dentro dessa família. O tamanho determina as vCPUs e a memória alocadas.
  ec2-229:
    q: Quais arquiteturas de processador um desenvolvedor pode escolher ao selecionar uma família de instâncias Amazon EC2?
    a: x86_64 com Intel ou AMD, ou arm64 com AWS Graviton.
  ec2-230:
    q: Uma aplicação no Amazon EC2 mantém a utilização de CPU alta durante todo o dia. O desenvolvedor deve escolher instâncias de desempenho fixo ou burstable?
    a: Instâncias de desempenho fixo. A AWS as recomenda para demanda de CPU consistentemente alta; instâncias burstable dependem de créditos de CPU acima da linha de base.
---
As opções de instância do EC2 incluem arquitetura do processador, tamanho dentro de uma família e comportamento de desempenho da CPU. Combine o tamanho e o modelo de desempenho às necessidades da carga de trabalho.

### Como funciona

1. Escolha uma arquitetura de processador: Intel ou AMD com x86_64, ou AWS Graviton com Arm (arm64).
2. Compare tamanhos dentro da mesma família de instâncias. Tamanhos maiores fornecem mais vCPUs e memória.
3. Para aplicações que precisam de utilização de CPU consistentemente alta, escolha instâncias de desempenho fixo. Instâncias burstable usam créditos de CPU para exceder sua linha de base.

### Dicas para a prova

- Se uma aplicação precisar de mais vCPUs e memória permanecendo na mesma família EC2, pense em um tamanho maior, porque tamanhos maiores da família fornecem mais de ambos.
- Se a questão perguntar quais arquiteturas de processador estão disponíveis entre as famílias EC2, pense em x86_64 com Intel ou AMD, ou arm64 com AWS Graviton, porque as famílias EC2 oferecem essas opções de processador.
- Se uma aplicação mantiver a utilização de CPU alta durante todo o dia, pense em instâncias de desempenho fixo, porque a AWS as recomenda para utilização de CPU consistentemente alta.

### Para lembrar

- Tamanhos maiores dentro de uma família fornecem mais vCPUs e memória.
- Intel e AMD usam x86_64; AWS Graviton usa arm64.
- Instâncias burstable usam créditos de CPU para exceder sua linha de base.

> **Pegadinha:** Instâncias burstable podem exceder sua linha de base com créditos de CPU, mas a AWS recomenda instâncias de desempenho fixo para aplicações que precisam de utilização de CPU consistentemente alta.
