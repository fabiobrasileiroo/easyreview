---
source: e54b154297dc
title: Warm pools
facts:
  pool: Um warm pool mantém instâncias EC2 pré-inicializadas junto a um grupo do Auto Scaling para reduzir a latência de inicialização no scale-out.
  pool-desired: Instâncias retiradas do warm pool contam para a capacidade desejada do grupo quando saem do pool.
  states: Instâncias de um warm pool podem ficar nos estados Stopped, Hibernated ou Running.
  cost: Instâncias Stopped em warm pool geram cobranças por volumes e endereços Elastic IP associados.
  hibernation-cost: Instâncias Hibernated em warm pool geram cobranças de volume e Elastic IP associado, incluindo espaço no volume raiz para a memória salva.
  running-cost: Instâncias Running em warm pool geram cobranças de instância.
  root: Uma instância de warm pool em estado Stopped ou Hibernated exige um volume raiz EBS.
  hibernation-support: Uma instância de warm pool em estado Hibernated deve atender aos requisitos de hibernação do EC2.
  mixed: Warm pools não oferecem suporte à ponderação de instâncias nem a Spot Instances em grupos de instâncias mistas.
  reuse: O scale-in encerra as instâncias por padrão; uma política de reutilização de instâncias pode devolvê-las ao warm pool.
  hooks: Hooks de inicialização atrasam a parada ou hibernação até o término da inicialização e podem pausar as instâncias novamente antes que entrem em serviço a partir do pool.
  refresh: A atualização de instâncias (instance refresh) atualiza primeiro as instâncias InService e depois as do warm pool; alterar apenas um launch template não substitui instâncias já existentes no pool.
cards:
  ec2-auto-scaling-017:
    q: Quando um grupo do EC2 Auto Scaling deve usar um warm pool e quais estados estão disponíveis?
    a: Use quando uma inicialização demorada tornar o scale-out lento demais. Mantenha instâncias pré-inicializadas em Stopped, Hibernated ou Running; hooks podem retê-las até a configuração terminar.
  ec2-auto-scaling-018:
    q: Quais restrições se aplicam a warm pools parados do EC2 Auto Scaling e a grupos de instâncias mistas?
    a: Instâncias Stopped ou Hibernated exigem um volume raiz EBS. Grupos mistos não podem usar Spot nem ponderação de instâncias com warm pools. A hibernação exige uma configuração compatível.
  ec2-auto-scaling-049:
    q: Uma equipe de EC2 Auto Scaling quer que instâncias inicializadas retornem ao warm pool no scale-in. O que deve configurar?
    a: Uma política de reutilização de instâncias. O scale-in padrão encerra as instâncias.
  ec2-auto-scaling-050:
    q: Um warm pool do EC2 Auto Scaling está parando instâncias antes de a configuração de user data terminar. O que deve evitar isso?
    a: Um lifecycle hook de inicialização. Ele atrasa a parada ou hibernação até a inicialização concluir e pode pausar novamente a promoção para serviço.
  ec2-auto-scaling-052:
    q: Uma aplicação com EC2 Auto Scaling faz scale-out lentamente porque novas instâncias demoram muito para inicializar. O que pode reduzir esse atraso?
    a: Usar um warm pool de instâncias pré-inicializadas para que o grupo adicione capacidade já preparada mais rapidamente.
diagrams:
  asg-warm-pool-flow:
    title: Prepare uma instância antes da demanda
    nodes:
      n0:
        label: Inicializar
        sub: hook aguarda
      n1:
        sub: instâncias preparadas
      n2:
        label: Scale-out
        sub: inicia e conclui hook
      n3:
        label: Em serviço
        sub: conta na desejada
    steps:
      - Inicialize a instância antes de armazená-la no pool.
      - Retire capacidade preparada do pool no scale-out.
      - Conclua o hook de inicialização antes da entrada em serviço.
---
Um warm pool mantém instâncias EC2 já inicializadas e prontas ao lado de um grupo do Auto Scaling. Ele reduz o tempo necessário para adicionar capacidade quando uma instância nova demora para ser preparada.

### Como funciona

1. O Auto Scaling prepara as instâncias do pool. Use um lifecycle hook de inicialização para concluir a preparação antes que elas parem ou hibernem.
2. Mantenha as instâncias preparadas em um estado compatível. A hibernação salva o conteúdo da memória no volume raiz EBS para restaurá-lo quando a instância iniciar.
3. No scale-out, retire uma instância do pool. Um hook de inicialização pode pausá-la novamente antes da entrada em serviço; ela conta para a capacidade desejada ao sair do pool.
4. No scale-in, as instâncias são encerradas por padrão. Habilite uma política de reutilização de instâncias para devolvê-las ao pool. Uma atualização de instâncias substitui primeiro as instâncias em serviço e depois as do pool.

| Estado do pool | Custo ou requisito de recursos |
|---|---|
| Stopped | Volume raiz EBS; cobranças de volume e Elastic IP associado permanecem |
| Hibernated | Configuração compatível com hibernação; volume raiz também armazena a memória |
| Running | Cobranças da instância continuam |

### Dicas para a prova

- Se a questão mencionar que a primeira inicialização longa atrasa o scale-out, pense em warm pool, pois a preparação ocorre antes da chegada da demanda.
- Se a questão mencionar reutilizar instâncias já configuradas após o scale-in, pense em política de reutilização de instâncias, pois o scale-in padrão as encerra.
- Se a questão mencionar que a configuração é interrompida quando as instâncias do pool param, pense em lifecycle hook de inicialização, pois a parada não aguarda a configuração por conta própria.

### Para lembrar

- Grupos mistos com warm pools não podem usar ponderação de instâncias nem Spot.
- Stopped e Hibernated exigem volumes raiz EBS.

> **Pegadinha:** Uma instância Stopped no warm pool ainda gera cobranças de armazenamento e, possivelmente, de Elastic IP associado. Um novo launch template não atualiza instâncias existentes no pool até que sejam substituídas.
