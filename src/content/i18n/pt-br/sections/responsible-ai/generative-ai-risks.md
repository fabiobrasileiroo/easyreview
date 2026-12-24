---
source: 0ff775ac8ffa
title: Riscos jurídicos e de negócio da IA generativa
facts:
  ip-indemnity: A AWS oferece uma indenização ilimitada de propriedade intelectual para reivindicações de direitos autorais decorrentes da saída generativa de modelos da Amazon e de outros serviços de IA generativa listados nos AWS Service Terms.
  bias: Modelos de base (foundation models) podem absorver discurso de ódio e tons inadequados dos dados de treinamento; portanto, os desenvolvedores devem filtrar os dados de treinamento e incorporar normas específicas aos seus modelos.
  unreliable: As respostas de modelos de base sobre determinados assuntos podem ser não confiáveis, inadequadas, tóxicas ou incorretas.
  hallucination: Uma alucinação é uma saída inconsistente, factualmente incorreta ou sem relação com o prompt de entrada.
  trust: A transparência sobre as capacidades e limitações de um sistema de IA, incluindo quando e como a IA é usada, gera confiança do usuário e incentiva a adoção.
  data-privacy: Usar dados proprietários para personalizar modelos de IA generativa gera preocupações de privacidade e segurança de dados; portanto, as respostas não devem conceder acesso não autorizado a esses dados.
  safety-scope: Uma avaliação de segurança considera danos imediatos e subsequentes a diferentes grupos, entradas inseguras e possível uso indevido da saída.
  two-sided: Salvaguardas como o Amazon Bedrock Guardrails podem filtrar tanto entradas prejudiciais de usuários quanto respostas tóxicas do modelo.
  output-rights: As organizações devem buscar orientação jurídica antes de usar saídas de IA comercialmente e verificar quem é o proprietário e quem é o responsável por elas.
cards:
  responsible-ai-023:
    q: O gerador de imagens de uma equipe de marketing produz uma figura muito parecida com um personagem de desenho animado famoso. Qual é esse risco jurídico?
    a: Uma reivindicação de violação de propriedade intelectual (direitos autorais) por parte do titular do personagem.
  responsible-ai-024:
    q: Cite quatro riscos jurídicos ou de negócio ao usar IA generativa.
    a: "Quaisquer quatro entre: reivindicações de violação de propriedade intelectual, saídas enviesadas ou tóxicas, alucinações que induzem usuários ao erro, perda de confiança do cliente e exposição de dados privados."
  responsible-ai-025:
    q: Um bot de suporte informa com confiança regras de reembolso erradas a um cliente, e o cliente age com base nelas. Quais riscos isso cria?
    a: Danos ao usuário final e perda de confiança do cliente causados por uma alucinação, além de possível responsabilidade jurídica.
  responsible-ai-026:
    q: O que a AWS oferece a clientes que enfrentam reivindicações de direitos autorais sobre saídas dos próprios modelos generativos da Amazon?
    a: Uma indenização ilimitada de propriedade intelectual para reivindicações de direitos autorais sobre saídas de modelos da Amazon e dos serviços listados nos Service Terms.
  responsible-ai-027:
    q: Usar um modelo de um grande provedor elimina o risco de saídas enviesadas?
    a: Não. Os modelos absorvem vieses de seus dados de treinamento; quem implanta ainda precisa testar, filtrar e monitorar as saídas.
  responsible-ai-063:
    q: Uma empresa planeja publicar imagens geradas por uma ferramenta de IA generativa em uma campanha paga. Qual etapa deve vir primeiro?
    a: Análise jurídica da saída e dos termos da ferramenta. A propriedade e a responsabilidade dependem desses termos e da lei, e a saída pode se assemelhar a uma obra protegida.
  responsible-ai-064:
    q: Um assistente de IA está disponível apenas para funcionários. Isso elimina o risco de conteúdo prejudicial?
    a: Não. Funcionários podem ser prejudicados por respostas inseguras, e a saída pode ser copiada para fora da empresa. Ferramentas internas também precisam de salvaguardas.
  responsible-ai-065:
    q: Por que as salvaguardas de IA generativa devem verificar tanto o que os usuários inserem quanto o que o modelo retorna?
    a: Conteúdo prejudicial pode ser provocado por um usuário ou surgir sem que ninguém peça. A organização que implanta a IA precisa cobrir os dois lados.
---
A IA generativa cria novas exposições jurídicas e de negócio: saídas que copiam obras protegidas, conteúdo enviesado ou tóxico, falsidades ditas com confiança, vazamento de dados e a consequente perda de confiança.

### Como funciona

| Risco | Exemplo | Mitigação |
|---|---|---|
| Propriedade intelectual | Saída lembra obra protegida | Revisão de conteúdo, indenização de PI nos serviços cobertos |
| Saída enviesada | Tratamento injusto de um grupo | Curadoria de dados, testes de viés, guardrails |
| Alucinação | Política errada passada ao cliente | Embasamento com RAG, checagens contextuais, revisão humana |
| Privacidade | Modelo revela dados privados | Minimização de dados, filtros de PII, controle de acesso |
| Perda de confiança | Usuários param de confiar no produto | Transparência, divulgação, ciclos de feedback |

### Dicas para a prova

- Se a questão mencionar saída parecida com personagem, marca ou texto protegido, pense em reivindicações de violação de PI.
- Se a questão mencionar usuários agindo com base em respostas falsas da IA, pense em alucinação e risco ao usuário final.
- Se a questão mencionar que o material gerado será vendido ou publicado, pense em análise jurídica, pois a propriedade e a responsabilidade dependem dos termos e da lei.
- Se a questão mencionar divulgar o uso da IA e seus limites para manter a confiança, pense em transparência.

### Para lembrar

- A indenização de PI da AWS cobre reivindicações de direitos autorais sobre saídas de modelos da Amazon e serviços listados.
- Viés e toxicidade vêm dos dados de treinamento; filtre e teste.
- Verifique entradas e saídas, inclusive em ferramentas internas.

> **Pegadinha:** Uma indenização cobre certas reivindicações de direitos autorais; ela não torna a saída precisa, justa ou segura para publicação.
