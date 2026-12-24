---
source: f308ec3ab4f9
title: Certificados públicos e validação de domínio
facts:
  certificate: Um certificado vincula uma identidade a uma chave pública.
  tls: O TLS protege a comunicação cliente-servidor usando autenticação e criptografia.
  ca: Uma autoridade de certificação (CA) emite certificados assinados que vinculam identidades a chaves públicas.
  public-trust: Os principais sistemas operacionais e navegadores confiam nos certificados públicos do ACM.
  private-trust: Certificados privados não têm confiança pública.
  private-issuance: O ACM pode emitir certificados privados por meio da integração com o AWS Private CA.
  client-trust: A confiança em certificados privados é estabelecida instalando o certificado da CA raiz apropriado nos armazenamentos de confiança dos clientes.
  imported: Certificados importados são certificados de clientes obtidos fora do ACM.
  validation: O ACM deve comprovar o controle de cada domínio em uma solicitação de certificado público.
  no-private-validation: A validação de propriedade de domínio do ACM não se aplica a certificados importados nem a certificados de CA privada.
  public-dns: O ACM não pode usar zonas hospedadas privadas nem domínios privados para validação de domínio de certificado público.
  dns: A validação de DNS comprova o controle do domínio usando registros CNAME fornecidos pelo ACM e adicionados ao banco de dados DNS público.
  dns-reuse: Um token de validação de DNS existente pode atender a solicitações de certificado para o mesmo domínio em diferentes Regiões da AWS.
  wildcard-token: Um domínio curinga e seu domínio base recebem o mesmo registro de validação de DNS.
  email: A validação por e-mail exige que o proprietário do domínio aprove um e-mail de validação.
  http: A validação HTTP usa um redirecionamento de uma URL do domínio para um local de token controlado pelo ACM para o CloudFront.
  wildcard: Um curinga no rótulo mais à esquerda do domínio cobre um nível de subdomínio, não o domínio base nem subdomínios mais profundos.
  alb: O ACM integra-se ao Elastic Load Balancing para implantar um certificado em um balanceador de carga.
  regional-elb: Um certificado do ELB deve estar na mesma Região do seu balanceador de carga.
  cloudfront: O CloudFront exige um certificado do ACM solicitado ou importado na Região US East (N. Virginia), us-east-1.
  api-edge: Um domínio personalizado otimizado para borda do API Gateway exige um certificado em us-east-1.
  api-regional: Um domínio personalizado Regional do API Gateway exige um certificado do ACM na Região da API.
  regional-resource: Os certificados do ACM são recursos Regionais.
  retain-records: Certificados do ACM validados por DNS em uso podem ser renovados automaticamente enquanto os registros CNAME de validação permanecerem configurados.
  email-phaseout: A AWS anunciou em agosto de 2026 que a validação por e-mail será descontinuada gradualmente durante 2027.
  imported-no-renewal: O ACM não renova certificados importados; o proprietário deve obter um novo certificado do emissor e reimportá-lo antes da expiração, o que mantém o mesmo ARN.
  days-to-expiry: O ACM publica a métrica DaysToExpiry no CloudWatch duas vezes por dia para cada certificado até que ele expire.
  config-expiration-check: A regra gerenciada do AWS Config acm-certificate-expiration-check sinaliza certificados que expiram dentro de um número definido de dias, 14 por padrão.
  amazon-owned-domains: O ACM não emite certificados solicitados para nomes de domínio de propriedade da Amazon.
  route53-console-validation: Para um domínio aguardando validação de DNS, o console do ACM pode criar seu registro CNAME no Route 53 quando o Route 53 hospeda o DNS do domínio e o chamador tem permissão para gravar nessa zona hospedada.
  names-fixed: Nomes de domínio não podem ser adicionados nem removidos de um certificado do ACM existente; uma lista alterada exige um novo certificado.
