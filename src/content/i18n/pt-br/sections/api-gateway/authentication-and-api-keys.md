---
source: 58264e3fa3f1
title: Autenticação e chaves de API
facts:
  iam: Um método de REST API configurado com AWS_IAM exige solicitações assinadas e autorizadas pelo IAM.
  signatures: A autenticação IAM de REST API oferece suporte a SigV4 e SigV4a.
  invoke: execute-api:Invoke permite chamar métodos de API implantados.
  management: As permissões de gerenciamento de API são separadas das permissões de invocação de API.
  lambda: Os autorizadores Lambda de REST API usam uma função para decidir o acesso a partir de tokens bearer ou informações da solicitação.
  cognito: As REST APIs podem usar autorizadores de grupo de usuários do Amazon Cognito para controlar o acesso de invocação.
  resource: As políticas de recursos de REST API podem permitir ou negar acesso com base em endereços IP de origem ou VPC endpoints.
  http: As HTTP APIs oferecem suporte a autorizadores IAM, autorizadores Lambda e autorizadores JWT.
  jwt: Um autorizador JWT de HTTP API valida assinaturas de token e declarações, incluindo emissor, público-alvo e expiração.
  scopes: Um token deve conter pelo menos um escopo de rota configurado na HTTP API.
  keys: As chaves de API identificam clientes para planos de uso de REST API.
  keys-not-auth: As chaves de API não devem ser usadas como autenticação ou autorização de API.
  plans: Um plano de uso associa estágios de API e chaves de API de clientes a metas de limitação de taxa e cotas de solicitações.
  aggregation: As limitações de taxa e cotas do plano de uso agregam cada chave entre os estágios de API no plano.
  key-plan: Uma chave de API pode pertencer a apenas um plano de uso para um determinado estágio de API.
  best-effort: As limitações de taxa e cotas do plano de uso são metas por melhor esforço que os clientes podem exceder; não dependa delas para controlar custos nem bloquear acesso.
  authentication: A autenticação estabelece a identidade que faz uma solicitação.
  authorization: A autorização determina se uma identidade pode executar a ação solicitada.
  sigv4a-date: O API Gateway adicionou suporte a SigV4a para REST APIs em agosto de 2025.
  resource-source-ip: Para REST APIs públicas, uma política de recursos do API Gateway pode usar a chave de condição aws:SourceIp para permitir ou negar solicitações por intervalo de IP do cliente.
  resource-vpc-source-ip: Para uma REST API privada chamada por meio de um interface VPC endpoint, aws:VpcSourceIp avalia o endereço IP original do cliente em vez de aws:SourceIp.
  http-lambda-authorizer: Um autorizador Lambda de HTTP API avalia a origem da identidade do chamador e retorna uma decisão de permissão ou negação antes que o API Gateway invoque a integração de backend.
  sts-sign: Uma solicitação assinada com credenciais temporárias do AWS STS também deve carregar o token de sessão retornado com elas, que a AWS usa para validar essas credenciais.
  authorizer-policy: Um autorizador Lambda de REST API retorna uma política do IAM e um identificador principal para o API Gateway avaliar.
  authorizer-database: Um autorizador Lambda pode recuperar credenciais de um banco de dados ao tomar sua decisão.
  authorizer-cross-account: Um autorizador Lambda de REST API pode invocar uma função em outra conta da AWS quando a função concede permissão ao API Gateway.
  usage-key-operation: CreateUsagePlanKey adiciona uma chave de API existente a um plano de uso de REST API.
  open-method: Um método de REST API do API Gateway pode usar o tipo de autorização NONE para acesso aberto sem um autorizador de método.
  rest-jwt: As REST APIs oferecem suporte a autorizadores JWT; um único autorizador pode confiar em vários emissores OIDC, não precisa de função Lambda e cada método pode exigir seus próprios escopos.
  rest-jwt-launch: Os autorizadores JWT para REST APIs foram lançados em novembro de 2026. Antes disso, uma REST API precisava de um autorizador Lambda para validar tokens de um provedor de identidade diferente do Amazon Cognito.
