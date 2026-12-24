---
source: 24380af7b904
title: Templates de plataforma e fim do suporte
facts:
  purpose: O AWS Proton permitia que equipes de plataforma definissem infraestrutura e ferramentas de implantação como templates, oferecendo aos desenvolvedores uma forma de autoatendimento para implantar com eles.
  template-kinds: Os templates de ambiente cobriam recursos compartilhados, e os templates de serviço cobriam recursos específicos de uma aplicação.
  workflow: Um engenheiro de plataforma registrava os templates e implantava ambientes; um desenvolvedor escolhia um template de serviço, inseria seus parâmetros e implantava.
  versions: O Proton versionava seus templates e mostrava quais implantações estavam desatualizadas.
  end-support: O suporte ao AWS Proton foi encerrado em 7 de outubro de 2026. Após essa data, o console do Proton e os recursos do Proton ficaram inacessíveis, enquanto a infraestrutura já implantada permaneceu intacta.
  git-sync: O CloudFormation Git sync monitora um repositório Git e atualiza uma stack quando um commit altera seu template ou arquivo de implantação da stack.
cards:
  proton-001:
    q: Uma equipe está escolhendo um serviço de automação de infraestrutura para uma nova carga de trabalho. O AWS Proton está disponível para essa finalidade?
    a: Não. O suporte ao AWS Proton foi encerrado em 7 de outubro de 2026. Para stacks controladas por um repositório Git, use o CloudFormation Git sync.
  proton-006:
    q: Uma equipe que está substituindo o AWS Proton quer alterações do CloudFormation controladas por um repositório Git. Qual recurso se encaixa?
    a: CloudFormation Git sync. Um commit no template ou no arquivo de implantação da stack atualiza a stack.
diagrams:
  proton-template-workflow:
    title: Fluxo de trabalho de templates do Proton
    nodes:
      service:
        label: Instância de serviço
    steps:
      - Administradores registram templates de ambiente e de serviço.
      - Um desenvolvedor seleciona um template de serviço e o Proton provisiona um pipeline.
      - O pipeline implanta código em um serviço em um ambiente.
---
O AWS Proton era um serviço de plataforma para implantar aplicações a partir de templates padronizados de infraestrutura. O suporte foi encerrado em 7 de outubro de 2026, portanto o fluxo abaixo é histórico.

### Como funciona

1. Um engenheiro de plataforma registrava templates de ambiente para recursos compartilhados e templates de serviço para aplicações.
2. Um desenvolvedor selecionava um template de serviço e inseria seus parâmetros.
3. O Proton provisionava o serviço, com um pipeline de implantação quando o template incluía um.
4. O Proton versionava os templates e mostrava quais implantações estavam desatualizadas.

### Dicas para a prova

- Se a questão mencionar que uma equipe quer usar o Proton para uma nova carga de trabalho, lembre-se de que o suporte foi encerrado.
- Se a questão mencionar que as alterações do CloudFormation devem acompanhar um repositório Git, pense em CloudFormation Git sync, porque um commit atualiza a stack.

### Para lembrar

- O suporte ao Proton foi encerrado em 7 de outubro de 2026, e a infraestrutura implantada permaneceu intacta.

> **Pegadinha:** O Proton ainda pode aparecer na lista de serviços de um guia de exame. Ele não está disponível para novos trabalhos.
