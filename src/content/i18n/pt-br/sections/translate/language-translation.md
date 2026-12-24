---
source: 271f8286bcec
title: Tradução de idiomas
facts:
  purpose: O Amazon Translate é um serviço de tradução de texto que usa machine learning para fornecer tradução de alta qualidade sob demanda.
  uses: O Amazon Translate é usado para traduzir conteúdos e comunicações da empresa, como e-mails, chat em jogos e chat de atendimento ao cliente, além de criar aplicações multilíngues.
  custom-terminology: Arquivos de terminologia personalizada do Amazon Translate garantem que nomes de marcas, nomes de personagens, nomes de modelos e outros termos exclusivos sejam traduzidos conforme você especificar.
  parallel-data: Dados paralelos fornecem exemplos de tradução ao Amazon Translate para que um trabalho em lote (Active Custom Translation) se adapte ao seu estilo, tom e escolha de palavras; esses trabalhos custam mais.
  batch-translation: A tradução assíncrona em lote traduz grandes coleções de documentos, de até 5 GB, de uma pasta de entrada no Amazon S3 para um local de saída no S3.
  auto-detect: Com o idioma de origem definido como `auto`, o Amazon Translate detecta o idioma do texto chamando o Amazon Comprehend.
  pipelines: "O Amazon Translate funciona com outros serviços para processar conteúdo em vários idiomas: Amazon Transcribe para legendas e legendas ao vivo, Amazon Comprehend para sentimento, entidades e frases-chave, e Amazon Polly para falar o texto traduzido."
cards:
  translate-001:
    q: Uma loja online quer exibir avaliações de produtos no idioma de cada cliente. Qual serviço da AWS atende a essa necessidade?
    a: Amazon Translate, que traduz texto sob demanda com machine learning.
  translate-002:
    q: Um jogo quer que jogadores que falam idiomas diferentes conversem entre si por chat. Qual serviço da AWS ajuda?
    a: Amazon Translate, que pode traduzir o chat dentro do jogo.
  translate-003:
    q: O Amazon Translate consegue traduzir uma chamada telefônica falada diretamente a partir do áudio?
    a: Não sozinho. O Translate trabalha com texto; primeiro converta a fala em texto com o Amazon Transcribe.
  translate-004:
    q: Uma empresa quer traduzir o chat de atendimento ao cliente para uma aplicação multilíngue. Qual serviço da AWS atende a essa necessidade?
    a: O Amazon Translate pode traduzir comunicações como chat de atendimento ao cliente e ajudar a criar aplicações multilíngues.
  translate-005:
    q: Qual serviço da AWS usa machine learning para traduzir texto sob demanda?
    a: O Amazon Translate fornece tradução de texto sob demanda usando machine learning.
  translate-006:
    q: Uma aplicação recebe mensagens em idiomas desconhecidos e precisa exibi-las em inglês. Ela precisa de uma etapa própria de detecção de idioma antes do Amazon Translate?
    a: |-
      **Não.** Defina o idioma de origem como `auto`.
      O Amazon Translate chama o Amazon Comprehend para detectar o idioma.
  translate-007:
    q: Uma empresa quer suas palestras de treinamento gravadas em inglês como áudio falado em espanhol. Quais serviços de IA da AWS ela encadeia?
    a: |-
      **Amazon Transcribe, Amazon Translate e Amazon Polly.**
      Eles convertem fala em texto, traduzem o texto e reproduzem o resultado em voz.
---
O Amazon Translate traduz texto entre idiomas sob demanda. As aplicações o utilizam para atender clientes em seu próprio idioma e processar conteúdo escrito em outros idiomas.

### Como funciona

1. Envie o texto e escolha os idiomas de origem e destino.
2. O Translate retorna o texto traduzido em tempo real ou processa documentos em lotes.
3. Combine com o Transcribe para fala e com o Polly para reproduzir o resultado em voz.

### Dicas para a prova

- Se a questão mencionar traduzir texto, chat ou documentos entre idiomas, pense no Amazon Translate.
- Se a questão mencionar manter nomes de marcas como estão, pense em terminologia personalizada; para seguir um estilo próprio em trabalhos em lote, pense em dados paralelos.
- Se a questão mencionar que o idioma de entrada é desconhecido, pense no Amazon Translate com o idioma de origem `auto`, pois ele detecta o idioma por meio do Comprehend.

### Para lembrar

- Entra texto, sai texto; para fala, combine com o Transcribe e o Polly.
- Fala para fala em outro idioma: Transcribe, depois Translate e depois Polly.

> **Pegadinha:** Detectar em qual idioma um texto está também é um recurso do Comprehend, mas traduzi-lo é função do Amazon Translate.
