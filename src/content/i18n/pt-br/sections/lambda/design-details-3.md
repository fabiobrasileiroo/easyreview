---
source: 2047f8ff09f8
title: Escalonamento, arquivos compartilhados e caminhos de rede
facts:
  scaling-rate: Cada função do Lambda pode escalar em até 1.000 ambientes de execução a cada 10 segundos em cada Região, e a capacidade de escalonamento não utilizada não se acumula.
  event-function-pricing: As cobranças sob demanda de uma Lambda Event Function dependem da contagem de solicitações e da duração da execução medida usando a memória configurada.
  firehose-volume-pricing: O Amazon Data Firehose cobra pelo volume de dados ingeridos, com cobranças adicionais para determinados recursos opcionais.
  efs-mount: O Lambda pode montar arquivos compartilhados do EFS por meio de um ponto de acesso em um diretório local iniciado por /mnt/.
  efs-az: Crie destinos de montagem do EFS em todas as Zonas de Disponibilidade usadas pela função do Lambda.
  efs-network: Os destinos de montagem do EFS devem estar acessíveis a partir das sub-redes do Lambda, com o tráfego NFS na porta 2049 permitido pelos grupos de segurança da função e do destino de montagem.
  efs-permissions: Com uma política do IAM configurada pelo usuário para o EFS, o Lambda precisa das permissões ClientMount e, para gravações, ClientWrite, além das permissões de conectividade com a VPC.
  efs-cross-account: O acesso entre contas do Lambda ao EFS exige visibilidade de rede por meio de roteamento ou emparelhamento de VPC e permissões do IAM para montar o sistema de arquivos.
  ipv6: O suporte a IPv6 de saída vem desabilitado por padrão e exige que todas as sub-redes selecionadas do Lambda sejam de pilha dupla.
  ipv6-egress: Um gateway de internet somente de saída fornece uma rota de saída para a internet via IPv6 na configuração de acesso à internet da VPC do Lambda.
  eni-limit: Erros de conectividade de rede em uma função conectada à VPC podem ocorrer por esgotamento de endereços IP ou de interfaces de rede; ENILimitReachedException indica que a VPC atingiu sua cota de interfaces de rede (3.000 por VPC por padrão).
  peered-vpc-access: Uma função do Lambda conectada à VPC pode acessar um recurso em uma VPC emparelhada quando o roteamento e as permissões do recurso permitirem.
  multi-az: O Lambda executa uma função em várias Zonas de Disponibilidade da Região, permitindo continuar processando eventos quando uma zona sofre uma interrupção de serviço.
  vpc-multi-az: Para uma função conectada à VPC, a AWS orienta especificar sub-redes em várias Zonas de Disponibilidade para garantir alta disponibilidade.
cards:
  lambda-065:
    q: Com que rapidez uma função do Lambda pode adicionar simultaneidade durante um pico repentino?
    a: Até 1.000 ambientes de execução adicionais a cada 10 segundos por função e por Região, dentro da cota de simultaneidade da conta.
  lambda-101:
    q: Qual uso a equipe deve comparar ao estimar o custo de AWS Lambda Event Functions sob demanda e Amazon Data Firehose para uma carga de trabalho de streaming?
    a: Compare solicitações, duração e memória configurada do Lambda com o volume de dados do Firehose e o uso de eventuais recursos opcionais.
  lambda-049:
    q: Vários ambientes do Lambda precisam acessar os mesmos arquivos persistentes. O que a equipe deve configurar?
    a: Monte o EFS por meio de um ponto de acesso em /mnt/. Crie destinos de montagem nas Zonas de Disponibilidade da função, permita a porta NFS 2049 e configure as permissões do IAM necessárias.
  lambda-050:
    q: Uma função do Lambda consegue montar o EFS local, mas não consegue montar o EFS em outra conta após receber permissão do IAM. O que mais a equipe precisa estabelecer?
    a: Forneça conectividade roteada de VPC, como emparelhamento, até os destinos de montagem do EFS e permita o tráfego NFS. A permissão do IAM por si só não estabelece o caminho de rede.
  lambda-051:
    q: Uma função do Lambda conectada à VPC pode usar IPv6 de saída sem um gateway NAT IPv4?
    a: Sim, com o IPv6 de saída habilitado, sub-redes selecionadas de pilha dupla e a rota IPv6 adequada para a internet, como um gateway de internet somente de saída. O NAT IPv4 não é o único caminho de acesso à internet.
  lambda-064:
    q: Uma função do Lambda conectada à VPC em uma sub-rede /27 pequena começa a falhar com erros de interface de rede conforme a carga aumenta. Quais são as causas prováveis?
    a: A sub-rede ficou sem endereços IP livres ou a VPC atingiu sua cota de interfaces de rede (ENILimitReachedException). Use sub-redes maiores ou aumente a cota.
  lambda-103:
    q: Como uma função do AWS Lambda conectada à VPC pode acessar um recurso em uma VPC emparelhada?
    a: Configure o emparelhamento de VPC, as rotas e as permissões para o recurso.
  lambda-203:
    q: Uma função do AWS Lambda conectada à VPC usa uma única sub-rede privada. O Lambda já executa em várias Zonas de Disponibilidade; portanto, a função tem alta disponibilidade?
    a: |-
      Não. A conexão com a VPC depende de uma única zona.
      Selecione sub-redes em várias Zonas de Disponibilidade. Uma função sem conexão à VPC não precisa dessa configuração.
