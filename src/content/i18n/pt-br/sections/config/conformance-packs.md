---
source: 1f08ba528685
title: Pacotes de conformidade
facts:
  pack-entity: Um pacote de conformidade agrupa regras do AWS Config com suas ações de correção, permitindo implantar e gerenciar o conjunto como uma única unidade.
  sample-templates: O AWS Config fornece modelos YAML de exemplo de pacotes de conformidade para frameworks operacionais e de segurança comuns, e as equipes também podem criar modelos YAML personalizados.
  pack-deployment-scope: Pacotes de conformidade organizacionais podem ser implantados em contas membro a partir da conta de gerenciamento ou de um administrador delegado, com uma chamada de API separada por Região.
  compliance-score: A pontuação de conformidade de um pacote de conformidade expressa os pares regra-recurso em conformidade como uma porcentagem de todos os pares regra-recurso possíveis no pacote.
  compliance-score-no-data: Um pacote de conformidade sem resultados de avaliação apresenta uma pontuação de conformidade de INSUFFICIENT_DATA.
  aggregator-read-only: Um agregador do AWS Config apenas lê dados de configuração e conformidade das contas e Regiões de origem; ele não pode implantar regras nelas.
cards:
  config-068:
    q: Uma equipe deseja implantar e acompanhar um conjunto padronizado de regras do AWS Config e ações de correção juntos, como um único pacote, em todas as contas de uma organização. O que ela deve usar?
    a: Um **pacote de conformidade do AWS Config** implantado em toda a organização. Ele agrupa regras e ações de correção como uma única entidade e oferece suporte à implantação multiconta a partir da conta de gerenciamento ou de um administrador delegado.
  config-069:
    q: Como um operador pode começar rapidamente a usar pacotes de conformidade do AWS Config para práticas recomendadas comuns de segurança e operação sem escrever regras do zero?
    a: Implante um dos **modelos YAML de exemplo de pacotes de conformidade** fornecidos pela AWS diretamente no console do AWS Config ou personalize um modelo de exemplo para o ambiente.
  config-070:
    q: Um agregador do AWS Config pode implantar um pacote de conformidade em contas membro?
    a: Não. Um agregador apenas lê dados de configuração e conformidade. Implante o pacote de conformidade a partir da conta de gerenciamento ou de um administrador delegado em cada Região necessária.
---
Um pacote de conformidade do AWS Config agrupa regras do Config e ações de correção em um único pacote definido em YAML. Em vez de implantar e acompanhar regras uma a uma, os operadores implantam e medem toda uma linha de base de conformidade de uma só vez.

### Como funciona

1. Selecione um modelo YAML de exemplo fornecido pela AWS ou escreva um modelo YAML personalizado listando regras gerenciadas ou personalizadas do Config e ações de correção.
2. Implante o pacote de conformidade em uma única conta e Região, ou em toda uma organização do AWS Organizations a partir da conta de gerenciamento ou de um administrador delegado.
3. O AWS Config avalia cada regra em relação aos recursos no escopo e agrega os resultados em uma pontuação de conformidade percentual no painel de pacotes de conformidade e via `ListConformancePackComplianceScores`.

### Dicas para a prova

- Se a questão mencionar implantar um grupo de regras do Config e correções como uma única unidade entre contas, pense em pacotes de conformidade do AWS Config, pois eles empacotam regras e correções em uma única entidade implantável.
- Se a questão mencionar medir a postura geral de um pacote de regras ao longo do tempo, pense na pontuação de conformidade do pacote de conformidade, pois ela quantifica as combinações regra-recurso em conformidade como uma porcentagem.

### Para lembrar

- Pacotes de conformidade podem ser implantados por conta e Região ou em toda a organização.
- Um pacote de conformidade sem avaliações concluídas informa `INSUFFICIENT_DATA` em vez de uma pontuação numérica.

> **Pegadinha:** Um agregador do AWS Config fornece uma visualização somente leitura dos dados de conformidade entre contas e Regiões; ele não pode implantar pacotes de conformidade ou regras em contas membro.
