---
source: 7d37afcd1324
title: Tipos de balanceador de carga
facts:
  entry: Um balanceador de carga recebe requisições de clientes por meio de listeners e usa regras de listener para roteá-las a destinos registrados em grupos de destino.
  alb: Application Load Balancers roteiam requisições HTTP e HTTPS usando o conteúdo da requisição.
  nlb: Network Load Balancers oferecem suporte a listeners TCP, TLS, UDP, TCP_UDP, QUIC e TCP_QUIC.
  gwlb: Gateway Load Balancers distribuem tráfego IP para appliances virtuais e trocam tráfego com eles usando GENEVE na porta 6081.
  scheme-public: Um balanceador de carga voltado para a internet aceita tráfego da internet por meio de seus endereços públicos.
  scheme-private: Um balanceador de carga interno resolve para endereços privados e atende clientes com acesso à VPC. Em uma arquitetura multicamadas, um balanceador de carga voltado para a internet pode atender à camada web enquanto um balanceador de carga interno atende à camada de aplicação.
  target-private: Tanto balanceadores de carga internos quanto voltados para a internet alcançam destinos usando endereços privados, portanto os destinos não precisam de endereços públicos.
  subnet-zones: Um Application Load Balancer implantado em Zonas de Disponibilidade exige sub-redes em pelo menos duas Zonas de Disponibilidade diferentes.
  subnet-headroom: Cada sub-rede de Zona de Disponibilidade para um Application Load Balancer precisa de um bloco de endereços /27 ou maior e pelo menos oito endereços IP livres para escalabilidade.
  priority: As regras de listener do ALB são executadas da menor prioridade numérica para a maior, seguidas pela regra padrão caso nenhuma outra regra corresponda.
  conditions: As condições de listener do ALB correspondem explicitamente a host-header, path-pattern, http-header, http-request-method, source-ip ou query-string; condições de host podem rotear subdomínios diferentes para grupos de destino diferentes.
  actions: "Uma regra do ALB termina com exatamente uma ação de roteamento: forward, redirect ou fixed-response."
  redirect: Uma ação redirect do ALB envia o cliente para uma URL diferente e pode alterar HTTP para HTTPS.
  fixed: Uma ação fixed-response do ALB retorna uma resposta HTTP configurada sem encaminhar a requisição para um destino.
  weights: Uma ação forward do ALB pode distribuir requisições entre grupos de destino usando pesos relativos de 0 a 999.
  nlb-weights: Um listener do Network Load Balancer também pode encaminhar para vários grupos de destino por peso relativo, por exemplo, para migrar tráfego gradualmente.
  weighted-failure: Grupos de destino ponderados do ALB não fazem failover automático para outro grupo quando um grupo está vazio ou tem apenas destinos não íntegros.
  tls-offload: Um listener TLS do NLB encerra o TLS do cliente e exige um certificado de servidor.
  tls-pass: Um listener TCP do NLB na porta 443 pode repassar tráfego TLS criptografado diretamente aos destinos para descriptografia.
  dualstack: O ALB oferece suporte a IPv4, dualstack e dualstack sem IPv4 público. O dualstack padrão aceita clientes IPv4 e IPv6; o dualstack sem IPv4 público fornece conectividade IPv6 pública e IPv4/IPv6 privada e exige um esquema voltado para a internet. Os tipos de endereço dos destinos são configurados separadamente.
  vpc: Uma VPC é uma rede virtual logicamente isolada para recursos da AWS.
  subnet: Uma sub-rede é um intervalo de endereços dentro de uma VPC e reside em uma única Zona de Disponibilidade.
  security-path: As regras do grupo de segurança do ALB devem permitir o tráfego do listener e de verificação de integridade nos dois sentidos.
  fargate: O guia de serviços do ECS lista ALB, NLB e GWLB como tipos de balanceador de carga compatíveis com serviços do Fargate.
  security-group: Um grupo de segurança atua como um firewall que controla o tráfego permitido de entrada e saída de um ALB.
  quic-date: O NLB adicionou suporte a listeners QUIC e TCP_QUIC em novembro de 2025.
  quic: QUIC é um protocolo de transporte transportado sobre UDP; listeners QUIC do NLB repassam esse tráfego aos destinos.
  lambda-limits: Um destino Lambda do ALB e seu grupo de destino devem estar na mesma conta e Região; corpos de requisição e JSON de resposta do Lambda são limitados a 1 MB cada.
  target-tls: O ALB não valida certificados em destinos HTTPS, portanto certificados autoassinados ou expirados podem ser usados nas conexões com os destinos.
  transforms-date: O ALB adicionou transformações de cabeçalho de host e de URL em outubro de 2025.
  transforms: As transformações de regra do ALB reescrevem o cabeçalho de host ou a URL antes do encaminhamento sem alterar a decisão de roteamento; a regra padrão não pode ter transformação.
  nlb-security-group-creation: Um NLB criado sem grupos de segurança não pode recebê-los depois; as verificações de integridade do NLB estão sujeitas às regras de saída do grupo de segurança.
  nlb-zonal-routing: O balanceamento de carga entre zonas do NLB vem desativado por padrão; sem um destino íntegro em uma zona, o endereço dela pode ser removido do DNS.
  nlb-fail-open: Se todos os destinos falharem nas verificações de integridade em todas as zonas habilitadas, um NLB entra em fail open e roteia para os destinos independentemente da integridade.
  lambda-one-function: Um grupo de destino do ALB do tipo lambda contém uma função Lambda; para substituir a função, a AWS recomenda um novo grupo de destino e uma regra de listener atualizada.
  host-wildcard: Em uma condição de host do ALB, *.example.com corresponde a test.example.com, mas não a example.com; a correspondência de host não diferencia maiúsculas de minúsculas, enquanto padrões de caminho diferenciam.
  grpc: Um grupo de destino do ALB pode usar a versão de protocolo HTTP/1.1 (padrão), HTTP/2 ou gRPC; o gRPC exige destinos compatíveis.
  alb-subnets: Um Application Load Balancer precisa de sub-redes em pelo menos duas Zonas de Disponibilidade, cada uma com pelo menos um CIDR /27 e oito endereços IP livres para que o balanceador de carga possa escalar.
  nlb-one-az: Um Network Load Balancer pode usar uma única Zona de Disponibilidade; cada zona habilitada precisa de uma sub-rede selecionada e de um destino íntegro para processar requisições.
  clb-previous-generation: Classic Load Balancers são a geração anterior do Elastic Load Balancing; a AWS recomenda migrar para um balanceador de carga da geração atual.
  enabled-zone-node: Habilitar uma Zona de Disponibilidade faz com que o Elastic Load Balancing crie um nó do balanceador de carga nessa zona.
  alb-https-targets: "O protocolo de um grupo de destino do Application Load Balancer define a conexão com os destinos: HTTP a mantém sem criptografia, enquanto HTTPS abre uma conexão TLS separada para cada destino."
  nlb-high-throughput: Um Network Load Balancer opera na Camada 4 de transporte e pode lidar com milhões de requisições por segundo.
  nlb-low-latency: Um Network Load Balancer pode atender a altos volumes de requisições com baixa latência.
  alb-fail-open: Um grupo de destino do ALB com apenas destinos registrados não íntegros entra em fail open e roteia para esses destinos.
  path-routing: Uma condição path-pattern roteia pelo caminho da URL, permitindo que um único ALB envie /orders/* e /products/* para grupos de destino diferentes.
  nlb-target-tls: Um listener TLS do Network Load Balancer pode encaminhar para um grupo de destino TLS, criando uma conexão TLS separada usando certificados instalados nos destinos.
  nlb-client-ip-defaults: O Network Load Balancer preserva endereços IP do cliente por padrão para grupos de destino de instância, mas desativa a preservação por padrão para grupos de destino de IP TCP e TLS; com a preservação desativada, os destinos veem o endereço privado do NLB.
  target-multiple-groups: Um destino do ALB pode ser registrado em mais de um grupo de destino.
  default-rule-conditions: A regra padrão de um listener do ALB possui uma ação e não pode ter condições.
  mutual-tls-passthrough: O passthrough de TLS mútuo do ALB envia a cadeia de certificados do cliente em um cabeçalho HTTP para que o destino a valide.
  alb-ip-target-public: Grupos de destino de IP do Application Load Balancer não podem registrar endereços IP roteáveis publicamente.
  alb-instance-target-ip: Um destino de instância do Application Load Balancer recebe tráfego no IP privado primário de sua interface de rede primária.
  alb-ip-target-interface: Um destino de IP do Application Load Balancer pode usar um IP privado em uma interface de rede de instância.
  alb-query-config: Uma condição query-string do ALB usa valores de QueryStringConfig com um valor e uma chave opcional.
  alb-redirect-config: Uma ação redirect do ALB usa RedirectConfig para configurar o redirecionamento.
  elb-dns-updates: Resolver um nome DNS do Elastic Load Balancing retorna um ou mais endereços de nós do balanceador de carga; o cliente escolhe qual endereço contatar. O Elastic Load Balancing atualiza o DNS conforme escala, com um TTL de 60 segundos.
  client-address-families: Application, Network e Gateway Load Balancers oferecem suporte a endereçamento de cliente somente IPv4 e dualstack. Classic Load Balancers oferecem suporte apenas a IPv4; dualstack sem IPv4 público está disponível somente para um Application Load Balancer voltado para a internet.
  classic-listener-protocols: Os listeners do Classic Load Balancer oferecem suporte a HTTP, HTTPS, TCP e SSL. Listeners HTTP/HTTPS analisam os cabeçalhos da requisição, enquanto listeners TCP encaminham o tráfego sem modificar os cabeçalhos.
cards:
  elastic-load-balancing-105:
    q: Como uma regra de listener padrão do Application Load Balancer lida com condições?
    a: A regra padrão tem uma ação, mas não pode ter condições. Ela é executada quando outras regras não correspondem.
  elastic-load-balancing-106:
    q: Um Application Load Balancer recebe requisições HTTPS, mas as conexões do balanceador de carga para seus destinos não são criptografadas. Qual configuração o operador deve alterar?
    a: Defina o protocolo do grupo de destino como HTTPS. O ALB então abre uma conexão TLS separada para cada destino; grupos de destino HTTP deixam essa conexão sem criptografia.
  elastic-load-balancing-009:
    q: Um ALB deve rotear requisições por método HTTP e query string. Qual recurso lida com isso?
    a: Condições de regra de listener. O ALB pode corresponder http-request-method e query-string junto com condições de host, caminho, cabeçalho e IP de origem.
  elastic-load-balancing-010:
    q: Duas regras de listener do ALB correspondem a uma requisição. Qual regra é executada e quando a regra padrão é usada?
    a: A regra correspondente com o menor número de prioridade é executada. A regra padrão é executada por último se nenhuma outra regra corresponder.
  elastic-load-balancing-011:
    q: Uma equipe quer mover uma pequena parcela das requisições do ALB para uma nova versão sem alterações de DNS. O que ela deve configurar?
    a: Uma ação forward com grupos de destino ponderados. Os pesos relativos controlam a parcela enviada para cada grupo.
  elastic-load-balancing-012:
    q: Um ALB encaminha para grupos de destino ponderados e um grupo se torna não íntegro. O ALB envia a parcela desse grupo para o grupo íntegro?
    a: Não. O encaminhamento ponderado não faz failover automático entre grupos de destino.
  elastic-load-balancing-013:
    q: Um NLB deve deixar a descriptografia TLS para a aplicação. Qual listener ele deve usar?
    a: Um listener TCP na porta 443. Um listener TLS encerra o TLS do cliente no NLB.
  elastic-load-balancing-014:
    q: Um ALB deve redirecionar clientes HTTP para HTTPS e retornar uma mensagem de manutenção para outra rota. Quais ações são adequadas?
    a: Use redirect para HTTP para HTTPS e fixed-response para a resposta de manutenção.
  elastic-load-balancing-015:
    q: Um ALB em Zonas de Disponibilidade não consegue escalar porque os endereços da sub-rede se esgotaram. Qual folga de endereços na sub-rede a AWS exige?
    a: Um bloco de endereços /27 ou maior e pelo menos oito endereços IP livres por sub-rede do ALB, em pelo menos duas Zonas de Disponibilidade diferentes.
  elastic-load-balancing-016:
    q: Destinos EC2 atrás de um Application Load Balancer voltado para a internet precisam ter endereços IP públicos?
    a: Não. Tanto balanceadores de carga voltados para a internet quanto internos alcançam os destinos por meio de endereços privados.
  elastic-load-balancing-017:
    q: Um ALB deve aceitar clientes IPv6 enquanto mantém destinos IPv4. Quais configurações de endereço são adequadas?
    a: Use um ALB dualstack com um grupo de destino IPv4. Os tipos de endereço de cliente e de destino são configurados de forma independente.
  elastic-load-balancing-018:
    q: Uma camada de aplicação atrás de um ALB deve aceitar tráfego apenas de clientes com acesso à VPC. Qual esquema de balanceador de carga é adequado?
    a: Internal (interno). Seu nome DNS resolve para endereços privados do balanceador de carga.
  elastic-load-balancing-033:
    q: Um listener do ALB funciona, mas as verificações de integridade falham após uma alteração de porta. Quais regras de rede a equipe deve inspecionar?
    a: As regras do grupo de segurança para as portas do listener e de verificação de integridade. O ALB exige que o tráfego seja permitido em ambas as direções.
  elastic-load-balancing-034:
    q: Quais tipos de balanceador de carga o guia de serviço do ECS lista para serviços no Fargate?
    a: Application, Network e Gateway Load Balancers. Escolha de acordo com o protocolo da aplicação ou o requisito de inspeção de appliance.
  elastic-load-balancing-042:
    q: Um Application Load Balancer pode encaminhar um corpo de requisição de 2 MB para um destino Lambda em outra conta?
    a: Não. A função Lambda e o grupo de destino devem estar na mesma conta e Região, e o limite do corpo da requisição é de 1 MB.
  elastic-load-balancing-043:
    q: Um Application Load Balancer valida o certificado de um destino HTTPS?
    a: Não. O ALB aceita certificados de destino mesmo quando autoassinados ou expirados.
  elastic-load-balancing-044:
    q: Um Application Load Balancer deve alterar o caminho de uma requisição para um backend sem alterar a URL do cliente nem a decisão de roteamento. Qual recurso é adequado?
    a: Use uma transformação de reescrita de URL (URL rewrite transform) em uma regra de listener não padrão. O ALB adicionou transformações em outubro de 2025.
  elastic-load-balancing-047:
    q: Uma equipe criou um NLB sem grupos de segurança e posteriormente precisa filtrar seu tráfego com um. Ela pode adicionar um grupo de segurança?
    a: Não. Um NLB criado sem grupos de segurança não pode recebê-los posteriormente.
  elastic-load-balancing-049:
    q: Um NLB está com o roteamento entre zonas desabilitado e uma zona perde todos os destinos íntegros. O que acontece com o endereço DNS dessa zona?
    a: Ele pode ser removido do DNS. O balanceamento de carga entre zonas vem desativado por padrão.
  elastic-load-balancing-050:
    q: Todos os destinos registrados em um grupo de destino do ALB estão não íntegros. O ALB para de enviar requisições para eles?
    a: Não. Ele opera em fail open e roteia para os destinos registrados não íntegros.
  elastic-load-balancing-051:
    q: Todos os destinos do NLB falham nas verificações de integridade nas zonas habilitadas. O que o NLB faz?
    a: Ele opera em fail open e roteia para os destinos independentemente da integridade.
  elastic-load-balancing-054:
    q: Um destino do NLB torna-se não íntegro após a alteração das regras de saída do grupo de segurança do NLB. O que a equipe deve verificar?
    a: Permita o tráfego de verificação de integridade nas regras de saída do grupo de segurança do NLB.
  elastic-load-balancing-056:
    q: Um ALB atende cinco caminhos de API a partir de instâncias EC2 e deve enviar uma pequena parcela de cada caminho para sua própria função Lambda. Quantos grupos de destino Lambda são necessários e onde os pesos são definidos?
    a: Cinco grupos de destino Lambda, um por função. Cada caminho recebe sua própria regra de listener cuja ação forward pondera esse grupo Lambda em relação ao grupo de destino de instâncias.
  elastic-load-balancing-063:
    q: "Quais nomes de host a condição de host do ALB *.example.com corresponde: example.com, test.example.com ou example.test.com?"
    a: Apenas test.example.com. O curinga precisa de um rótulo antes de example.com, portanto o domínio raiz não corresponde. A correspondência de host ignora maiúsculas e minúsculas.
  elastic-load-balancing-067:
    q: Microsserviços se comunicam entre si usando gRPC atrás de um balanceador de carga. Qual balanceador de carga e qual configuração são adequados?
    a: Um Application Load Balancer com um grupo de destino cuja versão de protocolo seja gRPC.
  elastic-load-balancing-072:
    q: Quais requisitos de sub-rede um Application Load Balancer possui?
    a: Sub-redes em **pelo menos duas Zonas de Disponibilidade**, cada uma com um CIDR de pelo menos **/27** e **oito endereços IP livres** para escalabilidade. Um NLB pode usar uma única Zona de Disponibilidade.
  elastic-load-balancing-074:
    q: Como o Elastic Load Balancing fornece um ponto de entrada em cada Zona de Disponibilidade habilitada?
    a: Cada Zona de Disponibilidade habilitada recebe um nó do balanceador de carga.
  elastic-load-balancing-076:
    q: Um design com Elastic Load Balancing tem servidores web públicos e servidores de aplicação que devem aceitar apenas tráfego privado da camada web. Quais esquemas de balanceador de carga são adequados?
    a: Use um balanceador de carga voltado para a internet para a camada web e um balanceador de carga interno para a camada de aplicação.
  elastic-load-balancing-079:
    q: Requisitos de conformidade exigem criptografia entre um Application Load Balancer e seus destinos EC2, não apenas a partir dos clientes. Como fazer?
    a: Use um grupo de destino HTTPS, para que o ALB abra conexões TLS com os destinos.
  elastic-load-balancing-085:
    q: Qual tipo de Elastic Load Balancing lida com milhões de requisições por segundo na camada de transporte?
    a: Um Network Load Balancer, que lida com altos volumes de requisições com baixa latência.
  elastic-load-balancing-094:
    q: Um Application Load Balancer encerra o HTTPS do cliente, mas encaminha para um grupo de destino HTTP. A conexão com os destinos é criptografada?
    a: Não. Com um grupo de destino HTTP, a conexão do balanceador de carga para os destinos não é criptografada. Use um grupo de destino HTTPS quando o tráfego para os destinos precisar ser criptografado.
  elastic-load-balancing-095:
    q: Um Network Load Balancer deve encerrar o TLS do cliente e criptografar o tráfego até seus destinos. Quais protocolos de listener e grupo de destino devem ser configurados?
    a: Use um listener TLS e um grupo de destino TLS. Instale certificados nos destinos para a conexão TLS separada de backend.
  elastic-load-balancing-097:
    q: Um Network Load Balancer encaminha tráfego TCP para destinos registrados por endereço IP. Por que esses destinos veem o endereço do balanceador de carga em vez do endereço do cliente por padrão?
    a: A preservação do IP do cliente vem desabilitada por padrão para destinos IP TCP e TLS. Habilite a preservação quando suportada e necessária; grupos de destino de instâncias vêm habilitados por padrão.
  elastic-load-balancing-114:
    q: Um grupo de destino IP do Application Load Balancer pode registrar um endereço roteável publicamente?
    a: Não. Destinos IP devem usar endereços privados suportados.
  elastic-load-balancing-115:
    q: Como o registro de destino do Application Load Balancer seleciona um endereço de rede de instância?
    a: IDs de instância selecionam o IP privado primário na interface primária. Destinos IP podem selecionar um IP privado em uma interface da instância.
  elastic-load-balancing-116:
    q: Qual configuração de regra de listener do Application Load Balancer corresponde a uma query string em vez de redirecionar uma requisição?
    a: Use QueryStringConfig para uma condição de query-string. RedirectConfig configura uma ação de redirecionamento.
  elastic-load-balancing-122:
    q: Por que os clientes de um Classic Load Balancer devem atualizar sua resolução de DNS?
    a: Os endereços dos nós do balanceador de carga podem mudar conforme o Elastic Load Balancing escala e atualiza o DNS.
  elastic-load-balancing-124:
    q: Uma aplicação deve aceitar clientes IPv6 por meio do Elastic Load Balancing. Quais famílias de balanceador de carga oferecem endereçamento dualstack para clientes?
    a: Application, Network e Gateway Load Balancers. Classic Load Balancers oferecem apenas IPv4.
  elastic-load-balancing-126:
    q: Uma aplicação precisa de roteamento baseado em nome de host por meio do Elastic Load Balancing. Qual balanceador de carga suporta regras de listener para diferentes subdomínios?
    a: Um Application Load Balancer. Configure condições host-header que encaminhem para os grupos de destino apropriados.
  elastic-load-balancing-127:
    q: Como uma aplicação deve escolher entre um Application Load Balancer para roteamento HTTP e um Network Load Balancer para conexões de transporte de alto volume?
    a: Escolha o ALB para roteamento por conteúdo da requisição e o NLB para conexões na Camada 4 em altos volumes de requisições. Essas capacidades não estabelecem uma classificação universal de velocidade.
  elastic-load-balancing-129:
    q: Uma aplicação atrás de um Classic Load Balancer precisa que um cabeçalho HTTP seja analisado pelo balanceador de carga. Qual família de protocolos de listener suporta isso?
    a: HTTP ou HTTPS. Listeners TCP encaminham o tráfego sem modificar seus cabeçalhos; use um ALB quando o conteúdo HTTP precisar selecionar um grupo de destino.