---
O escalonamento do Lambda, o armazenamento compartilhado, o acesso à rede e a precificação por uso têm limites e requisitos distintos. Ajuste a configuração à carga de trabalho em vez de presumir que capacidade ou permissões em uma área garantem as demais.

### Como funciona

1. Uma função do Lambda pode adicionar até 1.000 ambientes de execução a cada 10 segundos em cada Região. A capacidade de escalonamento não utilizada não se acumula para um pico posterior.
2. Para compartilhar arquivos, monte o EFS por meio de um ponto de acesso em um caminho local iniciado por `/mnt/`. Crie destinos de montagem em todas as Zonas de Disponibilidade usadas pela função e permita tráfego NFS na porta 2049 entre os grupos de segurança da função e do destino de montagem. Com uma política do IAM configurada pelo usuário para o EFS, conceda `ClientMount`, `ClientWrite` para gravações e permissões de conectividade com a VPC.
3. Para EFS entre contas, forneça tanto visibilidade de rede até os destinos de montagem por meio de roteamento ou emparelhamento de VPC quanto permissão do IAM para montar o sistema de arquivos.
4. O IPv6 de saída vem desabilitado por padrão. Habilite-o com sub-redes de pilha dupla e forneça uma rota de saída IPv6, como um gateway de internet somente de saída.
5. Para estimar cobranças sob demanda de Lambda Event Function e Amazon Data Firehose, compare a contagem de solicitações e a duração da execução do Lambda na memória configurada com o volume de dados ingeridos e os recursos opcionais do Firehose.
6. Se uma função conectada à VPC apresentar erros de conectividade de rede, verifique se há esgotamento de endereços IP na sub-rede e a cota de interfaces de rede da VPC. `ENILimitReachedException` indica que a cota de interfaces foi atingida.
7. O Lambda executa funções em várias Zonas de Disponibilidade por padrão. Para uma função conectada à VPC, selecione sub-redes em várias zonas para manter essa propriedade.

### Dicas para a prova

- Se um pico repentino exigir mais ambientes de execução, pense em até 1.000 a cada 10 segundos por função e por Região, porque a capacidade de escalonamento não utilizada não se acumula.
- Se ambientes do Lambda precisarem de arquivos persistentes compartilhados, pense em EFS montado por meio de um ponto de acesso, porque ele expõe arquivos compartilhados em um caminho local `/mnt/`.
- Se o acesso entre contas ao EFS tiver permissão do IAM, mas não alcançar os destinos de montagem, pense em roteamento ou emparelhamento de VPC, porque o IAM não fornece visibilidade de rede.
- Se uma função conectada à VPC precisar de IPv6 de saída sem um caminho NAT IPv4, pense em sub-redes de pilha dupla e em um gateway de internet somente de saída, porque o IPv6 tem sua própria rota de saída.
- Se aparecerem erros de rede em uma função conectada à VPC, pense em disponibilidade de IPs na sub-rede ou na cota de interfaces de rede da VPC, porque qualquer um dos dois pode bloquear a conectividade.
- Ao comparar custos de Lambda Event Functions com Data Firehose, pense em solicitações, duração e memória configurada versus volume de dados ingeridos e recursos opcionais, porque os serviços usam métricas de precificação diferentes.

### Para lembrar

- A capacidade de escalonamento não se acumula entre picos.
- O tráfego NFS do EFS usa a porta 2049; o caminho de montagem no Lambda começa com `/mnt/`.
- Todas as sub-redes selecionadas do Lambda devem ser de pilha dupla para IPv6 de saída.
- A cota padrão de interfaces de rede da VPC é 3.000.
- Uma função conectada à VPC precisa de sub-redes em mais de uma Zona de Disponibilidade para ter alta disponibilidade.

> **Pegadinha:** A permissão do IAM por si só não fornece acesso de rede entre contas ao EFS. A função também precisa de um caminho de rede roteado até os destinos de montagem.
