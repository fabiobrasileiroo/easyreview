---
source: 4ddb3ec0006e
title: Lendo nomes de tipos de instância
facts:
  series: "As primeiras letras do nome de um tipo de instância do EC2 indicam sua série: C é otimizado para computação, M é uso geral, R é otimizado para memória, G é uso intenso de gráficos e P é acelerado por GPU."
  parts: Após a série vêm o número da geração e as letras de opção, e o tamanho aparece após o ponto, como xlarge.
  options: "As letras de opção descrevem o hardware: a indica processadores AMD, g processadores AWS Graviton, i processadores Intel, d volumes de instance store e n otimização de rede e EBS."
cards:
  ec2-280:
    q: O que os nomes de tipo de instância do Amazon EC2 c7g.xlarge e r7i.xlarge informam?
    a: C é otimizado para computação com processadores Graviton (g). R é otimizado para memória com processadores Intel. O 7 é a geração e xlarge é o tamanho.
  ec2-281:
    q: Um job em lote no Amazon EC2 mantém a CPU ocupada e não possui código para GPU. Ele deve ser executado em um tipo de instância C ou P?
    a: Um tipo C, da série otimizada para computação. Os tipos P adicionam GPUs que esse job não utilizaria.
  ec2-282:
    q: Uma carga de trabalho do Amazon EC2 roda em instâncias m7g e agora precisa de armazenamento temporário rápido em discos locais. Qual letra no nome do tipo indica que a instância possui esses discos?
    a: "**d**, como em m7gd. Ela indica volumes de instance store."
---
O nome de um tipo de instância do EC2 descreve o hardware por trás dele. Leia as letras e você poderá descartar a maioria dos tipos antes mesmo de abrir uma página de especificações.

### Como funciona

1. As primeiras letras indicam a série, ou seja, para o que o tipo é mais indicado.
2. O número é a geração.
3. As letras após o número são opções, como o fabricante do processador ou discos locais.
4. A parte após o ponto é o tamanho.

| Parte de c7gd.xlarge | Significado |
|---|---|
| c | Otimizado para computação |
| 7 | Geração |
| g | Processadores AWS Graviton |
| d | Volumes de instance store |
| xlarge | Tamanho |

### Dicas para a prova

- Se a questão mencionar trabalho em lote limitado por CPU sem código para GPU, pense em um tipo C, pois os tipos P adicionam aceleradores que o trabalho não utilizaria.
- Se a questão mencionar grandes conjuntos de dados em memória, pense em um tipo R, pois a série é otimizada para memória.

### Para lembrar

- Série: C computação, M uso geral, R memória, P GPU.
- Processadores: a para AMD, g para Graviton, i para Intel.
- d significa instance store local, n significa maior desempenho de rede e EBS.

> **Pegadinha:** A letra g tem dois significados. Como série significa uso intenso de gráficos e, após o número da geração, significa processadores Graviton.