diagrams:
  alb-weighted-request-flow:
    title: Regras do ALB selecionam um grupo de destino ponderado
    nodes:
      client:
        label: Cliente
      alb:
        label: Listener do ALB
      old:
        label: Destinos existentes
      new:
        label: Novos destinos
    steps:
      - Avaliar regras de listener em ordem de prioridade.
      - Uma ação forward seleciona um grupo de destino usando seu peso configurado.
---
Um listener do Elastic Load Balancing é o ponto de entrada que aceita conexões em um protocolo e uma porta configurados. Um grupo de destino é um conjunto de destinos, como instâncias EC2, para os quais as regras de listener podem enviar tráfego.

Resolva o nome DNS do balanceador de carga para alcançar os endereços de seus nós. O cliente escolhe um endereço; o DNS não garante contagens iguais de requisições por nó. O Elastic Load Balancing atualiza o registro conforme escala, com um TTL de 60 segundos.

### Como funciona

1. As condições de listener do ALB podem corresponder a cabeçalhos, métodos, endereços IP de origem e strings de consulta, além de nomes de host e caminhos.

2. Escolha o esquema. Balanceadores de carga voltados para a internet aceitam clientes da internet por meio de endereços públicos. Balanceadores de carga internos usam endereços privados e exigem acesso à Virtual Private Cloud (VPC), uma rede virtual isolada. Ambos alcançam os destinos por meio de endereços privados.
3. Para um ALB regional usando Zonas de Disponibilidade, selecione sub-redes, intervalos de endereços dentro de uma VPC, em pelo menos duas zonas diferentes. Reserve um bloco de endereços /27 ou maior e pelo menos oito endereços IP livres em cada sub-rede para que os nós possam escalar.
4. Registre os destinos e configure um listener. As regras do ALB são avaliadas em prioridade numérica crescente; a regra padrão é executada por último quando nenhuma outra regra corresponde.
5. Termine a regra correspondente do ALB com uma ação de roteamento.

   | Ação | Resultado |
   |---|---|
   | `forward` | Envia para um grupo de destino ou divide requisições entre grupos usando pesos relativos |
   | `redirect` | Orienta o cliente a usar outra URL, como HTTPS |
   | `fixed-response` | Retorna uma resposta HTTP configurada sem destino |

