---
source: c7b176643b42
title: Transformers, modelos de difusão e GANs
facts:
  transformer: LLMs são construídos com base em transformers, redes neurais com codificador, decodificador e autoatenção; diferentemente das redes neurais recorrentes (RNNs), os transformers processam sequências inteiras em paralelo.
  bert: O BERT (Bidirectional Encoder Representations from Transformers), lançado em 2018, foi um dos primeiros modelos de base; ele analisa o contexto da sequência completa antes de fazer uma previsão.
  diffusion: Modelos de difusão criam dados adicionando ruído controlado a uma amostra em várias etapas e, depois, revertendo o processo ao remover o ruído até surgir uma nova amostra.
  gan: "Uma rede adversária generativa (GAN) treina duas redes uma contra a outra: um gerador que cria amostras falsas e um discriminador que tenta distingui-las dos dados reais."
  vae: Autoencoders variacionais (VAEs), de 2013, foram os primeiros modelos generativos profundos capazes de gerar imagens e fala realistas.
cards:
  generative-ai-003:
    q: Em qual arquitetura de rede neural os LLMs se baseiam e o que permite que eles treinem mais rápido que uma RNN?
    a: O transformer. Sua autoatenção processa sequências inteiras em paralelo, enquanto uma RNN lê as entradas uma etapa por vez.
  generative-ai-004:
    q: Qual tipo de modelo generativo cria imagens adicionando ruído aos dados e depois aprendendo a removê-lo etapa por etapa?
    a: Um modelo de difusão.
  generative-ai-005:
    q: Uma equipe precisa de dados sintéticos realistas e escolhe um modelo com um gerador e um discriminador treinados um contra o outro. O que é?
    a: Uma rede adversária generativa (GAN).
  generative-ai-008:
    q: Qual dos primeiros modelos de base lê o texto de forma bidirecional, usando o contexto em ambos os lados de uma palavra?
    a: BERT (Bidirectional Encoder Representations from Transformers).
---
Modelos generativos diferem na forma como produzem novo conteúdo. A prova descreve o mecanismo em poucas palavras e pergunta o nome.

### Como funciona

1. **Transformer:** a autoatenção relaciona os itens de uma sequência entre si, e toda a sequência é processada em paralelo. Os LLMs são baseados nele.
2. **Difusão:** o ruído é adicionado a uma amostra em etapas, e o modelo aprende a reverter o processo até surgir uma nova amostra.
3. **GAN:** um gerador cria amostras falsas enquanto um discriminador tenta distingui-las das reais.
4. **VAE:** um dos primeiros modelos generativos profundos para imagens e fala realistas.

| Palavras na questão | Tipo de modelo |
|---|---|
| Autoatenção, processamento paralelo de sequências | Transformer |
| Adição e remoção de ruído | Modelo de difusão |
| Gerador e discriminador | GAN |
| Contexto bidirecional, 2018 | BERT |

### Dicas para a prova

- Se a questão mencionar imagens geradas a partir de ruído, pense em modelo de difusão, porque ele reverte o ruído adicionado.
- Se a questão mencionar gerador e discriminador, pense em GAN, porque as duas redes competem entre si.
- Se a questão mencionar autoatenção, pense em transformer, porque esse mecanismo o define.

### Para lembrar

- Transformers processam sequências inteiras em paralelo; redes neurais recorrentes (RNNs) avançam etapa por etapa.
- O BERT analisa a sequência completa antes de prever.

> **Pegadinha:** Uma GAN e um modelo de difusão podem criar imagens. Duas redes competindo significam GAN; remover ruído em etapas significa difusão.
