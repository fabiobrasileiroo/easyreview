---
source: 7234992dc184
title: Análise de imagens e vídeos
facts:
  purpose: O Amazon Rekognition é um serviço de análise de imagens e vídeos baseado em nuvem que adiciona visão computacional a aplicativos e não exige conhecimento em machine learning.
  features: O Amazon Rekognition detecta objetos, texto e conteúdo impróprio, analisa imagens e vídeos e compara rostos.
  faces: As APIs faciais do Rekognition detectam, analisam e comparam rostos para usos como verificação de usuários, catalogação, contagem de pessoas e segurança pública.
  s3: A API do Rekognition pode analisar arquivos de imagem e vídeo armazenados no Amazon S3.
  custom-labels: O Rekognition Custom Labels identifica objetos, logotipos e cenas específicos do seu negócio, como seu logotipo em postagens de redes sociais, a partir de um pequeno conjunto de treinamento de normalmente algumas centenas de imagens ou menos.
  content-moderation: As APIs de moderação do Rekognition detectam imagens e vídeos inadequados, indesejados ou ofensivos, e o Custom Moderation treina um adaptador nas suas imagens anotadas que o DetectModerationLabels usa em seguida para obter maior acurácia.
  face-liveness: O Rekognition Face Liveness verifica, a partir de uma breve selfie em vídeo, se um usuário está fisicamente presente em frente à câmera e detecta ataques de falsificação (spoofing), retornando uma pontuação de confiança.
  ppe-detection: O Rekognition DetectProtectiveEquipment identifica equipamentos de proteção individual, como proteção para cabeça, rosto e mãos, em pessoas em uma imagem.
  celebrity-recognition: O reconhecimento de celebridades do Rekognition identifica dezenas de milhares de pessoas conhecidas em imagens e vídeos; para outros rostos, você pesquisa em uma coleção de rostos.
  collection-features: O Rekognition IndexFaces armazena informações de características faciais e metadados em uma coleção sem armazenar os bytes da imagem.
  face-search-video: O Rekognition pode pesquisar em uma coleção de rostos por rostos detectados em um vídeo armazenado no Amazon S3.
  private-endpoint: Um endpoint da VPC de interface fornece acesso privado ao Rekognition sem um internet gateway.
  moderation-review: A moderação do Rekognition pode enviar resultados para revisores humanos por meio do Amazon Augmented AI (A2I), com limites de confiança definidos por você.
  a2i-closed: O Amazon Augmented AI (A2I) não está mais aberto para novos clientes.
cards:
  rekognition-001:
    q: Um aplicativo de redes sociais precisa sinalizar imagens impróprias enviadas pelos usuários. Qual serviço da AWS se encaixa?
    a: Amazon Rekognition, que detecta conteúdo impróprio em imagens e vídeos.
  rekognition-002:
    q: Uma empresa quer verificar usuários comparando uma selfie com a foto do documento. Qual serviço da AWS ajuda?
    a: Amazon Rekognition, com suas APIs de comparação facial.
  rekognition-003:
    q: Qual serviço da AWS identifica objetos e cenas em imagens armazenadas no Amazon S3?
    a: Amazon Rekognition.
  rekognition-004:
    q: O Amazon Rekognition exige que uma equipe treine seus próprios modelos de deep learning?
    a: Não. Ele fornece visão computacional pré-construída por meio de uma API; não é necessário conhecimento em ML.
  rekognition-005:
    q: Uma marca quer encontrar seu próprio logotipo em imagens de redes sociais com apenas algumas centenas de exemplos rotulados. Qual recurso se encaixa?
    a: Amazon Rekognition Custom Labels, que treina um modelo para objetos e logotipos específicos do negócio a partir de um pequeno conjunto de imagens.
  rekognition-006:
    q: Qual serviço de IA da AWS pode ajudar um aplicativo a identificar imagens e vídeos impróprios?
    a: O Amazon Rekognition pode detectar imagens e vídeos inadequados, indesejados ou ofensivos.
  rekognition-007:
    q: A verificação de identidade de um banco precisa confirmar que uma pessoa real está em frente à câmera, e não uma foto ou vídeo. Qual recurso do Rekognition se encaixa?
    a: Face Liveness, que analisa uma breve selfie em vídeo e detecta ataques de falsificação (spoofing).
  rekognition-008:
    q: Uma empresa de construção quer analisar fotos do canteiro de obras em busca de equipamentos de proteção. Qual serviço de IA da AWS pode ajudar?
    a: O Amazon Rekognition pode detectar equipamentos de proteção, como proteção para cabeça, rosto e mãos, em imagens.
  rekognition-009:
    q: O reconhecimento de celebridades do Amazon Rekognition pode identificar funcionários de uma empresa privada em imagens sem criar uma coleção de rostos?
    a: Não. O reconhecimento de celebridades identifica pessoas conhecidas; para outros rostos, você pesquisa em uma coleção de rostos.
  rekognition-010:
    q: Como um aplicativo pode chamar o Amazon Rekognition de forma privada a partir de uma VPC sem um internet gateway?
    a: Use um endpoint da VPC de interface para o Rekognition.
  rekognition-011:
    q: Qual serviço de IA da AWS pode detectar texto dentro de imagens e vídeos sem exigir conhecimento em machine learning?
    a: O Amazon Rekognition detecta texto, objetos e conteúdo impróprio em imagens e vídeos sem exigir conhecimento em ML.
---
O Amazon Rekognition analisa imagens e vídeos: quais objetos e cenas aparecem, se há texto ou conteúdo impróprio e de quem é o rosto. Ele funciona por meio de uma API, sem modelos para construir.

### Como funciona

1. Armazene imagens ou vídeos no Amazon S3 ou envie-os para a API.
2. Chame o recurso necessário: rótulos, texto, moderação de conteúdo ou detecção e comparação facial.
3. Use os resultados no seu aplicativo, como marcação (tagging), filtragem ou verificação de usuários.

### Dicas para a prova

- Se a questão mencionar chamar o Rekognition a partir de uma VPC privada, pense em um endpoint da VPC de interface, pois ele fornece acesso sem um internet gateway.
- Se a questão mencionar pesquisar rostos em um vídeo armazenado, pense em uma coleção de rostos do Rekognition e um vídeo no Amazon S3, pois a pesquisa de vídeo compara os rostos detectados com a coleção.
- Se a questão mencionar detectar objetos, rostos ou conteúdo impróprio em imagens ou vídeos, pense em Amazon Rekognition.
- Se a questão mencionar que pessoas devem revisar imagens duvidosas, pense em uma etapa de revisão humana. O Amazon A2I faz isso para o Rekognition, mas não aceita mais novos clientes.
- Se a questão mencionar encontrar seu próprio logotipo ou produtos, pense em Custom Labels; imagens impróprias, pense em moderação de conteúdo; selfies falsificadas, pense em Face Liveness; capacetes, pense em detecção de EPI (PPE).

### Para lembrar

- Análise de imagens e vídeos; comparação facial; moderação de conteúdo.

> **Pegadinha:** Extrair campos de formulários e tabelas de documentos digitalizados é tarefa do Amazon Textract, não do Rekognition.
