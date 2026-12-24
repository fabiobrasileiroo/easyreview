---
source: f4f0947cc369
title: Uma aplicação web na AWS
facts:
  shared: A segurança e a conformidade são uma responsabilidade compartilhada entre a AWS e o cliente, comumente descrita como segurança da nuvem versus segurança na nuvem.
  in-cloud: A segurança na nuvem é a parte do cliente; ela é determinada pelos serviços usados e também depende da confidencialidade dos dados, dos requisitos da empresa e das leis e regulamentações aplicáveis.
  ec2-customer: No Amazon EC2, um serviço de IaaS, o cliente gerencia o sistema operacional convidado, incluindo atualizações e patches de segurança, qualquer software instalado nas instâncias e a configuração de firewall do grupo de segurança.
  rds-patching: O Amazon RDS agenda automaticamente os patches necessários do sistema operacional e do banco de dados para atualizações relacionadas à segurança e à confiabilidade da instância.
  global-infra: "A AWS é responsável pela infraestrutura global que executa os serviços da AWS: as Regiões, Zonas de Disponibilidade e locais de borda."
  region: Uma Região é uma localização geográfica onde a AWS agrupa data centers; cada Região é composta por várias Zonas de Disponibilidade independentes e fisicamente separadas.
  az: Uma Zona de Disponibilidade consiste em um ou mais data centers distintos com energia, rede e conectividade independentes e redundantes em uma Região.
  multi-az: Uma aplicação que usa várias Zonas de Disponibilidade fica mais protegida contra problemas que afetam uma Zona de Disponibilidade e, se arquitetada corretamente, permanece em funcionamento quando uma falha.
  edge: O DNS roteia uma solicitação do CloudFront para o local de borda (ponto de presença) que melhor pode atendê-la, normalmente o mais próximo em latência, que retorna o conteúdo em cache ou o busca na origem.
  waf: O AWS WAF filtra solicitações HTTP(S) usando regras para permitir ou bloquear o tráfego para recursos, incluindo APIs REST do API Gateway e distribuições do CloudFront.
  shield: A AWS oferece proteção automática contra ataques DDoS comuns, como reflexão UDP e inundações SYN, sem custo adicional.
  guardduty: O Amazon GuardDuty é um serviço de detecção de ameaças que analisa continuamente fontes de dados e logs da AWS, usando inteligência contra ameaças e machine learning, para identificar atividades maliciosas, como credenciais comprometidas.
  guardduty-sources: O GuardDuty ingere automaticamente eventos de gerenciamento do CloudTrail, logs de fluxo da VPC do EC2 e logs de DNS como fontes de dados fundamentais.
  inspector: O Amazon Inspector descobre automaticamente cargas de trabalho, como instâncias EC2, e as verifica continuamente em busca de vulnerabilidades de software e exposição de rede não intencional.
  asg: O Amazon EC2 Auto Scaling mantém o número adequado de instâncias EC2 para a carga, em coleções chamadas grupos do Auto Scaling com tamanho mínimo, desejado e máximo; as políticas de escalabilidade alteram a contagem dentro desses limites.
  replace: Um grupo do Auto Scaling inicia instâncias substitutas após um encerramento inesperado para manter a capacidade desejada.
  elb: O Elastic Load Balancing distribui o tráfego de entrada entre destinos como instâncias EC2, contêineres e endereços IP em uma ou mais Zonas de Disponibilidade e envia tráfego apenas para destinos íntegros.
  rds: O Amazon RDS é um serviço gerenciado que facilita configurar, operar e escalar um banco de dados relacional e gerencia tarefas comuns de administração de banco de dados.
  rds-manages: O Amazon RDS gerencia backups, aplicação de patches de software, detecção e recuperação automática de falhas e oferece alta disponibilidade com uma instância secundária síncrona e réplicas de leitura para escalabilidade de leitura.
  vpc: A Amazon VPC inicia recursos da AWS em uma rede virtual logicamente isolada que você define, muito semelhante a uma rede de data center tradicional.
  subnet: Uma sub-rede é um intervalo de endereços IP em uma VPC e deve residir em uma única Zona de Disponibilidade.
  public-private: Uma sub-rede pública roteia diretamente para um internet gateway. Uma sub-rede privada não tem essa rota, portanto seus recursos precisam de um dispositivo NAT para acessar a internet.
  igw: Um internet gateway é um componente de VPC redundante e altamente disponível para comunicação com a internet. Os recursos precisam de um endereço IPv4 público ou IPv6 público, de uma rota de sub-rede apropriada e de controles de segurança que permitam o tráfego.
  sg: "Um grupo de segurança atua como um firewall virtual para uma instância: apenas o tráfego permitido por suas regras chega até ela, e ele é stateful, portanto as respostas são permitidas de volta automaticamente."
  nacl: Uma network ACL permite ou nega tráfego de entrada e de saída no nível da sub-rede.
  sg-stateful: Os grupos de segurança rastreiam conexões e permitem automaticamente o tráfego de resposta para solicitações permitidas, independentemente das regras na direção oposta.
  acl-stateless: As network ACLs não rastreiam conexões. O tráfego entre sub-redes deve passar pelas regras de saída da origem e de entrada do destino; as respostas devem passar pelas ACLs de ambas as sub-redes na direção inversa.
  route53: O Amazon Route 53 é um serviço web de DNS altamente disponível e escalável para registro de domínios, roteamento de DNS e verificação de integridade.
  s3: O Amazon S3 é um serviço de armazenamento de objetos para armazenar e proteger qualquer quantidade de dados para usos como data lakes, sites, aplicações móveis, backup e restauração, arquivamento e análise de big data.
  s3-durability: O Amazon S3 foi projetado para 99,999999999% (11 noves) de durabilidade, e o S3 Standard para 99,99% de disponibilidade.
  cloudfront: O Amazon CloudFront acelera a entrega de conteúdo web estático e dinâmico ao servi-lo a partir de uma rede mundial de locais de borda.
  oac: O origin access control autentica solicitações do CloudFront para uma origem de bucket do S3.
