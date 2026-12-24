---
source: 5901cd545a83
title: Grupos de segurança e ACLs de rede
facts:
  sg-stateful: Grupos de segurança rastreiam conexões e permitem automaticamente o tráfego de resposta para requisições permitidas, independentemente das regras na direção oposta.
  sg-defaults: Um grupo de segurança personalizado recém-criado não tem regras de entrada e possui uma regra de saída que permite tudo.
  sg-reference: Uma referência a um grupo de segurança permite o protocolo e as portas especificados envolvendo endereços privados de interfaces no grupo referenciado, incluindo o mesmo grupo. Ela não herda as regras desse grupo nem permite todo o tráfego automaticamente.
  acl-stateless: ACLs de rede não rastreiam conexões. O tráfego entre sub-redes deve passar pelas regras de saída da origem e de entrada do destino; as respostas devem passar pelas ACLs de ambas as sub-redes na direção inversa.
  acl-unmatched: As regras de asterisco não removíveis da ACL negam o tráfego que não corresponde a nenhuma regra numerada.
  ephemeral-reply: As regras de retorno da ACL de rede devem permitir as portas efêmeras do cliente, cujo intervalo depende do sistema operacional. Para clientes públicos variados, o intervalo de 1024 a 65535 cobre as faixas possíveis; regras de negação mais restritas devem preceder essa permissão ampla.
  reply-log: Uma requisição aceita seguida por uma resposta rejeitada pode indicar que a ACL da sub-rede bloqueia a resposta, apesar da permissão stateful do grupo de segurança.
  cidr-sources: As regras de ACL de rede correspondem ao protocolo, às portas aplicáveis e a um CIDR de origem para tráfego de entrada ou a um CIDR de destino para tráfego de saída. Elas não aceitam IDs de grupo de segurança como intervalo de endereços.
  common-ports: Regras comuns de grupos de segurança abrem TCP 22 para SSH em instâncias Linux, 3389 para RDP em instâncias Windows, 80 para HTTP e 443 para HTTPS.
  acl-defaults: A ACL de rede padrão permite todo o tráfego de entrada e saída, enquanto uma nova ACL de rede personalizada nega tudo até que você adicione regras de permissão.
  alb-instance-sg-source: Usar o grupo de segurança de um Application Load Balancer como origem nas regras do grupo de segurança das instâncias EC2 de destino limita o acesso direto de entrada ao tráfego desse balanceador de carga.
  sg-auto-tracked: Conexões por meio de NAT gateways, Network Load Balancers, endpoints de interface do PrivateLink, endpoints do Network Firewall, egress-only internet gateways, Global Accelerator ou interfaces do Lambda Hyperplane são rastreadas automaticamente, independentemente das regras de grupos de segurança.
  sg-new-outbound: Uma nova conexão exige permissão das regras de saída combinadas dos grupos de segurança do remetente e das regras de entrada dos grupos de segurança do destinatário, inclusive quando ambos os recursos compartilham uma VPC.
  sg-group-by-requirements: A AWS recomenda usar cada grupo de segurança para recursos com funções e requisitos de acesso semelhantes, mantendo a quantidade de grupos no mínimo necessário.
  acl-default-association: Uma sub-rede que você não associa a uma ACL de rede usa a ACL de rede padrão da VPC. Associar outra ACL substitui a anterior.
  admin-port-source: Para administração, uma regra de entrada deve permitir SSH (22) ou RDP (3389) apenas de um endereço ou intervalo conhecido, como os endereços da sua rede.
  bastion-purpose: Um bastion host é um servidor que fornece um ponto único de acesso de uma rede externa para recursos em uma rede privada.
