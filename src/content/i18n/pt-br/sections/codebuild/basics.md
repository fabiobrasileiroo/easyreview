---
source: cc78d05dfd1a
title: Conceitos básicos do CodeBuild
facts:
  build: O AWS CodeBuild é um serviço de build totalmente gerenciado que compila código-fonte, executa testes de unidade e gera artefatos implantáveis, sem servidores de build para gerenciar.
  auto-scale: O CodeBuild escala automaticamente para atender à demanda de builds.
  parallel-builds: O CodeBuild executa builds simultaneamente quando possível, sujeito aos limites de simultaneidade.
  build-minutes: Com o CodeBuild, você paga apenas pelos minutos de build utilizados, portanto não há cobrança por um servidor de build que fica aguardando trabalho.
cards:
  codebuild-062:
    q: Uma equipe deseja compilar código e executar testes de unidade a cada commit sem gerenciar servidores de build. Qual serviço atende a essa necessidade?
    a: AWS CodeBuild.
  codebuild-069:
    q: O AWS CodeBuild pode executar vários builds ao mesmo tempo?
    a: Sim. Os builds são executados simultaneamente quando possível, sujeitos aos limites de simultaneidade.
  codebuild-070:
    q: Um servidor de build autogerenciado fica em execução o dia todo, mas realiza builds apenas algumas vezes. Como o AWS CodeBuild altera o custo?
    a: Você paga apenas pelos **minutos de build** utilizados, sem nenhum servidor em execução entre os builds.
---
O AWS CodeBuild compila e testa código sob demanda.

### Como funciona

1. Um build é iniciado a partir do código-fonte.
2. O CodeBuild executa os comandos de build e teste.
3. Ele gera artefatos prontos para implantação.

### Dicas para a prova

- Se a questão mencionar que vários trabalhos do CodeBuild devem ser executados ao mesmo tempo, pense em builds simultâneos, pois o CodeBuild escala automaticamente e executa builds em paralelo dentro dos seus limites.
- Se a questão mencionar compilar e testar código sem servidores de build, pense em CodeBuild.

### Para lembrar

- Builds totalmente gerenciados.
- Pague pelos minutos de build utilizados.

> **Pegadinha:** O CodeBuild realiza os builds; o CodePipeline orquestra todo o lançamento.
