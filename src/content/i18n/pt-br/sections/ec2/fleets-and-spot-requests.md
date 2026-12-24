---
source: 1d4ac8f8f862
title: Frotas e solicitações Spot
facts:
  fleets: O EC2 Fleet e o Spot Fleet iniciam de dezenas a milhares de instâncias em uma única operação a partir de um launch template ou de parâmetros de inicialização.
  fleet-types-azs: Uma frota pode combinar tipos de instância e Zonas de Disponibilidade, não dependendo da capacidade de um único tipo de instância, e escolhe zonas para Spot com base em preferências de preço e interrupção.
  fleet-replace: Uma frota que inclui Spot Instances pode solicitar substituições automaticamente quando Spot Instances são interrompidas.
  one-time: Uma solicitação Spot one-time não é reenviada após a interrupção da sua instância e é o tipo de solicitação padrão.
  persistent: Uma solicitação Spot persistent é reenviada após uma interrupção para substituir a instância e permanece ativa até expirar ou ser cancelada.
  cancel: Cancelar uma solicitação Spot ativa não encerra a Spot Instance em execução; você deve encerrar a instância separadamente.
  alloc-pco: "A estratégia de alocação Spot price-capacity-optimized é a recomendada: ela seleciona os pools com mais capacidade disponível e, em seguida, os mais baratos entre eles."
  alloc-others: A estratégia capacity-optimized escolhe apenas os pools com mais capacidade disponível (menos interrupções), diversified distribui as Spot Instances por todos os pools e lowest-price, o padrão da CLI, apresenta o maior risco de interrupção.
  spot-pool: Um pool de capacidade Spot consiste em capacidade EC2 não utilizada para um único tipo de instância dentro de uma única Zona de Disponibilidade.
  rebalance: Uma recomendação de rebalanceamento do EC2 sinaliza risco elevado de interrupção Spot em regime de melhor esforço; ela pode preceder o aviso de interrupção ou chegar junto com ele, portanto um sinal antecipado não é garantido.
  interruption-notice: O EC2 entrega avisos de interrupção Spot em regime de melhor esforço via metadados da instância e Amazon EventBridge; avisos para parar ou encerrar dão dois minutos, enquanto a hibernação começa imediatamente.
  spot-reclaim-causes: O EC2 pode recuperar Spot Instances para reutilizar capacidade, realizar manutenção de host ou descomissionar hardware.
  spot-hibernation-request: A hibernação de EC2 Spot exige uma solicitação de Spot Instance persistent, além dos pré-requisitos de hibernação da instância.
  spot-stop-request: Uma solicitação Spot deve ser persistent para selecionar parar (stop) como comportamento de interrupção; solicitações one-time suportam apenas encerramento.
  spot-default-action: O comportamento padrão de interrupção do EC2 Spot é o encerramento.
  spot-max-price: O EC2 interrompe uma Spot Instance se o preço Spot exceder o máximo configurado; sem um máximo personalizado, o preço é limitado ao preço On-Demand.
  spot-auto-scaling: Políticas do Application Auto Scaling podem aumentar ou reduzir a capacidade de destino de um Spot Fleet.
  spot-fleet-legacy: A API do Spot Fleet é legada e a AWS não planeja novos investimentos nela. A AWS recomenda usar EC2 Fleet ou um Grupo do Auto Scaling em seu lugar.
  on-demand-share: Uma frota pode definir uma capacidade On-Demand ao lado da sua capacidade Spot na mesma solicitação, e descontos de Reserved Instance e Savings Plans podem se aplicar à parte On-Demand.
  spot-no-termination-protection: Não é possível ativar a proteção contra encerramento (termination protection) para uma Spot Instance.