cards:
  api-gateway-003:
    q: Quais recursos do API Gateway autenticam ou autorizam chamadores, e o que fazem as chaves de API?
    a: REST APIs oferecem suporte a solicitações assinadas com IAM, autorizadores Lambda, autorizadores de grupo de usuários do Cognito e, desde novembro de 2026, autorizadores JWT. HTTP APIs oferecem suporte a autorizadores IAM, Lambda e JWT. As chaves de API identificam clientes de planos de uso; elas não autenticam nem autorizam chamadores.
  api-gateway-012:
    q: Uma carga de trabalho da AWS precisa invocar uma REST API do API Gateway usando sua identidade IAM. O que o método e o chamador devem usar?
    a: Defina a autorização do método como AWS_IAM, conceda execute-api:Invoke e assine as solicitações usando uma versão de assinatura AWS compatível.
  api-gateway-013:
    q: Uma equipe protege uma REST API do API Gateway apenas com chaves de API e deseja verificações robustas da identidade do chamador. O que ela deve adicionar?
    a: Um autorizador IAM, Lambda ou Cognito adequado aos clientes. As chaves de API atendem a planos de uso e não estabelecem a identidade do chamador.
  api-gateway-014:
    q: Uma HTTP API do API Gateway aceita tokens de um provedor de identidade e exige permissões de rota. Qual controle se aplica?
    a: Um autorizador JWT com o emissor e o público-alvo esperados, além de escopos de autorização de rota. O token deve conter pelo menos um escopo de rota configurado.
  api-gateway-015:
    q: Uma equipe precisa de limitação de taxa de solicitações por cliente para uma REST API do API Gateway. O que ela deve usar e o limite é garantido?
    a: Use uma chave de API e um plano de uso com uma meta de limitação de taxa. A meta opera por melhor esforço e pode ser excedida.
  api-gateway-058:
    q: Uma política de recursos de uma REST API privada do API Gateway usa aws:SourceIp para restringir o acesso por IP do cliente, mas as solicitações de instâncias VPC permitidas falham. Qual chave de condição deve ser usada no lugar?
    a: |-
      Use **aws:VpcSourceIp** para APIs privadas acessadas por meio de um interface VPC endpoint.
      Reserve `aws:SourceIp` para APIs públicas Regionais ou otimizadas para borda.
  api-gateway-059:
    q: Como um autorizador Lambda de HTTP API do API Gateway controla o acesso a uma rota?
    a: |-
      O API Gateway executa primeiro o autorizador Lambda usando a origem da identidade configurada.
      Somente quando o autorizador retorna uma decisão de permissão é que o API Gateway invoca a integração de backend.
  api-gateway-069:
    q: Como um chamador de REST API do API Gateway pode usar credenciais temporárias de perfil com autorização IAM?
    a: Assine a solicitação com as credenciais temporárias e inclua o token de sessão. O chamador também precisa de permissão para invocar o método.
  api-gateway-071:
    q: Uma REST API do API Gateway pode usar uma função de autorizador Lambda em outra conta da AWS?
    a: Sim. Conceda permissão ao API Gateway para invocar a função nessa conta.
  api-gateway-081:
    q: Qual tipo de autorização permite que um método de REST API do Amazon API Gateway ofereça acesso aberto sem um autorizador de método?
    a: NONE. O método não exige um autorizador IAM, Lambda ou Cognito.
---
Os controles de acesso do API Gateway decidem quem pode invocar uma API. A autenticação verifica a identidade do chamador; a autorização verifica quais chamadas essa identidade pode fazer. As chaves de API identificam clientes para medição de uso e metas de limitação de taxa.

### Como funciona

