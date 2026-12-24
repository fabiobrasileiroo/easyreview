---
source: 9ccb1ff33f20
title: Benefícios da Nuvem AWS
facts:
  definition: A computação em nuvem é a entrega sob demanda de poder computacional, bancos de dados, armazenamento, aplicações e outros recursos de TI pela internet, com pagamento conforme o uso.
  hardware-owner: Uma plataforma de serviços em nuvem, como a AWS, possui e mantém o hardware conectado à rede; os clientes provisionam e usam o que precisam.
  variable-expense: "Trocar despesas fixas por despesas variáveis: em vez de investir antecipadamente em data centers e servidores, pague apenas quando consumir recursos computacionais e somente pelo quanto consumir."
  economies-of-scale: "Beneficiar-se de enormes economias de escala: o uso de centenas de milhares de clientes é agregado, permitindo que a AWS alcance economias de escala maiores, o que se traduz em preços mais baixos com pagamento conforme o uso."
  stop-guessing: "Parar de tentar adivinhar a capacidade: em vez de manter recursos ociosos ou ficar sem capacidade, acesse tanta ou tão pouca capacidade quanto necessário e escale para cima e para baixo com aviso prévio de poucos minutos."
  speed-agility: "Aumentar a velocidade e a agilidade: novos recursos de TI estão a um clique de distância, reduzindo de semanas para minutos o tempo para disponibilizá-los aos desenvolvedores e diminuindo o custo de experimentação."
  stop-data-centers: "Parar de gastar dinheiro para operar e manter data centers: concentre-se em projetos que diferenciam o negócio em vez de instalar em racks, empilhar e alimentar servidores."
  go-global: "Tornar-se global em minutos: implante uma aplicação em várias Regiões ao redor do mundo com poucos cliques, oferecendo menor latência aos clientes a um custo mínimo."
  scale-horizontally: Substituir um único recurso grande por vários recursos pequenos e distribuir as solicitações entre eles, de modo que não compartilhem um ponto comum de falha, aumenta a disponibilidade agregada da carga de trabalho.
  auto-recover: Monitorar os principais indicadores de desempenho de uma carga de trabalho permite executar automações quando um limite é ultrapassado, tornando automática a recuperação de falhas.
  scale-out: A escalabilidade horizontal (scale out) substitui um único recurso grande por vários menores para que uma única falha tenha menor impacto; a escalabilidade vertical (scale up) aumenta o tamanho de um único recurso e não adiciona redundância.
cards:
  cloud-value-001:
    q: Quais são as seis vantagens da computação em nuvem listadas pela AWS?
    a: |-
      - Trocar despesas fixas por despesas variáveis
      - Beneficiar-se de enormes economias de escala
      - Parar de tentar adivinhar a capacidade
      - Aumentar a velocidade e a agilidade
      - Parar de gastar dinheiro para operar e manter data centers
      - Tornar-se global em minutos
  cloud-value-002:
    q: Uma startup não quer comprar servidores antes de saber o quanto seu novo produto será usado. Qual vantagem da Nuvem AWS resolve isso?
    a: Trocar despesas fixas por despesas variáveis. Ela paga apenas quando consome recursos e somente pelo quanto consome.
  cloud-value-003:
    q: Quando muitos clientes compartilham o uso na Nuvem AWS, qual benefício essa escala traz para os custos variáveis da AWS?
    a: Economias de escala. A AWS agrega o uso de centenas de milhares de clientes, o que reduz seu custo variável.
  cloud-value-004:
    q: Um varejista compra servidores suficientes para o pico de fim de ano, e eles ficam ociosos no restante do ano. Qual vantagem da Nuvem AWS elimina esse problema?
    a: Parar de tentar adivinhar a capacidade. Na AWS, é possível escalar para cima durante o pico e reduzir novamente com aviso prévio de poucos minutos.
  cloud-value-005:
    q: Desenvolvedores esperam semanas por novos servidores para testar uma ideia. Qual vantagem da Nuvem AWS reduz esse tempo para minutos?
    a: Aumentar a velocidade e a agilidade. Novos recursos de TI estão a um clique de distância, então experimentar custa menos tempo e dinheiro.
  cloud-value-006:
    q: Uma empresa quer que sua equipe trabalhe em produtos que a diferenciem no mercado, em vez de instalar em racks e alimentar servidores. Qual vantagem da Nuvem AWS descreve isso?
    a: Parar de gastar dinheiro para operar e manter data centers. A AWS realiza o trabalho pesado indiferenciado do hardware.
  cloud-value-007:
    q: Uma empresa deseja menor latência para clientes em três continentes sem construir data centers nessas localidades. Qual vantagem da Nuvem AWS se aplica?
    a: Tornar-se global em minutos. Ela pode implantar a aplicação em Regiões próximas a esses clientes com poucos cliques.
  cloud-value-008:
    q: Como executar uma carga de trabalho em muitos recursos pequenos em vez de um único recurso grande melhora a disponibilidade na AWS?
    a: Uma única falha afeta uma parcela menor da carga de trabalho, e distribuir as solicitações entre os recursos evita um ponto comum de falha.
  cloud-value-009:
    q: Elasticidade na Nuvem AWS significa que uma carga de trabalho só pode escalar para cima?
    a: Não. Significa escalar para cima e para baixo conforme a demanda muda, pagando apenas pelo que é usado.
  cloud-value-023:
    q: Uma empresa move uma aplicação para um tipo de instância EC2 maior. Que tipo de escalabilidade é essa e ela adiciona tolerância a falhas?
    a: Escalabilidade vertical (scale up). Ela não adiciona tolerância a falhas, pois continua existindo apenas uma instância.
  cloud-value-024:
    q: Qual tipo de escalabilidade adiciona mais instâncias EC2 atrás de um balanceador de carga e também melhora a disponibilidade?
    a: "Escalabilidade horizontal (scale out): mais recursos menores, de modo que uma falha afeta uma parte menor da carga de trabalho."
