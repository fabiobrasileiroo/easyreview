---
source: a6a53e0ce3e7
title: Grupos, modelos de execução e balanceamento entre AZs
facts:
  terminate-dry-run: O parâmetro DryRun de EC2 TerminateInstances verifica a autorização sem encerrar instâncias e retorna DryRunOperation quando autorizado ou UnauthorizedOperation caso contrário.
  target-deregistration: O EC2 Auto Scaling cancela o registro de uma instância do grupo em encerramento em um balanceador de carga anexado.
  supported-balancers: Um grupo do Auto Scaling registra suas instâncias em grupos de destino de Application, Network e Gateway Load Balancers, ou diretamente em um Classic Load Balancer.
  existing-instance-ami: Criar um grupo a partir de uma instância existente pode copiar o ID da AMI dela para a configuração de execução.
  group-vpc-subnets: As instâncias do Auto Scaling são iniciadas nas sub-redes especificadas pelo grupo do Auto Scaling; sub-redes no modelo de execução são ignoradas.
  template: Um modelo de execução é um conjunto com controle de versão de configurações de inicialização de instâncias, incluindo a imagem de máquina, o tipo de instância e os grupos de segurança.
  az-subnet: Uma Zona de Disponibilidade é um local isolado em uma Região; cada sub-rede pertence a uma única Zona de Disponibilidade.
  distribution: Balanced best effort e balanced only buscam uma distribuição uniforme de instâncias entre as Zonas de Disponibilidade habilitadas.
  rebalancing-headroom: Por padrão, o rebalanceamento entre Zonas de Disponibilidade pode exceder temporariamente a capacidade máxima em 10% ou uma instância, o que for maior; uma política de manutenção de instâncias pode controlar os limites de substituição.
  load-balancer: Um balanceador de carga distribui o tráfego da aplicação entre as instâncias de um grupo do Auto Scaling.
  termination-unhealthy: Instâncias marcadas como não íntegras ignoram a avaliação da política de encerramento.
  machine-image: Uma Amazon Machine Image fornece o software necessário para configurar e inicializar uma instância EC2.
  security-group: Um grupo de segurança controla o tráfego de rede de entrada e saída das instâncias EC2 associadas.
  template-update: Um novo modelo de execução aplica-se a novas instâncias; instâncias existentes mantêm sua configuração original até serem substituídas, por exemplo, por uma atualização de instâncias.
  no-fee: O EC2 Auto Scaling não tem taxa adicional além das instâncias EC2, do CloudWatch e de outros recursos utilizados.
  template-version: Um grupo do Auto Scaling pode iniciar instâncias usando a versão padrão, a mais recente (Latest) ou uma versão específica do seu modelo de execução ao escalar horizontalmente (scale-out).
  memory-agent: O EC2 não publica métricas de memória; o agente do CloudWatch coleta métricas de memória como mem_used_percent de dentro da instância.
  template-immutable: Uma versão de modelo de execução não pode ser modificada; alterações criam uma nova versão, e uma versão pode definir a AMI, o tipo de instância, a sub-rede, o par de chaves e os grupos de segurança para instâncias iniciadas diretamente ou pelo Auto Scaling.
  target-registration: Quando um grupo do Auto Scaling tem um balanceador de carga anexado, suas instâncias são registradas automaticamente no balanceador de carga.
  parameter-ami: Um modelo de execução do Auto Scaling pode referenciar um parâmetro do Systems Manager contendo um ID de AMI, permitindo alterar a AMI ao atualizar o parâmetro sem criar uma nova versão do modelo.
  instance-source: Uma instância EC2 existente pode fornecer configurações para um modelo de execução usado para criar um grupo do Auto Scaling.
  capacity: Um grupo do Auto Scaling tenta manter a capacidade desejada mesmo sem políticas de escalabilidade; alterações manuais e políticas de escalabilidade devem respeitar seus limites de capacidade. A redução (scale-in) não pode diminuir a capacidade desejada abaixo do mínimo do grupo, portanto remover todas as instâncias exige um mínimo igual a zero.
  group-of-one: Um grupo do Auto Scaling substitui uma instância que falha para manter sua capacidade desejada. Portanto, um grupo com tamanho igual a um recupera sua única instância.
