---
source: 63e9ae708e11
title: Dimensões da IA responsável
facts:
  definition: A IA responsável é a prática de projetar, desenvolver e usar tecnologia de IA com o objetivo de maximizar benefícios e minimizar riscos.
  dimensions: "A AWS define a IA responsável por meio de oito dimensões: equidade, explicabilidade, privacidade e segurança, segurança (safety), controlabilidade, veracidade e robustez, governança e transparência."
  fairness: Equidade considera o impacto sobre diferentes grupos de partes interessadas, por exemplo, verificar se as decisões de um sistema de financiamento imobiliário não são influenciadas por fatores discriminatórios.
  veracity: Veracidade e robustez significam obter saídas corretas do sistema, mesmo diante de entradas inesperadas ou adversariais.
  controllability: Controlabilidade significa ter mecanismos para monitorar e direcionar o comportamento do sistema de IA, incluindo procedimentos para ajustar ou desativar o sistema mantendo a supervisão humana eficaz.
  safety: Segurança (safety) significa reduzir saídas prejudiciais do sistema e o uso indevido, mantendo o sistema dentro de um escopo de caso de uso claramente definido.
  transparency: Transparência permite que as partes interessadas façam escolhas informadas sobre sua interação com um sistema de IA, comunicando quando e como a IA é usada, quais dados embasam as decisões e quais controles existem.
  genai-weight: Algumas dimensões da IA responsável, como a veracidade (fidelidade aos fatos), têm peso maior para sistemas de IA generativa do que para o machine learning tradicional.
  is-ai-needed: O Responsible AI Lens começa esclarecendo o problema de negócio e verificando se a IA é realmente necessária para resolvê-lo.
  all-ai: As práticas recomendadas de IA responsável da AWS abrangem machine learning tradicional, IA generativa e aplicações agênticas.
  scale: A escala e a velocidade em que a IA generativa opera tornam essenciais controles de negócio sólidos.
  governance: A governança incorpora práticas recomendadas à forma como a IA é fornecida e implantada, por meio de comitês, documentação, caminhos de escalonamento e revisões regulares.
cards:
  responsible-ai-001:
    q: Cite as oito dimensões que a AWS usa para definir IA responsável.
    a: Equidade, explicabilidade, privacidade e segurança, segurança (safety), controlabilidade, veracidade e robustez, governança e transparência.
  responsible-ai-002:
    q: Um chatbot precisa continuar dando respostas corretas mesmo quando os usuários enviam erros de digitação, frases estranhas ou entradas adversariais. Qual é essa dimensão da IA responsável?
    a: Veracidade e robustez.
  responsible-ai-003:
    q: Uma empresa informa aos clientes quando estão conversando com uma IA e quais dados ela utiliza. Qual dimensão da IA responsável isso atende?
    a: Transparência.
  responsible-ai-004:
    q: Um modelo de empréstimo não pode tratar solicitantes de forma diferente por causa de gênero ou raça. Qual é essa dimensão da IA responsável?
    a: Equidade.
  responsible-ai-005:
    q: Os operadores precisam de uma maneira de monitorar um sistema de IA e desligá-lo caso apresente comportamento inadequado. Qual é essa dimensão da IA responsável?
    a: Controlabilidade.
  responsible-ai-006:
    q: Qual dimensão da IA responsável importa mais para a IA generativa do que para o ML tradicional porque os modelos podem inventar fatos?
    a: Veracidade (fidelidade aos fatos).
  responsible-ai-007:
    q: A IA responsável é apenas uma verificação final antes do lançamento?
    a: Não. Ela se aplica a todo o ciclo de vida, começando por avaliar se a IA é realmente necessária.
  responsible-ai-057:
    q: Uma empresa constrói apenas um modelo preditivo tradicional, sem IA generativa. As práticas de IA responsável se aplicam a ele?
    a: Sim. Elas abrangem machine learning tradicional, além de IA generativa e agêntica. Um modelo de pontuação de crédito pode tratar grupos de forma injusta sem gerar nenhum texto.
  responsible-ai-058:
    q: Por que uma única falha de projeto em um sistema de IA pode causar mais danos do que um erro isolado de um funcionário?
    a: O sistema repete a falha em cada decisão, em alta velocidade. O dano cresce com o volume, por isso os controles importam antes de escalar.
  responsible-ai-107:
    q: Uma empresa define papéis de aprovação, documentação obrigatória e revisões regulares para cada sistema de IA que cria ou adquire. Qual é essa dimensão da IA responsável?
    a: |-
      **Governança**. Ela incorpora práticas recomendadas à forma como a IA é fornecida e usada.
      Controlabilidade trata de monitorar e direcionar um sistema em execução.
---
A IA responsável pondera os benefícios de um sistema de IA frente aos seus riscos, em oito dimensões, desde a primeira decisão sobre a necessidade de IA até a desativação do sistema.

### Como funciona

| Dimensão | Pergunta que faz |
|---|---|
| Equidade | Trata grupos de interesse de forma justa? |
| Explicabilidade | Podemos entender e avaliar suas saídas? |
| Privacidade e segurança | Dados e modelos são obtidos, usados e protegidos corretamente? |
| Segurança (safety) | Evita saídas prejudiciais e uso indevido? |
| Controlabilidade | Podemos monitorá-lo e direcioná-lo? |
| Veracidade e robustez | As saídas são corretas mesmo com entrada inesperada? |
| Governança | Há boas práticas na cadeia de suprimentos de IA? |
| Transparência | As pessoas sabem quando e como a IA é usada? |

### Dicas para a prova

- Se a questão mencionar tratamento igualitário de grupos, pense em equidade.
- Se a questão mencionar saída correta apesar de entrada adversarial ou inesperada, pense em veracidade e robustez.
- Se a questão mencionar divulgar o uso da IA e seus limites, pense em transparência.
- Se a questão mencionar papéis, aprovações, registros ou revisões regulares, pense em governança.
- Se a questão mencionar monitorar e direcionar ou desligar, pense em controlabilidade.

### Para lembrar

- Oito dimensões; a veracidade pesa mais na IA generativa.
- A IA responsável abrange tanto o machine learning tradicional quanto a IA generativa.
- Comece perguntando se a IA é realmente necessária.

> **Pegadinha:** Explicabilidade e transparência são diferentes: explicabilidade é entender por que o sistema produziu uma saída; transparência é informar às pessoas que a IA é usada e como ela funciona.
