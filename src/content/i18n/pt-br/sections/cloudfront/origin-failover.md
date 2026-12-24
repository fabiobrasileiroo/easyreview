---
source: 45c0cf57c05f
title: Failover de origem
facts:
  failover-group: Um grupo de origens contém uma origem primária e uma secundária e deve ser selecionado por um comportamento de cache.
  failover-hit: O CloudFront atende um acerto de cache sem contatar o grupo de origens.
  failover-primary: Com a seleção padrão de origem, cada falha de cache vai para a primária antes do failover, mesmo que uma solicitação anterior tenha usado a secundária.
  failover-codes: Os códigos de status selecionáveis para failover são 400, 403, 404, 416, 429, 500, 502, 503 e 504.
  failover-connect: A falha ao conectar à primária aciona o failover quando 503 está selecionado.
  failover-response: O tempo limite de resposta da primária aciona o failover quando 504 está selecionado.
  failover-methods: O failover de origem oferece suporte apenas a GET, HEAD e OPTIONS, não a POST ou PUT.
  failover-options: Solicitações OPTIONS só fazem failover quando OPTIONS está incluído nos métodos HTTP em cache.
  failover-timeout: O tempo limite de conexão da origem é de 1 a 10 segundos, com padrão de 10 segundos.
  failover-attempts: As tentativas de conexão à origem são de 1 a 3, com padrão de 3.
  failover-default-wait: As tentativas de conexão padrão podem levar até 30 segundos antes do failover para a secundária.
  failover-read-timeout: O tempo limite de resposta da origem tem padrão de 30 segundos e pode ser definido de 1 a 120 segundos; ele também pode ser ajustado para um failover mais rápido com origens personalizadas.
  failover-replication: A S3 Cross-Region Replication copia de forma assíncrona objetos novos e atualizados para um bucket em outra Região.
  failover-existing: A replicação em tempo real do S3 não copia objetos anteriores à sua configuração.
  failover-batch: A S3 Batch Replication pode copiar objetos existentes.
  failover-edge-twice: Uma função Lambda@Edge de solicitação de origem pode ser executada tanto para a primária quanto para a secundária durante uma mesma solicitação do visualizador.
  route53-alias: O Route 53 aponta um domínio para uma distribuição do CloudFront com um registro alias, um registro A mais um registro AAAA quando o IPv6 está habilitado.
  failover-media-score: O CloudFront pode escolher entre duas origens do MediaPackage v2 usando suas pontuações de qualidade de mídia; pontuações iguais selecionam a primária.
  s3-missing-codes: Para um objeto ausente, o Amazon S3 GetObject retorna 404 quando o chamador tem s3:ListBucket e 403 quando não tem.
cards:
  cloudfront-012:
    q: Quais falhas em um grupo de origens do CloudFront podem enviar uma solicitação para a origem secundária?
    a: Códigos de status configurados entre 400, 403, 404, 416, 429, 500, 502, 503 e 504. Falhas de conexão exigem 503 selecionado; tempos limite de resposta exigem 504. Apenas GET, HEAD e OPTIONS em cache podem fazer failover.
  cloudfront-013:
    q: O failover de origem do CloudFront repete solicitações POST ou PUT na origem secundária?
    a: Não. Apenas GET, HEAD e OPTIONS são elegíveis, e OPTIONS deve ser um método em cache.
  cloudfront-014:
    q: Com a seleção padrão de origem do CloudFront, falhas de cache posteriores continuam usando a secundária após uma solicitação fazer failover?
    a: Não. Cada falha de cache tenta a primária antes do failover. Um acerto de cache é atendido sem contatar o grupo de origens.
  cloudfront-015:
    q: Quais configurações de origem do CloudFront podem reduzir o atraso antes do failover de origem?
    a: Reduza o tempo limite de conexão ou as tentativas de conexão. O tempo limite é de 1 a 10 segundos, padrão 10; as tentativas são de 1 a 3, padrão 3. Para origens personalizadas, ajuste também o tempo limite de resposta, de 1 a 120 segundos, padrão 30. As tentativas de conexão padrão podem levar até 30 segundos.
  cloudfront-016:
    q: Um site estático no S3 atrás do CloudFront precisa de uma segunda Região para disponibilidade de leitura. Como a equipe deve preparar suas origens?
    a: Use S3 Cross-Region Replication para objetos novos e atualizados e Batch Replication para objetos existentes, quando necessário. Configure os dois buckets como primária e secundária em um grupo de origens e selecione-o no comportamento de cache.
  cloudfront-029:
    q: Um site replicado no S3 usa um grupo de origens do CloudFront. Durante uma interrupção, o grupo pode repetir uploads na secundária?
    a: Não. O grupo de origens faz failover apenas de GET, HEAD e OPTIONS em cache. PUT e POST não são repetidos na secundária.
  cloudfront-051:
    q: Uma distribuição do CloudFront usa um grupo de origens para fazer failover entre buckets do S3 em duas Regiões. Qual registro do Route 53 deve direcionar o domínio do site para ela?
    a: Um registro alias simples para a distribuição. O failover entre os buckets acontece dentro do CloudFront por meio do grupo de origens, então o roteamento de failover de DNS não tem nada a alternar.
  cloudfront-100:
    q: Como um grupo de origens do CloudFront pode escolher entre origens do MediaPackage v2 com base na qualidade do stream?
    a: Habilite a seleção por pontuação de qualidade de mídia. O CloudFront escolhe a origem com pontuação mais alta e usa a primária quando as pontuações são iguais.
  cloudfront-169:
    q: Um grupo de origens do Amazon CloudFront tem uma origem primária do S3 e faz failover apenas em 404. Solicitações de objetos ausentes não fazem failover. Por quê?
    a: |-
      O S3 retorna 403 para um objeto ausente quando o CloudFront não tem permissão `s3:ListBucket`.
      Adicione 403 aos códigos de status de failover ou conceda `s3:ListBucket`.
