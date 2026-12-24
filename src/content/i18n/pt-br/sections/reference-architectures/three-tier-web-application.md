---
source: 48f8dd6ffafb
title: Aplicação web de três camadas altamente disponível
facts:
  alias-apex: Um registro alias do Route 53 pode apontar o ápice da zona, como example.com, para uma distribuição do CloudFront ou outro recurso compatível da AWS, o que um registro CNAME não consegue fazer.
  oac: O CloudFront pode enviar solicitações autenticadas a uma origem do S3 com origin access control (OAC), mantendo o bucket privado; a AWS recomenda o OAC em vez da antiga origin access identity.
  alb-two-azs: Um Application Load Balancer precisa de sub-redes em pelo menos duas Zonas de Disponibilidade.
  asg-multi-az: O EC2 Auto Scaling substitui instâncias consideradas não íntegras, e um grupo que abrange várias Zonas de Disponibilidade pode iniciar instâncias em outra zona quando uma ficar indisponível.
  shared-store: A AWS recomenda manter o estado de sessão em um armazenamento compartilhado como ElastiCache, DynamoDB ou RDS, para que qualquer instância atenda qualquer usuário e as instâncias escalem sem perder sessões.
  aurora-storage: Um volume de cluster do Aurora mantém cópias dos dados em três Zonas de Disponibilidade na Região.
  aurora-replicas: Um cluster do Aurora pode ter até 15 Aurora Replicas que compartilham o volume do cluster e atendem leituras; posicioná-las em outras Zonas de Disponibilidade mantém o cluster altamente disponível.
  nat-per-az: Um NAT gateway reside em uma Zona de Disponibilidade; para manter a resiliência, crie um em cada zona e roteie as sub-redes privadas de cada zona para o NAT gateway na mesma zona.
  sg-reference: Um grupo de segurança de banco de dados pode liberar seu protocolo e porta a partir de um grupo de segurança de aplicação, permitindo solicitações das instâncias associadas por endereços IP privados.
  waf: O AWS WAF filtra solicitações HTTP(S) usando regras para permitir ou bloquear tráfego para recursos como APIs REST do API Gateway e distribuições do CloudFront.
  shield-standard: A AWS oferece proteção automática contra ataques DDoS comuns, como reflexão UDP e SYN floods, sem custo adicional.
  edge-ddos: Atender tráfego pelo Amazon CloudFront e pelo Amazon Route 53, que operam em locais de borda, é uma boa prática da AWS para resiliência contra DDoS porque os ataques são absorvidos na borda.
  acm: O AWS Certificate Manager cria, armazena e renova certificados SSL/TLS públicos e privados que protegem sites e aplicações na AWS.
  acm-integrated: Os certificados do ACM são implantados em serviços integrados da AWS, como Elastic Load Balancing e CloudFront.
  rds-kms: O Amazon RDS criptografa instâncias de banco de dados em repouso com uma chave do AWS KMS, seja a chave gerenciada pela AWS para RDS (padrão) ou uma chave gerenciada pelo cliente escolhida ao criar a instância.
  rds-encrypt-existing: Para criptografar uma instância de banco de dados do RDS não criptografada ou alterar sua chave do KMS, crie uma nova instância por meio de uma implantação azul/verde, uma réplica de leitura ou uma restauração, especificando a chave desejada.
  target-tracking: O rastreamento de destino ajusta a capacidade do grupo em direção a um alvo de métrica e gerencia os alarmes do CloudWatch associados.
  independent-tier-capacity: Uma aplicação no EC2 pode usar um Grupo do Auto Scaling separado para cada camada, permitindo ajustar a capacidade de instâncias de uma camada separadamente das outras.