1. Escolha um mecanismo de acesso para o tipo de API e seus chamadores. Para um método de REST API destinado a acesso aberto, defina o tipo de autorização `NONE` para omitir um autorizador de método.
2. Para uma REST API que usa IAM, defina `AWS_IAM` no método. Conceda `execute-api:Invoke` ao chamador e exija uma solicitação assinada. Credenciais temporárias do STS podem assiná-la quando o token de sessão é incluído.
3. Use um autorizador Lambda para decisões de acesso personalizadas ou um autorizador de grupo de usuários do Cognito para usuários de REST API. Um autorizador Lambda de REST retorna uma política e pode recuperar credenciais de um banco de dados. Em HTTP APIs, um autorizador Lambda avalia a origem da identidade da solicitação e retorna uma decisão de autorização antes de o API Gateway invocar a integração; ambos os tipos de API oferecem suporte a autorizadores JWT, que validam um JSON Web Token, um token assinado que contém declarações de identidade.
4. Associe separadamente as chaves de API dos clientes e os estágios implantados a um plano de uso quando precisar de metas de solicitações e cotas por cliente. Para filtragem de IP em REST API em uma política de recursos, use `aws:SourceIp` para endpoints públicos e `aws:VpcSourceIp` para APIs privadas chamadas por meio de um VPC endpoint.

| Controle | Tipo de API | Finalidade |
|---|---|---|
| NONE | REST | Acesso aberto sem autorizador de método |
| IAM | REST e HTTP | Autorizar chamadas com identidades AWS |
| Autorizador Lambda | REST e HTTP | Executar lógica de acesso personalizada |
| Autorizador de grupo de usuários do Cognito | REST | Controlar acesso de usuários do grupo |
| Autorizador JWT | REST e HTTP | Validar JSON Web Tokens e escopos sem função |
| Chave de API e plano de uso | REST | Identificar clientes e aplicar metas |

### Dicas para a prova

- Se a questão mencionar para usar um autorizador Lambda em outra conta, pense em permissão de função entre contas, pois o API Gateway precisa ter permissão para invocá-la.
- Se a questão mencionar para adicionar uma chave de API existente a um plano de uso, pense em `CreateUsagePlanKey`, pois ela cria a associação.
- Se a questão mencionar que uma carga de trabalho da AWS deve invocar uma API com suas credenciais de perfil, pense em autorização IAM e solicitações assinadas, pois a permissão de invocação pertence à identidade AWS do chamador.
- Se a questão mencionar que uma HTTP API deve aceitar tokens de um provedor de identidade e exigir um escopo de permissão, pense em um autorizador JWT com escopos de rota, pois a validação do token e a verificação de escopo ocorrem antes da integração.
- Se a questão mencionar para medir o uso por cliente, pense em chaves de API e planos de uso, pois uma chave identifica o tráfego do cliente nos estágios desse plano.
- Se a questão mencionar para filtrar chamadores de REST API por intervalo de IP público, pense em uma política de recursos com `aws:SourceIp`; para uma API privada por meio de um VPC endpoint, pense em `aws:VpcSourceIp`, pois o VPC endpoint oculta o IP de origem original.

### Para lembrar

- O tipo de autorização `NONE` em um método de REST API permite acesso aberto sem autorizador de método.
- Chamadas IAM em REST oferecem suporte às assinaturas SigV4 e SigV4a. O suporte a SigV4a foi adicionado em agosto de 2025.
- Uma rota JWT com escopos exige pelo menos um escopo correspondente no token.
- Autorizadores JWT funcionam em HTTP APIs e, desde novembro de 2026, em REST APIs.
- Uma chave pertence a no máximo um plano de uso para um determinado estágio.
- As cotas de planos de uso operam por melhor esforço e podem ser excedidas.

> **Pegadinha:** Uma chave de API não é prova da identidade do chamador. Ela também não cria um limite rígido de gastos nem um teto garantido de solicitações.