cards:
  vpc-002:
    q: Uma ACL de sub-rede da VPC permite HTTPS de entrada, mas um cliente não recebe resposta. Qual regra do caminho de retorno pode estar faltando?
    a: Uma regra de saída permitindo o intervalo de portas efêmeras do cliente. As ACLs são stateless, portanto permitir a requisição de entrada não permite automaticamente a resposta.
  vpc-008:
    q: Os VPC Flow Logs mostram uma requisição de entrada aceita seguida por uma resposta rejeitada. Qual controle a equipe deve inspecionar primeiro?
    a: A ACL de rede da sub-rede. Ela precisa de uma regra explícita de permissão no caminho de retorno, enquanto o grupo de segurança stateful permite automaticamente respostas a requisições permitidas.
  vpc-009:
    q: Um novo grupo de segurança personalizado da VPC não foi editado. Qual tráfego suas regras iniciais permitem?
    a: Nenhuma conexão de entrada e todo o tráfego de saída. Respostas a requisições de saída permitidas são liberadas pelo rastreamento de conexões.
  vpc-010:
    q: O grupo de segurança de um banco de dados referencia o grupo de segurança da aplicação. Ele herda as regras do grupo da aplicação?
    a: Não. A referência permite o tráfego correspondente envolvendo as interfaces de rede do grupo da aplicação; ela não copia as regras desse grupo.
  vpc-034:
    q: Como as regras de ACL de rede da Amazon VPC especificam a rede remota para o tráfego de entrada e saída?
    a: Uma regra de entrada usa um CIDR de origem; uma regra de saída usa um CIDR de destino. As regras também correspondem ao protocolo e às portas aplicáveis, e não podem usar IDs de grupo de segurança.
  vpc-046:
    q: Quais portas de entrada um grupo de segurança abre para SSH em uma instância Linux, RDP em uma instância Windows e HTTPS?
    a: TCP 22 para SSH, 3389 para RDP e 443 para HTTPS (80 para HTTP simples).
  vpc-051:
    q: Uma nova ACL de rede personalizada é associada a uma sub-rede e todo o tráfego para. Por quê?
    a: Uma ACL de rede personalizada nega todo o tráfego de entrada e saída até que regras de permissão sejam adicionadas; apenas a ACL padrão permite tudo.
  vpc-069:
    q: O que acontece quando o tráfego não corresponde a nenhuma regra numerada em uma ACL de rede da Amazon VPC?
    a: A regra de asterisco não removível nega o tráfego.
  vpc-100:
    q: Membros de um cluster Amazon EC2 compartilham um único grupo de segurança da VPC. Como o grupo pode permitir a porta necessária entre membros?
    a: Adicione uma regra de entrada para esse protocolo e porta tendo o próprio grupo de segurança como origem. Compartilhar um grupo por si só não libera todo o tráfego.
  vpc-101:
    q: Instâncias Amazon EC2 em duas sub-redes da VPC trocam requisições e respostas. Quais direções da ACL de rede devem permitir o tráfego?
    a: Saída da origem e entrada do destino para a requisição; saída do destino e entrada da origem para a resposta.
  vpc-130:
    q: Como instâncias EC2 atrás de um Application Load Balancer devem bloquear o acesso direto da internet ou da VPC enquanto permitem o tráfego do ALB?
    a: Referencie o grupo de segurança do ALB como origem na regra de entrada do grupo de segurança da instância.
  vpc-150:
    q: Uma aplicação pública na Amazon VPC atende clientes com diferentes sistemas operacionais. Como sua ACL de rede deve permitir o tráfego de resposta para as portas efêmeras dos clientes?
    a: Escolha regras de porta de retorno para os sistemas operacionais dos clientes. O intervalo de 1024 a 65535 cobre clientes variados; posicione quaisquer regras de negação mais restritas antes da permissão ampla.
  vpc-181:
    q: Quais regras de grupo de segurança da Amazon VPC devem permitir que uma aplicação inicie uma conexão com o banco de dados?
    a: As regras de saída combinadas dos grupos de segurança da aplicação devem permitir a conexão com o banco de dados.
  vpc-192:
    q: Como um desenvolvedor deve organizar os grupos de segurança da Amazon VPC quando componentes da aplicação precisam de acessos de rede diferentes?
    a: Agrupe os recursos por função e requisitos de acesso semelhantes, usando apenas a quantidade necessária de grupos de segurança.
  vpc-193:
    q: Uma aplicação e um banco de dados compartilham uma Amazon VPC. Isso por si só permite que a aplicação abra uma nova conexão com o banco de dados?
    a: Não. Os grupos de segurança da aplicação devem permitir a conexão de saída, e os grupos de segurança do banco de dados devem permitir o tráfego de entrada.
  vpc-274:
    q: Uma nova sub-rede da VPC foi criada sem escolher uma ACL de rede. Qual ACL filtra seu tráfego?
    a: |-
      A ACL de rede padrão da VPC, que permite todo o tráfego até que alguém altere suas regras.
      Uma sub-rede sempre tem exatamente uma ACL.
  vpc-280:
    q: Onde fica um bastion host em uma VPC e qual tráfego os grupos de segurança permitem?
    a: |-
      Em uma sub-rede pública, com SSH ou RDP permitido apenas a partir dos endereços da organização.
      As instâncias privadas permitem essa porta apenas a partir do grupo de segurança do bastion.