6. Permita o tráfego de listener e de verificação de integridade nas regras de grupo de segurança nos dois sentidos. Um grupo de segurança é um firewall que controla o tráfego de rede permitido.
7. O Elastic Load Balancing cria um nó em cada Zona de Disponibilidade habilitada.

   Escolha a criptografia e os endereços separadamente. O TLS, o protocolo que criptografa uma conexão, pode encerrar em um listener TLS do NLB ou passar direto por um listener TCP do NLB na porta 443. Um ALB dualstack aceita clientes IPv4 e IPv6, enquanto seu grupo de destino controla o tipo de endereço de destino. Para clientes da internet que precisam apenas de IPv6, o dualstack sem IPv4 público evita endereços IPv4 públicos; essa opção exige um ALB voltado para a internet.
8. Para destinos Lambda, a função e o grupo de destino devem estar na mesma conta e Região.
9. Escolha o protocolo do destino separadamente do listener. Um listener HTTPS do ALB com um grupo de destino HTTP envia tráfego sem criptografia aos destinos. Um grupo de destino HTTPS criptografa essa conexão, mas o ALB não valida o certificado do destino. Um listener TLS do NLB pode usar um grupo de destino TLS para criar uma conexão criptografada separada usando certificados instalados nos destinos.
10. Desde outubro de 2025, uma regra não padrão do ALB pode reescrever o cabeçalho de host ou a URL após a correspondência, sem alterar sua decisão de roteamento.

