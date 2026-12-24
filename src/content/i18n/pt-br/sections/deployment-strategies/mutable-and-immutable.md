---
source: c9352ccaa682
title: Implantações mutáveis e imutáveis
facts:
  mutable: Uma implantação in-place do CodeDeploy no EC2 atualiza a revisão da aplicação nas instâncias existentes.
  immutable: Uma implantação imutável inicia um novo conjunto de servidores com a nova configuração ou versão da aplicação.
  blue-green: A estratégia blue/green cria outro ambiente, testa-o, direciona o tráfego para ele e pode manter o ambiente antigo para rollback.
  rolling-varies: Implantações rolling do ECS substituem tarefas por novas tarefas em vez de atualizar as tarefas em execução no local.
  refresh-rolling: A estratégia rolling de instance refresh substitui instâncias EC2 em lotes usando uma configuração desejada.
  root-strategy: O instance refresh também oferece suporte à substituição de volumes raiz sem encerrar as instâncias; isso preserva as interfaces de rede e o armazenamento não raiz.
  image-builder: O EC2 Image Builder automatiza a criação, o teste e a distribuição de imagens de máquina personalizadas.
  eb-policies: A política de implantação da aplicação e a política de atualização de configuração que substitui instâncias no Beanstalk são configurações separadas.
  immutable-both: Para alterações no Beanstalk que combinam uma nova versão da aplicação com configuração que substitui instâncias, faça atualizações separadas ou configure políticas imutáveis para ambas.
  alb-cutover: Para blue/green no EC2 atrás de um Application Load Balancer, alterar a regra do listener para encaminhar ao grupo de destino green redireciona o tráfego imediatamente, sem atraso de cache de DNS.
cards:
  deployment-strategies-001:
    q: Para lançamentos de aplicações no EC2, o que diferencia uma implantação in-place do CodeDeploy de uma implantação imutável?
    a: A implantação in-place atualiza a revisão nas instâncias existentes. A imutável inicia servidores substitutos com a nova configuração ou versão. O Image Builder pode criar, testar e distribuir imagens para as frotas substitutas.
  deployment-strategies-002:
    q: Um grupo do EC2 Auto Scaling precisa de uma nova AMI ou tipo de instância em toda a sua frota. Qual mecanismo de implantação a equipe deve escolher?
    a: Use um instance refresh com a estratégia rolling e a configuração de execução desejada. Ele substitui as instâncias em lotes. Use o CodeDeploy in-place quando o requisito for alterar a revisão da aplicação nas instâncias existentes.
  deployment-strategies-009:
    q: Uma implantação rolling do Amazon ECS modifica a aplicação dentro de cada tarefa existente?
    a: Não. Implantações rolling do ECS substituem tarefas em execução por novas tarefas. O termo rolling descreve uma distribuição gradual e não implica alteração in-place.
  deployment-strategies-010:
    q: Uma aplicação no Beanstalk usa implantações imutáveis, mas uma atualização também altera a configuração da instância. A política de implantação da aplicação sozinha é suficiente?
    a: Não. Configure atualizações imutáveis tanto para a aplicação quanto para a configuração da instância, ou faça atualizações separadas. As duas políticas são independentes.
  deployment-strategies-043:
    q: Uma implantação blue/green no EC2 precisa redirecionar todo o tráfego instantaneamente, sem atraso de cache de DNS. Como fazer?
    a: Aponte a regra do listener do Application Load Balancer para o grupo de destino green.
---
Uma implantação pode alterar servidores existentes ou criar substitutos. A implantação in-place altera a aplicação nas instâncias existentes. A implantação imutável inicia um novo conjunto de servidores a partir da configuração desejada. O guia de métodos de implantação da AWS explica essas opções.

### Como funciona

1. Escolha o objeto que será alterado. O CodeDeploy in-place atualiza uma revisão da aplicação, ou seja, uma versão empacotada dos arquivos da aplicação, nas instâncias EC2 existentes.
2. Para um lançamento imutável de servidor, prepare a nova configuração ou imagem e inicie a capacidade substituta. O EC2 Image Builder pode criar, testar e distribuir a imagem de máquina primeiro.
3. Um grupo do Auto Scaling é um conjunto gerenciado de instâncias EC2. Seu instance refresh rolling substitui as instâncias em lotes usando a configuração desejada. O instance refresh também oferece uma estratégia separada de substituição de volume raiz que preserva a instância e suas interfaces de rede.
4. A estratégia blue/green usa ambientes antigo e novo separados. Teste o ambiente substituto, redirecione o tráfego e mantenha o ambiente antigo para rollback, se necessário.
5. No Beanstalk, escolha separadamente a política de implantação da aplicação e a política de atualização de configuração que substitui instâncias. Use políticas imutáveis para ambas, ou separe as alterações, quando um lançamento exigir as duas.

### Dicas para a prova

- Se a questão mencionar atualizar o código nas mesmas instâncias EC2, pense em CodeDeploy in-place, pois ele instala uma revisão nos servidores existentes.
- Se a questão mencionar substituir uma frota do Auto Scaling por uma nova AMI ou tipo de instância, pense em instance refresh rolling, pois ele aplica a configuração de execução desejada em lotes.
- Se a questão mencionar atualização rolling do ECS, pense em tarefas substitutas, pois o ECS não atualiza a aplicação dentro de cada tarefa em execução.

### Para lembrar

- Mutável significa alterar sistemas existentes. A implantação imutável de servidores cria novos sistemas a partir da configuração desejada.
- Rolling descreve uma distribuição gradual; a plataforma determina o que é atualizado ou substituído.
- Blue/green separa ambientes e redireciona o tráfego após os testes.
- As políticas de atualização de aplicação e de configuração do Beanstalk são configuradas separadamente.

> **Pegadinha:** Selecionar implantações imutáveis de aplicação no Beanstalk não seleciona automaticamente atualizações imutáveis de configuração. Uma alteração combinada exige ambas as políticas ou atualizações separadas.
