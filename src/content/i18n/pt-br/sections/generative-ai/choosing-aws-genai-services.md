---
source: 4a3a105016fb
title: Escolhendo um serviço de IA generativa da AWS
facts:
  three-paths: Produtividade dos funcionários e ajuda no desenvolvimento de software apontam para um assistente de IA como AWS Quick ou Kiro; construir seu próprio aplicativo ou agente aponta para Amazon Bedrock e Amazon Bedrock AgentCore; hospedar, personalizar ou treinar modelos por conta própria aponta para Amazon SageMaker AI, SageMaker HyperPod ou infraestrutura autogerenciada.
  bedrock-default: Para inferência em modelos disponíveis, o Amazon Bedrock é o ponto de partida padrão; ele é totalmente gerenciado e serverless, com modelos da Amazon e de provedores líderes por meio de uma única API.
  sagemaker-when: O Amazon SageMaker AI se encaixa quando você precisa de um modelo que o Amazon Bedrock não oferece, de personalização além do que o Bedrock suporta ou de controle sobre como o modelo é servido.
  cost-model: A inferência sob demanda do Amazon Bedrock cobra por token sem custo de ociosidade, o que é ideal para tráfego variável ou com picos; opções baseadas em instâncias cobram pela computação sendo usada ou não e só compensam com alta utilização sustentada.
  ops-burden: O Amazon Bedrock tem a menor carga operacional, o SageMaker AI gerencia instâncias enquanto você gerencia a pilha do modelo, e EC2, EKS ou ECS autogerenciados oferecem controle total e responsabilidade total; escolha a opção mais gerenciada que dê o controle de que você precisa.
  builtin: Muitos serviços da AWS incluem recursos integrados de IA generativa, como recomendações de IA para atendentes no Amazon Connect; se um serviço existente já tiver a capacidade, comece por ele.
  q-business: O Amazon Q Business deixou de aceitar novos clientes em 31 de julho de 2026; o AWS Quick, anteriormente chamado de Amazon Quick Suite, é sua próxima evolução, e clientes existentes podem continuar usando o Q Business.
cards:
  generative-ai-033:
    q: Uma empresa quer adicionar um recurso de IA generativa ao seu próprio aplicativo usando um modelo hospedado, sem servidores para gerenciar. Qual serviço da AWS é o ponto de partida padrão?
    a: Amazon Bedrock, que disponibiliza modelos de base de vários provedores por meio de uma única API serverless.
  generative-ai-034:
    q: Uma equipe precisa de um modelo de pesos abertos que não está no Amazon Bedrock e quer controle sobre a pilha de serviço (serving stack). Qual serviço se encaixa?
    a: Amazon SageMaker AI, que hospeda, personaliza e treina modelos quando o Bedrock não oferece o modelo ou o controle necessários.
  generative-ai-035:
    q: Um aplicativo de IA generativa tem tráfego imprevisível, com picos e longos períodos ociosos. Qual modelo de preços evita pagar por capacidade ociosa?
    a: Inferência sob demanda do Amazon Bedrock, cobrada por token e sem custo durante a ociosidade.
  generative-ai-036:
    q: Funcionários querem um assistente de IA para responder perguntas sobre os dados da empresa, sem precisar desenvolver nada. Qual oferta da AWS se encaixa?
    a: AWS Quick, um espaço de trabalho com IA para produtividade dos funcionários.
  generative-ai-037:
    q: Ordene Amazon Bedrock, SageMaker AI e EC2 autogerenciado do menor para o maior esforço operacional na hospedagem de um modelo.
    a: Amazon Bedrock, depois SageMaker AI e depois EC2 autogerenciado (controle total, responsabilidade total).
  generative-ai-038:
    q: Qual serviço da AWS é um ponto de partida gerenciado para construir uma aplicação de IA generativa com modelos disponíveis de vários provedores?
    a: O Amazon Bedrock fornece acesso serverless a modelos da Amazon e de outros provedores.
---
A AWS oferece IA generativa em três níveis: assistentes prontos para uso, uma plataforma gerenciada para criar seus próprios aplicativos e agentes e infraestrutura para hospedar ou treinar modelos por conta própria. Escolha a opção mais gerenciada que atenda à necessidade.

### Como funciona

| Necessidade | Comece com |
|---|---|
| Respostas, conteúdo ou análise sobre dados da empresa | AWS Quick |
| Assistente agêntico de codificação para devs | Kiro |
| Criar seu próprio app de IA generativa em modelo hospedado | Amazon Bedrock |
| Criar e executar agentes de IA | Amazon Bedrock AgentCore |
| Hospedar, personalizar ou treinar modelo ausente no Bedrock | Amazon SageMaker AI |
| Controle total da pilha de serviço | Autogerenciado em EC2, EKS ou ECS |

1. Verifique primeiro se um serviço da AWS que você já usa tem o recurso de IA generativa integrado.
2. Prefira o Bedrock para inferência em modelos disponíveis: preço por token e sem infraestrutura.
3. Mude para o SageMaker AI ou hospedagem autogerenciada apenas para modelos, personalização ou controle que o Bedrock não oferece.

### Dicas para a prova

- Se a questão mencionar sem infraestrutura, escolha de modelos por uma única API, pense em Amazon Bedrock.
- Se a questão mencionar treinamento personalizado, hospedagem de modelo de pesos abertos ou controle de instâncias, pense em Amazon SageMaker AI.
- Se a questão mencionar tráfego com picos e sem custo de ociosidade, pense em Bedrock sob demanda (por token).
- Se a questão mencionar usuários de negócio precisando de um assistente sobre dados da empresa, pense em AWS Quick.

### Para lembrar

- O Bedrock tem a menor carga operacional; o autogerenciado tem a maior.
- O Amazon Q Business encerrou a entrada de novos clientes em 31 de julho de 2026; o AWS Quick o sucede. Guias de exame podem chamá-lo de Amazon Quick ou Amazon Quick Suite.

> **Pegadinha:** Hospedagem baseada em instâncias não é mais barata por padrão. Ela cobra pelo tempo ocioso e só compensa com alta utilização sustentada.