cards:
  reference-architectures-001:
    q: Uma aplicação web no EC2 deve sobreviver à perda de uma Zona de Disponibilidade sem ação manual. Qual combinação de configurações de balanceador de carga e computação atende a isso?
    a: |-
      Um **Application Load Balancer** com sub-redes em pelo menos duas AZs, na frente de um **grupo do Auto Scaling** que abrange as mesmas AZs.
      O grupo substitui instâncias não íntegras e inicia novas na zona sobrevivente.
  reference-architectures-002:
    q: Uma aplicação de três camadas no EC2 deve permitir que apenas a camada web acesse a camada de banco de dados, mesmo quando instâncias são adicionadas e removidas. Como o grupo de segurança do banco de dados deve ser configurado?
    a: |-
      Libere a porta do banco de dados usando o **grupo de segurança da camada de aplicação como origem**, e não intervalos de IP.
      Assim, a regra abrange todas as instâncias nesse grupo, qualquer que seja seu endereço.
  reference-architectures-003:
    q: Instâncias EC2 privadas em duas Zonas de Disponibilidade compartilham um único NAT gateway na AZ A. O que acontece com o acesso à internet da AZ B se a AZ A falhar e qual é a solução?
    a: A AZ B perde o acesso de saída à internet. Crie **um NAT gateway por AZ** e roteie as sub-redes privadas de cada zona para o NAT gateway na mesma zona.
  reference-architectures-004:
    q: Uma empresa distribui imagens estáticas de um bucket do S3 pelo CloudFront e quer fechar o bucket para acesso público direto. O que ela deve configurar?
    a: "**Origin Access Control (OAC)** na distribuição e uma política de bucket que permita apenas essa distribuição. O Block Public Access pode permanecer ativado."
  reference-architectures-005:
    q: Uma aplicação web de três camadas usa o Aurora e precisa de um banco de dados que continue atendendo após a falha de uma Zona de Disponibilidade, com capacidade de leitura na outra zona. Qual arquitetura atende a isso?
    a: Um cluster do Aurora com uma **Aurora Replica em outra AZ**. A réplica atende às leituras e é o destino de failover, e o volume do cluster já mantém cópias em três AZs.
  reference-architectures-006:
    q: Qual tipo de registro do Route 53 pode apontar o ápice de uma zona para uma distribuição do CloudFront?
    a: Um registro alias. Um registro CNAME não pode ser usado no ápice da zona.
  reference-architectures-007:
    q: Usuários de uma camada web com Auto Scaling são desconectados sempre que uma instância é encerrada. Qual mudança se encaixa em uma arquitetura de três camadas altamente disponível?
    a: Mova o estado de sessão para um armazenamento compartilhado, como o **ElastiCache** (ou DynamoDB), para que qualquer instância possa atender qualquer usuário.
  reference-architectures-068:
    q: Qual serviço da AWS filtra tentativas de injeção de SQL e taxas excessivas de requisições em uma distribuição do CloudFront?
    a: Uma **web ACL do AWS WAF** na distribuição do CloudFront, com regras para injeção de SQL e taxas de requisições.
  reference-architectures-069:
    q: Uma empresa quer proteção básica contra DDoS para uma aplicação web pública sem pagar por um serviço extra. O que ela recebe e qual camada frontal ajuda?
    a: O **Shield Standard** protege todos os clientes automaticamente sem custo adicional. Atender pelo **CloudFront e Route 53** absorve ataques em locais de borda.
  reference-architectures-070:
    q: Uma aplicação web precisa de certificados HTTPS no CloudFront e no seu Application Load Balancer que sejam renovados sem trabalho manual. Qual serviço atende a isso?
    a: "**AWS Certificate Manager (ACM)**: ele emite e renova certificados e os implanta em serviços integrados, como CloudFront e Elastic Load Balancing."
  reference-architectures-071:
    q: Como uma equipe pode criptografar uma instância de banco de dados do Amazon RDS existente e não criptografada com uma chave gerenciada pelo cliente do AWS KMS?
    a: Crie uma nova instância criptografada com a chave escolhida usando uma restauração, uma réplica de leitura na mesma Região ou uma implantação blue/green.
  reference-architectures-072:
    q: Um grupo do Auto Scaling atrás de um ALB deve manter a CPU média próxima de 50% conforme o tráfego varia, sem alarmes criados manualmente. Qual política de escalabilidade atende a isso?
    a: Uma política de **target tracking** na CPU média com meta de 50. Ela ajusta a capacidade e gerencia seus próprios alarmes do CloudWatch.
  reference-architectures-335:
    q: Uma camada de aplicação no EC2 precisa de mais instâncias, enquanto sua camada de banco de dados tem capacidade suficiente. Como as camadas podem escalar separadamente?
    a: Use gerenciamento de capacidade separado para cada camada, como um grupo do Auto Scaling por camada EC2. Aumente a capacidade do grupo de aplicação sem aumentar o número de instâncias da camada de banco de dados.
