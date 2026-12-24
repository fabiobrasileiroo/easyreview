---
source: 49a314493529
title: Conceitos básicos do RAM
facts:
  share: O AWS Resource Access Manager compartilha recursos compatíveis entre contas da AWS, dentro de uma organização ou com unidades organizacionais.
  ram-purpose: O AWS RAM compartilha recursos compatíveis entre contas, organizações, unidades organizacionais e, para alguns tipos de recursos, perfis e usuários do IAM.
  ram-ownership: A conta proprietária mantém a propriedade dos recursos compartilhados.
  stacksets-deploy: O AWS CloudFormation StackSets cria, atualiza ou exclui stacks em várias contas da AWS e Regiões a partir de um template comum em uma única operação.
cards:
  resource-access-manager-010:
    q: Uma empresa quer que uma conta compartilhe sub-redes com outras contas de sua organização em vez de copiá-las. Qual serviço é adequado?
    a: AWS Resource Access Manager (RAM).
  resource-access-manager-011:
    q: Uma equipe está comparando o AWS RAM e o AWS CloudFormation StackSets para várias contas. Qual deles compartilha um recurso compatível existente e qual implanta stacks em cada conta?
    a: O AWS RAM compartilha acesso a um recurso próprio. O AWS CloudFormation StackSets implanta stacks a partir de um template entre contas e Regiões.
---
O AWS Resource Access Manager (RAM) permite que contas compartilhem recursos em vez de criar cópias em cada conta.

### Como funciona

1. A conta proprietária cria um compartilhamento de recursos.
2. Ela especifica os recursos e as contas ou unidades organizacionais com as quais compartilhar.
3. As outras contas usam os recursos diretamente.

### Dicas para a prova

- Se a questão mencionar compartilhar recursos entre contas sem duplicá-los, pense em AWS RAM.

### Para lembrar

- Compartilha recursos compatíveis entre contas e OUs.

> **Pegadinha:** O RAM compartilha recursos existentes; ele não os copia para outras contas.
