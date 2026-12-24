---
source: c96e99e1d57d
title: Ciclo de vida de GenAI e escolha do modelo
facts:
  lifecycle: "As fases do ciclo de vida do Generative AI Lens são: definição de escopo, seleção de modelo, personalização de modelo, desenvolvimento e integração, implantação e melhoria contínua."
  scoping: A definição de escopo delimita o problema de negócio, avalia se a IA generativa é relevante para ele, pondera riscos e custos e define as métricas de sucesso.
  selection-factors: A seleção de modelo avalia fatores como modalidade, tamanho, precisão, dados de treinamento, preço, janela de contexto, latência de inferência e compatibilidade com a infraestrutura existente, além das políticas de uso de dados do provedor de hospedagem.
  customization: A personalização de modelo adapta um modelo pré-treinado ao caso de uso com técnicas como engenharia de prompts, RAG, agentes, ajuste fino (fine-tuning), pré-treinamento contínuo, destilação de modelo e alinhamento por feedback humano.
  improvement: A melhoria contínua monitora métricas como precisão, toxicidade e coerência das saídas, coleta feedback dos usuários e atualiza dados e modelos ao longo do tempo.
  start-small: Para otimizar custos, teste primeiro o menor modelo e avance para modelos maiores apenas até atingir o nível mínimo de desempenho; modelos mais novos e maiores costumam custar mais por token.
  routing: Rotear solicitações simples para modelos menores e mais baratos e as complexas para modelos maiores mantém a qualidade enquanto reduz o custo; o Amazon Bedrock oferece roteamento inteligente de prompts para isso.
  sustainability: Modelos menores, destilação, quantização e poda (pruning) reduzem computação, custo e pegada de carbono, e um modelo menor com ajuste fino muitas vezes iguala um modelo grande de uso geral em uma tarefa específica.
cards:
  generative-ai-020:
    q: Dois modelos de base atendem ao padrão de qualidade de um bot de suporte; um é muito maior. Qual a empresa deve escolher e por quê?
    a: O menor. Ele atende aos requisitos com menor custo por token, menor latência e menos energia por solicitação.
  generative-ai-021:
    q: Cite quatro fatores para comparar ao selecionar um modelo de base.
    a: "Quaisquer quatro entre: modalidade, tamanho do modelo, precisão, custo (preço por token), janela de contexto, latência, suporte a idiomas, opções de personalização, política de uso de dados."
  generative-ai-022:
    q: No ciclo de vida da IA generativa, qual fase decide se a IA generativa é relevante para o problema e como o sucesso é medido?
    a: Definição de escopo, a primeira fase.
  generative-ai-023:
    q: Uma aplicação envia consultas simples de FAQ e perguntas de raciocínio complexo para o mesmo modelo grande. Como ela pode reduzir custos sem prejudicar a qualidade?
    a: Rotear solicitações simples para um modelo menor e as complexas para um modelo maior, por exemplo, com o roteamento inteligente de prompts do Amazon Bedrock.
  generative-ai-024:
    q: Quais práticas tornam uma carga de trabalho de IA generativa mais sustentável?
    a: Escolher o menor modelo adequado, destilação de modelo, quantização e poda (pruning), pois todos reduzem computação e energia.
  generative-ai-025:
    q: Qual fase do ciclo de vida acompanha a precisão da saída, a toxicidade e o feedback dos usuários após o lançamento?
    a: Melhoria contínua.
  generative-ai-026:
    q: O modelo de base mais novo e maior é sempre a escolha certa?
    a: Não. Escolha o menor modelo que atenda aos requisitos; modelos maiores custam mais por token e adicionam latência.
---
Um projeto de IA generativa começa com a definição do escopo do problema, depois passa pela escolha e adaptação de um modelo, integração, implantação e melhoria com base em feedback. A escolha do modelo é um equilíbrio entre custo e qualidade que você revisita à medida que novos modelos surgem.

### Como funciona

1. **Definição de escopo:** a IA generativa é a ferramenta certa? Defina riscos, custos e métricas de sucesso.
2. **Seleção de modelo:** compare modalidade, tamanho, precisão, preço, janela de contexto e latência.
3. **Personalização de modelo:** engenharia de prompts, RAG, agentes, ajuste fino (`fine-tuning`) ou destilação, começando pelo mais barato.
4. **Desenvolvimento e integração:** conecte o modelo aos dados, ferramentas, barreiras de proteção (guardrails) e a uma interface de usuário.
5. **Implantação:** publique com CI/CD e infraestrutura como código.
6. **Melhoria contínua:** monitore a qualidade, colete feedback e atualize.

| Fator de seleção | Pergunta a fazer |
|---|---|
| Modalidade | Texto, imagem, áudio, vídeo, multimodal? |
| Custo | Preço por token de entrada e saída |
| Latência | Rápido o bastante para tempo real? |
| Janela de contexto | Cabem os documentos e a conversa? |
| Idiomas | Suporta os idiomas dos usuários? |
| Personalização | Pode receber ajuste fino se preciso? |

### Dicas para a prova

- Se a questão pedir para escolher entre modelos que atendem ao padrão exigido, pense no menor e mais barato, pois ele economiza custo, latência e energia.
- Se a questão mencionar uma mistura de solicitações simples e complexas, pense em roteamento por complexidade (roteamento inteligente de prompts).
- Se a questão falar em sustentabilidade ou impacto ambiental na escolha do modelo, pense em modelos menores e destilação.

### Para lembrar

- Ciclo de vida: definição de escopo, seleção de modelo, personalização, integração, implantação, melhoria contínua.
- Comece pequeno e escale apenas conforme necessário.

> **Pegadinha:** O maior modelo não é o padrão seguro. Ele custa mais por token e responde mais devagar, e um modelo menor ajustado frequentemente o iguala em uma tarefa específica.
