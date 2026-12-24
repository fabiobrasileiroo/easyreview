---
source: 42a9b6a0c6f7
title: Criar, treinar e implantar modelos
facts:
  purpose: O Amazon SageMaker AI é um serviço de machine learning totalmente gerenciado no qual cientistas de dados e desenvolvedores criam, treinam e implantam modelos de ML em um ambiente hospedado pronto para produção.
  no-servers: Com o SageMaker AI, você armazena e compartilha dados sem criar nem gerenciar seus próprios servidores, e ele fornece algoritmos de ML gerenciados que executam com eficiência em dados muito grandes em um ambiente distribuído.
  byo: O SageMaker AI oferece suporte para trazer seus próprios algoritmos e frameworks com treinamento distribuído flexível e implanta modelos em um ambiente seguro e escalável.
  savings-plans: Os SageMaker AI Savings Plans reduzem os preços pelo uso de instâncias do SageMaker AI independentemente da família, do tamanho, do componente ou da Região da instância.
  network-isolation: Com EnableNetworkIsolation definido, os contêineres de treinamento e inferência do SageMaker não podem fazer nenhuma chamada de rede de saída, nem mesmo para o Amazon S3, e não recebem credenciais da AWS.
cards:
  sagemaker-ai-001:
    q: Cientistas de dados querem criar, treinar e implantar seu próprio modelo personalizado de machine learning sem gerenciar servidores. Qual serviço da AWS se encaixa?
    a: Amazon SageMaker AI, um serviço de ML totalmente gerenciado.
  sagemaker-ai-002:
    q: Quando uma empresa deve usar o Amazon SageMaker AI em vez de um serviço como o Amazon Rekognition?
    a: Quando precisar de um modelo personalizado próprio treinado com seus próprios dados. O Rekognition e serviços semelhantes oferecem IA pré-criada para tarefas comuns.
  sagemaker-ai-003:
    q: O Amazon SageMaker AI consegue treinar modelos com os próprios algoritmos e frameworks da equipe?
    a: Sim. Ele oferece suporte para trazer seus próprios algoritmos e frameworks com treinamento distribuído.
  sagemaker-ai-004:
    q: O Amazon SageMaker AI é a escolha mais simples para adicionar análise de sentimento a uma aplicação sem equipe de ML?
    a: Não. Um serviço pré-criado como o Amazon Comprehend faz isso por meio de uma API; o SageMaker AI é para criar modelos personalizados.
  sagemaker-ai-027:
    q: Qual serviço da AWS ajuda desenvolvedores a criar, treinar e implantar modelos de machine learning sem gerenciar seus próprios servidores?
    a: O Amazon SageMaker AI fornece ferramentas gerenciadas para criar, treinar e implantar modelos de machine learning.
---
O Amazon SageMaker AI é a plataforma da AWS para machine learning personalizado. Cientistas de dados preparam dados, treinam modelos e os implantam em produção em um único serviço gerenciado, sem executar seus próprios servidores.

### Como funciona

1. Prepare e armazene os dados.
2. Treine um modelo com algoritmos integrados ou seu próprio framework, distribuído entre instâncias gerenciadas.
3. Implante o modelo em um endpoint seguro e escalável.
4. Reduza custos contínuos com SageMaker AI Savings Plans.

| Necessidade | Tipo de serviço |
|---|---|
| Tarefa comum de IA via API (texto, imagens, fala) | Serviços de IA pré-criados, como Comprehend, Rekognition e Transcribe |
| Seu próprio modelo treinado nos seus dados | Amazon SageMaker AI |

### Dicas para a prova

- Se a questão mencionar criar, treinar e implantar modelos de ML personalizados, pense em Amazon SageMaker AI.
- Se a questão mencionar uma tarefa comum sem experiência em ML, pense em um serviço de IA pré-criado.

### Para lembrar

- Totalmente gerenciado: criar, treinar e implantar.
- Aceita seus próprios algoritmos e frameworks.

> **Pegadinha:** O SageMaker AI é para equipes que criam modelos. Para recursos prontos, como tradução ou detecção facial, escolha o serviço de IA dedicado.
