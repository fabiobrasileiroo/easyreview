---
source: d8a88b5c7e07
title: SLAs de serviço e metas da carga de trabalho
facts:
  availability-function: A disponibilidade da carga de trabalho mede o percentual de um período definido durante o qual a carga de trabalho executa sua função acordada com sucesso.
  sla-contract: Um SLA define um compromisso de serviço, sua medição e as compensações caso o compromisso não seja cumprido.
  target-cost: Metas de disponibilidade mais altas geralmente aumentam os custos e exigem testes de falha mais abrangentes e automação de recuperação.
  rto-definition: O objetivo de tempo de recuperação é o atraso máximo aceitável entre a interrupção do serviço e sua restauração.
  rpo-definition: O objetivo de ponto de recuperação é o tempo máximo aceitável desde o último ponto de recuperação de dados, expressando a perda de dados aceitável.
  ec2-region-sla: O EC2 Region-Level SLA garante pelo menos 99,99% de tempo de atividade mensal para instâncias em execução implantadas simultaneamente em duas ou mais AZs em uma Região, ou em pelo menos duas Regiões se uma Região tiver apenas uma AZ.
  ec2-instance-sla: O EC2 Instance-Level SLA garante pelo menos 99,5% de tempo de atividade para uma instância individual em um ciclo de faturamento mensal.
  ec2-sla-outage: A indisponibilidade no nível de Região do EC2 significa que todas as instâncias em execução nas AZs qualificadas ficam simultaneamente sem conectividade externa.
  ec2-credit: Os créditos de serviço do SLA do EC2 exigem uma solicitação qualificada por meio do AWS Support; os pedidos de crédito devem ser enviados até o final do segundo ciclo de faturamento após o incidente.
  az-definition: Uma Zona de Disponibilidade é um local isolado dentro de uma Região da AWS.
  dns-scope: O SLA do Route 53 cobre o Authoritative DNS por zona hospedada; uma zona hospedada fica indisponível durante um minuto apenas quando todos os quatro servidores de nomes virtuais atribuídos falham ao responder a todas as consultas DNS ao longo desse minuto.
  dns-exclusions: O Route 53 Authoritative DNS SLA exclui outros recursos do Route 53, incluindo a disponibilidade da API e do console.
  hosted-zone: Uma zona hospedada é um contêiner para registros DNS que descrevem o roteamento de tráfego para um domínio e seus subdomínios.
  sla-not-prediction: Os números de disponibilidade do SLA não são uma garantia do tempo de inatividade real; cargas de trabalho e dependências podem superar a disponibilidade declarada no SLA.
  dns-definition: DNS significa Domain Name System, que retorna informações sobre recursos associados a nomes de domínio.
  authoritative-dns: Um servidor de nomes autoritativo responde a consultas DNS usando informações definitivas para sua parte do DNS; os servidores de nomes do Route 53 usam registros de zonas hospedadas para seus domínios.
cards:
  availability-targets-002:
    q: Como o SLA de um serviço da AWS difere de uma meta de disponibilidade da carga de trabalho?
    a: Um SLA define um compromisso de serviço, medição e compensações. Uma meta da carga de trabalho refere-se à operação bem-sucedida de toda a carga de trabalho durante seu período de medição. Os créditos de SLA do EC2 não determinam a disponibilidade da aplicação.
  availability-targets-006:
    q: Qual é a contrapartida quando uma empresa define uma meta de disponibilidade da carga de trabalho mais alta na AWS?
    a: Metas mais altas geralmente aumentam os custos e exigem mais testes de falha e automação de recuperação.
  availability-targets-007:
    q: O que descreve uma medida de disponibilidade da carga de trabalho na AWS?
    a: O percentual de um período definido em que a carga de trabalho executa sua função acordada com sucesso.
  availability-targets-008:
    q: Qual objetivo da carga de trabalho limita o tempo de restauração do serviço e qual limita a idade dos dados recuperáveis?
    a: O RTO limita o atraso até a restauração. O RPO limita o tempo desde o último ponto de recuperação de dados e, portanto, a perda de dados aceitável.
  availability-targets-009:
    q: O que descreve um acordo de nível de serviço (SLA) da AWS?
    a: Ele define um compromisso de serviço, como ele é medido e as compensações caso o compromisso não seja cumprido.
