---
source: 5fed1cce784d
title: Balanceamento entre zonas
facts:
  scope: Com o balanceamento de carga entre zonas, cada nó distribui o tráfego entre destinos registrados em todas as zonas habilitadas; sem ele, um nó usa apenas destinos na sua própria zona.
  routing-algorithm: "Um grupo de destino de ALB escolhe destinos com seu algoritmo de roteamento: round robin por padrão, ou menor número de solicitações pendentes (least outstanding requests) ou aleatório ponderado (weighted random)."
  alb-default: O balanceamento entre zonas do ALB está sempre habilitado no nível do balanceador de carga; os grupos de destino herdam essa configuração por padrão, mas podem substituí-la.
  network-default: O balanceamento entre zonas do NLB e do GWLB vem desabilitado por padrão.
  imbalance: Quando o balanceamento entre zonas está desabilitado, contagens desiguais de destinos por zona podem causar tráfego desigual por destino, mesmo que os nós recebam tráfego igual.
  empty-zone: Com o balanceamento entre zonas desabilitado no grupo de destino do ALB, solicitações que entram em uma zona habilitada sem destinos recebem erros HTTP 503.
  incompatible: A aderência de destino (stickiness) e destinos Lambda no ALB não são suportados quando o balanceamento entre zonas do grupo de destino está desabilitado.
  zone: Uma Zona de Disponibilidade é um local isolado dentro de uma Região da AWS.
  cross-zone-charges: O ALB tem o balanceamento entre zonas sempre ativo e não cobra transferência de dados regional por isso; um NLB com balanceamento entre zonas habilitado paga transferência de dados regional entre Zonas de Disponibilidade.
  disabled-zone-targets: O Elastic Load Balancing não roteia tráfego para destinos registrados em uma Zona de Disponibilidade desabilitada.
cards:
  elastic-load-balancing-003:
    q: Quais são as configurações padrão de balanceamento entre zonas para ALB, NLB e GWLB?
    a: O ALB sempre o habilita no balanceador de carga e os grupos de destino herdam essa configuração, salvo substituição. NLB e GWLB o desabilitam por padrão.
  elastic-load-balancing-004:
    q: Um grupo de destino de ALB desabilita o balanceamento entre zonas e uma zona habilitada não tem destinos. O que acontece com as solicitações que entram nessa zona?
    a: Elas recebem erros HTTP 503. Mantenha capacidade em cada zona participante ou habilite o balanceamento entre zonas. A aderência de destino (stickiness) também não é suportada com o balanceamento entre zonas desabilitado.
  elastic-load-balancing-023:
    q: Um NLB tem contagens desiguais de destinos entre zonas e o balanceamento entre zonas está desativado. Por que alguns destinos ficam mais ocupados?
    a: Cada nó envia tráfego apenas para sua própria zona. Tráfego igual para os nós pode se tornar tráfego desigual por destino quando suas contagens de destinos diferem.
  elastic-load-balancing-068:
    q: "Ativar o balanceamento de carga entre zonas gera cobranças de transferência de dados para qual balanceador de carga: ALB ou NLB?"
    a: NLB. O tráfego que ele envia entre Zonas de Disponibilidade é cobrado como transferência de dados regional; o ALB sempre balanceia entre zonas sem essa cobrança.
  elastic-load-balancing-120:
    q: Um Application Load Balancer pode rotear para destinos registrados em uma Zona de Disponibilidade desabilitada no balanceador de carga?
    a: Não. Destinos em uma zona desabilitada não recebem tráfego, mesmo que permaneçam registrados.
  elastic-load-balancing-130:
    q: Habilitar o balanceamento de carga entre zonas em um Application Load Balancer garante contagens iguais de solicitações para cada destino?
    a: Não. Isso torna elegíveis os destinos em outras zonas habilitadas; o algoritmo de roteamento do grupo de destino ainda seleciona o destino.
diagrams:
  elb-cross-zone-scope:
    title: O balanceamento entre zonas permite que um nó alcance outra zona
    nodes:
      node:
        label: Nó do ALB
      local:
        label: Destino local
      remote:
        label: Destino de outra zona
    groups:
      - Zona de Disponibilidade A
      - Zona de Disponibilidade B
    edges:
      node>local: local
      node>remote: entre zonas ativo
    steps:
      - Um nó pode usar destinos na sua própria zona.
      - Com o balanceamento entre zonas ativo, ele também pode usar destinos em outras zonas habilitadas.
---
O balanceamento de carga entre zonas controla quais Zonas de Disponibilidade um nó do balanceador de carga pode usar para destinos. Uma Zona de Disponibilidade (AZ) é um local isolado dentro de uma Região; um nó é o endpoint do balanceador de carga que atende uma zona.

### Como funciona

1. As solicitações chegam a um nó do balanceador de carga em uma zona habilitada.
2. Com o balanceamento entre zonas habilitado, o nó pode escolher destinos entre zonas habilitadas. Com ele desabilitado, o nó usa apenas sua própria zona.
3. A seleção de destinos ainda segue o algoritmo de roteamento. O balanceamento entre zonas amplia o conjunto de destinos sem garantir tráfego idêntico para cada um. Escolha a configuração no nível suportado.

   | Tipo | Padrão | Onde alterar |
   |---|---|---|
   | ALB | Ativo no LB; herdado pelos grupos | Substituir por grupo de destino |
   | NLB | Desabilitado | No balanceador de carga |
   | GWLB | Desabilitado | No balanceador de carga |

4. Se o tráfego permanecer dentro de cada zona, forneça capacidade em cada zona participante. Contagens desiguais de destinos podem criar carga desigual por destino. Para um grupo de destino de ALB com balanceamento entre zonas desabilitado, uma zona vazia gera respostas HTTP 503 para solicitações que entram nessa zona.

### Dicas para a prova

- Se a questão mencionar que destinos permanecem registrados em uma Zona de Disponibilidade desabilitada, pense em sem tráfego, porque o Elastic Load Balancing roteia apenas para zonas habilitadas.
- Se a questão mencionar que destinos em uma zona do NLB estão sobrecarregados apesar de haver capacidade ociosa em outra, pense em balanceamento entre zonas, porque nós com o recurso desabilitado não podem usar os destinos das outras zonas.
- Se a questão mencionar desabilitar o balanceamento entre zonas do ALB, pense em substituição no grupo de destino, porque o nível do balanceador de carga está sempre habilitado.
- Se a questão mencionar que uma zona vazia do ALB retorna 503, pense em ausência de destinos zonais com balanceamento entre zonas desabilitado, porque esse nó não pode usar outra zona.

### Para lembrar

- ALB: sempre ativo no balanceador de carga, herdado pelos grupos de destino salvo substituição.
- NLB e GWLB: desativados por padrão.
- Tráfego entre zonas do ALB não tem cobrança de transferência de dados regional; tráfego entre zonas do NLB gera cobranças de transferência de dados regional.

> **Pegadinha:** Desativar o balanceamento entre zonas não equilibra capacidade entre zonas. Cada zona participante precisa da sua própria capacidade de destinos.