cards:
  ec2-239:
    q: Como um EC2 Spot Fleet pode alterar sua capacidade de destino conforme a demanda muda?
    a: Use políticas do Application Auto Scaling para o Spot Fleet.
  ec2-073:
    q: Uma carga de trabalho em lote precisa manter 200 vCPUs de capacidade barata em execução em vários tipos de instância e AZs, substituindo Spot Instances quando forem interrompidas. Qual recurso atende?
    a: Um **EC2 Fleet ou Spot Fleet** com tipos de instância e AZs diversificados e uma capacidade de destino.
  ec2-074:
    q: Uma equipe cancela uma solicitação ativa de Spot Instance, mas a instância continua em execução e sendo cobrada. Por quê?
    a: Cancelar uma solicitação Spot não encerra a instância em execução; encerre a instância separadamente.
  ec2-075:
    q: Um job Spot de longa duração deve receber uma nova instância automaticamente após cada interrupção. Qual tipo de solicitação Spot atende?
    a: Uma solicitação Spot persistent, que é reenviada após uma interrupção.
  ec2-076:
    q: Qual é o tipo padrão de solicitação de Spot Instance e o que acontece após uma interrupção?
    a: One-time; ela não é reenviada após a interrupção da instância.
  ec2-092:
    q: Qual estratégia de alocação Spot equilibra preço baixo com baixa chance de interrupção e é a recomendada pela AWS?
    a: price-capacity-optimized. Ela restringe aos pools com mais capacidade e depois inicia a partir dos mais baratos entre eles.
  ec2-093:
    q: Um Spot Fleet executa uma carga de trabalho cujo custo de interrupção é alto e o preço importa menos. Qual estratégia de alocação atende?
    a: capacity-optimized, que inicia apenas nos pools com mais capacidade disponível. lowest-price tem o maior risco de interrupção.
  ec2-106:
    q: Qual sinal Spot pode avisar antes do aviso de interrupção de dois minutos?
    a: A recomendação de rebalanceamento de instância do EC2, enviada quando a instância está em risco elevado de interrupção; não há garantia de que ela chegue primeiro.
  ec2-116:
    q: Uma aplicação EC2 Spot precisa de tratamento automatizado de interrupções. Onde ela pode receber avisos e pode assumir que o aviso sempre chega?
    a: Amazon EventBridge ou metadados da instância. A entrega é em regime de melhor esforço, então a aplicação deve tolerar uma interrupção sem aviso.
  ec2-192:
    q: Uma Amazon EC2 Spot Instance é interrompida mesmo com a carga de trabalho saudável. Quais eventos de infraestrutura podem fazer o EC2 recuperá-la?
    a: Reutilização de capacidade, manutenção de host ou descomissionamento de hardware podem causar a recuperação.
  ec2-201:
    q: Uma Amazon EC2 Spot Instance atende aos pré-requisitos de AMI, memória e volume raiz criptografado para hibernação. Qual tipo de solicitação Spot também é necessário?
    a: Uma solicitação de Spot Instance persistent.
  ec2-214:
    q: Uma solicitação Amazon EC2 Spot precisa parar a instância quando interrompida. O operador pode usar uma solicitação one-time?
    a: Não. Parar (stop) exige uma solicitação persistent; uma solicitação one-time suporta apenas encerramento.
  ec2-220:
    q: Uma solicitação Amazon EC2 Spot one-time não especifica um comportamento de interrupção. O que acontece por padrão quando a instância é interrompida?
    a: A instância é encerrada.
  ec2-223:
    q: Uma aplicação Amazon EC2 Spot conta com sempre receber uma recomendação de rebalanceamento antes do aviso de interrupção. Essa premissa é segura?
    a: Não. A entrega é em regime de melhor esforço, e os sinais podem chegar juntos.
  ec2-227:
    q: Uma Amazon EC2 Spot Instance tem um preço máximo personalizado abaixo do novo preço Spot. O que pode causar interrupção mesmo quando há capacidade disponível?
    a: O preço Spot excedeu o máximo configurado.
  ec2-262:
    q: Um novo projeto precisa de uma única solicitação que inicie EC2 On-Demand e Spot Instances de vários tipos. Ele deve usar Spot Fleet?
    a: |-
      Não. Spot Fleet é uma API legada sem novos investimentos planejados.
      Use um Grupo do Auto Scaling quando o grupo precisar ser escalado e gerenciado para você, ou EC2 Fleet quando você mesmo gerenciar as instâncias.
  ec2-263:
    q: Parte de uma frota EC2 deve continuar em execução quando a capacidade Spot for recuperada. Como a solicitação da frota pode fornecer isso?
    a: |-
      Defina uma capacidade On-Demand na frota para a parte que deve permanecer e preencha o restante com Spot.
      Uma frota pode conter ambas as opções de compra.
  ec2-295:
    q: Uma equipe quer impedir que o EC2 recupere uma Spot Instance e tenta ativar a proteção contra encerramento (termination protection). Isso funciona?
    a: |-
      Não. A proteção contra encerramento não está disponível para Spot Instances.
      Planeje para interrupções ou execute a tarefa em uma On-Demand Instance.
