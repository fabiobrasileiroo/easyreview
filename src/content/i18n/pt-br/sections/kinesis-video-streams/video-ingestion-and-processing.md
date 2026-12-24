---
source: 5349832d7732
title: Ingestão e processamento de vídeo
facts:
  what: O Amazon Kinesis Video Streams é um serviço totalmente gerenciado que transmite vídeo ao vivo de dispositivos para a AWS para processamento de vídeo em tempo real ou análise de vídeo em lote.
  sources: O Kinesis Video Streams captura vídeo de milhões de fontes, como telefones, câmeras de segurança, webcams, câmeras veiculares e drones, além de dados não visuais serializados no tempo, como áudio, imagens térmicas, profundidade e dados de RADAR.
  storage: Um stream de vídeo do Kinesis pode armazenar mídia por um período de retenção definido, criptografa-a em repouso e a indexa por tempo usando os timestamps do produtor e da ingestão.
  playback: O Kinesis Video Streams permite assistir a transmissões ao vivo conforme chegam, no console ou na sua própria aplicação.
  rekognition-stream: "O Amazon Rekognition Video analisa vídeo ao vivo do Kinesis Video Streams por meio de um processador de stream: os resultados de pesquisa facial vão para um stream de dados do Kinesis e os resultados de detecção de rótulos (pessoas, pacotes, animais de estimação) são enviados como notificações do SNS e do S3."
  rekognition-streaming-availability: O Amazon Rekognition Streaming Video deixou de ficar disponível para novos clientes em 30 de abril de 2026.
  consumers: Aplicações consumidoras leem mídia de um stream de vídeo do Kinesis por meio de suas APIs. GetMedia retorna fragmentos arquivados e continua com os novos conforme chegam.
  parallel-consumers: Várias aplicações independentes podem consumir o mesmo stream de vídeo do Kinesis em paralelo.
  playback-methods: Os players podem exibir um stream de vídeo do Kinesis por meio de sessões HLS ou MPEG-DASH, e GetClip baixa mídia arquivada de um intervalo de tempo como um arquivo MP4.
  gstreamer: O plugin GStreamer kvssink, parte do SDK de produtor em C++, envia vídeo de uma webcam ou câmera RTSP para o Kinesis Video Streams.
  connect-audio: O Amazon Connect Customer (anteriormente Amazon Connect) pode enviar o áudio do cliente de um contato para um stream de vídeo do Kinesis, incluindo o que é dito a um bot do Amazon Lex.
  transcoder-closed: O Amazon Elastic Transcoder foi encerrado em 13 de novembro de 2025.
  mediaconvert: O AWS Elemental MediaConvert é um serviço de processamento de vídeo baseado em arquivos que converte arquivos de mídia para transmissão e entrega em múltiplas telas.
