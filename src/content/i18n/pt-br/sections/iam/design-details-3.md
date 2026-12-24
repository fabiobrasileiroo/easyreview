---
source: d0902b939193
title: Confiança do IAM, perfis de instância e detalhes de políticas
facts:
  principal-org-id: Uma política de confiança de perfil pode usar a chave de condição aws:PrincipalOrgID para restringir a assunção a entidades principais de uma AWS Organization específica.
  profile-creation: O console cria um perfil de instância com o mesmo nome para um perfil do IAM do EC2; usuários de CLI e API criam o perfil de instância separadamente.
  profile-remove-delay: A remoção de um perfil do IAM de um perfil de instância pode levar até uma hora para entrar em vigor, por isso a AWS recomenda substituir o perfil de instância da instância para alterar suas permissões.
  sid-identifier: Em uma política do IAM, Sid é um identificador opcional para uma instrução.
  launch-ami: ec2:RunInstances oferece suporte a permissões de recursos em ARNs de imagem e a condições como ec2:Owner para restringir a seleção de AMI.
cards:
  iam-156:
    q: Como uma política de confiança de perfil do IAM pode permitir a assunção por qualquer conta em uma AWS Organization específica sem listar todos os IDs de conta?
    a: Exija a chave de condição `aws:PrincipalOrgID` correspondente ao ID da organização na política de confiança do perfil.
  iam-125:
    q: Como um perfil de instância do IAM é criado quando um perfil do EC2 é configurado no console em comparação com a CLI ou API?
    a: O console cria um perfil de instância com o mesmo nome; usuários de CLI e API o criam separadamente.
  iam-147:
    q: Um administrador removeu um perfil do IAM de um perfil de instância do EC2, mas a instância ainda mantém as permissões antigas. Por quê, e o que a AWS recomenda fazer em vez disso?
    a: A remoção de um perfil do IAM de um perfil de instância pode levar até uma hora para entrar em vigor. Para alterar as permissões de uma instância, substitua seu perfil de instância.
  iam-136:
    q: O que Sid identifica em uma instrução de política do IAM?
    a: É um identificador opcional para a instrução.
  iam-036:
    q: Uma equipe permite execuções no EC2, mas quer restringir as imagens de máquina usadas pelos desenvolvedores. Qual mecanismo do IAM se aplica?
    a: Restrinja as permissões de ec2:RunInstances a ARNs de imagens aprovadas ou use condições suportadas, como ec2:Owner. Uma AMI é a imagem usada para executar uma instância.
---
Políticas do IAM e perfis do EC2 têm detalhes que afetam quem pode assumir um perfil, como suas permissões chegam a uma instância e quais AMIs uma conta pode iniciar.

### Como funciona

1. Adicione a chave de condição `aws:PrincipalOrgID` à política de confiança de um perfil para restringir a assunção a entidades principais de uma AWS Organization específica.
2. Conecte um perfil do EC2 por meio de um perfil de instância. O console cria um perfil de instância com o mesmo nome do perfil do IAM; usuários de CLI e API criam o perfil de instância separadamente.
3. A remoção de um perfil do IAM de um perfil de instância pode levar até uma hora para entrar em vigor. A AWS recomenda substituir o perfil de instância da instância para alterar suas permissões.
4. Use `Sid` como um identificador opcional para uma instrução de política.
5. Restrinja as permissões de `ec2:RunInstances` a ARNs de imagem ou use condições como `ec2:Owner` para limitar a seleção de AMI.

### Dicas para a prova

- Se a questão mencionar que um perfil deve confiar em entidades principais de uma AWS Organization sem listar IDs de conta, pense em `aws:PrincipalOrgID` na política de confiança, porque ela restringe a assunção a entidades principais dessa organização.
- Se a questão comparar a configuração de um perfil do EC2 pelo console versus CLI ou API, pense na criação automática do perfil de instância apenas no console, porque usuários de CLI e API criam o perfil de instância separadamente.
- Se a questão mencionar que uma instância EC2 ainda tem permissões antigas após a remoção de um perfil do IAM do seu perfil de instância, pense em até uma hora para a alteração entrar em vigor, porque a AWS recomenda substituir o perfil de instância para alterar permissões.
- Se a questão perguntar o que `Sid` faz em uma política, pense em identificador opcional de instrução.
- Se a questão mencionar que execuções no EC2 devem usar imagens de máquina aprovadas, pense em permissões de recurso de `ec2:RunInstances` em ARNs de imagem ou condições como `ec2:Owner`, porque elas restringem a seleção de AMI.

### Para lembrar

- O console cria um perfil de instância com o mesmo nome de um perfil do EC2; usuários de CLI e API o criam separadamente.
- Remover um perfil do IAM de um perfil de instância pode levar até uma hora para entrar em vigor.
- `Sid` é opcional.

> **Pegadinha:** Remover um perfil do IAM de um perfil de instância não é uma forma imediata de alterar as permissões da instância. A alteração pode levar até uma hora, por isso a AWS recomenda substituir o perfil de instância.
