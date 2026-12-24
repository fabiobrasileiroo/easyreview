---
source: 60d19cd635e9
title: Fala para texto
facts:
  purpose: O Amazon Transcribe converte áudio em texto usando machine learning e reconhecimento automático de fala. Funciona de forma independente ou integrado a aplicações.
  modes: O Amazon Transcribe transcreve mídia em tempo real (streaming) ou arquivos armazenados no Amazon S3 (em lote).
  transcribe-medical: O Amazon Transcribe Medical oferece reconhecimento automático de fala voltado para termos médicos, como notas ditadas por médicos, consultas de telemedicina e conversas entre médico e paciente.
  language-identification: O Amazon Transcribe consegue identificar os idiomas falados na mídia sem um código de idioma, incluindo todos os idiomas em mídias multilíngues.
  custom-vocabulary: Vocabulários personalizados melhoram o reconhecimento de palavras específicas, como nomes de marcas, siglas e nomes próprios, e definem como cada termo é exibido.
  custom-language-models: Modelos de linguagem personalizados são treinados com textos específicos de um domínio para que o Transcribe aprenda o contexto de uso das palavras; eles aumentam a precisão para falas especializadas além do que vocabulários personalizados oferecem.
  healthscribe: O AWS HealthScribe é um recurso elegível para HIPAA que combina reconhecimento de fala e IA generativa para transcrever conversas entre paciente e profissional de saúde e gerar notas clínicas para revisão.
cards:
  transcribe-001:
    q: Uma central de atendimento quer transcrições escritas de chamadas gravadas de clientes. Qual serviço da AWS atende a essa necessidade?
    a: Amazon Transcribe, que converte fala em texto.
  transcribe-002:
    q: O Amazon Transcribe pode gerar legendas para uma transmissão ao vivo em tempo real?
    a: Sim. Ele oferece suporte à transcrição por streaming em tempo real e a arquivos em lote no Amazon S3.
  transcribe-004:
    q: O Amazon Transcribe traduz a transcrição para outro idioma?
    a: Não. Ele gera o texto no idioma falado; a tradução é feita pelo Amazon Translate.
  transcribe-005:
    q: Qual serviço da AWS transforma ditados médicos e conversas entre médico e paciente em texto?
    a: Amazon Transcribe Medical, reconhecimento de fala criado para vocabulário médico.
  transcribe-006:
    q: Uma empresa quer converter fala gravada em texto. Qual serviço de IA da AWS atende a essa necessidade?
    a: O Amazon Transcribe usa machine learning para converter áudio em texto.
  transcribe-009:
    q: Um fornecedor de software de saúde quer gerar automaticamente rascunhos de notas clínicas a partir de consultas gravadas entre médico e paciente. Qual recurso da AWS atende a isso?
    a: AWS HealthScribe, que transcreve a conversa, gera notas clínicas com IA generativa e é elegível para HIPAA.
---
O Amazon Transcribe transforma fala em texto. Ele funciona em fluxos de áudio ao vivo e em arquivos gravados.

### Como funciona

1. Envie áudio por streaming ou aponte o Transcribe para um arquivo de mídia no Amazon S3.
2. O Transcribe retorna o texto, com opções como vocabulário personalizado.
3. Envie o texto para outros serviços, como o Comprehend para análise ou o Translate para outros idiomas.

### Dicas para a prova

- Se a questão mencionar fala para texto, transcrições ou legendas, pense no Amazon Transcribe.
- Se a questão mencionar palavras individuais, como siglas, pense em vocabulário personalizado; para o contexto de fala especializada, pense em modelos de linguagem personalizados. Vocabulários personalizados e modelos de linguagem personalizados

### Para lembrar

- Tempo real (streaming) ou em lote (arquivos no S3).

> **Pegadinha:** O Transcribe converte fala em texto; o Polly faz o inverso.