cards:
  kinesis-video-streams-001:
    q: Milhares de câmeras de segurança precisam transmitir vídeo ao vivo para a AWS, onde ele é armazenado por 30 dias e analisado em tempo real. Qual serviço faz a ingestão do vídeo?
    a: "**Amazon Kinesis Video Streams**, que faz a ingestão, armazena com criptografia e indexa a mídia por tempo."
  kinesis-video-streams-002:
    q: Uma equipe deve enviar quadros de vídeo de câmeras pelo Amazon Kinesis Data Streams para armazenamento e reprodução?
    a: Não. Vídeo pertence ao Amazon Kinesis Video Streams, que armazena, indexa por tempo e reproduz mídia.
  kinesis-video-streams-003:
    q: Além de vídeo, que tipos de dados o Amazon Kinesis Video Streams pode ingerir?
    a: Mídia serializada no tempo, como áudio, imagens térmicas, dados de profundidade e dados de RADAR.
  kinesis-video-streams-004:
    q: Câmeras de segurança precisam transmitir vídeo ao vivo para a AWS, e pessoas desconhecidas devem disparar um alerta. Quais serviços se encaixam?
    a: Kinesis Video Streams para ingestão e um processador de stream do Rekognition Video que compara rostos com uma coleção; os resultados chegam a um stream de dados do Kinesis, onde um consumidor pode gerar o alerta.
  kinesis-video-streams-005:
    q: Câmeras IP existentes usam RTSP, e seu vídeo precisa chegar à AWS para reprodução e análise. O que o envia para o Amazon Kinesis Video Streams?
    a: |-
      Um produtor criado com o SDK do Kinesis Video Streams, por exemplo seu plugin GStreamer `kvssink` próximo às câmeras.
      Ele lê a fonte RTSP e envia a mídia para o stream.
  kinesis-video-streams-006:
    q: Uma equipe armazena vídeo de câmeras no Amazon Kinesis Video Streams e procura os arquivos em seus buckets do S3. Como as aplicações devem ler o vídeo?
    a: |-
      Por meio do serviço. Use GetMedia para processamento, HLS ou MPEG-DASH para players e GetClip para um arquivo MP4.
      O stream é o armazenamento do qual as aplicações leem.
  kinesis-video-streams-007:
    q: Uma central de atendimento no Amazon Connect precisa executar sua própria análise em tempo real sobre o que os chamadores dizem. Como ela pode obter o áudio ao vivo?
    a: |-
      Habilite o streaming de mídia ao vivo no Amazon Connect, que envia o áudio do cliente para o Kinesis Video Streams.
      Uma aplicação consumidora lê o stream enquanto a chamada está em andamento.
  kinesis-video-streams-008:
    q: Qual serviço da AWS converte arquivos de vídeo armazenados agora que o Amazon Elastic Transcoder foi encerrado?
    a: |-
      AWS Elemental MediaConvert.
      Ele trabalha com arquivos. O Amazon Kinesis Video Streams recebe vídeo ao vivo de dispositivos.
---
O Amazon Kinesis Video Streams é o membro de vídeo da família Kinesis. O Kinesis Data Streams transporta registros; o Kinesis Video Streams transporta mídia de câmeras e sensores, mantém a mídia armazenada e permite reproduzi-la ou processá-la.

### Como funciona

1. Os dispositivos executam um produtor que envia mídia para um stream de vídeo do Kinesis. Para câmeras RTSP, o plugin GStreamer `kvssink` pode ser esse produtor. O Amazon Connect também pode enviar áudio do cliente.
2. O stream armazena a mídia pelo período de retenção, criptografada e indexada por tempo.
3. Os visualizadores assistem ao vivo no console ou na sua aplicação; aplicações consumidoras no EC2 ou em outros serviços processam em tempo real ou em lote.
4. As aplicações leem a mídia com as APIs do serviço, e os players usam HLS ou MPEG-DASH. GetClip retorna um arquivo MP4 para um intervalo de tempo.

### Dicas para a prova

- Se a questão mencionar usar o Rekognition Streaming Video em uma conta nova, verifique a disponibilidade do recurso, pois ele deixou de ficar disponível para novos clientes em 30 de abril de 2026.
- Se a questão mencionar transmitir vídeo ao vivo de câmeras, drones ou telefones para a AWS, pense em Amazon Kinesis Video Streams.
- Se a questão mencionar RTSP ou GStreamer, pense em Kinesis Video Streams, pois seu SDK de produtor tem um plugin GStreamer.
- Se a questão mencionar áudio ao vivo de chamadas de central de atendimento, pense em streaming do Amazon Connect para o Kinesis Video Streams, pois o serviço também transporta áudio.
- Se a questão mencionar clickstream, logs ou registros de IoT, pense em Kinesis Data Streams ou Amazon Data Firehose.

### Para lembrar

- Vídeo mais outras mídias serializadas no tempo (áudio, térmica, profundidade, RADAR).
- Criptografado em repouso, indexado por tempo, com período de retenção à sua escolha.
- Leia a mídia armazenada por meio do serviço: GetMedia, HLS, MPEG-DASH ou GetClip.

> **Pegadinha:** "Kinesis" sozinho não basta. Registros vão para o Kinesis Data Streams; mídia vai para o Kinesis Video Streams.