---
A computação em nuvem entrega recursos de TI sob demanda pela internet, com pagamento conforme o uso. A AWS possui e mantém o hardware, e você provisiona o que precisa quando precisa.

### Como funciona

1. Você solicita recursos pelo console, pela CLI ou por uma API em vez de comprar hardware.
2. A AWS os executa em sua infraestrutura na Região que você escolher e cobra pelo que você usar.
3. Quando a demanda muda, você adiciona ou remove recursos para que a capacidade acompanhe a carga de trabalho. Isso é elasticidade.
4. Distribuir uma carga de trabalho por muitos recursos pequenos e por locais separados impede que uma única falha derrube tudo. Isso é alta disponibilidade.

A AWS lista seis vantagens da computação em nuvem:

| Vantagem | O que muda |
|---|---|
| Trocar despesas fixas por despesas variáveis | Pague apenas quando e o quanto consumir, em vez de comprar data centers antecipadamente |
| Beneficiar-se de enormes economias de escala | O uso agregado permite que a AWS cobre preços mais baixos com pagamento conforme o uso |
| Parar de tentar adivinhar a capacidade | Escale para cima e para baixo com minutos de aviso prévio em vez de comprar pensando no pico |
| Aumentar a velocidade e a agilidade | Recursos em minutos em vez de semanas, reduzindo o custo dos experimentos |
| Parar de gastar dinheiro para operar e manter data centers | Dedique esforços ao negócio, não a instalar em racks e alimentar servidores |
| Tornar-se global em minutos | Implante em várias Regiões para obter menor latência |

### Dicas para a prova

- Se a questão mencionar evitar um grande investimento inicial em hardware, pense em trocar despesas fixas por despesas variáveis.
- Se a questão mencionar preços mais baixos porque muitos clientes compartilham a AWS, pense em economias de escala.
- Se a questão mencionar servidores ociosos comprados para um pico ou falta de capacidade, pense em parar de tentar adivinhar a capacidade, porque a nuvem escala nos dois sentidos.
- Se a questão mencionar experimentos mais rápidos ou menor tempo para provisionar, pense em velocidade e agilidade.
- Se a questão mencionar que usuários em outros países precisam de baixa latência, pense em tornar-se global em minutos.
- Se a questão mencionar um tipo de instância maior, pense em escalabilidade vertical, porque ela redimensiona um único recurso; mais instâncias significa escalabilidade horizontal.

### Para lembrar

- Seis vantagens: despesa variável, economias de escala, parar de tentar adivinhar a capacidade, velocidade e agilidade, sem gastos com data centers, global em minutos.
- A elasticidade escala nos dois sentidos; você paga pelo que está em execução.
- Muitos recursos pequenos sem ponto comum de falha aumentam a disponibilidade.

> **Pegadinha:** Economias de escala referem-se aos preços mais baixos da AWS obtidos pelo uso agregado, não ao crescimento da sua própria carga de trabalho. Uma questão sobre picos de tráfego de uma única empresa aponta para elasticidade (parar de tentar adivinhar a capacidade).
