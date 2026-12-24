---
source: 0165157cc8cb
title: Fundamentos do Elastic Load Balancing
facts:
  distributes: O Elastic Load Balancing distribui o tráfego de entrada entre destinos como instâncias EC2, contêineres e endereços IP em uma ou mais Zonas de Disponibilidade, enviando tráfego apenas para destinos íntegros.
  alb: Os Application Load Balancers roteiam solicitações HTTP e HTTPS usando o conteúdo da solicitação.
  nlb: Os Network Load Balancers oferecem suporte a listeners TCP, TLS, UDP, TCP_UDP, QUIC e TCP_QUIC.
  static-ip: Um Network Load Balancer tem um endereço IP estático por Zona de Disponibilidade habilitada; um endereço Elastic IP pode ser associado opcionalmente na criação.
  gwlb: Os Gateway Load Balancers distribuem tráfego IP para appliances virtuais e trocam tráfego com eles usando GENEVE na porta 6081.
  healthy-targets: O Elastic Load Balancing escala a capacidade do balanceador de carga conforme o tráfego de entrada muda, distribui o tráfego entre destinos em uma ou mais Zonas de Disponibilidade e monitora a integridade dos destinos para selecionar os íntegros.
  alb-websockets: "Os Application Load Balancers oferecem suporte nativo a WebSockets: uma conexão HTTP/1.1 pode ser atualizada para uma conexão persistente ws ou wss."
  alb-lambda: Um ALB pode encaminhar uma solicitação para um grupo de destino cujo destino é uma função Lambda, invocando a função com o conteúdo da solicitação.
  alb-host-path: As regras de listener do Application Load Balancer podem corresponder ao nome de host e ao caminho de URL da solicitação.
  alb-availability-zones: Um Application Load Balancer regional requer sub-redes em pelo menos duas Zonas de Disponibilidade.
  alb-health-checks: Um Application Load Balancer verifica periodicamente seus destinos registrados para determinar a integridade deles.
  alb-routing-algorithms: Os grupos de destino do Application Load Balancer oferecem suporte aos algoritmos de roteamento round robin, menor número de solicitações pendentes (least outstanding requests) e aleatório ponderado (weighted random).
cards:
  elastic-load-balancing-070:
    q: Uma aplicação web é executada em instâncias EC2 em duas Zonas de Disponibilidade. Qual serviço distribui as solicitações entre elas e ignora instâncias não íntegras?
    a: Elastic Load Balancing.
  elastic-load-balancing-002:
    q: Quando uma aplicação deve usar um ALB, NLB ou GWLB?
    a: ALB para roteamento de solicitações HTTP; NLB para protocolos de transporte e endereços zonais estáticos; GWLB para appliances virtuais de inspeção usando GENEVE na porta 6081.
  elastic-load-balancing-058:
    q: Como um Application Load Balancer determina a integridade dos seus destinos registrados?
    a: Ele verifica periodicamente os destinos registrados.
  elastic-load-balancing-066:
    q: Qual balanceador de carga oferece suporte a roteamento baseado em caminho e em host, WebSockets e funções Lambda como destinos?
    a: O Application Load Balancer. Ele roteia pelo conteúdo HTTP, atualiza conexões para WebSockets e pode invocar uma função Lambda a partir de um grupo de destino.
  elastic-load-balancing-077:
    q: Quando o tráfego de entrada da aplicação cresce, como o Elastic Load Balancing ajusta a capacidade do próprio balanceador de carga?
    a: O Elastic Load Balancing escala a capacidade do balanceador de carga automaticamente conforme o tráfego muda.
  elastic-load-balancing-080:
    q: Uma aplicação web precisa rotear solicitações para diferentes destinos por nome de host ou caminho de URL. Qual recurso do Elastic Load Balancing atende a isso?
    a: As regras de listener do Application Load Balancer podem corresponder a nomes de host e caminhos de URL.
  elastic-load-balancing-081:
    q: Quantas Zonas de Disponibilidade um Application Load Balancer regional deve usar?
    a: Pelo menos duas Zonas de Disponibilidade.
  elastic-load-balancing-082:
    q: Além de instâncias Amazon EC2, entre quais tipos de destinos o Elastic Load Balancing pode distribuir o tráfego de entrada?
    a: Destinos como contêineres e endereços IP, em uma ou mais Zonas de Disponibilidade.
---
O Elastic Load Balancing coloca um único ponto de entrada na frente de vários destinos e distribui o tráfego entre os que estão íntegros.

### Como funciona

1. Os clientes se conectam ao balanceador de carga.
2. Ele verifica a integridade dos destinos registrados.
3. Ele envia cada solicitação para um destino íntegro em uma das Zonas de Disponibilidade habilitadas.

### Dicas para a prova

- Se a questão mencionar que um Application Load Balancer precisa testar a disponibilidade dos destinos, pense em verificações de integridade, porque o balanceador de carga verifica os destinos registrados periodicamente.
- Se a questão mencionar rotear solicitações web por nome de host ou caminho de URL, pense em regras de listener do Application Load Balancer, porque suas condições podem corresponder a qualquer um desses valores.
- Se a questão mencionar distribuir tráfego entre instâncias ou Zonas de Disponibilidade, pense em Elastic Load Balancing.

### Para lembrar

- Um Application Load Balancer regional requer sub-redes em pelo menos duas Zonas de Disponibilidade.
- Roteia apenas para destinos íntegros.

> **Pegadinha:** Um balanceador de carga distribui o tráfego; o Auto Scaling altera quantas instâncias existem. Eles são frequentemente usados juntos.
