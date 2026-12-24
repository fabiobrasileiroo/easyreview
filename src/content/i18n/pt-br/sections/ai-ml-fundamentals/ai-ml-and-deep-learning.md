---
source: ef9fa37d9bb1
title: IA, ML, deep learning e IA generativa
facts:
  ai-umbrella: Inteligência artificial é um termo guarda-chuva para técnicas que permitem que máquinas resolvam problemas de forma semelhante à humana; machine learning e deep learning estão dentro dela, mas nem toda IA é machine learning.
  ml: Machine learning é um ramo da IA que desenvolve algoritmos e modelos estatísticos que aprendem padrões a partir de dados em vez de seguir regras explícitas.
  deep-learning: Deep learning é machine learning com redes neurais de muitas camadas, que aprendem padrões complexos em imagens, texto e som.
  neural-network: Uma rede neural artificial é composta de neurônios artificiais (nós) que processam informações em conjunto, espelhando de forma simplificada o funcionamento do cérebro.
  genai-subset: IA generativa é o subconjunto da IA que cria novos conteúdos como texto, imagens, vídeo e áudio; o aprendizado generativo profundo é a base da IA generativa moderna e dos modelos de fundação.
  branches: O processamento de linguagem natural interpreta e gera linguagem humana, a visão computacional extrai informações de imagens e vídeos e o reconhecimento de fala converte fala em texto; todos os três dependem de deep learning.
  agentic: IA agêntica é um sistema de IA autônomo que age de forma independente para atingir um objetivo, planejando e executando tarefas complexas sem prompts passo a passo.
  discriminative: Modelos discriminativos tradicionais classificam dados, prevendo um rótulo a partir de atributos; modelos generativos aprendem a distribuição dos dados para criar novas amostras, como imagens de animais que não estavam no conjunto de treinamento.
  genai-ml: IA generativa é um tipo de machine learning que gera conteúdo, como documentos, respostas, imagens ou áudio, em resposta a prompts.
  prediction: O machine learning pode processar grandes volumes de dados históricos, encontrar padrões e usá-los para classificação e previsão.
cards:
  ai-ml-fundamentals-001:
    q: Nos conceitos de IA e ML da AWS, como a IA generativa se relaciona com a IA e quais métodos mais específicos de aprendizado a partir de dados ficam dentro da IA?
    a: A IA generativa é um subconjunto da IA que cria novos conteúdos. Machine learning é um ramo da IA, e deep learning é machine learning que usa redes neurais com muitas camadas.
  ai-ml-fundamentals-002:
    q: O que diferencia o deep learning de outros tipos de machine learning?
    a: Ele usa redes neurais com muitas camadas, que aprendem padrões complexos em dados não estruturados, como imagens, texto e som.
  ai-ml-fundamentals-003:
    q: Todo sistema de IA é um sistema de machine learning?
    a: |-
      Não. IA é o termo guarda-chuva; machine learning é um de seus ramos.
      Um sistema especialista baseado em regras é IA sem machine learning.
  ai-ml-fundamentals-004:
    q: Um modelo lê milhares de fotos de animais e depois desenha novos animais que não estavam no conjunto de treinamento. Ele é discriminativo ou generativo?
    a: Generativo. Ele aprendeu a distribuição dos dados e cria novas amostras; um modelo discriminativo apenas rotularia as fotos.
  ai-ml-fundamentals-005:
    q: Qual ramo da IA uma empresa usaria para sinalizar imagens inadequadas em conteúdos enviados por usuários?
    a: Visão computacional, que extrai informações de imagens e vídeos.
  ai-ml-fundamentals-006:
    q: O que separa a IA agêntica de um chatbot que responde a um prompt por vez?
    a: Um sistema agêntico trabalha de forma autônoma em direção a um objetivo, planejando etapas e executando ações (chamando ferramentas) sem um prompt para cada etapa.
  ai-ml-fundamentals-028:
    q: Um gerente pede à IA para "gerar uma lista de clientes classificados pela probabilidade de cancelamento". Essa é uma tarefa para IA generativa?
    a: Não. A saída é uma pontuação e um ranking, portanto é machine learning preditivo. A palavra "gerar" na solicitação não define o método.
  ai-ml-fundamentals-029:
    q: A IA generativa evita as questões sobre dados de treinamento que se aplicam ao machine learning?
    a: Não. A IA generativa é um tipo de machine learning. Ela também aprende com dados, portanto a qualidade e a atualidade desses dados importam.
---
Inteligência artificial (IA) é o objetivo amplo de fazer máquinas resolverem problemas como pessoas. Machine learning (ML) é a parte da IA em que o sistema aprende com dados; deep learning é ML com redes neurais de muitas camadas; IA generativa usa deep learning para criar novos conteúdos. Imagine quatro círculos concêntricos.

### Como funciona

1. **IA** abrange qualquer técnica que faça uma máquina agir de forma inteligente, incluindo regras escritas manualmente.
2. **Machine learning** substitui regras por um modelo treinado com dados: o algoritmo encontra os padrões, e o modelo treinado faz previsões sobre novos dados.
3. **Deep learning** usa redes neurais com muitas camadas de nós, capazes de aprender diretamente com imagens, áudio e texto.
4. **IA generativa** usa grandes modelos de deep learning para produzir novos textos, imagens, áudio ou vídeo em vez de apenas rotular dados.
5. **IA agêntica** adiciona autonomia: o sistema planeja e executa ações rumo a um objetivo, muitas vezes chamando ferramentas pelo caminho.

| Ramo | Atua sobre | Exemplo |
|---|---|---|
| Processamento de linguagem natural (NLP) | Texto e linguagem | Sentimento de avaliações |
| Visão computacional | Imagens e vídeo | Moderação de conteúdo |
| Reconhecimento de fala | Áudio | Transcrição de chamadas |

### Dicas para a prova

- Se a questão pedir a hierarquia, pense em IA > ML > deep learning > IA generativa, pois cada um é um subconjunto do anterior.
- Se a questão disser que o modelo cria novo conteúdo, pense em IA generativa; se atribui rótulos, pense em um modelo discriminativo (tradicional).
- Se a questão pedir uma pontuação, rótulo, previsão ou ranking, pense em machine learning preditivo, pois o tipo de saída decide, e não o verbo usado no pedido.
- Se a questão disser que o sistema decide seus próximos passos e usa ferramentas por conta própria, pense em IA agêntica.

### Para lembrar

- Redes neurais são camadas de nós conectados; "deep" (profundo) significa muitas camadas.
- Modelos de fundação e grandes modelos de linguagem (LLMs) são modelos generativos profundos.

> **Pegadinha:** "IA" e "machine learning" não são sinônimos. Um sistema que segue regras fixas é IA, mas não envolve aprendizado.
