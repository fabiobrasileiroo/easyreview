---
source: 3cc694bd708b
title: Computação em lote gerenciada
facts:
  purpose: O AWS Batch executa cargas de trabalho de computação em lote na AWS e elimina o trabalho pesado de configurar e gerenciar a infraestrutura, como nos softwares tradicionais de computação em lote.
  provisioning: O AWS Batch provisiona recursos de computação em resposta aos trabalhos enviados e otimiza a distribuição da carga de trabalho por quantidade e escala, para eliminar restrições de capacidade e reduzir custos de computação.
  no-software: O AWS Batch é totalmente gerenciado, portanto não há software de computação em lote para instalar ou gerenciar.
  capacity-types: O AWS Batch executa trabalhos em contêineres no Amazon ECS ou Amazon EKS e escala a capacidade em instâncias EC2 (incluindo Spot), Fargate ou ECS Managed Instances.
  multi-node-parallel: Trabalhos paralelos de vários nós do Batch (gang scheduling) executam um único trabalho em várias instâncias EC2, com um nó principal que inicia primeiro, para HPC fortemente acoplado ou treinamento distribuído em GPU.
  parallelcluster: O AWS ParallelCluster é uma ferramenta de código aberto que implanta clusters HPC com computação, um agendador como o Slurm e um sistema de arquivos compartilhado; a AWS agora direciona novos projetos de HPC para o serviço gerenciado AWS Parallel Computing Service.
  lambda-timeout: O tempo limite de uma função Lambda tem padrão de 3 segundos e pode ser definido em incrementos de 1 segundo até 1.800 segundos (30 minutos).
  regional-endpoints: O AWS Batch fornece endpoints de serviço nas Regiões da AWS com suporte.
  regional-queues: Uma fila de trabalhos do AWS Batch é criada em uma Região da AWS selecionada.
  reserved-instances: Trabalhos do AWS Batch em ECS Managed Instances podem usar EC2 Reserved Instances.
  batch-pricing: O AWS Batch não tem cobrança adicional de serviço; os clientes pagam pelos recursos da AWS usados para executar seus trabalhos.
cards:
  batch-001:
    q: Cientistas enviam milhares de trabalhos de computação que devem ser executados em quantos servidores forem necessários e depois parar. Qual serviço da AWS gerencia isso?
    a: O AWS Batch, que provisiona recursos de computação para os trabalhos enviados e escala conforme a carga de trabalho.
  batch-002:
    q: Uma equipe precisa instalar um agendador em lote para usar o AWS Batch?
    a: Não. O AWS Batch é totalmente gerenciado; não há software de lote para instalar ou gerenciar.
  batch-003:
    q: Como o AWS Batch reduz os custos de computação para cargas de trabalho de processamento em lote?
    a: Ele provisiona recursos apenas para os trabalhos enviados e distribui o trabalho por quantidade e escala, evitando uma frota ociosa aguardando tarefas.
  batch-004:
    q: Um trabalho noturno de imagem dura três horas e precisa de um runtime personalizado. Lambda ou AWS Batch?
    a: AWS Batch. O Lambda para em 30 minutos; o Batch executa qualquer imagem de contêiner pelo tempo necessário em capacidade EC2, Spot ou Fargate.
  batch-005:
    q: Qual serviço da AWS executa trabalhos em lote e gerencia a infraestrutura usada por eles?
    a: O AWS Batch executa trabalhos em lote e gerencia a infraestrutura subjacente.
  batch-006:
    q: O AWS Batch adiciona uma cobrança de serviço além dos recursos da AWS usados pelos trabalhos em lote?
    a: Não. O AWS Batch não tem cobrança adicional de serviço; os clientes pagam pelos recursos da AWS que utilizam.
---
O AWS Batch executa trabalhos em lote: unidades de trabalho, como simulações ou processamento de dados, que são executadas até a conclusão sem interação do usuário. Você envia os trabalhos; o Batch encontra e provisiona a computação e distribui o trabalho.

### Como funciona

1. Defina o trabalho e o ambiente de computação que ele pode usar.
2. Envie os trabalhos para uma fila.
3. O Batch provisiona a computação, executa os trabalhos e reduz a escala quando eles terminam.

### Dicas para a prova

- Se a questão mencionar que uma carga de trabalho do Batch precisa de descontos de Reserved Instance, pense em ECS Managed Instances, pois o Batch pode usar Reserved Instances com essa opção de computação.
- Se a questão mencionar criar uma fila de trabalhos do Batch, pense em uma Região da AWS selecionada, pois a fila é criada nessa Região.
- Se a questão mencionar conectar-se ao AWS Batch em uma Região específica, pense em seu endpoint de serviço regional, pois o Batch lista endpoints por Região.
- Se a questão mencionar executar grandes quantidades de trabalhos em lote sem gerenciar servidores ou agendadores, pense no AWS Batch.

### Para lembrar

- Totalmente gerenciado; provisiona computação conforme a demanda dos trabalhos.

> **Pegadinha:** O Batch é para trabalhos executados até a conclusão. Funções orientadas a eventos que respondem em milissegundos se encaixam melhor no AWS Lambda.