cards:
  ec2-auto-scaling-110:
    q: Quais tipos de balanceador de carga podem usar grupos de destino anexados a um grupo do EC2 Auto Scaling?
    a: |-
      Application, Network e Gateway Load Balancers.
      Um Classic Load Balancer não possui grupo de destino; as instâncias são registradas diretamente nele.
  ec2-auto-scaling-107:
    q: O que acontece com uma instância do EC2 Auto Scaling em encerramento registrada em um balanceador de carga anexado?
    a: O Auto Scaling cancela o registro dela no balanceador de carga.
  ec2-auto-scaling-108:
    q: Como um grupo do EC2 Auto Scaling pode reutilizar a AMI de uma instância existente?
    a: Crie o grupo a partir da instância e reutilize o ID da AMI dela na configuração de execução gerada.
  ec2-auto-scaling-076:
    q: Um grupo do EC2 Auto Scaling muda para um novo modelo de execução, mas as instâncias existentes ainda usam a AMI antiga. Como atualizar a frota?
    a: Inicie uma atualização de instâncias (instance refresh). O modelo atualizado aplica-se a novas instâncias, não às existentes.
  ec2-auto-scaling-086:
    q: Uma equipe quer que novas instâncias em um grupo do Auto Scaling usem automaticamente cada nova versão do modelo de execução. Qual configuração de versão atende?
    a: "**Latest**. O grupo pode usar a versão padrão, a mais recente (Latest) ou uma versão específica; uma versão fixada ou padrão não acompanha novas versões."
  ec2-auto-scaling-087:
    q: Um grupo do Auto Scaling precisa escalar com base no uso de memória, mas nenhuma métrica de memória aparece no CloudWatch. O que está faltando?
    a: O **agente do CloudWatch** nas instâncias. O EC2 não publica métricas de memória; o agente as envia como métricas personalizadas que uma política de escalabilidade pode usar.
  ec2-auto-scaling-089:
    q: Uma equipe precisa alterar a AMI em um modelo de execução do EC2 usado por um grupo do Auto Scaling. É possível editar a versão existente?
    a: Não. As versões de modelo de execução são imutáveis; crie uma nova versão e aponte o grupo para ela.
  ec2-auto-scaling-090:
    q: Um grupo do Auto Scaling com um Application Load Balancer anexado inicia novas instâncias. Um operador precisa registrá-las no grupo de destino?
    a: Não. O Auto Scaling registra suas instâncias automaticamente no balanceador de carga anexado.
  ec2-auto-scaling-094:
    q: Como um modelo de execução do EC2 Auto Scaling pode usar uma nova AMI sem criar uma nova versão do modelo?
    a: Referencie um parâmetro do Systems Manager para o ID da AMI e atualize o parâmetro.
  ec2-auto-scaling-111:
    q: Como uma equipe de aplicação pode alterar a capacidade da frota do EC2 Auto Scaling sem configurar uma política de escalabilidade?
    a: Altere a capacidade desejada manualmente dentro dos limites mínimo e máximo do grupo. O grupo tenta manter essa capacidade desejada.
  ec2-auto-scaling-137:
    q: Um grupo do Auto Scaling pode ajudar uma aplicação que executa em uma única instância EC2?
    a: Sim. Com capacidade desejada de 1, o grupo substitui a instância quando ela falha.
diagrams:
  asg-alb-zones:
    title: Balanceamento de carga em um grupo do Auto Scaling
    nodes:
      client:
        label: Clientes
      alb:
        label: Balanceador de carga
        info: Distribui requisições da aplicação entre as instâncias do grupo.
      az1:
        label: Instâncias da AZ 1
      az2:
        label: Instâncias da AZ 2
    groups:
      - Grupo do Auto Scaling
    steps:
      - Clientes enviam requisições ao balanceador de carga.
      - O balanceador de carga distribui requisições para instâncias em uma zona.
      - Instâncias em outra zona também atendem requisições.
---
Um grupo do Auto Scaling usa um modelo de execução como sua receita com controle de versão para novas instâncias EC2, incluindo a imagem de máquina, o tipo de instância e os grupos de segurança. Uma imagem de máquina fornece o software para inicializar a instância, enquanto os grupos de segurança controlam o tráfego de rede de entrada e saída.

### Como funciona