cards:
  acm-001:
    q: Uma equipe precisa de TLS para um ALB público e de certificados privados confiáveis apenas em sua organização. Quais tipos de certificado do ACM se aplicam?
    a: Use um certificado público do ACM no ALB e o ACM com o AWS Private CA para os certificados privados. Os clientes privados devem confiar na CA raiz emissora. Solicitações de certificado público exigem comprovação de controle do domínio.
  acm-003:
    q: Uma equipe quer que um certificado público do ACM seja renovado sem aprovação recorrente por e-mail. Qual método de validação deve escolher?
    a: Escolha a validação de DNS e mantenha os registros CNAME públicos. A validação de DNS comprova o controle por meio desses registros; a validação por e-mail exige aprovação do proprietário.
  acm-004:
    q: Uma equipe solicita certificados do ACM para example.com e *.example.com. O curinga sozinho também cobre example.com ou a.b.example.com?
    a: Não. Um curinga cobre apenas um nível de subdomínio. Inclua o nome base separadamente; o curinga e o nome base compartilham o registro de validação de DNS do ACM.
  acm-005:
    q: Uma equipe deve anexar certificados do ACM a um ALB em eu-west-1 e a uma distribuição do CloudFront. Onde os certificados devem ser solicitados?
    a: Em `eu-west-1` para o ALB e em `us-east-1` para o CloudFront. O ELB usa um certificado da própria Região; o CloudFront exige US East (N. Virginia).
  acm-006:
    q: Uma equipe hospeda um domínio personalizado Regional do API Gateway em eu-west-1, mas selecionou um certificado do ACM em us-east-1. O que ela deve alterar?
    a: Use um certificado do ACM na Região da API, `eu-west-1`. O requisito de `us-east-1` aplica-se a domínios personalizados otimizados para borda.
  acm-007:
    q: Um certificado público do ACM pode usar uma zona hospedada privada do Route 53 para comprovar o controle do domínio?
    a: Não. A validação de certificado público do ACM não pode usar uma zona hospedada privada nem um domínio privado. Publique o CNAME de validação de DNS no DNS público.
  acm-021:
    q: Certificados de terceiros importados para o ACM devem disparar um alerta 30 dias antes de expirar. O que atende com o menor esforço?
    a: A regra gerenciada do AWS Config acm-certificate-expiration-check com daysToExpiration definido como 30, enviando a não conformidade para o SNS. O ACM nunca renova certificados importados, portanto eles precisam desse monitoramento. Um alarme do CloudWatch em DaysToExpiry também funciona.
  acm-028:
    q: O ACM pode emitir um certificado solicitado para um domínio de propriedade da Amazon?
    a: Não. Solicite certificados para domínios que você controla.
  acm-030:
    q: Um certificado público do AWS Certificate Manager está aguardando validação de DNS para um domínio hospedado no Amazon Route 53. Como um desenvolvedor pode publicar o registro de validação pelo console do ACM?
    a: Escolha `Create records in Route 53` e confirme a criação do registro. O chamador deve ter permissão para gravar na zona hospedada do domínio.
  acm-043:
    q: Um certificado emitido do AWS Certificate Manager precisa cobrir mais um nome de domínio. Ele pode ser editado?
    a: |-
      Não. Solicite um novo certificado com a lista completa de nomes e valide-o.
      Em seguida, substitua o antigo onde ele estiver em uso.
diagrams:
  acm-dns-issuance:
    title: Validação de DNS e anexo ao ALB com o Route 53
    nodes:
      request:
        label: Solicitar
        sub: Escolher validação de DNS
      dns:
        label: Publicar CNAME
        sub: Exemplo de DNS público
      issue:
        label: Emitir certificado
    steps:
      - Publique o CNAME fornecido pelo ACM na zona DNS pública.
      - O ACM comprova o controle do domínio antes de emitir o certificado.
      - Anexe o certificado a um ALB na mesma Região.
---
O ACM emite e gerencia certificados para TLS, o protocolo que autentica servidores e criptografa o tráfego cliente-servidor. Um certificado vincula uma identidade a uma chave pública. Uma autoridade de certificação (CA) assina esse vínculo para que os clientes possam decidir se confiam nele.

