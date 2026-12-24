---
source: 0a17b1b6a230
title: Viés, equidade e conjuntos de dados
facts:
  representative: Os conjuntos de dados devem refletir as condições e os usuários reais do sistema; procure grupos de usuários ou estilos de interação ausentes e preencha as lacunas, especialmente nos conjuntos de ajuste fino (fine-tuning) e avaliação.
  demographics: Para minimizar vieses indesejados, analise a composição demográfica dos conjuntos de dados em busca de grupos super-representados e sub-representados e preencha as lacunas com mais dados de grupos sub-representados ou amostragem estratificada.
  group-fairness: A equidade de grupo é medida comparando métricas de desempenho, como acurácia, precisão e revocação (recall), entre grupos demográficos e verificando as diferenças em relação a limites aceitáveis.
  paired-tests: Testar pares de entradas que diferem apenas em um atributo demográfico revela se fatores demográficos alteram a saída de forma inadequada.
  label-quality: A qualidade dos rótulos exige controles sobre anotadores humanos, como treinamento, concordância entre avaliadores e verificações de viés de anotador, e rótulos sintéticos devem ser validados com julgamento humano.
  harms: Danos à equidade incluem danos a indivíduos, como recusas injustas, e a grupos, como desempenho que varia entre grupos demográficos.
  class-imbalance: O desequilíbrio de classes (class imbalance) é uma métrica de viés pré-treinamento que mede o desequilíbrio no número de membros entre grupos (facetas), como poucos dados para uma faixa etária.
  clarify: O SageMaker Clarify detecta viés em dados pré-treinamento e em previsões de modelos e explica previsões com atribuições de recursos (feature attributions); ele não está mais aberto para novos clientes.
cards:
  responsible-ai-008:
    q: Um modelo de verificação facial falha com muito mais frequência para usuários de uma região. Qual verificação identifica isso?
    a: Análise de subgrupos, comparando taxas de erro (acurácia, precisão, revocação) entre grupos em relação a limites aceitáveis.
  responsible-ai-009:
    q: Um conjunto de dados de treinamento tem 90% de seus exemplos de uma única faixa etária. Qual é o problema e como corrigi-lo?
    a: Desequilíbrio de classes (sub-representação). Colete mais dados para os grupos sub-representados ou use amostragem estratificada.
  responsible-ai-010:
    q: Cite três características de um conjunto de dados que apoia modelos justos.
    a: "Quaisquer três entre: representativo de usuários reais, diverso e inclusivo entre grupos, equilibrado, rotulado com precisão, selecionado de fontes relevantes."
  responsible-ai-011:
    q: Como uma equipe pode testar se um modelo de contratação tem viés de gênero?
    a: Envie pares de candidaturas idênticas que diferem apenas no gênero e verifique se as saídas mudam.
  responsible-ai-012:
    q: Diferentes anotadores rotulam as mesmas imagens de forma inconsistente. Qual prática de IA responsável resolve isso?
    a: "Controle de qualidade de rótulos: treinamento de anotadores, diretrizes claras, concordância entre avaliadores e revisão especializada de divergências."
  responsible-ai-013:
    q: Qual recurso do SageMaker AI foi criado para detectar viés em dados e previsões e explicar previsões?
    a: SageMaker Clarify. Ele não está mais aberto para novos clientes.
  responsible-ai-014:
    q: Remover a coluna de gênero dos dados de treinamento garante um modelo justo?
    a: Não. Outros atributos podem substituí-la indiretamente; portanto, meça os resultados entre grupos em vez de presumir equidade.
---
O viés geralmente entra pelos dados: grupos ausentes ou sub-representados, rótulos que carregam suposições dos anotadores ou exemplos que não correspondem aos usuários reais. Ele aparece como um modelo que funciona bem para alguns grupos e mal para outros.

### Como funciona

1. **Planeje dados representativos:** compare os conjuntos de dados com os usuários e casos de uso reais; preencha as lacunas.
2. **Verifique o equilíbrio:** meça a proporção de cada grupo (desequilíbrio de classes) e adicione dados ou use amostragem estratificada.
3. **Controle os rótulos:** treine os anotadores, meça a concordância e verifique se há viés do anotador.
4. **Meça os resultados:** compare acurácia, precisão e revocação entre grupos (análise de subgrupos) e teste entradas pareadas.
5. **Continue auditando:** auditorias humanas e monitoramento em produção detectam vieses que surgem posteriormente.

### Dicas para a prova

- Se a questão mencionar que o modelo tem desempenho pior para um grupo, pense em análise de subgrupos e dados não representativos.
- Se a questão mencionar que um grupo tem muito menos exemplos, pense em desequilíbrio de classes; colete ou aumente os dados.
- Se a questão mencionar rótulos inconsistentes, pense em controles de qualidade de rótulos.
- Se a questão mencionar detectar viés e explicar previsões no SageMaker AI, pense em SageMaker Clarify.

### Para lembrar

- Conjuntos de dados justos são representativos, diversos, equilibrados e bem rotulados.
- Meça a equidade comparando métricas entre grupos.

> **Pegadinha:** A acurácia geral pode esconder injustiças. Um modelo pode ter 95% de acurácia no geral e falhar com mais frequência para um grupo pequeno.