Para serviços do ECS no Fargate, o guia do ECS lista ALB, NLB e GWLB como tipos compatíveis. Escolha pelo protocolo ou pela necessidade de inspecionar o tráfego com appliances.

O NLB adicionou listeners QUIC e TCP_QUIC em novembro de 2025. QUIC é um protocolo de transporte transportado sobre UDP; um listener QUIC do NLB repassa esse tráfego aos destinos.

Um NLB criado sem grupos de segurança não pode adicioná-los depois. As verificações de integridade do NLB devem ser permitidas pelas regras de saída do grupo de segurança.

A preservação de IP do cliente no NLB determina o endereço de origem que os destinos veem. Destinos de instância vêm ativados por padrão; destinos de IP TCP e TLS vêm desativados por padrão e veem o endereço privado do NLB.

Um balanceador de carga voltado para a internet pode ficar à frente da camada web enquanto um balanceador de carga interno atende à camada de aplicação privada.

O suporte a IP voltado para o cliente é independente das Zonas de Disponibilidade habilitadas e do endereçamento de backend.

| Família de balanceador de carga | Tipos de endereço do cliente |
|---|---|
| Application | IPv4, dualstack ou dualstack sem IPv4 público voltado para a internet |
| Network | IPv4 ou dualstack |
| Gateway | IPv4 ou dualstack |
| Classic | IPv4 |