---
Grupos de segurança e ACLs de rede aprofundam os conceitos básicos de segurança da VPC com detalhes sobre avaliação de regras e caminho de retorno.

### Como funciona

1. As regras de asterisco não removíveis de uma ACL personalizada negam o tráfego que não corresponde a nenhuma regra numerada.
2. Grupos de segurança rastreiam conexões e permitem automaticamente o tráfego de resposta. Conexões por meio de NAT gateways, Network Load Balancers, endpoints de interface do PrivateLink, endpoints do Network Firewall, egress-only internet gateways, Global Accelerator e interfaces do Lambda Hyperplane são rastreadas automaticamente, independentemente das regras de grupos de segurança.
3. Permita novas conexões nas regras de saída dos grupos de segurança do remetente e nas regras de entrada dos grupos de segurança do destinatário, mesmo dentro de uma única VPC. Agrupe recursos com funções e requisitos de acesso semelhantes, usando a quantidade mínima necessária de grupos.
4. Permita as portas efêmeras do cliente nas regras de caminho de retorno da ACL. O cliente seleciona essas portas temporárias quando abre uma conexão.

As regras de ACL correspondem ao protocolo, às portas aplicáveis e a um CIDR de origem na entrada ou a um CIDR de destino na saída. Elas não aceitam IDs de grupo de segurança.

Uma referência de grupo permite o tráfego correspondente envolvendo interfaces no grupo referenciado, incluindo o próprio grupo. Ela não copia as regras desse grupo. Por exemplo, um banco de dados pode permitir sua camada de aplicação referenciando o grupo da aplicação.

Para sistemas operacionais de clientes variados, o intervalo de portas de retorno da ACL pode cobrir de 1024 a 65535. Coloque quaisquer regras de negação mais restritas antes da permissão ampla.

### Dicas para a prova

- Se a questão mencionar que uma aplicação inicia uma conexão com um banco de dados, pense em permitir o tráfego de saída dela, pois grupos de segurança controlam novas conexões de saída.
- Se a questão mencionar que o acesso de entrada funciona, mas as respostas falham, pense no caminho de retorno da ACL, pois as respostas precisam de sua própria regra de permissão e das portas corretas do cliente.
- Se a questão mencionar permitir que apenas o tráfego do ALB chegue às instâncias EC2, pense em referenciar o grupo de segurança do ALB como origem no grupo de segurança da instância.

### Para lembrar

- Entre sub-redes, permita o tráfego na saída da origem e na entrada do destino, e depois em ambas as direções inversas para as respostas.
- As regras de asterisco não removíveis da ACL negam o tráfego sem correspondência.
- Um novo grupo de segurança personalizado começa sem regras de entrada e com uma regra de saída que permite tudo.
- Grupos de segurança pertencem a interfaces de rede, não a sub-redes.
- Nenhuma associação explícita significa usar a ACL de rede padrão.

> **Pegadinha:** Uma regra de permissão de entrada em uma ACL stateless não permite a resposta automaticamente. Escolha as portas do caminho de retorno para o cliente real, cujo intervalo efêmero pode variar.
