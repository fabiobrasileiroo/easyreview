---
source: b707cf0c1fd9
title: Modelos Nova
facts:
  categories: "Os modelos Amazon Nova dividem-se em três categorias: compreensão, criação e fala."
  micro: O Amazon Nova Micro é um modelo apenas de texto com a menor latência a um custo muito baixo.
  lite: O Amazon Nova Lite é um modelo multimodal de custo muito baixo que processa rapidamente entradas de imagem, vídeo e texto.
  pro-premier: O Amazon Nova Pro é um modelo multimodal com a melhor combinação de precisão, velocidade e custo para uma ampla variedade de tarefas, e o Amazon Nova Premier é o modelo multimodal mais capaz para tarefas complexas.
  canvas-reel: O Amazon Nova Canvas gera imagens e o Amazon Nova Reel gera vídeos, ambos a partir de entradas de texto e imagem.
  sonic: O Amazon Nova Sonic compreende e gera fala conversacional, recebendo fala como entrada e retornando fala com transcrições de texto.
  context: Na versão 1 do Nova, o Nova Micro tem uma janela de contexto de 128K tokens, o Nova Lite e o Nova Pro têm 300K, e o Nova Premier tem 1M.
  nova2: O Amazon Nova 2 adiciona novos modelos com até 1 milhão de tokens de contexto e raciocínio estendido.
  nova2-models: O Amazon Nova 2 inclui o Nova 2 Lite (entrada de texto, imagem, vídeo e documento com saída de texto, para uso rápido e econômico em alto volume), o Nova 2 Sonic (entrada e saída de fala) e o Nova Multimodal Embeddings (embeddings de texto, imagens, documentos, vídeo e áudio).
  canvas-editing: "O Nova Canvas edita imagens com uma máscara: o inpainting substitui o conteúdo dentro da região mascarada, e o outpainting altera a área fora dela, por exemplo, para substituir um plano de fundo."
  canvas-watermark: O Nova Canvas adiciona uma marca d'água invisível a cada imagem gerada, e a detecção de marca d'água pode confirmar se uma imagem veio de um modelo Amazon Nova.
cards:
  nova-001:
    q: Um chatbot lida apenas com texto e precisa das respostas mais rápidas e baratas. Qual modelo Amazon Nova se encaixa?
    a: Amazon Nova Micro, o modelo apenas de texto com a menor latência.
  nova-002:
    q: Uma aplicação precisa responder a perguntas sobre fotos de produtos e vídeos curtos a um custo muito baixo. Qual modelo Amazon Nova se encaixa?
    a: Amazon Nova Lite, um modelo multimodal de baixo custo para entradas de texto, imagem e vídeo.
  nova-003:
    q: Uma equipe de marketing quer gerar videoclipes promocionais curtos a partir de prompts de texto e imagem. Qual modelo Amazon Nova se encaixa?
    a: Amazon Nova Reel. (O Nova Canvas gera imagens.)
  nova-004:
    q: Qual modelo Amazon Nova gera imagens a partir de descrições em texto?
    a: Amazon Nova Canvas.
  nova-005:
    q: Um assistente de voz precisa manter conversas faladas naturais. Qual modelo Amazon Nova se encaixa?
    a: Amazon Nova Sonic, o modelo de fala para fala.
  nova-006:
    q: Em um fluxo de trabalho do Amazon Nova que aceita entrada de imagem, quais modelos suportam essa entrada e qual limitação de entrada se aplica ao Nova Micro?
    a: O Nova Micro é apenas de texto; Nova Lite, Pro e Premier aceitam imagens e vídeo.
  nova-007:
    q: Uma aplicação de busca semântica precisa encontrar correspondências entre texto, imagens, vídeo e áudio com um único modelo de embedding. Qual modelo Amazon Nova se encaixa?
    a: Amazon Nova Multimodal Embeddings, que transforma texto, imagens, documentos, vídeo e áudio em embeddings para busca semântica e correspondência por similaridade.
  nova-008:
    q: Um profissional de marketing quer que o Nova Canvas mantenha a foto de um produto, mas substitua tudo atrás do produto. Qual modo de edição se encaixa?
    a: Outpainting, que regenera a área fora do objeto mascarado. O inpainting altera apenas a área dentro da máscara.
  nova-009:
    q: O que o Amazon Nova Canvas adiciona a cada imagem gerada para ajudar a identificar sua origem?
    a: Uma marca d'água invisível que ferramentas de detecção de marca d'água podem verificar.
---
O Amazon Nova é a família de modelos própria da Amazon no Amazon Bedrock. Escolha pela modalidade e pelo porte: Micro para texto rápido, Lite e Pro para compreensão multimodal, Premier para as tarefas mais difíceis, Canvas e Reel para criar imagens e vídeos, e Sonic para fala.

### Como funciona

| Modelo | Entrada | Saída | Melhor para |
|---|---|---|---|
| Nova Micro | Texto | Texto | Menor latência e custo |
| Nova Lite | Texto, imagem, vídeo | Texto | Multimodal de baixo custo |
| Nova Pro | Texto, imagem, vídeo | Texto | Equilíbrio entre precisão, velocidade e custo |
| Nova Premier | Texto, imagem, vídeo | Texto | Tarefas mais complexas |
| Nova Canvas | Texto, imagem | Imagem | Geração de imagens |
| Nova Reel | Texto, imagem | Vídeo | Geração de vídeos |
| Nova Sonic | Fala | Fala e texto | Conversas por voz |

### Dicas para a prova

- Se a questão mencionar apenas texto, mais rápido e mais barato, pense em Nova Micro.
- Se a questão mencionar imagens ou vídeo como entrada a baixo custo, pense em Nova Lite.
- Se a questão mencionar gerar imagens, pense em Nova Canvas; gerar vídeo, pense em Nova Reel.
- Se a questão mencionar conversa falada, pense em Nova Sonic.
- Se a questão mencionar um único modelo Nova para embeddings de texto, imagens, vídeo e áudio, pense em Nova Multimodal Embeddings.

### Para lembrar

- Três categorias: compreensão, criação e fala.
- O Nova 2 adiciona modelos com até 1 milhão de tokens de contexto e raciocínio.

> **Pegadinha:** O Nova Canvas e o Nova Reel criam mídia; eles não são os modelos para descrever uma imagem. Para compreender imagens, use Lite, Pro ou Premier.
