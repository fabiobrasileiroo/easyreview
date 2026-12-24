---
source: 1766ce30c9be
title: Locutores, privacidade e toxicidade
facts:
  features: O Amazon Transcribe oferece suporte à personalização de idioma, filtragem de conteúdo para privacidade, áudio multicanal e identificação de locutores individuais.
  toxicity-detection: "A detecção de toxicidade do Transcribe usa pistas de áudio, como tom e altura da voz, junto com pistas de texto para classificar falas tóxicas em sete categorias: assédio sexual, discurso de ódio, ameaça, abuso, linguagem obscena, insulto e conteúdo explícito."
  pii-redaction: O Amazon Transcribe pode ocultar PII das transcrições, gerando apenas uma transcrição ocultada ou ambas as versões (ocultada e não ocultada).
cards:
  transcribe-003:
    q: A gravação de uma reunião tem três locutores. Qual recurso do Amazon Transcribe identifica quem disse o quê?
    a: Particionamento de locutores (speaker partitioning), que separa a fala de cada locutor individual.
  transcribe-007:
    q: Um jogo online precisa sinalizar bate-papo por voz abusivo. Qual recurso da AWS analisa tanto como algo é dito quanto o que é dito?
    a: A detecção de toxicidade do Amazon Transcribe, que combina tom e altura da voz com o texto para classificar sete categorias de fala tóxica.
  transcribe-008:
    q: Gravações de chamadas precisam ser transcritas sem nomes de clientes ou números de cartão no texto. O que o Transcribe oferece?
    a: Ocultação de PII (PII redaction), que gera uma transcrição ocultada (e, opcionalmente, também uma versão não ocultada).
---
O Amazon Transcribe pode identificar locutores individuais e ajudar a lidar com falas sensíveis ou tóxicas em transcrições.

### Como funciona

1. Use o particionamento de locutores para distinguir falantes individuais no áudio.
2. Use a detecção de toxicidade para classificar a fala usando texto e pistas de áudio, como tom e altura da voz.
3. Use a ocultação de informações de identificação pessoal (PII) para remover PII da transcrição. Escolha gerar apenas uma transcrição ocultada ou ambas as versões (ocultada e não ocultada).

### Dicas para a prova

- Se a transcrição de uma reunião precisar mostrar quem falou, pense em particionamento de locutores, pois ele identifica locutores individuais.
- Se um jogo precisar sinalizar bate-papo por voz abusivo, pense em detecção de toxicidade, pois ela usa pistas de áudio e de texto.
- Se a transcrição de uma chamada precisar omitir nomes de clientes ou números de cartão, pense em ocultação de PII, pois ela gera uma transcrição ocultada.

### Para lembrar

- A detecção de toxicidade classifica a fala em sete categorias, incluindo abuso, ameaças e linguagem obscena.
- A ocultação de PII pode gerar apenas uma transcrição ocultada ou acompanhada de uma transcrição não ocultada.

> **Pegadinha:** A detecção de toxicidade usa tom e altura da voz além do texto; ela não depende apenas de pistas textuais.
