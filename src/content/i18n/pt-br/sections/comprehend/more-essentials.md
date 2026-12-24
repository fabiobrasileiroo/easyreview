---
source: 621adaf526c8
title: Análise personalizada e sentimento direcionado
facts:
  custom-entities: O reconhecimento de entidades personalizadas do Amazon Comprehend identifica tipos de entidades próprios, como códigos de produtos ou termos específicos do negócio, além dos tipos genéricos predefinidos, com anotação automática e treinamento de modelo.
  custom-classification: A classificação personalizada do Comprehend treina um classificador com categorias definidas por você, como tipos de solicitação de suporte, e classifica um único documento em tempo real ou um conjunto de documentos de forma assíncrona; aceita texto simples, PDF, Word e imagens.
  targeted-sentiment: O sentimento direcionado do Comprehend informa o sentimento para cada entidade específica em um documento, como um produto ou marca, enquanto a análise de sentimento retorna um único sentimento dominante para o documento inteiro.
cards:
  comprehend-005:
    q: Uma empresa de alimentos precisa extrair seus próprios nomes de ingredientes das descrições de produtos, que não estão entre os tipos de entidades integrados do Amazon Comprehend. Qual recurso é o mais adequado?
    a: "**Reconhecimento de entidades personalizadas** do Amazon Comprehend, treinado nos tipos de entidades próprios da empresa."
  comprehend-007:
    q: Uma empresa quer rotear e-mails recebidos de clientes para suas próprias categorias, como cobrança, suporte e reclamações. Qual recurso do Comprehend é o mais adequado?
    a: "Classificação personalizada: treinar um classificador com exemplos rotulados de cada categoria e classificar novos e-mails em tempo real ou em lote."
  comprehend-008:
    q: Uma avaliação diz "os tacos estavam deliciosos, mas o atendimento foi lento". Qual recurso do Comprehend mostra um sentimento separado para a comida e para o atendimento?
    a: Sentimento direcionado, que pontua cada entidade. A análise de sentimento simples retorna um único sentimento dominante para toda a avaliação.
---
O Amazon Comprehend pode encontrar tipos de entidades e classificar documentos usando categorias definidas por você. Ele também pode informar o sentimento para entidades individuais, como produtos ou marcas.

### Como funciona

1. Para termos específicos do negócio ou códigos de produtos, use o reconhecimento de entidades personalizadas para treinar um modelo para os seus tipos de entidades.
2. Para suas próprias categorias de documentos, treine um classificador personalizado e classifique um único documento em tempo real ou um conjunto de documentos de forma assíncrona.
3. Para obter o sentimento sobre cada produto ou marca em um documento, use o sentimento direcionado.

### Dicas para a prova

- Se a questão mencionar extrair nomes de ingredientes fora dos tipos de entidades predefinidos, pense em reconhecimento de entidades personalizadas, pois ele encontra tipos definidos por você.
- Se a questão mencionar classificar e-mails de clientes em categorias de suporte, pense em classificação personalizada, pois ela usa suas próprias categorias.
- Se a questão mencionar identificar sentimentos separados para um produto e uma marca, pense em sentimento direcionado, pois ele informa o sentimento para cada entidade.

### Para lembrar

- A classificação personalizada aceita texto simples, PDF, Word e imagens.
- A análise de sentimento retorna um único sentimento dominante para o documento; o sentimento direcionado informa o sentimento para cada entidade específica.

> **Pegadinha:** O sentimento dominante de um documento não informa o sentimento para cada produto ou marca. Use o sentimento direcionado para obter esse detalhe.