diagrams:
  cloudfront-origin-failover:
    title: Falha de cache e failover de origem
    nodes:
      viewer:
        label: Visualizador
        info: Solicita um objeto ao CloudFront.
      edge:
        sub: comportamento de cache
        info: Um hit retorna conteúdo em cache. Um miss usa o grupo de origens.
      primary:
        label: Origem primária
        info: Com a seleção padrão de origem, cada falha de cache tenta a primária antes do failover.
      secondary:
        label: Origem secundária
        info: Prepare o conteúdo aqui também, como com a S3 Cross-Region Replication.
    edges:
      viewer>edge: solicitação
      edge>primary: falha de cache
      edge>secondary: failover elegível
    steps:
      - O CloudFront encontra o comportamento de cache correspondente e verifica se há conteúdo em cache.
      - Com a seleção padrão de origem, uma falha de cache vai para a origem primária.
      - Uma falha configurada envia GET, HEAD ou OPTIONS em cache para a origem secundária.
---
O failover de origem do CloudFront repete solicitações elegíveis em uma origem secundária quando a primária falha. Um grupo de origens é o par de origens anexado a um comportamento de cache. Isso dá ao conteúdo em cache um segundo local de onde ser recuperado durante uma interrupção da origem.

### Como funciona

1. Adicione as origens primária e secundária, crie um grupo de origens e selecione esse grupo no comportamento de cache. Para um site no S3 abrangendo Regiões, use Cross-Region Replication para copiar objetos novos e atualizados de forma assíncrona, ou seja, a cópia ocorre após a gravação na origem. Use S3 Batch Replication para objetos que existiam antes de a replicação em tempo real ser configurada.
2. Um acerto de cache retorna o conteúdo armazenado. Com a seleção padrão de origem, uma falha de cache contata primeiro a primária, mesmo quando uma solicitação anterior fez failover.
3. O CloudFront avalia os códigos de status de falha configurados. Uma falha de conexão se qualifica quando `503` está selecionado; um tempo limite de resposta se qualifica quando `504` está selecionado.
4. Para `GET`, `HEAD` ou `OPTIONS` elegível, o CloudFront envia a solicitação para a secundária. `OPTIONS` deve estar incluído nos métodos HTTP em cache. Outros métodos não fazem failover.
5. Ajuste as tentativas e os tempos limite de conexão se falhas de conexão precisarem ir para a secundária mais rápido. Para origens personalizadas, o tempo limite de resposta da origem, a espera pela resposta da origem, também pode ser ajustado.

| Configuração | Intervalo | Padrão |
|---|---|---|
| Tempo limite de conexão | 1 a 10 segundos | 10 segundos |
| Tentativas de conexão | 1 a 3 | 3 |
| Tempo limite de resposta | 1 a 120 segundos | 30 segundos |

### Dicas para a prova

- Se a questão pedir para escolher uma origem do MediaPackage v2 pela qualidade do stream, pense em seleção por pontuação de qualidade de mídia, pois o CloudFront compara as pontuações de ambas as origens.
- Se a questão mencionar que um site no S3 precisa de disponibilidade de leitura entre Regiões, pense em buckets replicados mais um grupo de origens, pois a secundária precisa ter os objetos solicitados pelo CloudFront.
- Se a questão pedir para encurtar a recuperação de falhas de conexão, pense em menos tentativas ou tempo limite de conexão menor, pois as tentativas de conexão padrão podem levar até 30 segundos.
- Se a questão mencionar que o failover de origem do CloudFront já cobre duas Regiões, pense em um registro alias simples do Route 53 para a distribuição, pois o grupo de origens cuida do failover.

### Para lembrar

- Códigos de failover: `400`, `403`, `404`, `416`, `429`, `500`, `502`, `503`, `504`.
- Com a seleção padrão de origem, cada falha de cache tenta a primária antes do failover.
- Uma função Lambda@Edge de solicitação de origem pode ser executada duas vezes durante o failover, uma para cada origem.
- Objeto ausente no S3: 404 com `s3:ListBucket`, 403 sem ela.

> **Pegadinha:** Um grupo de origens não repete `POST` nem `PUT` na secundária. Replicar objetos do S3 não altera os métodos de solicitação elegíveis.

> **Pegadinha:** Os 30 segundos padrão referem-se às tentativas de conexão. Não é um tempo fixo de recuperação para toda falha; as configurações de tempo limite de resposta também afetam a espera.
