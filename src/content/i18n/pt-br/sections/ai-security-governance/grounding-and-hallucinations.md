---
source: a680c79d360d
title: Detecção e redução de alucinações
facts:
  cause: As alucinações decorrem em parte da natureza probabilística dos LLMs e em parte da falta de dados; um modelo sem fatos para embasar uma resposta pode inventar uma.
  rag: A geração aumentada por recuperação (RAG) reduz alucinações ao fornecer fatos de uma base de conhecimento para que as respostas sejam embasadas em fontes autoritativas.
  prompt-constraints: Os prompts podem instruir o modelo a reconhecer a incerteza em vez de adivinhar, e modelos secundários podem fazer a verificação cruzada das saídas com uma base de conhecimento.
  grounding-check: As verificações de embasamento contextual do Amazon Bedrock Guardrails sinalizam respostas que não estão embasadas na fonte de referência ou que não são relevantes para a consulta.
  guardrails-practice: Implemente guardrails para mitigar respostas prejudiciais ou incorretas do modelo.
cards:
  ai-security-governance-014:
    q: Cite três maneiras de reduzir alucinações em uma aplicação de IA generativa.
    a: 'Quaisquer três entre: embasamento com RAG, verificações de embasamento contextual no Bedrock Guardrails, prompts que permitam "Não sei", verificação cruzada da saída com outro modelo, revisão humana.'
  ai-security-governance-016:
    q: Um assistente responde a perguntas sobre documentos de políticas e nunca deve inventar políticas. Qual combinação se aplica na AWS?
    a: RAG com Amazon Bedrock Knowledge Bases, além de verificações de embasamento contextual do Guardrails para bloquear respostas sem suporte nos documentos.
  ai-security-governance-018:
    q: Um modelo maior garante ausência de alucinações?
    a: Não. A alucinação decorre da geração probabilística e da falta de fatos; o embasamento e a validação reduzem esse problema.
---
Uma alucinação é uma resposta inventada que pode surgir quando o modelo não possui dados de embasamento. O embasamento e as verificações ajudam a reduzir ou detectar respostas sem suporte.

### Como funciona

1. **Embasar:** a geração aumentada por recuperação (RAG) fornece fatos de uma base de conhecimento.
2. **Restringir:** os prompts podem instruir o modelo a reconhecer a incerteza em vez de adivinhar.
3. **Verificar:** as verificações de embasamento contextual do Amazon Bedrock Guardrails sinalizam respostas sem suporte na fonte de referência ou sem relevância para a consulta. Um segundo modelo também pode fazer a verificação cruzada da saída com uma base de conhecimento.

### Dicas para a prova

- Se a questão mencionar que as respostas devem permanecer fiéis aos documentos da empresa, pense em RAG com verificações de embasamento contextual.
- Se a questão mencionar que o modelo deve evitar adivinhar, pense em prompts que permitam reconhecer a incerteza.

### Para lembrar

- As alucinações podem decorrer da geração probabilística e da falta de dados de embasamento.
- Embase as respostas com fatos e verifique-as em relação a uma fonte de referência.

> **Pegadinha:** Um modelo maior não garante o fim das alucinações. O embasamento e as verificações podem reduzi-las.