cards:
  reference-architectures-177:
    q: Nesta aplicação web, quem aplica patches no sistema operacional das instâncias EC2 e quem aplica patches no mecanismo de banco de dados do RDS?
    a: O **cliente** aplica patches no sistema operacional convidado no EC2. No RDS, a **AWS** agenda os patches necessários do sistema operacional e do banco de dados. A AWS sempre protege a infraestrutura física.
  reference-architectures-178:
    q: Como esse design continua funcionando quando uma Zona de Disponibilidade falha?
    a: "Ele é executado em **duas Zonas de Disponibilidade**: o grupo do Auto Scaling substitui as instâncias perdidas e o RDS alterna para sua instância em standby na outra zona."
  reference-architectures-179:
    q: O tráfego dobra todas as noites e cai de madrugada. Qual recurso adiciona e remove instâncias EC2 para acompanhar?
    a: O **Amazon EC2 Auto Scaling**, que mantém o número de instâncias entre um mínimo e um máximo. Isso é **elasticidade**.
  reference-architectures-180:
    q: O que o balanceador de carga faz nesse design?
    a: Ele distribui as solicitações recebidas entre **destinos íntegros em várias Zonas de Disponibilidade**, para que nenhuma instância única receba todo o tráfego.
  reference-architectures-181:
    q: Em uma VPC, o que torna uma sub-rede pública em vez de privada e qual componente precisa estar acessível pela internet para o tráfego de entrada da aplicação?
    a: Uma **sub-rede pública** tem uma rota para o **internet gateway**; uma privada não tem. Apenas o balanceador de carga precisa estar acessível pela internet.
  reference-architectures-182:
    q: "Qual funciona no nível da instância e lembra as conexões: um grupo de segurança ou uma network ACL?"
    a: "Um **grupo de segurança**: nível da instância, **stateful**, apenas regras de permissão. Uma **network ACL** funciona no nível da sub-rede e é **stateless**."
  reference-architectures-183:
    q: "Associe cada serviço à sua função: AWS WAF, AWS Shield Standard, Amazon GuardDuty, Amazon Inspector."
    a: O **WAF** filtra solicitações web. O **Shield Standard** bloqueia ataques DDoS comuns sem custo adicional. O **GuardDuty** detecta ameaças em logs. O **Inspector** verifica vulnerabilidades de software.
  reference-architectures-184:
    q: Qual serviço da AWS fornece à aplicação seu nome de domínio e roteamento de DNS?
    a: "**Amazon Route 53**."
  reference-architectures-185:
    q: Onde a aplicação deve guardar imagens enviadas por usuários e como usuários distantes as obtêm rapidamente?
    a: No **Amazon S3**, armazenamento de objetos projetado para 11 noves de durabilidade, servido pelos locais de borda do **CloudFront**.
  reference-architectures-186:
    q: Um local de borda é o mesmo que uma Zona de Disponibilidade?
    a: Não. Uma **Zona de Disponibilidade** é um ou mais data centers dentro de uma Região. Um **local de borda** serve conteúdo do CloudFront perto dos usuários.
