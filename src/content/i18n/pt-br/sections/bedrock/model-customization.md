---
source: efabe469be75
title: Personalizando modelos no Bedrock
facts:
  what: A personalização de modelos no Amazon Bedrock fornece dados de treinamento a um modelo para melhorar seu desempenho em casos de uso específicos, ajustando os parâmetros do modelo para criar um modelo personalizado.
  sft: O ajuste fino supervisionado treina um modelo com exemplos rotulados de entradas e saídas esperadas, para que ele aprenda quais saídas produzir para cada entrada.
  format: Os conjuntos de dados de ajuste fino são arquivos JSON Lines (.jsonl); para tarefas de turno único, cada registro tem um campo prompt com a entrada e um campo completion com a saída esperada.
  rft: O ajuste fino por reforço usa funções de recompensa, por exemplo no AWS Lambda ou com um modelo juiz, para pontuar respostas em vez de pares rotulados de entrada e saída.
  distillation: A destilação transfere conhecimento de um modelo professor maior para um modelo aluno menor, mais rápido e mais barato; o Amazon Bedrock gera respostas do professor para seus prompts e as usa para fazer o ajuste fino do aluno.
  cpt: O pré-treinamento contínuo treina um modelo com seus próprios dados não rotulados para torná-lo mais específico de um domínio.
  import: O Custom Model Import traz modelos treinados ou ajustados em outro lugar, como no Amazon SageMaker AI, para o Amazon Bedrock para inferência sob demanda; suporta apenas arquiteturas de pesos abertos no formato Hugging Face.
  training-cost: O treinamento de modelos é cobrado por tokens processados (tokens nos dados de treinamento multiplicados pelo número de épocas), além do armazenamento mensal por modelo personalizado.
  customization-role: Um trabalho de personalização de modelo do Bedrock usa uma função de serviço que o Bedrock assume para ler arquivos de treinamento e validação e gravar a saída no Amazon S3; se esses recursos usarem uma chave do KMS, a função também precisará de permissão para descriptografar com essa chave.
  tuning-data-handling: O Bedrock usa os dados de ajuste fino apenas para ajustar seu modelo e não os armazena após o trabalho; um modelo ajustado ainda pode reproduzir dados de treinamento, portanto filtre dados confidenciais antes do ajuste.
  custom-inference: Após a personalização, um modelo personalizado do Bedrock é executado em Provisioned Throughput adquirido ou sob demanda após você implantá-lo com uma implantação de modelo personalizado e invocar o ARN da implantação.
  fine-tunable-amazon-models: Os modelos da Amazon que podem passar por ajuste fino no Bedrock incluem Nova Micro, Nova Lite, Nova Pro, Nova 2 Lite, Nova Canvas, Titan Image Generator G1 v2 e Titan Multimodal Embeddings G1.
  custom-model-key: O Amazon Bedrock criptografa um modelo personalizado em repouso com uma chave pertencente à AWS por padrão; você pode escolher uma chave do KMS gerenciada pelo cliente para o trabalho de personalização.
  fine-tunable-other-models: "O Bedrock também pode fazer ajuste fino de modelos de outros provedores: vários modelos Meta Llama 3.1, 3.2 e 3.3 e Anthropic Claude 3 Haiku."
  cpt-support: O Bedrock oferece cada método de personalização, incluindo o pré-treinamento contínuo, apenas para modelos compatíveis; o suporte varia conforme o método, o modelo e a Região.
