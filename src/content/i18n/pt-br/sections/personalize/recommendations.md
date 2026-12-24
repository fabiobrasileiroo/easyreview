---
source: 9a15fb74e030
title: Recomendações
facts:
  what: O Amazon Personalize é um serviço de ML totalmente gerenciado que usa seus dados para gerar recomendações de itens para usuários e segmentos de usuários com base na afinidade deles por itens.
  use-cases: Usos comuns do Amazon Personalize incluem recomendações de vídeo como "Principais escolhas para você" e "Mais como X", e recomendações de e-commerce como "Comprados juntos com frequência" e "Clientes que visualizaram X também visualizaram".
  recipes: "As receitas do Amazon Personalize são algoritmos preparados para casos de uso específicos: USER_PERSONALIZATION (recomendar itens para um usuário), PERSONALIZED_RANKING (reordenar uma lista), POPULAR_ITEMS (em alta ou populares), RELATED_ITEMS (itens semelhantes), PERSONALIZED_ACTIONS (próxima melhor ação) e USER_SEGMENTATION (segmentos de usuários)."
cards:
  personalize-001:
    q: Uma loja online quer sugestões de "Clientes que visualizaram este item também visualizaram" sem construir modelos de ML. Qual serviço da AWS se encaixa?
    a: Amazon Personalize.
  personalize-002:
    q: Um serviço de streaming quer uma fileira de "Principais escolhas para você" por espectador. Qual serviço da AWS se encaixa?
    a: Amazon Personalize, que gera recomendações personalizadas a partir de dados de interação.
  personalize-003:
    q: Uma equipe de marketing quer encontrar os usuários com maior probabilidade de interesse em uma nova linha de produtos. Qual recurso do Amazon Personalize se encaixa?
    a: Segmentação de usuários, que agrupa usuários por sua afinidade com itens ou atributos de itens.
  personalize-004:
    q: Uma empresa precisa de especialização em ML para adicionar recomendações com o Amazon Personalize?
    a: Não. Ele é totalmente gerenciado; você fornece os dados de interação e de itens, e ele treina e disponibiliza os recomendadores.
  personalize-005:
    q: Qual serviço da AWS pode recomendar produtos aos compradores com base em sua afinidade por itens?
    a: O Amazon Personalize é um serviço de ML totalmente gerenciado que gera recomendações de itens usando seus dados.
---
O Amazon Personalize cria sistemas de recomendação a partir das interações dos seus usuários, como visualizações, cliques e compras, sem precisar escrever código de ML.

### Como funciona

1. Importe os dados de interação (quem fez o quê com qual item) e, opcionalmente, dados de usuários e itens.
2. Escolha um recomendador ou recurso personalizado para o caso de uso.
3. Chame-o a partir do aplicativo para obter recomendações ou segmentos de usuários em tempo real ou em lote.

### Dicas para a prova

- Se a questão mencionar recomendações personalizadas, "comprados juntos com frequência" ou "mais como este", pense em Amazon Personalize.
- Se a questão mencionar encontrar usuários interessados em um item, pense em segmentos de usuários do Personalize.
- Se a questão mencionar itens em alta, pense em POPULAR_ITEMS; itens semelhantes, pense em RELATED_ITEMS; próxima melhor ação, pense em PERSONALIZED_ACTIONS.

### Para lembrar

- Totalmente gerenciado; usa seus próprios dados de interação.
- Recomendações para usuários e segmentos de usuários para itens.

> **Pegadinha:** Agrupar clientes por similaridade sem um objetivo específico é clustering; recomendar itens a cada usuário com base em seu comportamento é Amazon Personalize.
