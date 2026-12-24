---
source: "5512e8845347"
title: Escolhendo um método de acesso
facts:
  console: O AWS Management Console é uma aplicação baseada na web que fornece acesso centralizado a todos os consoles individuais dos serviços da AWS, com busca, notificações, AWS CloudShell e informações de conta e faturamento.
  cli: A AWS Command Line Interface (AWS CLI) é uma ferramenta de código aberto para interagir com serviços da AWS por meio de comandos em um shell de linha de comando, com funcionalidade equivalente à do console.
  sdks: Os AWS SDKs fornecem APIs específicas de cada linguagem e lidam com detalhes de conexão, como cálculo de assinaturas, novas tentativas de requisições e tratamento de erros.
  iac: Com o AWS CloudFormation, você descreve os recursos da AWS desejados em um modelo, e o CloudFormation os provisiona e configura, gerenciando as dependências entre eles.
cards:
  management-console-001:
    q: Quais são as principais formas de acessar e operar serviços da AWS?
    a: |-
      - AWS Management Console (web)
      - AWS CLI (linha de comando)
      - AWS SDKs e APIs (código)
      - Infraestrutura como código, como modelos do AWS CloudFormation
  management-console-002:
    q: Como a funcionalidade da AWS CLI se compara à do AWS Management Console?
    a: A AWS CLI fornece funcionalidade equivalente à do console por meio de comandos no shell.
  management-console-003:
    q: A aplicação Python de um desenvolvedor precisa criar objetos no Amazon S3. Como ela deve chamar a AWS?
    a: Por meio do AWS SDK for Python, que lida com assinatura de requisições, novas tentativas e erros.
  management-console-005:
    q: Um usuário precisa criar um recurso uma única vez, manualmente, e visualizá-lo de forma gráfica. Qual método de acesso é adequado?
    a: O AWS Management Console.
---
A AWS oferece várias maneiras de trabalhar com os serviços, desde uma interface web até comandos, código de aplicação e modelos. Escolha o método que se adapta à forma como você quer operar.

### Como funciona

1. Use o AWS Management Console para acessar os consoles dos serviços na web.
2. Execute comandos em um shell com a AWS CLI.
3. Use um AWS SDK para chamar a AWS a partir do código por meio de uma API específica da linguagem. O SDK lida com detalhes como assinatura de requisições, novas tentativas e erros.
4. Descreva os recursos em um modelo e deixe o AWS CloudFormation provisioná-los e configurá-los, incluindo suas dependências.

### Dicas para a prova

- Se a questão mencionar uma tarefa pontual e visual, pense no console, pois ele fornece acesso web aos consoles dos serviços.
- Se a questão mencionar comandos em um script de terminal, pense na AWS CLI, pois ela executa comandos em um shell.
- Se a questão mencionar que uma aplicação chama a AWS, pense em um AWS SDK, pois ele fornece uma API específica da linguagem e lida com detalhes de conexão.
- Se a questão mencionar que um modelo descreve recursos, pense no CloudFormation, pois ele os provisiona e configura.

### Para lembrar

- O console fornece acesso a busca, notificações, AWS CloudShell e informações de conta e faturamento.
- Os AWS SDKs lidam com assinatura de requisições, novas tentativas e erros.

> **Pegadinha:** Uma aplicação não precisa do console para chamar a AWS. Ela pode usar um SDK específico da linguagem.
