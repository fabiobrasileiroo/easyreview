---
source: a8617813d72c
title: ID externo e condições de MFA
facts:
  external-purpose: Um ID externo ajuda a evitar que um fornecedor que atende vários clientes seja induzido a usar sua autoridade para o cliente errado, o problema do confused deputy (representante confundido).
  external-unique: O fornecedor atribui um ID externo exclusivo por cliente e inclui o valor correto nas solicitações AssumeRole.
  external-condition: A política de confiança do cliente exige a entidade principal do fornecedor e verifica sts:ExternalId.
  external-not-secret: A AWS não trata um ID externo como um segredo.
  mfa-trust: Uma política de confiança de perfil pode exigir Bool aws:MultiFactorAuthPresent true para AssumeRole autenticado com MFA.
  mfa-parameters: Para MFA com AssumeRole, o chamador fornece SerialNumber para o dispositivo e TokenCode para seu código de uso único.
  mfa-key-absence: aws:MultiFactorAuthPresent fica ausente em solicitações com chaves de acesso de longo prazo e não é fornecida para identidades federadas.
  mfa-deny-ifexists: Um Deny com BoolIfExists aws:MultiFactorAuthPresent false rejeita solicitações temporárias sem MFA e solicitações com chaves de acesso de longo prazo.
  mfa-allow-ifexists: Uma instrução Allow que usa BoolIfExists com aws:MultiFactorAuthPresent definido como true também corresponde a solicitações em que a chave de contexto de MFA está ausente, pois IfExists é avaliado como true para chaves ausentes.
  role-arn-not-secret: O ARN de um perfil do IAM pode ser descoberto ou adivinhado; mantê-lo privado não evita o problema do confused deputy entre contas.
cards:
  iam-012:
    q: Um fornecedor atende vários clientes e assume um perfil do IAM em cada conta. Como um cliente pode reduzir o risco de confused deputy?
    a: Exija a entidade principal do fornecedor e seu ID externo exclusivo do cliente na política de confiança do perfil. O fornecedor deve passar o ExternalId correspondente para AssumeRole.
  iam-013:
    q: Um usuário do IAM deve se autenticar com MFA antes de assumir um perfil sensível. Como o perfil deve impor isso?
    a: Exija aws:MultiFactorAuthPresent true na política de confiança do perfil. O chamador de AssumeRole fornece SerialNumber e TokenCode.
  iam-048:
    q: Um ID externo em uma política de confiança do IAM é uma senha que deve ser mantida em segredo?
    a: Não. Ele distingue o contexto do cliente do fornecedor. A AWS não o trata como um segredo.
  iam-049:
    q: Uma política do IAM deve negar solicitações sem MFA, incluindo chamadas assinadas com chaves de acesso de longo prazo. Qual condição trata uma chave de MFA ausente?
    a: Deny com BoolIfExists em aws:MultiFactorAuthPresent definido como false. A chave fica ausente em solicitações com chaves de longo prazo.
  iam-154:
    q: Uma instrução Allow do IAM usa BoolIfExists com aws:MultiFactorAuthPresent definido como true. Ela bloqueia solicitações assinadas com chaves de acesso de longo prazo?
    a: Não. Como `aws:MultiFactorAuthPresent` está ausente para chaves de acesso de longo prazo, `BoolIfExists` é avaliado como true e permite a solicitação. Use `Bool` em Allow ou `Deny` com `BoolIfExists` false.
  iam-159:
    q: Um fornecedor assume um perfil do IAM para cada cliente. Manter o ARN do perfil do cliente confidencial pode substituir a condição de ID externo na política de confiança do IAM?
    a: Não. O ARN de um perfil pode ser descoberto ou adivinhado. Exija a entidade principal pretendida do fornecedor e seu ID externo exclusivo do cliente na política de confiança.
---
IDs externos distinguem os clientes de um fornecedor durante a assunção de um perfil. Eles resolvem o problema do confused deputy (representante confundido), no qual alguém engana um serviço com autoridade legítima para que a utilize para o cliente errado. Condições de MFA exigem autenticação adicional antes de acessos sensíveis.

### Como funciona

1. Um fornecedor que atende vários clientes atribui a cada um um ID externo exclusivo. O perfil do cliente confia na entidade principal do fornecedor e exige um `sts:ExternalId` correspondente.
2. O fornecedor chama `AssumeRole` com o `ExternalId` daquele cliente. A condição vincula a solicitação ao contexto do cliente; o valor não é um segredo da AWS. O ARN de um perfil também pode ser descoberto ou adivinhado, portanto sua confidencialidade não substitui essas verificações na política de confiança.
3. Para um usuário do IAM que exige MFA, a política de confiança do perfil pode exigir que `aws:MultiFactorAuthPresent` seja true. O chamador fornece `SerialNumber` e `TokenCode` para `AssumeRole`.

### Dicas para a prova

- Se a questão mencionar que um fornecedor pode se confundir entre seus clientes, pense em um ID externo exclusivo do cliente na confiança do perfil, pois confiar apenas na conta do fornecedor não identifica o contexto do cliente.
- Se a questão mencionar que um usuário do IAM deve usar MFA antes da assunção, pense em uma condição de MFA na política de confiança, pois a assunção deve atender a essa condição.
- Se a questão mencionar negar acesso sem MFA incluindo chaves de longo prazo, pense em Deny com `BoolIfExists` e `aws:MultiFactorAuthPresent: false`, pois solicitações com chaves de longo prazo omitem a chave.
- Se a questão mencionar que uma política Allow com `BoolIfExists` e `aws:MultiFactorAuthPresent: true` ainda permite chaves de longo prazo sem MFA, pense em `IfExists` sendo avaliado como true quando a chave está ausente, pois chaves ausentes satisfazem `IfExists`.

### Para lembrar

- IDs externos não são senhas nem segredos.
- O ARN de um perfil é um identificador que pode ser descoberto ou adivinhado.
- `aws:MultiFactorAuthPresent` fica ausente para chaves de longo prazo e identidades federadas. Não presuma que o MFA de um provedor externo preencha essa chave do IAM.

> **Pegadinha:** Uma condição que corresponde apenas a um valor falso de MFA existente não captura uma solicitação em que a chave está ausente.