diagrams:
  web-application-on-aws:
    title: Uma aplicação web distribuída em duas Zonas de Disponibilidade, protegida na borda
    nodes:
      users:
        label: Usuários
        sub: navegadores
      cf:
        sub: locais de borda
        info: O Shield Standard protege contra ataques DDoS comuns sem custo adicional.
      s3:
        label: Bucket do S3
        sub: imagens e arquivos
        info: Privado. O CloudFront o acessa por meio do origin access control.
      insp:
        sub: verificações de vulnerabilidades
      gd:
        sub: detecção de ameaças
      igw:
        sub: anexado à VPC
      alb:
        label: Balanceador de carga
        sub: sub-redes públicas
        info: Seu grupo de segurança permite HTTPS da internet; o grupo de segurança das instâncias permite tráfego apenas do balanceador de carga.
      ec2a:
        label: Instâncias EC2
        sub: sub-rede privada A
        info: Parte de um grupo do Auto Scaling entre ambas as Zonas de Disponibilidade.
      ec2b:
        label: Instâncias EC2
        sub: sub-rede privada B
      rdsa:
        label: RDS primário
        sub: sub-rede privada A
      rdsb:
        sub: sub-rede privada B
    groups:
      - Região
      - VPC
      - Zona de Disponibilidade A
      - Zona de Disponibilidade B
    steps:
      - Os usuários consultam o nome do site no Route 53, o serviço de DNS da AWS.
      - As solicitações chegam ao local de borda do CloudFront mais próximo. O AWS WAF as filtra e o Shield Standard protege contra ataques DDoS comuns.
      - Imagens e arquivos vêm de um bucket do S3, armazenados em cache na borda.
      - Outras solicitações passam pelo internet gateway da VPC até o balanceador de carga nas sub-redes públicas.
      - O balanceador de carga distribui as solicitações entre instâncias EC2 em duas Zonas de Disponibilidade. Um grupo do Auto Scaling adiciona ou substitui instâncias conforme necessário.
      - As instâncias usam um banco de dados RDS. O RDS mantém uma cópia síncrona em standby na segunda Zona de Disponibilidade.
      - O Amazon Inspector verifica as instâncias em busca de vulnerabilidades de software.
      - O GuardDuty analisa os logs da conta, como logs de fluxo da VPC e logs de DNS, para detectar ameaças.
      - Se a Zona de Disponibilidade A falhar, o RDS alterna para a instância em standby e o grupo do Auto Scaling inicia novas instâncias na zona íntegra.
---
As questões do exame Cloud Practitioner frequentemente descrevem um site simples e perguntam qual serviço faz qual trabalho: onde os arquivos ficam, o que distribui o tráfego, o que mantém tudo funcionando quando um data center falha e quem é responsável pelo quê. Este design reúne todas essas peças em uma única página.

### Como funciona

1. O Route 53 responde ao DNS, e o CloudFront atende aos usuários a partir de locais de borda, com AWS WAF e Shield Standard à frente.
2. Arquivos estáticos ficam no Amazon S3; outras solicitações passam pelo internet gateway até um balanceador de carga.
3. Instâncias EC2 em duas Zonas de Disponibilidade executam a aplicação, e o Auto Scaling as adiciona ou substitui.
4. O Amazon RDS armazena os dados, com uma instância em standby na segunda Zona de Disponibilidade.
5. O Inspector verifica as instâncias em busca de vulnerabilidades, e o GuardDuty procura ameaças nos logs.

| Parte do design | A AWS é responsável por | O cliente é responsável por |
|---|---|---|
| Instâncias EC2 | Hardware, rede, segurança física | Patches do SO convidado, software, grupos de segurança |
| Banco de dados RDS | Hardware, patches do SO e do banco de dados | Dados, acesso, configurações de rede |
| Bucket do S3 | Infraestrutura de armazenamento | Dados e quem pode acessá-los |
| Regiões e AZs | A infraestrutura global | Escolher onde executar |

| Necessidade | Serviço |
|---|---|
| Nome de domínio e DNS | Route 53 |
| Entrega rápida no mundo todo | CloudFront |
| Filtrar ataques web | AWS WAF |
| Proteção contra DDoS | Shield Standard (automático), Shield Advanced (pago) |
| Distribuir tráfego | Elastic Load Balancing |
| Ajustar capacidade à demanda | EC2 Auto Scaling |
| Banco de dados relacional gerenciado | Amazon RDS |
| Encontrar vulnerabilidades | Amazon Inspector |
| Detectar ameaças | Amazon GuardDuty |

### Dicas para a prova

- Se a questão mencionar alta disponibilidade, pense em várias Zonas de Disponibilidade.
- Se a questão mencionar elasticidade, pense em Auto Scaling.
- Se a questão mencionar distribuir tráfego, pense em um balanceador de carga.
- Se a questão mencionar bloquear injeção de SQL ou filtrar solicitações web, pense em AWS WAF.
- Se a questão mencionar a responsabilidade de segurança do cliente no EC2, pense no SO convidado, no software e nos grupos de segurança.

### Para lembrar

- Região: uma área geográfica com várias Zonas de Disponibilidade. Local de borda: cache do CloudFront perto dos usuários.
- Grupos de segurança são stateful; network ACLs são stateless.
- Sub-rede pública: rota para um internet gateway.

> **Pegadinha:** Executar em uma única Zona de Disponibilidade não oferece alta disponibilidade, mesmo com várias instâncias. A falha de uma zona derruba todas elas.