---
Frotas e tipos de solicitação Spot controlam como o EC2 mantém capacidade barata em execução quando Spot Instances entram e saem.

### Como funciona

1. Defina uma capacidade de destino, um launch template e vários tipos de instância e AZs.
2. A frota inicia Spot Instances e, quando você define uma capacidade On-Demand, On-Demand Instances para atingir o destino.
3. Quando Spot Instances são interrompidas, a frota solicita substituições.
4. Trate sinais de interrupção do Amazon EventBridge ou dos metadados da instância. A entrega é em regime de melhor esforço; a hibernação começa imediatamente em vez de dar dois minutos para preparação.
5. Solicitações Spot individuais são one-time (padrão) ou persistent (reenviadas após interrupção).

O EC2 pode recuperar capacidade Spot para outra demanda, manutenção de host ou descomissionamento de hardware. Uma aplicação saudável não evita essas interrupções.

Para hibernar Spot Instances, use solicitações persistent e atenda aos pré-requisitos de hibernação da instância, incluindo uma AMI compatível e um volume raiz EBS criptografado com espaço para a memória.

Use uma solicitação persistent ao escolher parar (stop) como comportamento de interrupção. Solicitações one-time suportam apenas encerramento.

O encerramento é o comportamento padrão de interrupção Spot. Selecione outro comportamento compatível explicitamente quando a carga de trabalho exigir.

Recomendações de rebalanceamento são em regime de melhor esforço. Não dependa de receber uma com antecedência suficiente para se preparar antes do aviso de interrupção.

Um preço máximo personalizado introduz outra condição de interrupção: o EC2 interrompe a instância se o preço Spot exceder esse valor. Sem um máximo personalizado, o preço é limitado ao preço On-Demand.

### Dicas para a prova

- Se a questão mencionar ajustar a capacidade do Spot Fleet conforme a demanda muda, pense em políticas do Application Auto Scaling, pois elas alteram sua capacidade de destino.
- Se a questão mencionar manter uma capacidade de destino com Spot em vários tipos de instância, pense em EC2 Fleet ou Spot Fleet (ou em um Grupo do Auto Scaling com instâncias mistas).
- Se a questão oferecer Spot Fleet para um novo projeto, prefira EC2 Fleet ou um Grupo do Auto Scaling, pois Spot Fleet é uma API legada.
- Se a questão mencionar que uma linha de base deve sobreviver a interrupções Spot, pense em uma capacidade On-Demand na frota, pois o EC2 recupera apenas a parte Spot.
- Se a questão mencionar reiniciar após cada interrupção Spot para uma única solicitação, pense em uma solicitação Spot persistent.
- Se a questão mencionar que instâncias continuam em execução após cancelar uma solicitação, lembre-se de que cancelar não encerra.

### Para lembrar

- Avisos de interrupção são em regime de melhor esforço; um aviso de hibernação não tem antecedência de dois minutos.
- Diversifique tipos de instância e AZs para reduzir o impacto das interrupções.
- One-time é a solicitação Spot padrão; solicitações persistent são reenviadas.
- Spot Fleet é uma API legada; EC2 Fleet e Grupos do Auto Scaling são os substitutos recomendados.
- Cancelar a solicitação e encerrar a instância são duas etapas separadas.
- Não há proteção contra encerramento (termination protection) em Spot Instances.

> **Pegadinha:** Uma solicitação Spot persistent continua reiniciando instâncias. Para pará-la definitivamente, cancele a solicitação e depois encerre as instâncias.