Listeners Classic oferecem suporte a HTTP, HTTPS, TCP e SSL. Listeners HTTP/HTTPS analisam cabeçalhos da requisição; use condições de listener do ALB quando o conteúdo da requisição precisar selecionar um grupo de destino.

### Dicas para a prova

- Se a questão mencionar que clientes continuam usando endereços antigos de nós do Classic Load Balancer, pense em resolução DNS e TTL, pois o Elastic Load Balancing atualiza o registro DNS conforme escala.
- Se a questão mencionar registrar o endereço de interface de uma instância em um Application Load Balancer, pense em destino de IP, pois IDs de instância usam o IP privado primário na interface primária.
- Se a questão mencionar corresponder a uma query string em uma regra do Application Load Balancer, pense em QueryStringConfig, pois RedirectConfig configura uma ação.
- Se a questão mencionar que um destino do ALB precisa validar o certificado do cliente, pense em passthrough de TLS mútuo, pois o ALB encaminha a cadeia em um cabeçalho.
- Se a questão mencionar reutilizar um destino do ALB em vários grupos, pense em registro de destino, pois um destino pode pertencer a mais de um grupo.
- Se a questão mencionar criptografar ambas as conexões por meio de um NLB enquanto encerra o TLS do cliente, pense em um listener TLS e um grupo de destino TLS, pois cada conexão precisa de sua própria configuração TLS.
- Se a questão mencionar que destinos de IP TCP veem o endereço do NLB, pense em preservação de IP do cliente, pois ela vem desativada por padrão para esse tipo de destino e protocolo.
- Se a questão mencionar milhões de requisições por segundo na camada de transporte, pense em Network Load Balancer, pois ele atende a essa escala com baixa latência.
- Se a questão mencionar rotear por método ou query string, pense em condições do ALB, pois elas inspecionam campos da requisição HTTP.
- Se a questão mencionar expor gradualmente uma nova versão, pense em ações forward ponderadas, pois os pesos dos grupos dividem as requisições correspondentes.
- Se a questão mencionar que a aplicação deve descriptografar o TLS, pense em um listener TCP do NLB na porta 443, pois ele repassa o tráfego criptografado.
- Se a questão mencionar manter instâncias de backend privadas, pense em qualquer esquema de balanceador de carga com destinos privados, pois o acesso da internet termina no balanceador de carga voltado para a internet.
- Se a questão mencionar que o backend precisa de um caminho diferente, mas os clientes devem manter sua URL, pense em uma transformação de reescrita de URL, não em um redirecionamento.
- Se uma zona perder destinos íntegros no NLB, verifique o roteamento entre zonas e o DNS: o roteamento entre zonas vem desativado por padrão e o endereço da zona pode ser removido.
- Se a questão mencionar rotear parte de vários caminhos do ALB para diferentes funções Lambda, pense em um grupo de destino Lambda por função e uma regra ponderada por caminho, pois um grupo de destino Lambda contém uma única função.

