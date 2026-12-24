---
source: 0bd230db30e5
title: Conceitos básicos do Route 53
facts:
  dns: O Amazon Route 53 é um serviço web de DNS altamente disponível e escalável para registro de domínios, roteamento de DNS e verificação de integridade.
  failover: O roteamento de failover usa um recurso primário e um secundário em espera para operação ativo-passivo.
  active-active: Configurações ativo-ativo usam políticas diferentes de failover e utilizam a integridade dos registros para excluir recursos indisponíveis.
  selection: O Route 53 escolhe um registro usando a política de roteamento, verifica seu status de integridade atual e tenta outro se ele não estiver íntegro; as sondas são executadas separadamente das consultas DNS.
  weighted-ratio: Registros ponderados com o mesmo nome e tipo recebem respostas DNS na proporção de seu peso dividido pelo peso total.
  latency: O roteamento por latência do Route 53 compara Regiões configuradas usando medições coletadas ao longo do tempo entre usuários e data centers da AWS. Um endpoint fora da AWS pode ter latência substancialmente diferente, mesmo quando está próximo de uma Região da AWS.
  health-checks: As verificações de integridade do Route 53 monitoram a integridade de aplicações web e outros recursos, e alarmes do CloudWatch podem notificar quando o status de uma verificação de integridade muda.
  resolver-hybrid: Os endpoints de entrada e saída do Route 53 Resolver encaminham consultas DNS nas duas direções entre uma VPC e um DNS on-premises por meio de um link VPN ou Direct Connect.
  simple-routing: O roteamento simples do Route 53 é adequado para um nome de domínio cujo tráfego precisa de um único recurso executando uma função específica, como um único servidor web.
  public-checker-locations: O Route 53 monitora a integridade de endpoints públicos a partir de locais ao redor do mundo e combina os resultados dos verificadores em um status de integridade do endpoint.
cards:
  route53-074:
    q: Uma empresa precisa registrar um domínio e rotear seu tráfego para recursos na AWS. Qual serviço é adequado?
    a: Amazon Route 53.
  route53-001:
    q: Uma aplicação é executada em duas Regiões da AWS, e seu ambiente em espera deve receber respostas DNS somente após a falha do primário. Qual política do Route 53 é adequada?
    a: Roteamento de failover. Ele implementa seleção ativo-passivo usando registros primários e secundários.
  route53-002:
    q: Como o Route 53 oferece suporte a failover ativo-ativo?
    a: Use uma política como roteamento ponderado ou por latência com verificações de integridade ou integridade do destino de alias. Recursos íntegros permanecem elegíveis para respostas DNS.
  route53-014:
    q: Uma equipe deseja fazer uma migração gradual de DNS para uma nova pilha de aplicação usando o Route 53. Qual política ela deve usar?
    a: Roteamento ponderado. Atribua pesos relativos às pilhas e aumente o peso da nova pilha conforme a migração avança.
  route53-015:
    q: Qual política do Route 53 seleciona uma Região usando a latência de rede medida?
    a: Roteamento por latência. Ele usa dados de latência da AWS coletados ao longo do tempo para as Regiões com registros configurados.
  route53-065:
    q: Qual recurso do Amazon Route 53 monitora se um servidor web está íntegro para que o DNS possa fazer failover para longe dele?
    a: Verificações de integridade do Route 53.
  route53-083:
    q: Uma VPC e um data center on-premises estão conectados por VPN. Como o Route 53 Resolver pode trocar consultas DNS entre eles?
    a: Use endpoints de entrada e saída do Resolver para as direções de consulta necessárias.
  route53-097:
    q: Qual política de roteamento do Amazon Route 53 é adequada para um domínio atendido por um único servidor web sem seleção geográfica ou de failover?
    a: Roteamento simples. Ele é adequado para um único recurso que executa a função necessária do domínio.
  route53-105:
    q: Uma aplicação usa uma verificação de integridade de endpoint público do Amazon Route 53. De onde se originam suas sondas?
    a: De locais ao redor do mundo. O Route 53 combina os resultados de seus verificadores de integridade distribuídos para determinar a integridade do endpoint.
---
O Amazon Route 53 é o serviço de DNS da AWS: ele registra domínios, responde a consultas DNS e verifica a integridade de endpoints.

### Como funciona

1. Registre um domínio ou use um existente.
2. Crie registros DNS apontando para recursos.
3. Para endpoints públicos, verificadores de integridade enviam sondas de locais ao redor do mundo. O Route 53 combina os resultados em um status de integridade que o roteamento DNS pode usar para desviar o tráfego de endpoints com falha.

### Dicas para a prova

- Se a questão mencionar que um único recurso web atende a um domínio sem seleção especial de tráfego, pense no roteamento simples do Route 53, porque ele é adequado para um único recurso nessa função.
- Se a questão mencionar resolver nomes entre uma VPC e um DNS on-premises por VPN, pense nos endpoints do Route 53 Resolver, porque eles encaminham consultas entre redes.
- Se a questão mencionar DNS ou registro de domínios, pense no Route 53.

### Para lembrar

- Registro de domínios, roteamento DNS, verificações de integridade.
- Verificações de endpoints públicos usam verificadores de integridade ao redor do mundo.

> **Pegadinha:** O Route 53 responde a consultas DNS; ele não transporta o tráfego da aplicação.
