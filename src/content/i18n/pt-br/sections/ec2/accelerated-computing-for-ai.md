---
source: ac62f94ca8e5
title: Computação acelerada para IA
facts:
  trainium: O AWS Trainium é um chip de IA projetado pela AWS para treinar e servir modelos; o Amazon EC2 Trn2 e os Trn3 UltraServers o utilizam para treinamento e inferência em larga escala.
  inferentia: O AWS Inferentia é um chip de IA projetado pela AWS para inferência; as instâncias Amazon EC2 Inf2 o utilizam para inferência de deep learning e IA generativa de alto desempenho e baixo custo.
  gpu: Instâncias com GPU NVIDIA, como Amazon EC2 P5 e P6, atendem a treinamentos e inferências exigentes, e as instâncias G6e atendem a cargas de trabalho de inferência e gráficos com boa relação custo-benefício.
  neuron: O AWS Trainium e o AWS Inferentia usam o AWS Neuron SDK, que oferece suporte a PyTorch, JAX e vLLM.
cards:
  ec2-057:
    q: Uma empresa deseja os chips projetados pela AWS com melhor custo-benefício para treinar seus próprios modelos grandes. Qual opção se encaixa?
    a: AWS Trainium (instâncias Amazon EC2 Trn2 ou Trn3).
  ec2-058:
    q: Uma empresa deseja inferência de baixo custo e alta taxa de transferência para um modelo de deep learning em chips projetados pela AWS. Quais instâncias EC2 se encaixam?
    a: Instâncias Amazon EC2 Inf2, equipadas com AWS Inferentia.
  ec2-059:
    q: Uma aplicação gráfica precisa de aceleração NVIDIA no Amazon EC2. Qual tipo de computação a empresa deve escolher?
    a: Instâncias com GPU NVIDIA, como Amazon EC2 G6e.
  ec2-060:
    q: O AWS Inferentia se destina ao treinamento de modelos grandes?
    a: Não. O Inferentia visa inferência; o Trainium visa treinamento (e também serve modelos).
---
Treinar e servir modelos grandes exige aceleradores. A AWS oferece seus próprios chips (Trainium para treinamento, Inferentia para inferência) ao lado de instâncias com GPU NVIDIA.

### Como funciona

| Acelerador | Instâncias | Função principal |
|---|---|---|
| AWS Trainium | Trn2, Trn3 | Treinamento (e inferência) |
| AWS Inferentia | Inf2 | Inferência econômica |
| GPUs NVIDIA | P5, P6, G6e | Treino, inferência e gráficos |

### Dicas para a prova

- Se a questão mencionar treinamento econômico em chips projetados pela AWS, pense no Trainium.
- Se a questão mencionar inferência econômica em chips projetados pela AWS, pense no Inferentia.

### Para lembrar

- Trainium e Inferentia usam o AWS Neuron SDK.

> **Pegadinha:** Trainium é para treinamento, Inferentia para inferência. Os próprios nomes já indicam.
