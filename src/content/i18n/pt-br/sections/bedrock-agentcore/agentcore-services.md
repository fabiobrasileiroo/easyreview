---
source: c177261e3049
title: Serviços do AgentCore
facts:
  what: O Amazon Bedrock AgentCore cria, implanta e opera agentes de IA com segurança e em escala usando qualquer framework e modelo de base, incluindo modelos hospedados fora do Amazon Bedrock; entrou em disponibilidade geral em 13 de outubro de 2025.
  frameworks: O AgentCore funciona com frameworks de agentes de código aberto, como Strands Agents SDK, LangGraph, CrewAI e LlamaIndex.
  runtime: O AgentCore Runtime é um runtime serverless seguro para implantar e escalar agentes e ferramentas, com inicializações a frio rápidas, suporte a agentes assíncronos de longa duração e isolamento real de sessão.
  memory: O AgentCore Memory fornece aos agentes memória de curto prazo para conversas de múltiplos turnos e memória de longo prazo que persiste entre sessões, e os armazenamentos de memória podem ser compartilhados entre agentes.
  gateway: O AgentCore Gateway transforma APIs, funções Lambda e serviços existentes em ferramentas compatíveis com MCP e se conecta a servidores MCP existentes.
  identity: O AgentCore Identity gerencia autenticação, autorização e credenciais para que agentes e ferramentas possam acessar recursos da AWS e serviços de terceiros em nome dos usuários, com controles de segurança e trilhas de auditoria.
  vault: O token vault do AgentCore Identity armazena tokens OAuth 2.0, credenciais de cliente OAuth e chaves de API, criptografados com chaves do AWS KMS e com controle de acesso.
  policy: O Policy in AgentCore intercepta o tráfego do agente pelo AgentCore Gateway e verifica cada solicitação de ferramenta em relação a políticas determinísticas, escritas em Cedar ou linguagem natural, antes de permitir o acesso à ferramenta.
  tools: O AgentCore Code Interpreter executa código de agentes em uma sandbox isolada, e o AgentCore Browser oferece aos agentes um navegador gerenciado na nuvem para interagir com sites.
  code-languages: O AgentCore Code Interpreter oferece suporte a Python, JavaScript e TypeScript.
  code-managed: O AgentCore Code Interpreter é totalmente gerenciado e escala automaticamente, evitando que a equipe precise criar sua própria sandbox segura para código gerado por um modelo.
  observe-evaluate: O AgentCore Observability rastreia, depura e monitora cada etapa dos fluxos de trabalho de agentes, e o AgentCore Evaluations mede o desempenho de agentes e ferramentas na execução de tarefas e no tratamento de casos extremos.
  agents-classic: O Amazon Bedrock Agents passou a se chamar Amazon Bedrock Agents Classic e foi encerrado para novos clientes em 30 de julho de 2026; a AWS recomenda o AgentCore para o desenvolvimento de novos agentes.
  classic-agent-tasks: Um agente do Bedrock Agents Classic divide a solicitação do usuário em etapas, solicita informações ausentes ao usuário, chama APIs da empresa e consulta bases de conhecimento; ele precisa de pelo menos um action group ou uma base de conhecimento associada.
  action-group-definition: Um action group define o que um agente pode fazer, seja com um esquema OpenAPI que mapeia cada ação para uma operação de API ou com detalhes de função que listam os parâmetros a serem solicitados ao usuário.
  action-fulfillment: Um action group é atendido por uma função Lambda que contém a lógica de negócios ou pelo retorno de controle à aplicação na resposta de InvokeAgent; a confirmação do usuário antes de uma ação ajuda a proteger contra injeção de prompt.
  agent-trace: Um rastreamento (trace) do agente mostra cada etapa de orquestração, incluindo as entradas e saídas dos action groups invocados e das bases de conhecimento consultadas, para que você possa acompanhar e depurar o raciocínio do agente.
  evaluation-types: "O AgentCore Evaluations possui três tipos: avaliação online pontua continuamente uma amostra de sessões reais em produção; avaliação sob demanda pontua spans ou rastreamentos selecionados; e avaliação em lote pontua muitas sessões em um único trabalho assíncrono para linhas de base e testes de regressão."
