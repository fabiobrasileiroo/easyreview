---
source: 4ac846fc2f49
title: Condições Deny para tags e exceções
facts:
  request-tag-values: A chave de condição aws:RequestTag/key compara o valor da tag passado em uma solicitação com os valores em uma política, permitindo que um Deny bloqueie valores fora de um conjunto aprovado.
  tag-support: aws:RequestTag está no contexto da solicitação apenas quando tags são passadas na solicitação; portanto, uma condição sobre ela funciona somente para ações que oferecem suporte a tags.
  negated-missing-key: Um operador de condição negado, como StringNotEquals, também é verdadeiro quando sua chave de condição está ausente na solicitação.
  tag-policy-no-key: A imposição de regras básicas de política de tags verifica os valores e o uso de maiúsculas e minúsculas das tags presentes; ela não bloqueia um recurso criado sem a chave de tag.
  exempt-role: Um Deny em uma SCP pode isentar um perfil escolhido usando uma condição negada, como StringNotLike, em aws:PrincipalArn.
  conditions-and: Todos os operadores e chaves de condição em uma instrução de política são combinados com um AND lógico; portanto, a instrução se aplica apenas quando todos eles correspondem.
  protect-tags: A ação ec2:DeleteTags oferece suporte à chave de condição aws:TagKeys; portanto, um Deny pode proteger uma chave de tag escolhida em recursos do EC2.
cards:
  organizations-075:
    q: Novas instâncias do EC2 podem usar apenas dois valores para a tag `Environment`. Como uma política de controle de serviços pode bloquear outros valores?
    a: |-
      Negue `ec2:RunInstances` com `StringNotEquals` em `aws:RequestTag/Environment` e os valores aprovados.
      Uma inicialização sem a tag também é negada, pois um operador negado corresponde a uma chave ausente.
  organizations-076:
    q: A tag `CostCenter` deve ser obrigatória em novos recursos e conter apenas valores aprovados. A imposição de uma política de tags do AWS Organizations é suficiente?
    a: |-
      Não. A imposição básica verifica os valores e o uso de maiúsculas e minúsculas das tags presentes, cobrindo apenas a segunda necessidade.
      Adicione uma SCP que negue a criação quando `aws:RequestTag/CostCenter` for nulo.
  organizations-077:
    q: Uma SCP nega uma alteração nas configurações de segurança para todos, mas um perfil central ainda precisa fazê-la. Como o perfil é isentado?
    a: Adicione uma condição ao Deny que exclua seu ARN, com um operador negado em `aws:PrincipalArn`.
  organizations-078:
    q: "Uma instrução Deny de SCP tem duas condições: a Região não é aprovada e o tipo de instância não é aprovado. Uma inicialização em uma Região aprovada com um tipo não aprovado tem sucesso. Por quê?"
    a: |-
      As condições em uma instrução são combinadas com AND, portanto ambas devem corresponder.
      Escreva uma instrução Deny para cada regra.
  organizations-079:
    q: As equipes não devem remover a tag `DataOwner` de recursos do EC2 nas contas-membro. O que a organização pode usar?
    a: Uma SCP que negue `ec2:DeleteTags` quando `aws:TagKeys` contiver `DataOwner`.
---
Uma política de controle de serviços (SCP) no AWS Organizations geralmente funciona por meio de instruções Deny com condições. Um pequeno erro na condição deixa uma solicitação passar ou bloqueia todo mundo. Esta seção aborda condições em tags, exceções para um perfil e regras que precisam ser impostas individualmente.

### Como funciona

1. Escreva uma instrução Deny para cada regra. Todas as condições em uma instrução precisam corresponder antes que ela negue.
2. Para controlar valores de tag, compare `aws:RequestTag/<key>` com os valores aprovados. Para exigir a chave, teste se é nula.
3. Para proteger uma tag posteriormente, negue a ação que a remove para essa chave de tag.
4. Para permitir uma exceção, exclua o ARN do perfil da instrução Deny.

### Dicas para a prova

- Se a questão mencionar que recursos estão sendo criados sem uma tag obrigatória mesmo existindo uma política de tags, pense em uma SCP com uma condição `Null`, pois regras básicas de política de tags não exigem chaves.
- Se a questão mencionar bloquear uma solicitação que viole qualquer uma de várias regras, pense em instruções Deny separadas, pois condições em uma mesma instrução são combinadas com AND.
- Se a questão mencionar que apenas um perfil de administração pode fazer isso, pense em `aws:PrincipalArn` no Deny, pois ele exclui esse perfil.

### Para lembrar

- Condições em uma instrução: AND. Várias regras: várias instruções Deny.
- Política de tags: valor e maiúsculas/minúsculas. SCP com `Null`: a chave deve existir.
- Exceção para um perfil: `aws:PrincipalArn` negado no Deny.

> **Pegadinha:** Duas condições negadas em um único Deny não significam "qualquer uma das duas". A solicitação é negada apenas quando ambas são violadas.