1. Crie um modelo de execução com a AMI, o tipo de instância, a sub-rede, o par de chaves e os grupos de segurança. As versões de modelo de execução são imutáveis, portanto qualquer alteração cria uma nova versão.
2. Aponte o grupo do Auto Scaling para a versão padrão, a mais recente (Latest) ou uma versão específica do modelo de execução para escalabilidade horizontal (scale-out).
3. Referencie um parâmetro do Systems Manager para o ID da AMI no modelo de execução quando quiser atualizar a AMI sem criar uma nova versão do modelo.
4. Selecione sub-redes nas Zonas de Disponibilidade a usar. Uma Zona de Disponibilidade é um local isolado dentro de uma Região, e cada sub-rede pertence a uma zona. Balanced best effort e balanced only buscam uma distribuição uniforme de instâncias entre as Zonas de Disponibilidade habilitadas.
5. Anexe um balanceador de carga para distribuir o tráfego da aplicação entre as instâncias do grupo. Application, Network e Gateway Load Balancers usam grupos de destino; um Classic Load Balancer recebe as instâncias diretamente. O Auto Scaling registra automaticamente as instâncias recém-iniciadas no balanceador de carga anexado.
6. Atualizar um modelo de execução aplica-se apenas a novas instâncias. Instâncias existentes mantêm sua configuração original até serem substituídas, como por uma atualização de instâncias (instance refresh). Instâncias marcadas como não íntegras ignoram a avaliação da política de encerramento.

O grupo mantém a capacidade desejada dentro de seus limites configurados. A redução (scale-in) não pode ficar abaixo do mínimo: uma frota de workers que deve ficar vazia precisa de mínimo zero e de uma política que reduza a capacidade desejada quando o trabalho esvaziar.

### Dicas para a prova

- Se a questão mencionar verificar a permissão de encerramento do EC2 sem parar uma instância, pense em TerminateInstances DryRun, pois verifica a autorização sem executar o encerramento.
- Se a questão mencionar que uma instância sai de um balanceador de carga anexado durante o encerramento, pense em cancelamento automático de registro, pois o EC2 Auto Scaling remove o destino.
- Se a questão mencionar reutilizar a imagem de uma instância existente para um grupo do Auto Scaling, pense no ID da AMI existente dela, pois a configuração de execução pode copiá-lo.
- Se a questão mencionar selecionar o posicionamento de rede para instâncias do Auto Scaling, pense nas sub-redes do grupo, pois o grupo usa essas sub-redes para as inicializações.
- Se a questão mencionar criar um grupo a partir de uma configuração EC2 existente, pense em um modelo de execução baseado na instância, pois ele fornece as configurações de inicialização.
- Se a questão mencionar atualizar a AMI de um grupo do Auto Scaling sem alterar o modelo de execução, pense em um parâmetro do Systems Manager, pois o modelo pode resolver o valor atual do parâmetro.
- Se a questão mencionar que instâncias existentes ainda executam uma AMI antiga após trocar modelos de execução, pense em atualização de instâncias (instance refresh), pois atualizações de modelo aplicam-se apenas a novas instâncias.
- Se a questão mencionar que novas instâncias devem adotar automaticamente cada nova versão do modelo de execução, pense na configuração de versão Latest, pois versões padrão ou fixadas não acompanham novas versões.
- Se a questão mencionar que um grupo do Auto Scaling precisa escalar com base no uso de memória, pense no agente do CloudWatch, pois o EC2 não publica métricas de memória por conta própria.
- Se a questão mencionar que um grupo do Auto Scaling tem um Application Load Balancer anexado, pense em registro automático de destinos, pois o Auto Scaling registra suas instâncias automaticamente.

### Para lembrar

- As versões de modelo de execução são imutáveis; alterações criam uma nova versão.
- A margem padrão de rebalanceamento é de 10% da capacidade máxima ou uma instância, o que for maior. Uma política de manutenção de instâncias pode controlar os limites de substituição.
- O Auto Scaling registra instâncias automaticamente no balanceador de carga anexado.
- O EC2 Auto Scaling não tem taxa adicional além das instâncias EC2, do CloudWatch e de outros recursos utilizados.

> **Pegadinha:** Atualizar um modelo de execução não modifica versões existentes nem substitui instâncias em execução, e instâncias não íntegras ignoram a avaliação da política de encerramento.