### Como funciona

1. Escolha o tipo de certificado. Certificados públicos atendem a endpoints públicos; certificados privados dependem de uma CA raiz confiável pelos seus clientes. Um armazenamento de confiança é a coleção de certificados de CA confiáveis do cliente.
2. Para um certificado público emitido pelo ACM, comprove o controle de cada domínio solicitado. Com o DNS, o diretório de registros de domínio, publique o registro CNAME fornecido pelo ACM. Um CNAME aponta um nome DNS para outro. O registro deve estar no DNS público, não em uma zona hospedada privada. Para um domínio aguardando validação cujo DNS esteja hospedado no Route 53, use a ação `Create records in Route 53` no console do ACM se você tiver permissão para gravar nessa zona hospedada.
3. Aguarde a emissão e anexe o certificado ao endpoint integrado. Solicite-o na Região exigida por esse endpoint.
4. Mantenha os registros de validação configurados para renovação futura. O token de DNS pode atender a solicitações para o mesmo domínio em diferentes Regiões, mas cada certificado continua sendo um recurso Regional separado.

| Tipo de certificado | Confiança | Uso |
|---|---|---|
| Público | Principais navegadores e SOs confiam nele. | Endpoints públicos, como um ALB. |
| Privado | Clientes devem confiar na sua CA raiz. | Serviços internos usando ACM com AWS Private CA. |
| Importado | Fornecido de fora do ACM. | Certificado existente para serviço integrado. |

| Método de validação | Prova exigida | Escopo |
|---|---|---|
| DNS | Publicar o CNAME do ACM. | Domínios públicos, incluindo solicitações com curinga. |
| E-mail | Aprovar o e-mail de validação. | Fluxos legados em descontinuação durante 2027. |

| Endpoint | Região do certificado |
|---|---|
| ALB | Mesma Região do balanceador de carga. |
| CloudFront | `us-east-1`. |
| Domínio personalizado Regional do API Gateway | Mesma Região da API. |
| Domínio personalizado otimizado para borda do API Gateway | `us-east-1`. |

### Dicas para a prova

- Se a questão mencionar publicar um registro de validação do ACM para um domínio hospedado no Route 53, pense em `Create records in Route 53` no console do ACM, porque essa opção cria o registro quando o chamador tem permissão de gravação na zona.
- Se a questão mencionar solicitar um certificado para um domínio de propriedade da Amazon, pense em falha na solicitação, porque o ACM não emite certificados para esses nomes.
- Se a questão mencionar que navegadores públicos e clientes internos precisam de confiança diferente, pense em certificados públicos do ACM e certificados de CA privada, porque a confiança privada precisa ser instalada nos armazenamentos de confiança dos clientes.
- Se a questão mencionar renovar sem aprovação repetida por e-mail, pense em validação de DNS, porque registros CNAME públicos fornecem comprovação reutilizável de controle do domínio.
- Se a questão mencionar que um certificado não está disponível para um endpoint, pense na Região dele, porque ALB e APIs Regionais precisam de certificados locais, enquanto CloudFront e domínios de API otimizados para borda usam `us-east-1`.

### Para lembrar

- A criação de registro no Route 53 pelo console do ACM exige permissão para gravar na zona hospedada.
- `*.example.com` cobre um nível de subdomínio. Não cobre `example.com` nem `a.b.example.com`.
- O curinga e o nome base compartilham um registro de validação de DNS; o token funciona entre Regiões.
- A validação de domínio de certificado público não se aplica a certificados importados nem a certificados de CA privada.

> **Pegadinha:** Compartilhar um registro de validação de DNS não amplia a cobertura de nomes de um curinga. Solicite o domínio base separadamente quando ele também precisar de cobertura.

> **Pegadinha:** Um certificado privado não passa a ter confiança pública apenas por ser gerenciado pelo ACM. Os clientes devem confiar na CA raiz privada.
