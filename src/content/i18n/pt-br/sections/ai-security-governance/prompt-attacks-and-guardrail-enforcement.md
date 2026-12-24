---
source: a40d0eb122a6
title: Ataques de prompt e imposição de guardrails
facts:
  attack-types: O Amazon Bedrock Guardrails detecta jailbreaks, injeção de prompt e vazamento de prompt, disponível apenas no nível Standard.
  injection: A injeção de prompt oculta instruções maliciosas em linguagem comum, fora dos padrões de código inspecionados por firewalls de aplicações web.
  condition-key: Uma negação no IAM usando bedrock:GuardrailIdentifier bloqueia chamadas de inferência, a menos que o chamador informe o guardrail aprovado; o chamador deve incluí-lo na solicitação.
  validate: Valide as entradas na aplicação, por exemplo no Lambda, antes de passá-las a um modelo ou agente, e teste com entradas adversariais.
cards:
  ai-security-governance-019:
    q: Usuários de uma aplicação de chat de IA generativa digitam prompts pedindo ao modelo que ignore as instruções do desenvolvedor. Qual recurso do Amazon Bedrock detecta isso?
    a: A detecção de ataques de prompt do Guardrails, que abrange jailbreaks e injeção de prompt.
  ai-security-governance-020:
    q: Uma equipe presume que o AWS WAF protege sua aplicação do Bedrock contra injeção de prompt. Por que isso está incorreto?
    a: A injeção de prompt usa linguagem natural que as regras de exploração web não detectam. Use também guardrails e validação de entrada.
  ai-security-governance-021:
    q: Como uma política do IAM pode forçar que toda invocação de modelo do Bedrock use um guardrail aprovado?
    a: Use uma negação com a chave de condição bedrock:GuardrailIdentifier, que rejeita solicitações que omitam ou alterem o guardrail. Ela não anexa o guardrail.
---
Aplicações de IA generativa enfrentam ataques que usam linguagem comum. Os Guardrails filtram esses ataques, e condições do IAM podem exigir o uso de guardrails.

### Como funciona

1. Habilite a detecção de ataques de prompt em um guardrail e implante uma versão.
2. Exija o guardrail por meio da condição bedrock:GuardrailIdentifier.
3. Valide as entradas na aplicação antes da chamada ao modelo.
4. Teste cada caminho de invocação com prompts adversariais.

### Dicas para a prova

- Se a questão mencionar jailbreak ou injeção de prompt, pense nos filtros de ataque de prompt do Bedrock Guardrails.
- Se a questão mencionar forçar as equipes a usar um guardrail, pense na chave de condição GuardrailIdentifier.

### Para lembrar

- A detecção de vazamento de prompt requer o nível Standard.
- A chave de condição impõe o uso, mas não anexa o guardrail.

> **Pegadinha:** Regras do WAF não bloqueiam injeção de prompt.
