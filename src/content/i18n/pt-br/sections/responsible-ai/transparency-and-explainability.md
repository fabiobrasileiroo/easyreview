---
source: 7427d43ad5e6
title: Transparência e explicabilidade
facts:
  explainability: A explicabilidade permite entender como e por que um modelo faz previsões, o que gera confiança, possibilita auditorias e atende a requisitos regulatórios.
  tradeoff: Modelos altamente complexos, como redes neurais profundas, podem prever melhor, mas funcionam como um sistema opaco, enquanto modelos mais simples, como árvores de decisão e regressão linear, são mais transparentes; é preciso equilibrar a necessidade de explicabilidade com a acurácia.
  shapley: Os valores de Shapley medem o quanto cada atributo contribuiu para a previsão de um modelo, seja em uma única previsão ou no modelo como um todo.
  pdp: Os gráficos de dependência parcial (PDPs) mostram como o resultado previsto depende de um ou mais atributos de entrada.
  model-cards: Os SageMaker Model Cards documentam o uso pretendido de um modelo, a classificação de risco, os detalhes de treinamento, as métricas e os resultados de avaliação em um só lugar.
  service-cards: Os AWS AI Service Cards explicam os casos de uso pretendidos de um serviço de IA da AWS, como ele usa machine learning e as principais considerações para seu design e uso responsável.
  human-oversight: A revisão humana deve atuar em pontos em que entradas ou saídas são difíceis de avaliar ou em que a experiência humana ajuda em decisões importantes.
  interpretability: A interpretabilidade do modelo é a capacidade de compreender e explicar o raciocínio por trás das saídas de um modelo.
  regulated-explanations: Setores regulados podem exigir explicações confiáveis das previsões de modelos; uma aplicação de empréstimos, por exemplo, pode precisar explicá-las a agentes de crédito e clientes.
cards:
  responsible-ai-015:
    q: Um órgão regulador exige que um banco explique quais fatores motivaram cada decisão individual de empréstimo. Qual técnica fornece explicações por previsão?
    a: Atribuições de atributos com valores de Shapley (SHAP), que mostram a contribuição de cada atributo para uma previsão específica.
  responsible-ai-016:
    q: Qual documento informa aos clientes o uso pretendido, as limitações e as considerações de uso responsável de um serviço de IA da AWS?
    a: Um AWS AI Service Card.
  responsible-ai-017:
    q: Uma equipe altamente regulada precisa conseguir ler exatamente como seu modelo decide. Que tipo de modelo se adequa melhor do que uma rede neural profunda?
    a: Um modelo inerentemente interpretável, como uma árvore de decisão ou regressão linear, aceitando alguma perda de acurácia.
  responsible-ai-018:
    q: Qual é o trade-off entre o desempenho e a interpretabilidade de um modelo?
    a: Modelos complexos (redes neurais profundas) costumam prever melhor, mas são opacos; modelos mais simples são mais fáceis de explicar, mas podem ter menor acurácia.
  responsible-ai-019:
    q: Qual é a diferença entre um SageMaker Model Card e um AWS AI Service Card?
    a: Um Model Card documenta um modelo seu (uso pretendido, classificação de risco, detalhes de treinamento, métricas e resultados de avaliação); um AI Service Card explica como um serviço de IA da AWS deve ser usado e projetado de forma responsável.
  responsible-ai-020:
    q: Um sistema de IA recomenda planos de seguro. Cite duas práticas de design centrado no ser humano que geram confiança nos usuários.
    a: Informar que a recomendação foi gerada por IA e explicar seus principais fatores, além de oferecer aos usuários uma forma de enviar feedback ou falar com um humano em decisões importantes.
  responsible-ai-021:
    q: Qual visualização mostra como o resultado previsto de um modelo muda conforme um atributo de entrada varia?
    a: Um gráfico de dependência parcial (PDP).
  responsible-ai-022:
    q: Um modelo de pesos abertos é automaticamente transparente e explicável?
    a: Não automaticamente. Pesos abertos ajudam na inspeção, mas ainda é necessário documentar os dados de treinamento, o licenciamento e os métodos de explicação.
  responsible-ai-062:
    q: A lei exige que uma empresa informe o motivo aos clientes quando um sistema automatizado os recusa. Um modelo com maior acurácia que não pode ser explicado é aceitável?
    a: Não. A explicabilidade é um requisito para esse uso, portanto escolha um modelo ou método que consiga fornecer o motivo. A acurácia não a substitui.
---
Um sistema transparente informa às pessoas que há IA envolvida e como ela foi construída; um modelo explicável permite ver por que ele gerou uma saída. Ambos constroem confiança, apoiam auditorias e atendem a órgãos reguladores.

### Como funciona

| Ferramenta | O que mostra |
|---|---|
| Valores de Shapley (SHAP) | Contribuição de cada atributo para uma previsão |
| Gráficos de dependência parcial | Como a previsão varia com um atributo |
| SageMaker Model Cards | Uso pretendido, risco, dados de treino, avaliação |
| AWS AI Service Cards | Uso pretendido e notas de uso responsável para serviços de IA da AWS |
| Supervisão humana | Pessoas revisam decisões difíceis ou importantes |

1. Defina o nível de explicabilidade exigido pelo caso de uso antes de escolher um modelo.
2. Prefira modelos interpretáveis quando as decisões precisarem ser explicadas; adicione técnicas de explicação aos modelos complexos.
3. Documente os modelos (model cards), informe o uso de IA aos usuários e mantenha canais de feedback e revisão humana.

### Dicas para a prova

- Se a questão mencionar explicar uma previsão individual, pense em valores de Shapley (SHAP).
- Se a questão mencionar documentar o uso pretendido e os riscos de um modelo, pense em SageMaker Model Cards.
- Se a questão mencionar uso pretendido e limitações de um serviço de IA da AWS, pense em AWS AI Service Cards.
- Se a questão mencionar que decisões reguladas precisam ser explicáveis, pense em modelos interpretáveis, aceitando menor acurácia.

### Para lembrar

- Interpretabilidade: entender o raciocínio interno do modelo. Explicabilidade: explicar por que ele gerou uma saída.
- Onde as regras exigem um motivo para a decisão, a explicabilidade é um requisito.
- Modelos mais simples são mais transparentes; os complexos costumam ter maior acurácia.

> **Pegadinha:** Explicar um modelo e documentá-lo são tarefas diferentes. Model Cards documentam; SHAP e PDPs explicam.