cards:
  bedrock-041:
    q: Uma empresa tem milhares de exemplos rotulados de chamados de suporte e respostas ideais e quer que um modelo responda nesse estilo. Qual personalização do Amazon Bedrock se aplica?
    a: Ajuste fino supervisionado com pares prompt-completion em um arquivo JSONL.
  bedrock-042:
    q: Um escritório de advocacia tem um grande acervo de documentos jurídicos não rotulados e quer que um modelo aprenda o vocabulário do domínio. Qual personalização do Amazon Bedrock se aplica?
    a: Pré-treinamento contínuo, que usa dados não rotulados do domínio.
  bedrock-043:
    q: Um modelo grande fornece ótimas respostas, mas é muito lento e caro em produção. Como o Amazon Bedrock pode produzir um modelo mais barato com qualidade semelhante para esse caso de uso?
    a: Destilação de modelo, com o modelo grande como professor e um modelo menor como aluno.
  bedrock-044:
    q: Qual formato um conjunto de dados de ajuste fino para o Amazon Bedrock utiliza?
    a: Um arquivo JSON Lines (.jsonl) com exemplos rotulados, cada um com os campos prompt e completion para tarefas de turno único.
  bedrock-045:
    q: Uma equipe fez o ajuste fino de um modelo de pesos abertos no SageMaker AI e quer servi-lo de forma serverless pela API do Amazon Bedrock. Qual recurso se aplica?
    a: Amazon Bedrock Custom Model Import.
  bedrock-046:
    q: Qual é a diferença entre pré-treinamento contínuo e ajuste fino?
    a: |-
      O pré-treinamento contínuo usa dados não rotulados para construir conhecimento de domínio.
      O ajuste fino usa pares rotulados de entrada e saída para ensinar uma tarefa.
  bedrock-047:
    q: O que determina o custo de treinamento de um trabalho de personalização de modelo no Amazon Bedrock?
    a: Os tokens processados (tokens dos dados de treinamento multiplicados pelas épocas), além do armazenamento mensal do modelo personalizado.
  bedrock-048:
    q: Um modelo personalizado no Amazon Bedrock pode ser chamado com preço sob demanda padrão logo após o treinamento?
    a: Não diretamente. Primeiro crie uma implantação de modelo personalizado e, depois, invoque seu ARN sob demanda pagando por uso, ou adquira Provisioned Throughput para capacidade dedicada.
  bedrock-063:
    q: Como o pré-treinamento contínuo personaliza um modelo de fundação no Amazon Bedrock?
    a: Ele treina o modelo com seus próprios dados não rotulados para torná-lo mais específico a um domínio.
  bedrock-064:
    q: O ajuste fino no Amazon Bedrock garante que um modelo personalizado nunca revele seus dados de treinamento?
    a: Não. O Bedrock não mantém os dados após o trabalho, mas um modelo ajustado pode reproduzir parte deles. Remova dados confidenciais antes do ajuste.
  bedrock-065:
    q: "Uma equipe quer fazer o ajuste fino de um modelo da Amazon no Bedrock que compreenda texto, imagens e vídeo. Qual se aplica: Nova Micro, Nova Pro ou Nova Reel?"
    a: Nova Pro, um modelo de compreensão multimodal que o Bedrock pode ajustar. O Nova Micro é apenas para texto, e o Nova Reel gera vídeos e não está na lista de ajuste fino.
  bedrock-170:
    q: Uma empresa precisa controlar a chave que criptografa seu modelo do Amazon Bedrock com ajuste fino. O que ela deve escolher para o trabalho de personalização?
    a: |-
      Uma chave do KMS gerenciada pelo cliente.
      Sem ela, o Bedrock usa uma chave pertencente à AWS.
  bedrock-146:
    q: O Amazon Bedrock só consegue fazer ajuste fino dos próprios modelos da Amazon?
    a: |-
      Não. A lista também inclui vários modelos **Meta Llama** e o **Claude 3 Haiku**.
      Verifique o modelo e a Região primeiro, pois nem todo modelo do catálogo pode passar por ajuste fino.
---
A personalização altera o próprio modelo, ao contrário de prompts e RAG. O Bedrock oferece ajuste fino supervisionado, ajuste fino por reforço, destilação e pré-treinamento contínuo, além de poder importar modelos treinados em outro lugar.

### Como funciona

| Método | Dados de treinamento | Use para |
|---|---|---|
| Ajuste fino supervisionado | Pares prompt-completion rotulados (JSONL) | Ensinar tarefa ou estilo |
| Ajuste fino por reforço | Prompts e funções de recompensa | Alinhar ao que pontua bem |
| Destilação | Prompts; professor gera respostas | Reduzir custo e latência |
| Pré-treinamento contínuo | Texto de domínio não rotulado | Aprender linguagem de domínio |

1. Coloque os dados de treinamento (e validação opcional) no Amazon S3.
2. Inicie um trabalho de personalização em um modelo base compatível, com hiperparâmetros como épocas.
3. Execute a inferência via Provisioned Throughput ou implante o modelo personalizado para inferência sob demanda e chame o ARN da implantação.

### Dicas para a prova

- Se a questão mencionar exemplos rotulados de entradas e saídas desejadas, pense em ajuste fino supervisionado.
- Se a questão mencionar muitos documentos de domínio não rotulados, pense em pré-treinamento contínuo.
- Se a questão mencionar manter a qualidade reduzindo custo e latência, pense em destilação (professor para aluno).
- Se a questão mencionar trazer um modelo treinado em outro lugar, pense em Custom Model Import.
- Se a questão mencionar personalizar um modelo específico, verifique se o método é compatível com esse modelo e Região, pois o suporte varia para cada método.

### Para lembrar

- O ajuste fino altera os pesos do modelo; o RAG não.
- Custo de treinamento = tokens processados (tokens de dados × épocas) + armazenamento.
- O pré-treinamento contínuo funciona apenas em modelos compatíveis.

> **Pegadinha:** O ajuste fino é a solução errada para dados que mudam toda semana. Retreinar é lento e caro; o RAG entrega dados atualizados no momento da consulta.