diagrams:
  three-tier-web-application:
    title: Aplicação web de três camadas em duas Zonas de Disponibilidade
    nodes:
      users:
        label: Usuários
      dns:
        sub: alias no ápice
        info: Um registro **alias** no ápice da zona aponta example.com para a distribuição do CloudFront.
      cdn:
        sub: cache de borda
        info: Entrega conteúdo estático em cache a partir de locais de borda e encaminha solicitações dinâmicas ao balanceador de carga. O Shield Standard o protege sem custo adicional.
      waf:
        info: Regras bloqueiam injeção de SQL, cross-site scripting e enxurradas de solicitações antes que cheguem à origem.
      acm:
        sub: certificados TLS
        info: Emite e renova os certificados na distribuição e no balanceador de carga.
      s3:
        label: Bucket do S3
        sub: ativos estáticos
        info: Bucket privado. Sua política permite leitura apenas por esta distribuição, por meio do **origin access control**.
      igw:
        sub: anexado à VPC
      kms:
        sub: chave para dados em repouso
        info: Escolhida na criação do banco de dados. Um banco não criptografado não pode ser criptografado no local.
      alb:
        sub: ALB, duas AZs
        info: ALB voltado para a internet com nós em uma sub-rede pública de cada AZ. Seu grupo de segurança aceita HTTPS do CloudFront.
      nata:
        sub: sub-rede pública A
      natb:
        sub: sub-rede pública B
      weba:
        label: Instâncias EC2
        sub: sub-rede privada A
        info: Camada de aplicação sem estado. Seu grupo de segurança permite tráfego apenas do grupo de segurança do ALB.
      webb:
        label: Instâncias EC2
        sub: sub-rede privada B
      cache:
        sub: sessões, leituras
        info: Armazenamento compartilhado de sessões e cache de leitura, para que qualquer instância atenda qualquer usuário.
      writer:
        sub: sub-rede privada DB A
        info: Recebe todas as gravações. Seu grupo de segurança libera a porta do banco apenas para o grupo de segurança da camada de aplicação.
      reader:
        sub: sub-rede privada DB B
        info: Atende leituras pelo endpoint de leitura e é o alvo de failover se o writer falhar.
      alarm:
        label: Alarme do CloudWatch
        sub: rastreamento de destino
        info: Criado e gerenciado pela política de rastreamento de destino, por exemplo, CPU média em 50%.
    groups:
      - Região
      - VPC
      - Zona de Disponibilidade A
      - Zona de Disponibilidade B
      - Grupo do Auto Scaling
    steps:
      - Os usuários consultam o domínio no Route 53. Um registro alias no ápice da zona retorna a distribuição do CloudFront.
      - As solicitações chegam a um local de borda próximo do CloudFront, onde o Shield Standard absorve ataques DDoS comuns sem custo adicional.
      - Uma web ACL do AWS WAF na distribuição bloqueia solicitações maliciosas, como injeção de SQL, antes que cheguem a qualquer origem.
      - O TLS usa certificados que o ACM emite e renova, na distribuição e no balanceador de carga.
      - Os arquivos estáticos vêm de um bucket privado do S3 que apenas a distribuição consegue ler, por meio de origin access control na política do bucket.
      - As solicitações dinâmicas vão para o Application Load Balancer, que tem nós em sub-redes públicas de duas Zonas de Disponibilidade e aceita tráfego apenas do CloudFront.
      - O balanceador de carga distribui as solicitações por um Grupo do Auto Scaling em sub-redes privadas de ambas as zonas. Apenas o grupo de segurança do ALB pode alcançar as instâncias.
      - As instâncias mantêm sessões e leituras em cache no ElastiCache, para que nenhum usuário fique preso a uma única instância.
      - As gravações vão para o Aurora writer, acessível apenas pelo grupo de segurança da camada de aplicação. O volume do cluster mantém cópias dos dados em três Zonas de Disponibilidade.
      - O banco de dados é criptografado em repouso com uma chave do KMS escolhida na criação.
      - Se o writer ou sua zona falhar, a Aurora Replica na outra zona se torna o writer.
      - Uma política de rastreamento de destino mantém uma métrica como a CPU média no alvo definido, adicionando ou removendo instâncias, e o grupo substitui instâncias não íntegras na zona sobrevivente.
      - As chamadas de saída para a internet de cada zona usam o NAT gateway na mesma zona, que as envia pelo internet gateway.
---
A questão clássica de arquitetura descreve uma aplicação web que deve permanecer no ar durante a falha de uma Zona de Disponibilidade, escalar conforme o tráfego, resistir a ataques e manter seus dados privados. A resposta combina uma camada de borda protegida, uma camada sem estado balanceada por carga e um banco de dados gerenciado criptografado, cada um posicionado em pelo menos duas zonas.

### Como funciona

