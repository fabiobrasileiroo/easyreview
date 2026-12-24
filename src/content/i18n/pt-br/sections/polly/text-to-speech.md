---
source: b09a1838a666
title: Texto para fala
facts:
  purpose: O Amazon Polly é um serviço em nuvem que converte texto em fala realista, com suporte a vários idiomas e diversas vozes.
  pricing: Com o Amazon Polly, você paga apenas pelo texto sintetizado e pode armazenar em cache e reproduzir a fala gerada sem custo adicional.
  voices: O Amazon Polly oferece vozes de conversão de texto para fala generativas, long-form, neurais e padrão (standard).
  lexicons: Os léxicos de pronúncia do Polly, armazenados por Região no formato W3C PLS, personalizam como as palavras são pronunciadas, por exemplo, lendo uma sigla por extenso.
  ssml: As tags de Speech Synthesis Markup Language (SSML) permitem controlar aspectos da fala do Polly, como pronúncia, volume, velocidade da fala e pausas.
  speech-marks: As speech marks do Polly são metadados sobre onde frases e palavras começam e terminam no áudio, usados para sincronização labial ou destaque de palavras conforme são faladas.
  translate-first: O Amazon Translate é o serviço que traduz texto, e o Amazon Polly pode falar o conteúdo traduzido.
  audio-formats: O Polly pode retornar a fala como áudio MP3, Ogg Vorbis, Ogg Opus, PCM, mu-law ou A-law.
  ssml-standard-only: As tags SSML para ênfase de palavra, sons de respiração e sussurro funcionam com vozes padrão (standard) do Polly, e não com vozes neurais, long-form ou generativas.
cards:
  polly-001:
    q: Uma plataforma de e-learning quer que o texto de seus cursos seja lido em voz alta com uma voz natural. Qual serviço da AWS se encaixa?
    a: Amazon Polly, que converte texto em fala realista.
  polly-002:
    q: Como o Amazon Polly é cobrado e reproduzir novamente o mesmo áudio gerado custa mais?
    a: Você paga pelo texto sintetizado; armazenar em cache e reproduzir a fala novamente não gera custo extra.
  polly-003:
    q: O Amazon Polly converte fala gravada em texto?
    a: Não. O Polly transforma texto em fala; fala para texto é o Amazon Transcribe.
  polly-004:
    q: Como o uso do Amazon Polly é cobrado quando uma aplicação reproduz novamente uma fala que já gerou?
    a: Você paga pelo texto sintetizado. A fala armazenada em cache pode ser reproduzida novamente sem custo adicional.
  polly-005:
    q: Qual serviço da AWS pode transformar conteúdo escrito em áudio falado?
    a: O Amazon Polly converte texto em fala realista em vários idiomas e vozes.
  polly-006:
    q: Uma aplicação precisa fornecer versões faladas de texto em diferentes idiomas. Qual serviço da AWS se encaixa?
    a: O Amazon Polly converte texto para fala e oferece suporte a vários idiomas e vozes.
  polly-007:
    q: Um site tem artigos apenas em inglês e quer oferecê-los como áudio em espanhol. O Amazon Polly basta?
    a: |-
      Não. Traduza o texto primeiro com o Amazon Translate e depois deixe o Polly falar o texto em espanhol com uma voz em espanhol.
      O Polly transforma texto em fala; ele não é o serviço de tradução.
---
O Amazon Polly lê textos em voz alta com vozes naturais, em diversos idiomas. Ele é usado para acessibilidade, e-learning, leitores de notícias e respostas de voz.

### Como funciona

1. Envie o texto para o Polly e escolha uma voz e um idioma.
2. O Polly retorna um stream ou arquivo de áudio.
3. Armazene e reproduza o áudio quantas vezes forem necessárias, sem custo extra.

### Dicas para a prova

- Se a questão mencionar texto para fala ou leitura de conteúdo em voz alta, pense no Amazon Polly.
- Se a questão mencionar controle de pronúncia de uma palavra, pense em léxicos; pausas e velocidade, pense em SSML; sincronização labial ou destaque de palavras, pense em speech marks.
- Se a questão mencionar áudio em um idioma diferente daquele em que o texto foi escrito, pense primeiro no Amazon Translate e depois no Polly.
- Se a questão mencionar que sussurro ou ênfase falha com uma voz neural, pense em uma voz padrão (standard), pois essas tags SSML exigem uma.

### Para lembrar

- Pague pelo texto sintetizado; reproduzir a fala em cache novamente é gratuito.
- Os formatos de áudio incluem MP3, Ogg, PCM, mu-law e A-law.

> **Pegadinha:** O Polly é texto para fala; o Transcribe é fala para texto. A direção define a resposta.