---
Uma meta de disponibilidade da carga de trabalho define com que frequência a aplicação deve executar sua função acordada. Um acordo de nível de serviço, ou SLA, define um compromisso de serviço e sua compensação. Defina a meta da carga de trabalho com base nas necessidades de negócio e avalie os serviços dos quais ela depende. Orientação de disponibilidade da AWS · Orientação sobre SLA e dependências

### Como funciona

1. Defina a função da carga de trabalho e o período de medição. A disponibilidade mede se a função é bem-sucedida durante esse período.
2. Defina os limites de recuperação separadamente. O RTO, objetivo de tempo de recuperação, limita o atraso até a restauração do serviço. O RPO, objetivo de ponto de recuperação, limita a idade dos dados recuperáveis e, portanto, a perda de dados aceitável.
3. Leia o SLA de cada dependência para verificar as condições de implantação e a definição de indisponibilidade. Uma Zona de Disponibilidade, ou AZ, é um local isolado dentro de uma Região da AWS.
4. Escolha uma meta que o negócio precise e possa sustentar. Metas mais altas geralmente exigem mais custo, testes e recuperação automatizada.

O DNS, Domain Name System, responde a consultas sobre nomes de domínio. Um servidor de nomes responde a essas consultas; um servidor de nomes autoritativo usa os registros que mantém para o domínio.

| Medida ou compromisso | Escopo | O que verificar |
|---|---|---|
| Meta de disponibilidade da carga de trabalho | Operação bem-sucedida de toda a carga de trabalho | Função e período de medição |
| EC2 Region-Level SLA | Implantação qualificada do EC2 | 99,99% mensal; instâncias em pelo menos duas AZs, com a exceção para Regiões com uma única AZ |
| EC2 Instance-Level SLA | Instância individual do EC2 | 99,5% mensal |
| Route 53 Authoritative DNS SLA | Respostas DNS da zona hospedada | Servidores de nomes atribuídos e exclusões do SLA |

A indisponibilidade do EC2 Region-Level SLA exige que todas as instâncias em execução nas AZs qualificadas fiquem sem conectividade externa simultaneamente. Uma solicitação de crédito de serviço qualificada é feita por meio do AWS Support e deve ser enviada até o final do segundo ciclo de faturamento após o incidente.

Uma zona hospedada do Route 53 é um contêiner de registros DNS que descrevem para onde o tráfego de um domínio deve ir. O Authoritative DNS SLA considera um minuto indisponível apenas quando todos os quatro servidores de nomes virtuais atribuídos falham ao responder a todas as consultas DNS durante todo esse minuto. Outros recursos do Route 53, incluindo sua API e seu console, são excluídos. Zonas hospedadas · Route 53 SLA

### Dicas para a prova

- Se a questão mencionar que uma instância EC2 precisa se qualificar para o compromisso de nível de Região, pense em implantação entre AZs, pois o EC2 Region-Level SLA tem uma condição explícita de implantação.
- Se a questão mencionar que uma aplicação falhou enquanto o DNS continuou respondendo, pense em disponibilidade da carga de trabalho, pois o SLA do Route 53 mede as respostas DNS da zona hospedada.
- Se a questão mencionar restaurar o serviço rapidamente e perder poucos dados, pense em valores separados de RTO e RPO, pois o atraso na restauração e a idade dos dados recuperáveis medem efeitos diferentes.

### Para lembrar

- EC2 Region-Level SLA: 99,99% mensal, qualificando implantação simultânea em pelo menos duas AZs. Se uma Região tiver apenas uma AZ, o SLA especifica pelo menos duas Regiões.
- EC2 Instance-Level SLA: 99,5% mensal.
- Metas de disponibilidade mais altas aumentam as demandas operacionais e de engenharia.

> **Pegadinha:** O percentual de SLA de uma dependência não é uma previsão do tempo de inatividade real da carga de trabalho. Meça a função da carga de trabalho e considere suas dependências.