### Para lembrar

- Grupos de destino ponderados funcionam em Application Load Balancers e em Network Load Balancers.
- Sub-redes de Zona de Disponibilidade do ALB: pelo menos duas zonas, /27 ou maior, oito endereços livres por sub-rede.
- NLB: endereço estático por zona habilitada, com associação opcional de Elastic IP na criação.
- Pesos de grupos de destino do ALB: 0 a 999; são pesos relativos.
- A regra padrão de listener do ALB é executada por último.
- Dualstack descreve a escolha de endereço voltada para o cliente; o grupo de destino controla o endereçamento de backend.
- Os limites de corpo de requisição e JSON de resposta do Lambda no ALB são de 1 MB cada.
- Quando todos os destinos registrados estão não íntegros, o NLB pode entrar em fail open e enviar tráfego para destinos não íntegros.
- O protocolo de destino do ALB é independente da criptografia do listener: HTTP é sem criptografia; HTTPS criptografa o tráfego para o destino.
- A preservação de IP do cliente no NLB vem ativada por padrão para destinos de instância e desativada para destinos de IP TCP e TLS.

> **Pegadinha:** Um grupo de destino ponderado do ALB não íntegro não causa failover automático para o outro grupo ponderado. Planeje como os pesos dos grupos serão alterados.
