---
source: 76458fa2b351
title: MLOps, monitoramento e governança
facts:
  pipelines: Um pipeline do SageMaker AI é uma série de etapas conectadas em um grafo acíclico dirigido (DAG), criado com uma interface de arrastar e soltar ou com o Pipelines SDK, que automatiza fluxos de trabalho de ML.
  registry: O SageMaker Model Registry cataloga modelos para produção e gerencia versões de modelos.
  model-monitor: O SageMaker Model Monitor monitora modelos em produção em busca de desvios (drift) na qualidade dos dados, qualidade do modelo (como acurácia), viés e atribuição de features, em endpoints em tempo real ou trabalhos de batch transform.
  monitor-closed: O SageMaker Model Monitor não está mais aberto para novos clientes; clientes existentes podem continuar usando, mas não há novos recursos planejados.
  model-cards: Os SageMaker Model Cards documentam o uso pretendido e a classificação de risco de um modelo, detalhes e métricas de treinamento, resultados de avaliação e outras considerações em um só lugar, para governança e IA responsável.
  dashboard: O SageMaker Model Dashboard reúne monitoramento de modelos, model cards, linhagem de fluxos de trabalho e desempenho de endpoints em uma única visualização.
  drift: Data drift é uma mudança significativa nos dados de entrada em comparação com os dados de treinamento; concept drift é uma mudança nas propriedades do alvo (target); ambos degradam o modelo e acionam o retreinamento.
  registry-approval: No SageMaker Model Registry, definir o status de aprovação de uma versão de modelo como Approved pode acionar a implantação de CI/CD; o status pode ser definido manualmente ou por uma etapa de condição em um pipeline.
  role-manager: O SageMaker Role Manager cria perfis com privilégio mínimo (least-privilege) para personas de ML, como cientistas de dados e engenheiros de MLOps, mas não está mais aberto para novos clientes.
  managed-mlflow: O MLflow totalmente gerenciado no SageMaker AI rastreia experimentos e monitora o desempenho de modelos e aplicações de IA em uma única ferramenta.
  registry-cards: Uma versão de modelo no SageMaker Model Registry inclui um model card simplificado, com detalhes como uso pretendido e classificação de risco.
cards:
  sagemaker-ai-020:
    q: Uma equipe precisa automatizar preparação de dados, treinamento, avaliação e registro de modelos como etapas repetíveis. Qual recurso do SageMaker AI atende a isso?
    a: SageMaker Pipelines (um DAG de etapas de fluxo de trabalho de ML).
  sagemaker-ai-021:
    q: Um SageMaker Model Card monitora um modelo implantado em busca de drift?
    a: Não. Um Model Card é uma documentação de governança do uso pretendido, classificação de risco, detalhes de treinamento e resultados de avaliação do modelo; quem monitora modelos em produção em busca de drift é o SageMaker Model Monitor.
  sagemaker-ai-022:
    q: A acurácia de um modelo cai meses após o lançamento porque o comportamento dos clientes mudou. O que é isso e o que resolve o problema?
    a: Drift (data drift ou concept drift). Detecte-o com monitoramento e retreine o modelo com dados recentes e representativos.
  sagemaker-ai-023:
    q: Qual recurso do SageMaker AI armazena versões de modelos aprovadas prontas para implantação?
    a: SageMaker Model Registry.
  sagemaker-ai-024:
    q: Qual recurso do SageMaker AI foi criado para detectar desvios (drift) na qualidade dos dados, qualidade do modelo, viés e atribuição de features em produção?
    a: SageMaker Model Monitor. Ele não está mais aberto para novos clientes.
  sagemaker-ai-025:
    q: Treinar um modelo uma única vez é suficiente para MLOps?
    a: Não. MLOps significa pipelines repetíveis, modelos versionados, monitoramento em produção e retreinamento quando os dados sofrem drift.
  sagemaker-ai-026:
    q: Como o SageMaker Model Registry ajuda as equipes a gerenciar modelos para produção?
    a: Ele cataloga modelos para produção e gerencia suas versões.
  sagemaker-ai-154:
    q: Revisores querem ver o uso pretendido e a classificação de risco de cada versão de modelo registrada. A equipe precisa manter documentos separados fora do SageMaker Model Registry?
    a: Não. Cada versão de modelo no registro inclui um model card simplificado com essas informações.
---
MLOps aplica práticas de DevOps ao ML: pipelines automatizados e repetíveis, modelos versionados, monitoramento em produção e retreinamento quando o cenário muda. O SageMaker AI tem uma ferramenta para cada etapa e para documentar modelos.

### Como funciona

| Necessidade | Recurso do SageMaker AI |
|---|---|
| Fluxos de treinamento repetíveis | Pipelines |
| Modelos versionados e aprovados | Model Registry |
| Drift e qualidade em produção | Model Monitor |
| Documentação e risco do modelo | Model Cards |
| Visão única de todos os modelos | Model Dashboard |

1. Um pipeline prepara os dados, treina, avalia e registra uma versão do modelo.
2. Uma versão aprovada é implantada.
3. O monitoramento compara os dados ao vivo e as previsões com a linha de base de treinamento.
4. O drift aciona o retreinamento pelo mesmo pipeline.

### Dicas para a prova

- Se a questão disser que um fluxo de trabalho deve automatizar etapas repetidas de ML, pense em SageMaker Pipelines, pois ele conecta etapas do fluxo em um grafo acíclico dirigido.
- Se a questão disser documentar uso pretendido e risco para governança, pense em SageMaker Model Cards.
- Se a questão disser que o desempenho degrada conforme os dados mudam, pense em drift; monitore e retreine.

### Para lembrar

- O Model Monitor monitora qualidade dos dados, qualidade do modelo, drift de viés e drift de atribuição de features.
- O Model Monitor está fechado para novos clientes.

> **Pegadinha:** Model Cards documentam um modelo; eles não o monitoram. Monitorar o comportamento em produção é função do Model Monitor.
