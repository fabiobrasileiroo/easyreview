---
source: 36007927f4c4
title: Governança de dados para IA
facts:
  privacy-techniques: Dados de treinamento sensíveis podem ser protegidos com remoção de dados, mascaramento, tokenização e análise de componentes principais (PCA), usando dados anonimizados em vez de PII bruta quando isso for suficiente.
  minimize: Mantenha apenas os dados relevantes para o caso de uso; o gerenciamento automatizado do ciclo de vida dos dados identifica os dados, aplica redação quando necessário e os remove quando não são mais necessários, em vez de mantê-los indefinidamente.
  residency: Quando os dados precisam permanecer em uma região geográfica, o recurso geographic cross-Region inference do Amazon Bedrock mantém o processamento dentro de um limite como os EUA ou a UE.
  regulations: Sistemas de IA generativa que ingerem informações sensíveis levantam questões de conformidade com regulamentações de privacidade como GDPR, CCPA e HIPAA, portanto as equipes de conformidade devem ser envolvidas cedo.
cards:
  ai-security-governance-009:
    q: Como identificadores diretos em dados sensíveis podem ser protegidos antes do treinamento do modelo?
    a: Desidentifique os dados mascarando ou tokenizando identificadores diretos (ou removendo-os) antes do treinamento.
  ai-security-governance-010:
    q: No recurso geographic cross-Region inference do Amazon Bedrock, o que um requisito de residência de dados controla e qual duração distinta do ciclo de vida dos dados a retenção controla?
    a: |-
      A residência controla a região geográfica onde os dados devem permanecer e onde o processamento ocorre.
      A retenção controla por quanto tempo os dados são mantidos antes da remoção.
  ai-security-governance-011:
    q: Uma equipe mantém todos os logs de chat de clientes para sempre caso sejam úteis para treinamento no futuro. Qual prática de governança isso viola?
    a: Minimização de dados e gerenciamento do ciclo de vida. Mantenha apenas os dados relevantes e exclua-os quando não forem mais necessários.
  ai-security-governance-013:
    q: Criptografar um conjunto de dados de treinamento é suficiente para tornar seguro o uso de PII no treinamento?
    a: Não. A criptografia protege os dados em repouso; a governança ainda deve remover, mascarar ou tokenizar PII de que o modelo não precisa.
---
A governança de dados ajuda a controlar quais dados a IA usa, onde são processados e por quanto tempo são mantidos. Ela também ajuda a proteger dados sensíveis usados para treinamento.

### Como funciona

1. Mantenha os dados relevantes para o caso de uso e remova-os quando não forem mais necessários.
2. Proteja dados de treinamento sensíveis removendo, mascarando ou tokenizando identificadores, ou usando dados anonimizados quando for suficiente.
3. Considere requisitos de residência ao escolher onde os dados são processados e envolva as equipes de conformidade cedo quando houver informações sensíveis.

### Dicas para a prova

- Se a questão perguntar onde os dados são processados, pense em residência; se perguntar por quanto tempo são mantidos, pense em retenção.
- Se a questão perguntar como treinar sem expor identidades, pense em mascaramento, tokenização ou remoção de identificadores.
- Se a questão mencionar que os dados são mantidos indefinidamente, pense em minimização e gerenciamento do ciclo de vida.

### Para lembrar

- Mantenha apenas dados relevantes, faça redação quando necessário e exclua-os quando não forem mais necessários.
- O recurso geographic cross-Region inference do Amazon Bedrock mantém o processamento dentro de um limite geográfico como os EUA ou a UE.

> **Pegadinha:** Residência de dados e retenção respondem a perguntas diferentes: onde os dados são processados versus por quanto tempo são mantidos.
