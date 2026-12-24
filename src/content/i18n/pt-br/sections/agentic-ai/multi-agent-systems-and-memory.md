---
source: 5337fcb28ccc
title: Sistemas multiagente e memória
facts:
  multi-agent: Um sistema multiagente faz com que agentes especializados colaborem em tarefas além da capacidade de um único agente, usando padrões como supervisor-trabalhador (hierárquico), peer-to-peer, enxame (swarm), pipeline, grafo dinâmico ou híbrido.
  orchestrator: Um agente orquestrador divide uma tarefa complexa em subtarefas, delega-as a agentes especializados, coordena as informações entre eles e combina os resultados.
  specialized: Um agente especializado executa uma única capacidade bem definida e é o bloco de construção de um sistema multiagente.
  swarm: Em um enxame (swarm), os agentes trabalham de forma independente em partes sobrepostas de um problema e compartilham descobertas por meio de um espaço de trabalho comum, sem supervisão central.
  memory-tiers: A memória de curto prazo (de sessão) mantém o contexto da tarefa ou conversa atual; a memória de longo prazo (persistente) guarda preferências, resultados anteriores e conhecimento de domínio entre sessões.
  orchestration: A orquestração de agentes pode ser feita por um agente orquestrador, por um mecanismo de fluxo de trabalho como o AWS Step Functions, ou por ambos, desde fluxos estáticos definidos em tempo de design até grafos dinâmicos.
  a2a: O Amazon Bedrock AgentCore oferece suporte a protocolos de agentes como MCP e Agent2Agent (A2A).
  fallback: "Um orquestrador precisa de um fallback planejado para cada agente crítico: tentar novamente falhas temporárias, usar uma alternativa para falhas permanentes e informar usuários ou sistemas posteriores quando a qualidade for reduzida."
cards:
  agentic-ai-008:
    q: Uma solicitação de suporte exige conhecimentos de faturamento, envio e suporte técnico. Um agente divide a solicitação, envia partes para três agentes especialistas e depois combina as respostas. Qual é esse padrão?
    a: Padrão multiagente supervisor (orquestrador) com agentes especializados.
  agentic-ai-009:
    q: Um chatbot precisa lembrar turnos anteriores da conversa de hoje e as preferências de um cliente dos últimos meses. Quais tipos de memória atendem a cada caso?
    a: Memória de curto prazo (de sessão) para a conversa de hoje; memória de longo prazo (persistente) para preferências entre sessões.
  agentic-ai-010:
    q: Vários agentes de pesquisa exploram um problema em paralelo e compartilham descobertas em um espaço de trabalho comum, sem coordenador central. Qual é esse padrão?
    a: Um enxame (swarm).
  agentic-ai-011:
    q: Qual protocolo permite que agentes criados com diferentes frameworks se comuniquem entre si, com suporte do Amazon Bedrock AgentCore?
    a: Agent2Agent (A2A). O MCP conecta agentes a ferramentas e dados.
  agentic-ai-012:
    q: Um sistema multiagente é sempre melhor do que um único agente com várias ferramentas?
    a: Não. Múltiplos agentes adicionam custo de coordenação e pontos de falha; use-os quando a tarefa exigir especialidades separadas.
  agentic-ai-016:
    q: Um agente especializado falha em um processo multiagente, e o coordenador ainda envia um resultado que parece completo. O que o design deve incluir?
    a: "Uma forma definida de lidar com falhas: tentar novamente, usar um agente alternativo ou escalar, e informar claramente que parte do resultado está ausente ou reduzida."
---
Quando um único agente não consegue concentrar todas as habilidades ou o contexto necessário, um sistema multiagente divide o trabalho entre agentes especializados, coordenados por um orquestrador ou entre pares. A memória permite que os agentes mantenham contexto dentro de uma sessão e entre sessões.

### Como funciona

| Padrão | Como os agentes se coordenam |
|---|---|
| Supervisor-trabalhador | Orquestrador delega subtarefas e combina resultados |
| Pipeline | A saída de cada agente alimenta o próximo |
| Enxame (Swarm) | Agentes trabalham em paralelo em espaço comum |
| Peer-to-peer | Agentes conversam diretamente entre si |
| Grafo dinâmico | Roteamento entre agentes decidido em execução |

1. A memória de curto prazo mantém a conversa atual; a de longo prazo guarda conhecimento entre sessões.
2. O MCP conecta agentes a ferramentas; o A2A conecta agentes a outros agentes.
3. Um mecanismo de fluxo de trabalho como o AWS Step Functions pode orquestrar partes fixas do fluxo.

### Dicas para a prova

- Se a questão mencionar que um agente divide solicitações e delega para especialistas, pense no padrão supervisor (orquestrador).
- Se a questão mencionar que um agente falha ou não retorna nada, pense em um fallback planejado no coordenador, pois uma falha não deve interromper nem falsear o resultado completo.
- Se a questão mencionar lembrar dentro de uma sessão versus entre sessões, pense em memória de curto prazo versus longo prazo.
- Se a questão mencionar agentes se comunicando com agentes, pense em A2A; agentes com ferramentas, pense em MCP.

### Para lembrar

- Agentes especializados fazem bem uma única tarefa; orquestradores coordenam.
- Camadas de memória: curto prazo (sessão) e longo prazo (persistente).

> **Pegadinha:** MCP e A2A resolvem problemas diferentes. MCP é agente-para-ferramenta; A2A é agente-para-agente.
