---
source: 290b9df64090
title: TLS e criptografia em nível de campo
facts:
  tls-hops: O HTTPS do visualizador e o HTTPS do CloudFront para uma origem personalizada são configurados separadamente.
  tls-acm: Um certificado do ACM usado entre visualizadores e o CloudFront deve ser solicitado ou importado em us-east-1.
  tls-alb: Para uma origem do Elastic Load Balancing, seu certificado do ACM pode ser solicitado ou importado em qualquer Região da AWS.
  tls-san: O SAN do certificado do visualizador deve cobrir cada nome de domínio alternativo exatamente ou com um curinga no mesmo nível de domínio.
  tls-viewer-redirect: Redirect HTTP to HTTPS redireciona solicitações GET e HEAD do visualizador com status 301.
  tls-redirect-write: Com Redirect HTTP to HTTPS, solicitações POST, PUT, DELETE, OPTIONS e PATCH em HTTP 1.1 ou posterior recebem 307 com o mesmo método e corpo preservados.
  tls-redirect-old: Para esses métodos diferentes de GET e HEAD com protocolo de solicitação inferior a HTTP 1.1, Redirect HTTP to HTTPS retorna 403.
  tls-viewer-only: A política de protocolo do visualizador HTTPS only rejeita solicitações HTTP com status 403.
  tls-security-policy: Uma política de segurança do visualizador do CloudFront especifica a versão mínima do TLS e as cifras de criptografia permitidas.
  tls-origin-http: A política de protocolo de origem HTTP only envia solicitações à origem personalizada por HTTP.
  tls-origin-https: A política de protocolo de origem HTTPS only envia solicitações à origem personalizada por HTTPS.
  tls-origin-match: A política de protocolo de origem Match viewer usa o protocolo da solicitação do visualizador na conexão com a origem personalizada.
  tls-origin-name: Um certificado de origem personalizada deve corresponder ao domínio de origem configurado ou ao domínio do cabeçalho Host encaminhado.
  tls-origin-trust: O CloudFront exige um certificado de uma CA confiável para HTTPS com uma origem personalizada.
  tls-origin-invalid: Um certificado de origem personalizada inválido, expirado ou autoassinado faz o CloudFront retornar 502.
  tls-origin-mismatch: Um certificado de origem que não corresponde ao domínio de origem pode fazer o CloudFront retornar 502 Bad Gateway.
  tls-website: Endpoints de site estático do S3 não oferecem suporte a HTTPS do CloudFront para a origem.
  tls-sni: Com Server Name Indication (SNI), o cliente inclui o domínio solicitado no ClientHello do TLS; o CloudFront seleciona a distribuição e o certificado correspondentes sem IPs dedicados.
  tls-dedicated: HTTPS com IP dedicado é uma alternativa para clientes sem suporte a SNI e adiciona uma cobrança mensal.
  tls-fle: A criptografia em nível de campo criptografa campos POST selecionados na borda com uma chave pública; apenas aplicações que possuem a chave privada correspondente podem descriptografá-los.
  tls-fle-limit: A criptografia em nível de campo oferece suporte a até 10 campos de dados por solicitação.
  tls-fle-individual: A criptografia em nível de campo exige campos selecionados e não pode criptografar a solicitação inteira.
  tls-fle-profile: Um perfil de criptografia em nível de campo seleciona quais campos criptografar.
  tls-fle-config: Uma configuração de criptografia em nível de campo escolhe perfis e é vinculada a um comportamento de cache.
  tls-fle-viewer: A criptografia em nível de campo exige a política de protocolo do visualizador Redirect HTTP to HTTPS ou HTTPS only.
  tls-fle-methods: A criptografia em nível de campo exige permitir GET, HEAD, OPTIONS, PUT, POST, PATCH e DELETE no comportamento de cache.
  tls-fle-origin: A criptografia em nível de campo exige a política de protocolo de origem Match viewer ou HTTPS only.
  tls-fle-stack: Campos criptografados permanecem criptografados pelos componentes intermediários da aplicação até que um componente autorizado os descriptografe.
  tls-alb-region: Certificados do ACM são recursos regionais; um certificado do Elastic Load Balancing deve ser provisionado separadamente em cada Região onde for usado.
  tls-chunk-definition: A codificação de transferência em partes (chunked transfer encoding) envia o corpo de uma mensagem em partes.
  tls-encryption-definition: HTTPS protege conexões, enquanto a criptografia em nível de campo mantém dados selecionados criptografados durante o processamento da aplicação.
  any-dns-provider: O serviço de DNS roteia o nome de domínio alternativo de uma distribuição do CloudFront. Um registro alias no Route 53 pode fazer isso, assim como outro provedor de DNS que aponte para o nome de domínio da distribuição.
  viewer-mtls: O TLS mútuo do CloudFront pode exigir que clientes apresentem certificados válidos verificados em um repositório de confiança configurado.
  alternate-trusted-ca: Um domínio alternativo do CloudFront exige um certificado anexado de uma autoridade certificadora confiável que cubra o nome.
  alternate-domain-registration: Registre um domínio no Route 53 ou em outro registrador antes de adicioná-lo como domínio alternativo do CloudFront.