1. O Route 53 responde pelo domínio com um registro alias que aponta para o CloudFront.
2. Na borda, o Shield Standard absorve ataques DDoS comuns e uma web ACL do AWS WAF bloqueia solicitações maliciosas. O ACM fornece e renova os certificados TLS.
3. O CloudFront entrega arquivos estáticos de um bucket privado do S3 por meio de origin access control e encaminha solicitações dinâmicas ao balanceador de carga.
4. Um Application Load Balancer em sub-redes públicas de duas zonas envia solicitações para um Grupo do Auto Scaling em sub-redes privadas das mesmas zonas. Uma política de rastreamento de destino escala o grupo e instâncias não íntegras são substituídas.
5. A camada de aplicação não mantém estado local: sessões e leituras quentes ficam no ElastiCache, e dados duráveis ficam no Aurora, criptografado com uma chave do KMS escolhida na criação.
6. O Aurora recebe gravações no writer e mantém uma réplica na outra zona para leituras e failover.
7. Cada zona tem seu próprio NAT gateway para chamadas de saída, para que a perda de uma zona não desconecte a outra.

| Camada | Serviço | O que garante alta disponibilidade e segurança |
|---|---|---|
| Borda | Route 53, CloudFront, Shield Standard, AWS WAF, ACM | Rede de borda global; ataques filtrados antes da origem |
| Conteúdo estático | S3 | Bucket privado atrás de OAC |
| Web e aplicação | ALB, EC2 Auto Scaling | Duas ou mais AZs; rastreamento de destino; troca de instâncias não íntegras |
| Sessão e cache | ElastiCache | Estado compartilhado; instâncias intercambiáveis |
| Dados | Aurora, KMS | Armazenamento em 3 AZs; réplica para failover; criptografia em repouso |

| Decisão | Escolha | Quando |
|---|---|---|
| Nome no ápice da zona | Registro alias | Apontar example.com para CloudFront ou ALB |
| Bloquear exploits web | AWS WAF no CloudFront | Injeção de SQL, scripting, enxurradas de taxa |
| Acesso da aplicação ao banco | Grupo de segurança como origem | Instâncias sobem e descem |
| Política de escala | Rastreamento de destino | Manter uma métrica perto do alvo |
| Saída de sub-redes privadas | Um NAT gateway por AZ | Saída precisa resistir a falha de AZ |

Os grupos de segurança encadeiam as camadas: o ALB aceita HTTPS, a camada de aplicação aceita tráfego apenas do grupo de segurança do ALB e o banco de dados aceita sua porta apenas do grupo de segurança da camada de aplicação. Solicitações ao banco exigem essa conexão liberada; uma porta de banco bloqueada impede que a camada de aplicação faça essas solicitações.

Camadas EC2 separadas podem ter seus próprios Grupos do Auto Scaling. Ajuste a capacidade de instâncias da aplicação de forma independente quando a camada de banco de dados já tiver capacidade suficiente.

### Dicas para a prova

- Se a questão mencionar sobreviver a uma falha de AZ, pense em ALB e Grupo do Auto Scaling em pelo menos duas AZs, pois ambos distribuem o trabalho entre zonas.
- Se a questão mencionar que apenas a camada de aplicação pode acessar o banco de dados, pense em uma regra de grupo de segurança que referencia o grupo de segurança da camada de aplicação, pois ela acompanha as instâncias conforme escalam.
- Se a questão mencionar que instâncias privadas mantêm acesso à internet durante uma indisponibilidade de AZ, pense em um NAT gateway por AZ, pois um NAT gateway reside em uma única zona.
- Se a questão mencionar manter a origem S3 privada atrás do CloudFront, pense em origin access control, pois apenas a distribuição pode ler o bucket.
- Se a questão mencionar que usuários perdem sessões quando instâncias reduzem a escala, pense em ElastiCache ou DynamoDB para estado de sessão, pois a camada de aplicação deve ser sem estado.
- Se a questão mencionar bloquear injeção de SQL ou enxurradas de solicitações, pense no AWS WAF no CloudFront, pois ele filtra na borda.
- Se a questão mencionar que certificados devem renovar automaticamente, pense no ACM.

### Para lembrar

- Libere o protocolo e a porta do banco a partir do grupo de segurança da aplicação. Camadas EC2 separadas podem escalar com Grupos do Auto Scaling separados.
- ALB: sub-redes em pelo menos duas AZs.
- Aurora: cópias de armazenamento em três AZs; até 15 Aurora Replicas.
- NAT gateway: um por AZ para saída independente de zona.
- Alias, não CNAME, no ápice da zona.
- Shield Standard é automático e gratuito; AWS WAF é configurado por recurso.
- A criptografia do RDS é definida na criação; criptografe uma instância existente não criptografada criando uma nova instância criptografada.

> **Pegadinha:** Um único NAT gateway ou uma única instância de banco de dados faz todo o desenho depender de uma única zona, mesmo quando a camada web abrange duas. Verifique todas as camadas, não apenas a computação.
