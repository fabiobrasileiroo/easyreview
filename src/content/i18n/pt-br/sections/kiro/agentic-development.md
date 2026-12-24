---
source: 0fd7645963fe
title: Desenvolvimento agêntico com o Kiro
facts:
  what: O Kiro é um ambiente de desenvolvimento agêntico que ajuda desenvolvedores a planejar, criar, testar e entregar software, com codificação agêntica, chat e suporte ao Model Context Protocol (MCP).
  q-developer: Novas inscrições para os plugins de IDE do Amazon Q Developer terminaram em 15 de maio de 2026, e os plugins atingem o fim do suporte em 30 de abril de 2027; a AWS recomenda o Kiro para recursos semelhantes.
  assistant: O auxílio ao desenvolvimento de software é atendido por um assistente de IA como o Kiro, sem a necessidade de criar sua própria aplicação no Amazon Bedrock.
  chat-context: Você pode anexar documentos a um prompt de chat do Kiro como contexto, e o Kiro também pode ler arquivos diretamente do seu sistema de arquivos.
  toolkit: O Agent Toolkit for AWS fornece a agentes de codificação existentes, como o Kiro, skills e uma conexão com o AWS MCP Server; ele não é um agente em si e não adiciona permissões além da sua identidade do IAM.
cards:
  kiro-001:
    q: Uma equipe de desenvolvimento quer um ambiente com IA que planeje, escreva e teste código com agentes e se conecte a ferramentas via MCP. Qual oferta da AWS se encaixa?
    a: Kiro.
  kiro-002:
    q: Como o Kiro pode ajudar uma equipe durante o desenvolvimento de software?
    a: O Kiro ajuda desenvolvedores a planejar, criar, testar e entregar software com agentes de IA.
  kiro-003:
    q: Para oferecer ajuda de codificação com IA aos desenvolvedores, uma empresa deve criar seu próprio aplicativo no Amazon Bedrock?
    a: Geralmente não. Um assistente pronto, como o Kiro, atende à necessidade de auxílio no desenvolvimento de software.
  kiro-023:
    q: Um desenvolvedor quer que o Kiro escreva código seguindo um documento de design. Como o Kiro pode usar esse documento?
    a: Anexe-o ao prompt do chat ou permita que o Kiro leia o arquivo diretamente no seu sistema de arquivos.
  kiro-017:
    q: Uma equipe mantém seu próprio agente de codificação com IA e quer que ele use a documentação atualizada da AWS e opere em sua conta da AWS. O que ela adiciona?
    a: |-
      O **Agent Toolkit for AWS**, com skills e o AWS MCP Server.
      - O IAM continua decidindo o que o agente pode fazer.
---
O Kiro traz agentes para o desenvolvimento de software: eles ajudam a planejar funcionalidades, escrever e alterar código, executar testes e usar ferramentas via MCP. É a evolução recomendada pela AWS para os plugins de IDE do Amazon Q Developer.

### Como funciona

1. Descreva o que criar no chat.
2. Os agentes do Kiro planejam o trabalho e escrevem ou alteram o código.
3. Os agentes chamam ferramentas e dados por meio de servidores MCP e ajudam a testar e entregar.

### Dicas para a prova

- Se a questão mencionar conectar um agente de codificação existente à AWS, pense no Agent Toolkit for AWS.
- Se a questão mencionar ambiente de codificação agêntica ou auxílio de IA para criar software, pense no Kiro.

### Para lembrar

- Plugins de IDE do Q Developer: inscrições encerradas em 15 de maio de 2026; fim do suporte em 30 de abril de 2027.

> **Pegadinha:** O Kiro é uma ferramenta de desenvolvimento para equipes de software, não um serviço para hospedar seus próprios modelos.
