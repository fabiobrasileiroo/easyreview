---
source: b23f4abdc885
title: Opções de inferência
facts:
  real-time: A inferência em tempo real do SageMaker AI é ideal para cargas de trabalho interativas com requisitos de baixa latência.
  serverless: O SageMaker AI Serverless Inference implanta modelos sem gerenciar infraestrutura e atende cargas de trabalho com períodos ociosos entre picos de tráfego que toleram inicializações a frio.
  serverless-gpu: O SageMaker AI Serverless Inference não oferece suporte a GPUs, portanto é indicado para modelos menores executados em CPU; modelos de base grandes geralmente exigem endpoints em tempo real baseados em GPU.
  async: A inferência assíncrona enfileira solicitações e as processa de forma assíncrona, para payloads de até 1 GB, tempos de processamento de até uma hora e necessidades de latência quase em tempo real.
  batch: A transformação em lote obtém inferências para grandes conjuntos de dados quando você não precisa de um endpoint persistente e também pode pré-processar conjuntos de dados.
cards:
  sagemaker-ai-005:
    q: Uma verificação de fraude precisa pontuar cada pagamento com cartão em milissegundos enquanto o cliente aguarda. Qual opção de inferência do SageMaker AI se encaixa?
    a: Inferência em tempo real, um endpoint persistente para solicitações interativas de baixa latência.
  sagemaker-ai-006:
    q: Uma empresa precisa pontuar um arquivo de 50 GB com registros de clientes uma vez por semana e não precisa de um endpoint no resto do tempo. Qual opção do SageMaker AI se encaixa?
    a: Transformação em lote, que executa inferência sobre um conjunto de dados inteiro sem um endpoint persistente.
  sagemaker-ai-007:
    q: As solicitações carregam imagens de 500 MB e levam cerca de 20 minutos cada para processar. Qual opção de inferência do SageMaker AI se encaixa?
    a: Inferência assíncrona, criada para payloads de até 1 GB e processamento de até uma hora.
  sagemaker-ai-008:
    q: Uma ferramenta interna recebe poucas solicitações por hora com longos intervalos ociosos, e inicializações a frio ocasionais são aceitáveis. Qual opção do SageMaker AI minimiza o custo?
    a: Serverless Inference, que não exige instâncias e atende tráfego intermitente.
  sagemaker-ai-009:
    q: Qual opção de inferência do SageMaker AI atende uma aplicação interativa que precisa de previsões de baixa latência?
    a: A inferência em tempo real atende cargas de trabalho interativas com requisitos de baixa latência.
---
O SageMaker AI oferece quatro formas de disponibilizar um modelo, escolhidas conforme necessidade de latência, tamanho do payload e padrão de tráfego.

### Como funciona

| Opção | Latência | Ideal para |
|---|---|---|
| Tempo real | Milissegundos | Tráfego interativo e constante |
| Serverless Inference | Milissegundos mais inicializações a frio | Tráfego intermitente, modelos em CPU |
| Assíncrona | Quase em tempo real, em fila | Payloads de até 1 GB, até 1 hora de processamento |
| Transformação em lote | Minutos a horas | Conjuntos de dados inteiros, sem endpoint |

### Dicas para a prova

- Se a questão mencionar previsões imediatas de baixa latência, pense em inferência em tempo real.
- Se a questão mencionar payloads grandes ou processamento longo, pense em inferência assíncrona.
- Se a questão mencionar pontuar um conjunto de dados inteiro em um agendamento, pense em transformação em lote.
- Se a questão mencionar tráfego esporádico que tolera inicializações a frio, pense em Serverless Inference.

### Para lembrar

- Assíncrona: payload de até 1 GB, até uma hora.
- Serverless Inference: sem GPUs.

> **Pegadinha:** A transformação em lote não mantém um endpoint ativo, portanto não pode responder a solicitações individuais ao vivo.
