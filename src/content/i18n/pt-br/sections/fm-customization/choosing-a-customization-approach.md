---
source: cc2e65d5e441
title: Escolhendo uma abordagem de personalização
facts:
  order: Priorize a engenharia de prompt e o RAG antes da personalização do modelo; comece pela opção que consome menos recursos e avance para métodos mais avançados apenas se necessário.
  when-tune: Escolha o pré-treinamento contínuo ou o fine-tuning quando uma tarefa específica exigir melhor desempenho, houver dados rotulados disponíveis ou o modelo precisar compreender linguagem específica de domínio, como termos médicos ou jurídicos.
  rag-pros: O RAG cria sistemas de perguntas e respostas sobre documentos personalizados sem fine-tuning, pode incorporar novos documentos em minutos e retorna referências às fontes.
  rag-first: Para perguntas e respostas sobre documentos personalizados, comece com RAG; use fine-tuning quando o modelo precisar executar tarefas adicionais ou seguir o estilo da organização. Os dois podem ser combinados.
  pretraining: O pré-treinamento cria um foundation model do zero e exige clusters de GPU em execução contínua por semanas.
  context-engineering: A engenharia de contexto trata a janela de contexto como um espaço de trabalho dinâmico; a engenharia de prompt foca no que perguntar, enquanto a engenharia de contexto foca no que mostrar ao modelo.
  context-parts: Um contexto bem projetado combina o prompt de sistema ou instruções, a consulta do usuário, o perfil do usuário, a memória da conversa, definições de ferramentas e servidores MCP, além do conhecimento recuperado com RAG.
  in-context: O few-shot prompting insere exemplos da tarefa no próprio prompt, melhorando as respostas sem alterar o modelo.
cards:
  fm-customization-001:
    q: Para uma equipe de foundation model do Amazon Bedrock com recursos limitados de desenvolvimento, quais abordagens ela deve tentar antes de alterar os pesos do modelo e o que torna a criação do zero o caminho mais exigente?
    a: A engenharia de prompt e o RAG vêm antes da personalização do modelo porque consomem menos recursos. O pré-treinamento do zero exige clusters de GPU em execução contínua por semanas.
  fm-customization-002:
    q: Uma empresa quer respostas baseadas em manuais de produtos atualizados semanalmente. Qual abordagem se encaixa melhor?
    a: RAG, que absorve novos documentos em minutos e cita as fontes, sem retreinamento.
  fm-customization-003:
    q: Um modelo precisa escrever no estilo característico de uma empresa para uma tarefa em que tem mau desempenho, e a empresa possui muitos exemplos rotulados. Qual abordagem se encaixa?
    a: Fine-tuning nos exemplos rotulados (após tentar engenharia de prompt e RAG).
  fm-customization-004:
    q: O que a engenharia de contexto acrescenta além da engenharia de prompt?
    a: "Ela reúne tudo o que o modelo precisa na janela de contexto: instruções, consulta, perfil do usuário, memória da conversa, definições de ferramentas e conhecimento recuperado. O prompting decide o que perguntar; a engenharia de contexto decide o que mostrar."
  fm-customization-005:
    q: Quando faz sentido treinar um foundation model do zero para uma empresa típica?
    a: Quase nunca. O pré-treinamento exige clusters de GPU por semanas; adaptar um FM existente é muito mais barato.
  fm-customization-006:
    q: Os prompts genéricos de uma empresa funcionam, mas falta vocabulário médico ao modelo e a empresa tem um grande corpus não rotulado de textos clínicos. Qual abordagem se encaixa?
    a: Pré-treinamento contínuo (adaptação de domínio) no texto de domínio não rotulado.
  fm-customization-007:
    q: O fine-tuning é a primeira opção a tentar quando as respostas de um modelo estão incorretas?
    a: Não. Comece com engenharia de prompt e depois RAG; faça fine-tuning apenas se essas abordagens não forem suficientes.
---
A personalização vai do mais barato ao mais caro: prompts melhores, contexto mais rico, recuperação (RAG), fine-tuning, pré-treinamento contínuo e, raramente, treinamento de um modelo do zero. Comece pela ponta mais barata e avance apenas quando os resultados exigirem.

### Como funciona

| Abordagem | Altera o modelo? | Custo | Usar quando |
|---|---|---|---|
| Engenharia de prompt / exemplos em contexto | Não | Mais baixo | Tarefa clara; exemplos ajudam |
| Engenharia de contexto | Não | Baixo | Precisa de dados do usuário, memória, ferramentas |
| RAG | Não | Baixo a médio | Precisa de docs privados ou atuais |
| Fine-tuning | Sim | Médio a alto | Nova tarefa ou estilo; dados rotulados |
| Pré-treinamento contínuo | Sim | Alto | Linguagem de domínio; dados não rotulados |
| Destilação | Sim (modelo menor) | Médio | Manter qualidade, reduzir custo de inferência |
| Pré-treinamento | Novo modelo | Mais alto | Criar um foundation model |

1. Tente prompts primeiro, adicionando exemplos (aprendizado em contexto).
2. Adicione contexto: instruções, histórico, perfil do usuário, ferramentas e conhecimento recuperado.
3. Faça fine-tuning ou pré-treinamento contínuo apenas para lacunas que o contexto não consegue suprir.

### Dicas para a prova

- Se a questão mencionar melhorar a resposta de um modelo com a abordagem que consome menos recursos, pense em engenharia de prompt, pois é a primeira opção a tentar antes de personalizações mais avançadas.
- Se a questão mencionar documentos privados, dinâmicos e fontes citadas, pense em RAG.
- Se a questão mencionar estilo ou desempenho em tarefa com dados rotulados, pense em fine-tuning.
- Se a questão mencionar vocabulário de domínio a partir de texto não rotulado, pense em pré-treinamento contínuo.

### Para lembrar

- Prompting, contexto e RAG mantêm os pesos inalterados; fine-tuning e pré-treinamento os alteram.
- RAG e fine-tuning podem ser combinados.

> **Pegadinha:** O fine-tuning não mantém um modelo atualizado. Fatos incorporados no treinamento ficam desatualizados; o RAG traz dados recentes no momento da consulta.