cards:
  bedrock-agentcore-001:
    q: Uma equipe criou um agente com um framework de código aberto e precisa de um ambiente serverless seguro para executá-lo em escala com isolamento de sessão. Qual serviço da AWS é adequado?
    a: Amazon Bedrock AgentCore Runtime.
  bedrock-agentcore-002:
    q: Um agente de compras deve lembrar a conversa atual e as preferências de cada cliente de sessões anteriores. Qual serviço do AgentCore é adequado?
    a: AgentCore Memory, com memória de curto prazo por sessão e memória de longo prazo entre sessões.
  bedrock-agentcore-003:
    q: Um agente deve chamar as APIs REST e funções Lambda existentes de uma empresa como ferramentas. Qual serviço do AgentCore as expõe?
    a: AgentCore Gateway, que transforma APIs e funções Lambda em ferramentas compatíveis com MCP.
  bedrock-agentcore-004:
    q: Um agente deve ler o calendário de um usuário em uma aplicação de terceiros usando as próprias permissões OAuth do usuário. Qual serviço do AgentCore gerencia os tokens?
    a: AgentCore Identity, que obtém e armazena tokens OAuth em seu token vault e atua em nome do usuário.
  bedrock-agentcore-005:
    q: Um banco precisa garantir que seu agente nunca possa chamar a ferramenta de transferência de dinheiro acima de um valor definido, independentemente do que o modelo decida. Qual recurso do AgentCore é adequado?
    a: Policy in AgentCore, que verifica cada chamada de ferramenta através do gateway em relação a regras determinísticas.
  bedrock-agentcore-006:
    q: Quais serviços do AgentCore permitem que um agente execute código com segurança e navegue em sites?
    a: AgentCore Code Interpreter (sandbox isolada) e AgentCore Browser (navegador gerenciado na nuvem).
  bedrock-agentcore-007:
    q: Como uma equipe pode pontuar continuamente a qualidade de sessões amostradas de agentes em produção?
    a: AgentCore Evaluations, com o AgentCore Observability para rastrear cada etapa.
  bedrock-agentcore-008:
    q: Para que serve o Amazon Bedrock AgentCore?
    a: Ele ajuda equipes a criar, implantar e operar agentes de IA com segurança e em escala.
  bedrock-agentcore-009:
    q: Qual recurso do Amazon Bedrock AgentCore gerencia a identidade e o acesso de um agente aos serviços?
    a: O AgentCore Identity gerencia identidade, acesso e credenciais de agentes.
  bedrock-agentcore-010:
    q: Como o Amazon Bedrock AgentCore pode ajudar a avaliar o desempenho de um agente de IA?
    a: O AgentCore Evaluations mede o desempenho de agentes e ferramentas na execução de tarefas e no tratamento de casos extremos.
  bedrock-agentcore-011:
    q: Como um agente do Bedrock pode reduzir o risco de que uma injeção de prompt acione uma ação prejudicial?
    a: Ative a confirmação do usuário para a ação, para que o usuário da aplicação precise confirmar antes de o agente invocar a função do action group.
  bedrock-agentcore-012:
    q: Um banco precisa medir continuamente a qualidade das respostas de seu agente AgentCore implantado no tráfego real de clientes. Qual tipo do AgentCore Evaluations é adequado?
    a: Avaliação online, que amostra sessões reais em produção e as pontua continuamente. A avaliação sob demanda foca em rastreamentos escolhidos, e a avaliação em lote executa trabalhos únicos sobre muitas sessões.
  bedrock-agentcore-111:
    q: Um protótipo de agente executa o código Python gerado pelo modelo diretamente no servidor da aplicação. O que deve substituir isso em produção na AWS?
    a: |-
      **AgentCore Code Interpreter**. Ele executa o código em uma sandbox isolada e escala por conta própria.
      Oferece suporte a Python, JavaScript e TypeScript.
---
O AgentCore é um conjunto de blocos de construção para executar agentes em produção: onde executam, do que se lembram, quais ferramentas acessam, qual identidade usam, o que podem fazer e qual é o seu desempenho. Use os componentes juntos ou separadamente, com qualquer framework ou modelo.

### Como funciona

| Serviço | Função |
|---|---|
| Runtime | Executa agentes serverless com isolamento de sessão |
| Memory | Memória de curto e longo prazo |
| Gateway | Converte APIs e funções Lambda em ferramentas MCP |
| Identity | Identidade do agente e credenciais OAuth (token vault) |
| Policy | Regras determinísticas em cada chamada de ferramenta |
| Code Interpreter, Browser | Código em sandbox e navegação web |
| Observability | Rastreamento de cada etapa do agente |
| Evaluations | Notas de qualidade para agentes e ferramentas |

### Dicas para a prova

- Se a questão mencionar executar agentes criados com qualquer framework em escala, pense em AgentCore Runtime.
- Se a questão mencionar lembrar entre sessões, pense em AgentCore Memory.
- Se a questão mencionar executar código gerado por um modelo, pense em AgentCore Code Interpreter, pois o código roda em uma sandbox isolada.
- Se a questão mencionar expor APIs ou funções Lambda para agentes como ferramentas MCP, pense em AgentCore Gateway.
- Se a questão mencionar agir em nome de usuários com tokens OAuth, pense em AgentCore Identity.
- Se a questão mencionar impor regras sobre quais ferramentas um agente pode chamar, pense em Policy in AgentCore.
- Se a questão mencionar definir as ações que um agente existente do Bedrock pode executar, pense em action groups (esquema OpenAPI ou detalhes de função, atendidos por Lambda ou retorno de controle).

### Para lembrar

- O AgentCore funciona com qualquer framework (Strands Agents, LangGraph, CrewAI) e qualquer modelo.
- O Bedrock Agents (Classic) foi encerrado para novos clientes em 30 de julho de 2026.

> **Pegadinha:** Um prompt de sistema que diz "nunca faça X" não é um limite de imposição; o Policy in AgentCore verifica chamadas de ferramenta de forma determinística fora do modelo.
