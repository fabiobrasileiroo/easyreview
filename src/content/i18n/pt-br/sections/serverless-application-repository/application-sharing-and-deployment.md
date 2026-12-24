---
source: 76f8c31dcb03
title: Compartilhamento e implantação de aplicações
facts:
  serverless-definition: Tecnologias serverless permitem que os clientes executem código e integrem aplicações sem gerenciar servidores.
  purpose: O AWS Serverless Application Repository permite que desenvolvedores encontrem, implantem e publiquem aplicações serverless.
  sam-template: Os publicadores definem aplicações com um template do AWS SAM e podem publicar usando o console, a SAM CLI ou um AWS SDK.
  public-copy: Quando uma aplicação pública é implantada em outra Região, o repositório copia os artefatos de implantação para um bucket do S3 nessa Região e atualiza as referências do template.
  nested-definition: Uma aplicação aninhada faz parte de uma aplicação serverless maior.
  capability-review: O repositório verifica os templates em busca de perfis do IAM, políticas de recursos e aplicações aninhadas, e exige o reconhecimento das capacidades aplicáveis antes da implantação.
  iam-capability: Recursos do IAM especificados exigem CAPABILITY_IAM ou CAPABILITY_NAMED_IAM.
  resource-policy: Determinadas políticas de recursos exigem CAPABILITY_RESOURCE_POLICY.
  changeset-definition: Um change set do CloudFormation exibe uma prévia das alterações propostas na stack antes da execução.
  stack-definition: Uma stack do CloudFormation é uma coleção de recursos da AWS gerenciados como uma única unidade.
  policy-scope: Para aplicações compartilhadas de forma privada, as políticas de aplicação do repositório concedem ou negam acesso a contas da AWS, não a usuários individuais de uma conta.
cards:
  serverless-application-repository-001:
    q: Onde uma equipe pode encontrar, publicar e implantar aplicações serverless reutilizáveis?
    a: AWS Serverless Application Repository. Os publicadores definem aplicações usando templates do AWS SAM.
diagrams:
  repository-cli-deployment:
    title: Implantar uma aplicação do repositório com a CLI
    nodes:
      review:
        label: Revisar
        sub: Capacidades necessárias
      create:
        label: Criar change set
        sub: Reconhecer capacidades
      execute:
        label: Executar change set
    steps:
      - Revise as capacidades necessárias e crie o change set com essas capacidades.
      - Execute o change set para implantar a aplicação.
---
O AWS Serverless Application Repository ajuda equipes a encontrar, publicar e implantar aplicações serverless, que usam serviços que executam código sem gerenciar servidores. Um publicador fornece um template do AWS Serverless Application Model (SAM), um arquivo que define os recursos da AWS da aplicação, para que outros possam reutilizar a aplicação.

### Como funciona

1. Defina a aplicação em um template do SAM e publique-a com o console, a SAM CLI ou um AWS SDK.
2. Quando uma aplicação pública é implantada em outra Região, o repositório copia seus artefatos de implantação, como o código, para um bucket do S3 nessa Região e atualiza as referências do template.

### Dicas para a prova

- Se a questão mencionar encontrar e implantar uma aplicação serverless reutilizável, pense em AWS Serverless Application Repository, pois ele permite que desenvolvedores encontrem, implantem e publiquem aplicações.

### Para lembrar

- Para aplicações compartilhadas de forma privada, as políticas de aplicação concedem ou negam acesso a contas da AWS, não a usuários individuais de uma conta.

> **Pegadinha:** Implantar uma aplicação pública em outra Região não lê os artefatos do publicador no local original. O repositório os copia para um bucket do S3 na Região de implantação e reescreve as referências do template.
