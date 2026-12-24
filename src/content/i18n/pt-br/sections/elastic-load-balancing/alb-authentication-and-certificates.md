---
source: b81d9d204c9e
title: Autenticação e certificados no ALB
facts:
  auth-offload: Um Application Load Balancer pode autenticar usuários antes de rotear solicitações, para que as aplicações não precisem implementar o login por conta própria.
  auth-idps: A autenticação do ALB funciona diretamente com provedores de identidade compatíveis com OIDC ou com user pools do Amazon Cognito para login social (Amazon, Facebook, Google) e identidades corporativas SAML, OIDC ou OAuth.
  auth-https: As ações de regra de listener authenticate-cognito e authenticate-oidc têm suporte apenas em listeners HTTPS, e o ALB mantém o usuário conectado com um cookie de sessão seguro.
  sni: A lista de certificados de um listener HTTPS do ALB permite que um único balanceador de carga atenda a vários domínios na mesma porta com um certificado diferente por domínio, escolhido por meio do Server Name Indication (SNI).
  acm-new-domains: Não é possível adicionar nem remover nomes de domínio de um certificado do ACM; portanto, uma alteração exige um novo certificado.
  acm-domain-validation: O ACM exige a validação de todos os nomes de domínio ao solicitar o certificado substituto.
  alb-listener-protocols: Os listeners do Application Load Balancer oferecem suporte a HTTP e HTTPS.
  alb-listener-termination: Um listener HTTPS do Application Load Balancer descriptografa a conexão do cliente no balanceador de carga.
  listener-tls-policy: Uma política de segurança HTTPS do Application Load Balancer determina quais versões do protocolo TLS e conjuntos de cifras o listener aceita.
  tls-client-compatibility: As políticas de segurança do Application Load Balancer podem restringir versões do TLS para conformidade ou permitir cifras obsoletas necessárias para clientes legados.
  alb-certificate-sources: Um listener HTTPS do Application Load Balancer pode usar um certificado do ACM, solicitado ou importado, ou um certificado enviado para o IAM.
  acm-key-use: Quando um certificado do ACM é associado a um serviço, como um balanceador de carga, o ACM fornece a esse serviço o certificado e uma chave privada criptografada, que o serviço descriptografa por meio de uma concessão do KMS para servir TLS.
  self-signed-clients: Um certificado autoassinado criptografa a conexão, mas os clientes não confiam nele, então os navegadores exibem avisos de segurança; a AWS o aceita para testes, e não para produção.
cards:
  elastic-load-balancing-088:
    q: Onde um listener HTTPS do Application Load Balancer descriptografa o tráfego do cliente?
    a: No balanceador de carga.
  elastic-load-balancing-060:
    q: Um Application Load Balancer precisa autenticar usuários antes de encaminhar solicitações para uma aplicação. O que a equipe pode configurar?
    a: Configurar a autenticação em um listener HTTPS usando um provedor de identidade OIDC ou um user pool do Amazon Cognito.
  elastic-load-balancing-061:
    q: Uma ação authenticate-oidc do ALB falha ao salvar em um listener HTTP na porta 80. Por quê?
    a: Ações de autenticação de usuário têm suporte apenas em listeners HTTPS.
  elastic-load-balancing-062:
    q: Um único Application Load Balancer precisa atender a três sites com nomes de domínio e certificados TLS diferentes na porta 443. Como?
    a: Adicione todos os três certificados à lista de certificados do listener HTTPS; o ALB escolhe o correto com SNI.
  elastic-load-balancing-087:
    q: Um Application Load Balancer usa um certificado do ACM e uma equipe precisa de outro domínio nesse certificado. O que a equipe deve fazer?
    a: Solicitar um novo certificado do ACM com a lista de domínios revisada e validar cada domínio.
  elastic-load-balancing-089:
    q: Um Application Load Balancer deve rejeitar versões de TLS e cifras proibidas por um padrão de segurança. Qual configuração do listener controla isso?
    a: Selecionar uma política de segurança de listener HTTPS cujos protocolos e conjuntos de cifras atendam ao padrão.
  elastic-load-balancing-090:
    q: Um Application Load Balancer deve atender a um requisito de conformidade de TLS enquanto atende clientes mais antigos. O que a equipe deve verificar antes de alterar a política?
    a: Verificar se a política atende às restrições de protocolo exigidas e oferece suporte às cifras de que esses clientes precisam.
  elastic-load-balancing-146:
    q: Um certificado TLS de terceiros precisa estar no ACM antes que um listener HTTPS do Application Load Balancer possa usá-lo?
    a: Não. Ele pode ser importado para o ACM ou enviado para o IAM.
  elastic-load-balancing-158:
    q: Um site HTTPS com certificado autoassinado exibe avisos no navegador. O tráfego é criptografado e o que remove os avisos?
    a: |-
      Sim, é criptografado.
      Use um certificado de uma autoridade certificadora confiável, como um certificado público do ACM, pois os clientes não conseguem verificar um certificado autoassinado.
---
Um Application Load Balancer pode executar duas tarefas que as aplicações frequentemente repetem: autenticar usuários e servir o certificado TLS correto para cada domínio.

### Como funciona

1. Adicione uma ação `authenticate-cognito` ou `authenticate-oidc` antes da ação `forward` em uma regra de listener HTTPS.
2. Usuários não autenticados são redirecionados para o provedor de identidade; após o login, o ALB define um cookie de sessão seguro.
3. Para vários domínios, adicione seus certificados à lista de certificados do listener HTTPS; o nome de host SNI do cliente seleciona o certificado.
4. Selecione uma política de segurança para as versões do protocolo TLS e conjuntos de cifras do listener, os algoritmos criptográficos usados pela conexão. Verifique tanto os requisitos de conformidade quanto as capacidades dos clientes que precisam se conectar.

### Dicas para a prova

- Se a questão mencionar exigir versões e cifras TLS específicas, pense em uma política de segurança de listener HTTPS, pois ela determina o que os clientes podem negociar.
- Se a questão mencionar que uma política TLS mais rigorosa interrompe clientes mais antigos, pense em compatibilidade de protocolo e cifras, pois a política selecionada também deve oferecer suporte a esses clientes.
- Se a questão mencionar que um ALB deve descriptografar o tráfego HTTPS do cliente, pense em um listener HTTPS, pois ele encerra a conexão do cliente.
- Se a questão mencionar que administradores de instância não devem ver a chave privada TLS, pense em um certificado do ACM no balanceador de carga, pois a chave não precisa ficar nas instâncias.
- Se a questão mencionar adicionar um domínio a um certificado do ACM, pense em solicitar e validar um novo certificado, pois certificados existentes não podem alterar seus nomes de domínio.
- Se a questão mencionar autenticar usuários no balanceador de carga, identidades sociais ou corporativas, sem alterações na aplicação, pense em autenticação no ALB com Cognito ou OIDC.
- Se a questão mencionar vários domínios HTTPS em um único balanceador de carga, pense na lista de certificados com SNI.

### Para lembrar

- Os listeners do ALB oferecem suporte a HTTP e HTTPS.
- Ações de autenticação precisam de um listener HTTPS.
- Os user pools do Cognito trazem identidades sociais e SAML; IdPs OIDC conectam-se diretamente.
- O SNI permite que um único listener atenda a vários certificados.
- Os certificados do listener vêm do ACM ou do IAM.

> **Pegadinha:** O login no balanceador de carga é uma ação de regra de listener do Application Load Balancer, e apenas em HTTPS. Um listener HTTP, ou um tipo de balanceador de carga sem regras de listener para isso, não pode fazê-lo.
