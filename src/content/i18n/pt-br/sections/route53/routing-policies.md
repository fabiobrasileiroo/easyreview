---
source: f4ab18d4ff3b
title: Políticas de roteamento
facts:
  dns-choice: Uma política de roteamento controla qual valor de registro o Route 53 retorna para uma consulta DNS.
  simple: O roteamento simples destina-se a um único recurso que executa uma função para um domínio.
  weighted-ratio: Registros ponderados com o mesmo nome e tipo recebem respostas DNS na proporção de seu peso dividido pelo peso total.
  ttl-cache: Resolvedores recursivos armazenam respostas em cache pelo TTL do registro, portanto uma resposta em cache pode atender solicitações sem outra consulta ao Route 53.
  geo: O roteamento de geolocalização usa a localização do usuário por continente, país ou estado dos EUA; a menor localização sobreposta tem precedência.
  proximity: O roteamento de geoproximidade usa as localizações do usuário e do recurso para direcionar usuários ao recurso disponível mais próximo; um desvio (bias) positivo expande a área atendida por um recurso e um desvio negativo a reduz.
  ip-routing: O roteamento baseado em IP mapeia intervalos de endereços IP do usuário, chamados blocos CIDR, para endpoints escolhidos por meio de coleções CIDR.
  multivalue: O roteamento de resposta de vários valores retorna até oito registros íntegros selecionados aleatoriamente, ou todos os registros íntegros quando houver oito ou menos.
  unchecked: Um registro sem uma verificação de integridade associada é tratado como íntegro.
  bg-weighted-endpoints: Para uma migração azul/verde com o Route 53, cada ambiente expõe seu próprio endpoint, como seu próprio balanceador de carga, e registros ponderados enviam uma porcentagem do tráfego para o ambiente verde, aumentada passo a passo até que o verde receba todo o tráfego.
  simple-multi: Um registro simples com vários valores retorna todos eles em ordem aleatória e o resolvedor os entrega ao cliente; ao contrário dos registros de resposta de vários valores, a integridade dos valores não é verificada um a um.
  geoprox-coords: O roteamento de geoproximidade usa a Região ou o grupo de Local Zone para recursos da AWS, e latitude e longitude para recursos fora da AWS.
  multivalue-not-lb: O roteamento de resposta de vários valores distribui a carga e melhora a disponibilidade retornando endereços IP com integridade verificada, mas não substitui um balanceador de carga.
  geo-uses: O roteamento de geolocalização pode fornecer conteúdo no idioma do usuário ou restringir conteúdo às localizações onde você possui direitos de distribuição.
  latency-dns-selection: O roteamento por latência do Route 53 escolhe respostas DNS usando medições de latência para Regiões da AWS.
  health-needs-choice: Uma verificação de integridade em um registro só é útil quando o Route 53 escolhe entre dois ou mais registros com o mesmo nome, tipo e política de roteamento; portanto, um único registro simples não obtém failover com ela.
  geo-not-nearest: O roteamento de geolocalização responde apenas com o registro de uma localização que contenha o usuário, ou com o registro padrão; sem nenhum dos dois, não retorna resposta.
cards:
  route53-016:
    q: Como diferem os roteamentos de geolocalização, geoproximidade e baseado em IP do Route 53?
    a: A geolocalização seleciona pela localização do usuário. A geoproximidade seleciona pelas localizações do usuário e do recurso, com um desvio (bias) opcional. O roteamento baseado em IP usa intervalos de IP do usuário fornecidos por você.
  route53-028:
    q: Uma equipe altera os pesos do Route 53 e espera que cada solicitação da aplicação siga a nova proporção imediatamente. Por que isso pode falhar?
    a: Os resolvedores reutilizam respostas em cache até que o TTL expire. Os pesos controlam a seleção da resposta DNS; respostas em cache podem atender muitas solicitações da aplicação.
  route53-064:
    q: Uma equipe move o tráfego gradualmente de um grupo do Auto Scaling atrás de um ALB para um novo grupo do Auto Scaling usando o Route 53. Como o novo ambiente deve ser exposto?
    a: Atrás de seu próprio ALB, com registros alias ponderados para ambos os balanceadores de carga. Aumente o peso do ambiente verde em etapas até que ele receba todo o tráfego.
  route53-068:
    q: Um registro simples lista três endereços IP e um servidor cai. O Route 53 para de retornar o endereço dele?
    a: Não. Um registro simples retorna todos os valores em ordem aleatória sem verificar cada um; registros de resposta de vários valores com verificações de integridade retornam apenas endereços íntegros.
  route53-080:
    q: Uma equipe quer que as respostas de vários valores do Amazon Route 53 substituam seu Application Load Balancer. Essa é uma boa opção?
    a: Não. As respostas de vários valores melhoram a disponibilidade com endereços IP com integridade verificada, mas não substituem um balanceador de carga.
  route53-081:
    q: Um serviço de vídeo só pode transmitir alguns títulos em países licenciados. Qual política de roteamento do Amazon Route 53 ajuda?
    a: Roteamento de geolocalização. Ele pode restringir o conteúdo às localizações onde você possui direitos de distribuição.
  route53-101:
    q: O roteamento por latência do Amazon Route 53 armazena conteúdo de sites em cache?
    a: Não. Ele seleciona uma resposta DNS usando medições de latência; o cache de conteúdo é uma função separada.
  route53-122:
    q: Um site possui registros de geolocalização do Route 53 apenas para França e Alemanha. Que resposta recebe um usuário na Bélgica?
    a: |-
      **Nenhuma resposta**, pois nenhum registro cobre a Bélgica e não há registro padrão.
      A geolocalização não escolhe o país mais próximo. Adicione um registro padrão ou use roteamento de geoproximidade para obter o recurso mais próximo.
  route53-123:
    q: Uma aplicação web tem um único registro simples do Route 53 com um endereço IP. Por que uma verificação de integridade nele não oferece failover?
    a: |-
      **O Route 53 não tem um segundo registro para escolher.**
      Use registros de failover, ponderados, por latência ou de resposta de vários valores, com uma verificação de integridade em cada um.