cards:
  cloudfront-020:
    q: Uma distribuição do CloudFront usa um nome de domínio alternativo. Onde deve estar seu certificado ACM do visualizador e quais nomes ele deve cobrir?
    a: Em us-east-1. O SAN deve cobrir o domínio alternativo exatamente ou com um curinga no mesmo nível. Uma origem do Elastic Load Balancing usa um certificado regional separado; provisione esse certificado na Região onde o balanceador de carga o utiliza.
  cloudfront-021:
    q: Uma origem personalizada do CloudFront usa HTTPS, mas retorna um certificado inválido. Quais configurações de origem e requisitos de certificado a equipe deve verificar?
    a: Verifique a política de protocolo de origem separada e o certificado. A política é HTTP only, HTTPS only ou Match viewer. Para HTTPS, o certificado deve ser confiável e corresponder ao domínio de origem ou ao domínio Host encaminhado. Certificados inválidos ou incompatíveis podem causar 502.
  cloudfront-022:
    q: Como um comportamento de cache do CloudFront exige que os visualizadores usem HTTPS e define a versão mínima do TLS?
    a: Defina a política de protocolo do visualizador como Redirect HTTP to HTTPS ou HTTPS only. Escolha uma política de segurança do visualizador para a versão mínima do TLS e as cifras permitidas. Configure o HTTPS de origem separadamente.
  cloudfront-023:
    q: Um formulário passa por vários componentes de aplicação atrás do CloudFront, mas apenas o processador final pode ler determinados campos sensíveis. O que a equipe deve usar?
    a: Criptografia em nível de campo. O CloudFront criptografa até 10 campos POST selecionados com a chave pública; apenas o componente que possui a chave privada pode descriptografá-los. Configure HTTPS para visualizadores e origem e permita todos os métodos HTTP suportados.
  cloudfront-045:
    q: O CloudFront precisa servir HTTPS para um domínio personalizado a clientes que suportam SNI sem IPs dedicados. Como ele seleciona o certificado?
    a: O cliente envia o nome de domínio na extensão SNI do ClientHello do TLS. O CloudFront encontra a distribuição correspondente e retorna seu certificado. HTTPS com IP dedicado é uma alternativa para clientes sem SNI e adiciona uma cobrança mensal.
  cloudfront-061:
    q: O domínio de uma empresa está hospedado em um provedor de DNS de terceiros. Ela ainda pode servir www.example.com pelo Amazon CloudFront?
    a: Sim. Aponte o nome para o nome de domínio da distribuição nesse provedor de DNS; registros alias do Route 53 são opcionais.
  cloudfront-083:
    q: Uma distribuição do CloudFront deve rejeitar conexões de visualizadores usando versões antigas do TLS. Qual configuração o operador deve alterar?
    a: Escolha uma política de segurança do visualizador com a versão mínima de TLS exigida. Essa política também controla as cifras de criptografia permitidas.
  cloudfront-084:
    q: Qual certificado uma distribuição do CloudFront deve anexar para um nome de domínio alternativo?
    a: Um certificado de uma autoridade certificadora confiável que cubra o nome de domínio.
  cloudfront-092:
    q: O que uma equipe deve fazer com seu domínio antes de adicioná-lo como domínio alternativo do CloudFront?
    a: Registrar o domínio no Route 53 ou em outro registrador.
diagrams:
  cloudfront-field-encryption-flow:
    title: Campos selecionados permanecem criptografados na aplicação
    nodes:
      viewer:
        label: Visualizador
        info: Envia um formulário usando HTTPS.
      edge:
        sub: criptografa campos escolhidos
        info: Usa a chave pública configurada para criptografar campos POST selecionados.
      frontend:
        label: Camada web
        sub: campos criptografados
        info: Componentes intermediários da aplicação recebem campos que permanecem criptografados.
      decryptor:
        label: Aplicação autorizada
        sub: chave privada
        info: Apenas o componente que possui a chave privada correspondente pode descriptografar os campos.
    edges:
      viewer>edge: formulário HTTPS
      edge>frontend: HTTPS
      frontend>decryptor: campos criptografados
    steps:
      - O visualizador envia campos de formulário selecionados por HTTPS.
      - O CloudFront criptografa os campos configurados com a chave pública e encaminha a solicitação por HTTPS.
      - Os campos permanecem criptografados até que a aplicação que possui a chave privada os descriptografe.
