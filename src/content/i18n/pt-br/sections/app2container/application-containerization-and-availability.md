---
source: 8444d5d3dc02
title: Conteinerização de aplicações e disponibilidade
facts:
  purpose: O AWS App2Container é uma ferramenta de linha de comando que empacota aplicações compatíveis em execução em servidores em imagens de contêiner sem exigir seu código-fonte.
  supported-applications: O App2Container é compatível com aplicações Java no Linux e aplicações ASP.NET no Windows e no Linux.
  database-excluded: O App2Container não conteineriza componentes da camada de banco de dados; os contêineres da aplicação devem ser configurados para acessar o servidor de banco de dados.
  analyze: O App2Container analyze identifica dependências de tempo de execução e grava analysis.json para transformação.
  containerize: O App2Container containerize gera um Dockerfile, uma imagem de contêiner e deployment.json a partir dos resultados da análise ou de um arquivo compactado da aplicação extraído.
  targets: O App2Container gera artefatos de implantação para Amazon ECS, Amazon EKS ou App Runner, usando o Amazon ECR como registro de imagens.
  apprunner-linux: A implantação do App2Container no App Runner oferece suporte apenas a aplicações Linux.
  pipeline-types: O App2Container pode gerar artefatos de pipeline para CodePipeline, Jenkins ou Microsoft Azure DevOps.
  closed-date: O AWS App2Container deixou de aceitar novos clientes em 7 de novembro de 2025.
  existing-customers: Clientes existentes do App2Container podem concluir projetos de modernização em andamento; a AWS mantém atualizações de segurança e disponibilidade sem adicionar novos recursos.
  alternative: A AWS recomenda o AWS Transform para novos projetos de modernização em seu aviso de disponibilidade de ferramentas de modernização .NET.
  apprunner-date: O AWS App Runner entrou em manutenção e foi fechado para novos clientes em 31 de março de 2026.
  tool-pricing: O App2Container não tem cobrança adicional pela ferramenta; os recursos subjacentes da AWS usados para armazenar ou executar suas saídas são cobrados.
cards:
  app2container-001:
    q: Qual ferramenta da AWS empacota aplicações existentes compatíveis em Java ou ASP.NET em execução em servidores para contêineres sem exigir o código-fonte, e qual limite de disponibilidade se aplica?
    a: AWS App2Container. Ele descobre aplicações em execução e gera artefatos de contêiner e implantação. Deixou de aceitar novos clientes em 7 de novembro de 2025; clientes existentes podem concluir projetos em andamento.
  app2container-002:
    q: Um cliente existente do App2Container tem uma aplicação Java em execução no Linux sem repositório de código-fonte. O App2Container ainda pode empacotá-la?
    a: Sim, se a aplicação for compatível. O App2Container analisa aplicações em execução e suas dependências sem exigir o código-fonte.
  app2container-005:
    q: O App2Container migra o banco de dados de uma aplicação para dentro da imagem de contêiner gerada?
    a: Não. Ele não conteineriza a camada de banco de dados. Configure o contêiner da aplicação para acessar o servidor de banco de dados.
  app2container-008:
    q: Um cliente existente do App2Container deseja implantar uma aplicação empacotada no Amazon ECS. Quais artefatos a ferramenta pode fornecer?
    a: O App2Container cria uma imagem de contêiner e artefatos de implantação do ECS, usando o Amazon ECR como registro de imagens.
  app2container-010:
    q: Quais plataformas podem hospedar uma aplicação gerada pelo App2Container, sujeitas à compatibilidade e elegibilidade do cliente?
    a: Amazon ECS, Amazon EKS ou App Runner, com imagens no ECR. A saída para o App Runner é limitada a aplicações Linux; o App Runner foi fechado para novos clientes em março de 2026.
diagrams:
  app2container-package-to-ecs:
    title: Empacotamento do App2Container e caminho de implantação no ECS
    nodes:
      server:
        label: Aplicação em execução
        sub: inventariar e analisar
      image:
        label: Imagem no ECR
        sub: extrair e conteinerizar
      service:
        label: Aplicação no ECS
        sub: implantação gerada
    steps:
      - Descubra e analise a aplicação, crie sua imagem no servidor ou worker e envie a imagem durante a geração dos artefatos de implantação.
      - Revise os artefatos gerados e implante a aplicação no ECS, ou use --deploy para implantação direta. O banco de dados é configurado separadamente.
---
O AWS App2Container é uma ferramenta de linha de comando que empacota aplicações compatíveis já em execução em servidores em imagens de contêiner sem exigir o código-fonte. Ele pode gerar artefatos de implantação da AWS para a aplicação empacotada.

### Como funciona

1. Verifique a compatibilidade e a elegibilidade. Java no Linux e ASP.NET no Windows ou Linux são tipos de aplicação compatíveis. O App2Container foi fechado para novos clientes em 7 de novembro de 2025. Clientes existentes podem concluir projetos em andamento; a AWS recomenda o Transform para novos projetos de modernização.
2. Descubra a aplicação em execução e analise-a para identificar suas dependências de tempo de execução.
3. Empacote a aplicação em uma imagem e gere artefatos de implantação para Amazon ECS, Amazon EKS ou AWS App Runner. O Amazon ECR armazena a imagem.
4. Configure a conectividade com o banco de dados separadamente: o App2Container não empacota a camada de banco de dados.

### Dicas para a prova

- Se a questão mencionar que um cliente existente precisa conteinerizar uma aplicação compatível em execução sem código-fonte, pense no App2Container, pois ele analisa as dependências de tempo de execução da aplicação.
- Se a questão perguntar onde uma aplicação empacotada pode ser executada, pense em Amazon ECS, Amazon EKS ou AWS App Runner, pois o App2Container gera artefatos de implantação para esses destinos. O App Runner aceita apenas aplicações Linux.
- Se a questão perguntar sobre o banco de dados da aplicação, pense em acesso separado ao banco de dados, pois o App2Container não empacota a camada de banco de dados.
- Se a questão mencionar que um novo cliente deseja adotar o App2Container após novembro de 2025, pense na restrição de disponibilidade, pois a AWS encerrou novos acessos em 7 de novembro de 2025.

### Para lembrar

| Destino de implantação documentado | Saída e restrição |
|---|---|
| Amazon ECS | Imagem de contêiner no ECR e artefatos de implantação do ECS |
| Amazon EKS | Imagem de contêiner no ECR e artefatos de implantação do EKS |
| AWS App Runner | Apenas aplicações Linux; fechado para novos clientes em março de 2026 |

- O aviso de disponibilidade do App2Container permite que projetos existentes continuem com manutenção de segurança e disponibilidade, sem novos recursos.
- O App2Container não tem cobrança adicional pela ferramenta; os recursos da AWS usados por suas saídas são cobrados.

> **Pegadinha:** Empacotar a aplicação não empacota o banco de dados dela. O contêiner da aplicação ainda precisa de acesso ao servidor de banco de dados.