diagrams:
  route53-regional-alias-tree:
    title: Seleção por latência acima de registros regionais ponderados
    nodes:
      latency:
        label: Aliases de latência
        sub: integridade do destino habilitada
      region-a:
        label: Registros da Região A
        sub: ponderados e verificados
      region-b:
        label: Registros da Região B
        sub: ponderados e verificados
    steps:
      - Selecione uma ramificação regional usando dados de latência.
      - Use seleção ponderada entre endpoints íntegros.
      - Se a Região A não tiver folhas íntegras, tente a Região B.
      - Retorne um valor da ramificação regional íntegra.
---
O Route 53 seleciona respostas DNS usando políticas de roteamento. O DNS (Sistema de Nomes de Domínio) traduz um nome em valores de registro, como endereços IP. A política escolhe a resposta; sinais de integridade podem alterar quais recursos são elegíveis.

### Como funciona

1. Crie registros para o nome da aplicação e escolha a política que atende ao requisito de roteamento.
2. Para roteamento ponderado, dê aos registros o mesmo nome e tipo. A participação de cada registro é seu peso dividido pelo peso total.
3. O Route 53 aplica a política e verifica a integridade atual do registro selecionado. As sondas de endpoint são executadas de forma independente das consultas.
4. Um resolvedor recursivo, o servidor que consulta nomes para um cliente, armazena a resposta em cache pelo seu tempo de vida (TTL). Respostas em cache podem atender muitas solicitações da aplicação.

| Política | Regra de seleção |
|---|---|
| Simples | Um recurso para uma função do domínio |
| Failover | Primário e reserva |
| Ponderado | Participação relativa das respostas DNS |
| Latência | Região da AWS escolhida pela latência medida |
| Geolocalização | Continente, país ou estado dos EUA do usuário |
| Geoproximidade | Distância usuário-recurso ajustada por desvio |
| Baseado em IP | Intervalos de IP do usuário em coleção CIDR |
| Resposta de vários valores | Até oito registros íntegros |

O roteamento por latência usa medições até data centers da AWS, o que pode diferir da latência real até endpoints fora da AWS.

Um desvio (bias) expande ou reduz a área geográfica atendida por um recurso de geoproximidade. Um bloco CIDR é uma forma compacta de descrever um intervalo de endereços IP.

### Dicas para a prova

- Se a questão mencionar selecionar uma Região por latência, pense em roteamento por latência do Route 53, pois ele seleciona respostas DNS usando medições de latência.
- Se a questão mencionar mover respostas DNS gradualmente para uma nova stack, pense em roteamento ponderado, pois os pesos controlam as participações relativas das respostas.
- Se a questão mencionar rotear usuários por país, pense em roteamento de geolocalização, pois ele seleciona pela localização do usuário.
- Se a questão mencionar transferir tráfego gradualmente entre dois ambientes com DNS, pense em registros ponderados para dois endpoints separados, pois cada ambiente precisa de seu próprio balanceador de carga para receber peso.
- Se a questão mencionar que usuários fora dos países listados não recebem resposta, pense em um registro de geolocalização padrão, pois a geolocalização nunca usa a correspondência mais próxima.

### Para lembrar

- Registros simples retornam todos os seus valores; respostas de vários valores retornam até oito registros íntegros.
- A menor geolocalização correspondente vence.
- Um registro não verificado conta como íntegro.
- Respostas de vários valores não substituem um balanceador de carga.
- A geolocalização pode localizar conteúdo ou impor direitos de distribuição.
- Verificações de integridade só importam quando há dois ou mais registros para escolher.

> **Pegadinha:** O DNS ponderado não garante uma porcentagem exata das solicitações da aplicação. Os resolvedores podem servir uma resposta em cache repetidamente.