---
O CloudFront usa Transport Layer Security (TLS) para proteger conexões HTTPS. A conexão do visualizador e a conexão da origem personalizada têm configurações separadas. A criptografia em nível de campo protege valores de formulário selecionados além dessas conexões, mantendo-os criptografados dentro da aplicação até que o componente com a chave privada os leia.

### Como funciona

1. Para um nome de domínio alternativo, seu nome personalizado para a distribuição, solicite ou importe o certificado do visualizador no ACM em `us-east-1`. Seu campo de nome alternativo do requerente (SAN), a lista de nomes que um certificado cobre, deve incluir uma correspondência exata ou um curinga no mesmo nível de domínio.
2. Com Server Name Indication (SNI), o visualizador inclui o domínio em seu ClientHello do TLS, a mensagem que inicia a negociação. O CloudFront seleciona a distribuição e o certificado correspondentes sem endereços IP dedicados. HTTPS com IP dedicado oferece suporte a clientes sem SNI e adiciona uma cobrança mensal.
3. Defina a política de protocolo do visualizador para redirecionar HTTP ou rejeitá-lo. Escolha a política de segurança do visualizador para a versão mínima do TLS e as cifras, os algoritmos de criptografia permitidos na conexão.
4. Defina a política de protocolo de origem separadamente. Para HTTPS, o certificado de origem deve vir de uma autoridade certificadora (CA) confiável, um emissor aceito pelo CloudFront. Seu nome deve corresponder ao domínio de origem ou ao domínio `Host` encaminhado. Certificados inválidos ou incompatibilidades de nome podem gerar `502 Bad Gateway`.
5. Para criptografia em nível de campo, faça upload da chave pública. Um perfil seleciona os campos POST; uma configuração escolhe perfis e é anexada a um comportamento de cache. O CloudFront criptografa esses campos, e a aplicação autorizada usa a chave privada para descriptografá-los.

| Política de protocolo da origem | Conexão usada |
|---|---|
| HTTP only | HTTP |
| HTTPS only | HTTPS |
| Match viewer | Protocolo da solicitação do visualizador |

A criptografia em nível de campo suporta até 10 campos por solicitação. Exija `Redirect HTTP to HTTPS` ou `HTTPS only` no visualizador, `Match viewer` ou `HTTPS only` na origem e permita `GET, HEAD, OPTIONS, PUT, POST, PATCH, DELETE` no comportamento.

### Dicas para a prova

- Se a questão pedir para preparar um domínio personalizado para o CloudFront, pense em registrar o domínio em um registrador, pois adicionar um domínio alternativo exige registro.

- Se a questão pedir para exigir certificados de cliente no CloudFront, pense em TLS mútuo do visualizador com um repositório de confiança, pois o CloudFront valida certificados durante o handshake.
- Se a questão pedir para adicionar um domínio alternativo ao CloudFront, pense em um certificado confiável que cubra o nome, pois o CloudFront o usa para validar o domínio.

- Se a questão mencionar que um domínio personalizado não consegue usar seu certificado do ACM, pense em `us-east-1` e cobertura do SAN, pois esses são requisitos para o certificado do visualizador.
- Se a questão mencionar que clientes modernos precisam de HTTPS com domínio personalizado sem endereços dedicados, pense em SNI, pois o domínio solicitado seleciona o certificado.
- Se a questão mencionar que componentes intermediários da aplicação não devem ver campos selecionados de formulário, pense em criptografia em nível de campo, pois o TLS sozinho protege apenas conexões e esses campos precisam permanecer criptografados durante o processamento.

### Para lembrar

- A política do visualizador `HTTPS only` rejeita HTTP com `403`.
- O modo de redirecionamento usa `301` para GET e HEAD; para POST, PUT, DELETE, OPTIONS e PATCH em HTTP 1.1 ou posterior, usa `307`, preservando método e corpo. Esses métodos abaixo de HTTP 1.1 recebem `403`.
- O certificado do ACM do visualizador fica em `us-east-1`; uma origem do Elastic Load Balancing usa seu próprio certificado regional. Provisione-o na Região em que o balanceador de carga o utiliza.
- A criptografia em nível de campo suporta no máximo 10 campos por solicitação.
- Qualquer provedor de DNS pode apontar um nome de domínio alternativo para a distribuição.

> **Pegadinha:** O HTTPS do visualizador não configura o HTTPS da origem personalizada. Um endpoint de site do S3 não pode usar HTTPS na conexão de origem.

> **Pegadinha:** A criptografia em nível de campo criptografa campos POST nomeados. Ela não pode criptografar a solicitação inteira.
