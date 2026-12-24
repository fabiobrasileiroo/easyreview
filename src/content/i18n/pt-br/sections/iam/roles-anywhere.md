---
source: b8f3b7f71800
title: IAM Roles Anywhere
facts:
  purpose: O IAM Roles Anywhere permite que cargas de trabalho fora da AWS se autentiquem com certificados X.509, assumam um perfil do IAM e recebam credenciais temporárias.
  trust-anchor: Uma âncora de confiança (trust anchor) estabelece confiança com sua autoridade certificadora e referencia o AWS Private CA ou um certificado de CA externa.
  role-trust: A política de confiança do perfil do IAM deve confiar no serviço IAM Roles Anywhere para que cargas de trabalho fora da AWS possam assumir o perfil do IAM.
  profile: Um perfil (profile) restringe o que uma carga de trabalho pode fazer com as credenciais temporárias aplicando políticas gerenciadas do IAM.
  effective: Políticas de sessão reduzem as permissões concedidas pelas políticas de identidade de um perfil do IAM; uma ação deve ser permitida por ambas.
  policy-limits: Limites de permissões (permissions boundaries) aplicáveis e SCPs da organização restringem ainda mais as permissões da identidade, e uma negação explícita prevalece sobre uma permissão.
  credential-process: O auxiliar de credenciais do IAM Roles Anywhere retorna credenciais temporárias no formato JSON esperado pela configuração credential_process do arquivo de configuração compartilhado da AWS, para que a AWS CLI e os SDKs possam usá-las por meio de um perfil.
cards:
  iam-141:
    q: Servidores on-premises precisam de acesso à AWS sem chaves de acesso de longo prazo, e a empresa já opera uma PKI privada. Qual serviço se aplica?
    a: IAM Roles Anywhere. Os servidores apresentam certificados X.509 de uma CA confiável e recebem credenciais temporárias.
  iam-142:
    q: O que você cria no IAM Roles Anywhere para confiar em uma autoridade certificadora?
    a: Uma âncora de confiança (trust anchor), que referencia o AWS Private CA ou um certificado de CA externa.
  iam-143:
    q: Uma carga de trabalho on-premises usando o IAM Roles Anywhere falha ao assumir um perfil do IAM mesmo com um certificado válido. O que a política de confiança do perfil do IAM deve conter?
    a: Uma instrução que confie no principal de serviço do IAM Roles Anywhere.
  iam-144:
    q: O que uma política de confiança de perfil do IAM deve permitir para que uma carga de trabalho on-premises use o IAM Roles Anywhere com seu certificado?
    a: Ela deve confiar no serviço IAM Roles Anywhere para assumir o perfil do IAM. A carga de trabalho poderá então receber credenciais temporárias.
  iam-235:
    q: Um programa em um servidor on-premises usa o AWS SDK com uma chave de acesso em um perfil. O IAM Roles Anywhere deve substituir a chave sem alterar o código. Como?
    a: |-
      Defina `credential_process` no perfil de configuração compartilhado para o auxiliar de credenciais do Roles Anywhere.
      O SDK e a CLI executam o auxiliar e usam as credenciais temporárias que ele retorna.
---
O IAM Roles Anywhere oferece às cargas de trabalho fora da AWS o mesmo modelo de credenciais temporárias dos perfis do IAM dentro da AWS, usando certificados em vez de chaves armazenadas.

### Como funciona

1. Crie uma âncora de confiança (trust anchor) para sua CA (AWS Private CA ou uma CA externa).
2. Crie um perfil do IAM cuja política de confiança confie no serviço IAM Roles Anywhere.
3. Crie um perfil que liste os perfis do IAM e políticas de sessão opcionais.
4. A carga de trabalho assina uma solicitação com a chave privada de seu certificado e recebe credenciais temporárias.

### Dicas para a prova

- Se a questão mencionar servidor on-premises, sem chaves de usuário do IAM, pense em Roles Anywhere com certificados X.509.
- Se a questão mencionar limitar ainda mais a sessão, pense em políticas de sessão do perfil.
- Se a questão mencionar manter o código e remover a chave de acesso armazenada em um servidor on-premises, pense no auxiliar do Roles Anywhere em `credential_process`, porque o SDK e a CLI o leem a partir do perfil.

### Para lembrar

- Âncora de confiança, política de confiança do perfil do IAM, perfil.
- As permissões são uma interseção, e SCPs e limites de permissões ainda se aplicam.

> **Pegadinha:** O certificado deve vir de uma CA registrada como âncora de confiança. Um certificado escolhido por conta própria não é confiável.
