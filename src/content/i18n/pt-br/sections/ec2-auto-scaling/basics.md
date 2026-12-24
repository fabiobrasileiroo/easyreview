---
source: e6bcbabb0562
title: Noções básicas do EC2 Auto Scaling
facts:
  instance-count-scaling: O EC2 Auto Scaling altera a capacidade do grupo iniciando ou encerrando instâncias EC2.
  asg: O Amazon EC2 Auto Scaling mantém o número certo de instâncias EC2 para a carga, em coleções chamadas Grupos do Auto Scaling com tamanho mínimo, desejado e máximo; políticas de escalonamento alteram a contagem dentro desses limites.
  capacity: Um Grupo do Auto Scaling tenta manter a capacidade desejada mesmo sem políticas de escalonamento; alterações manuais da capacidade desejada devem permanecer dentro dos limites mínimo e máximo.
  unexpected-loss: Um Grupo do Auto Scaling inicia instâncias substitutas após um encerramento inesperado para manter a capacidade desejada.
  regional-group: Um Grupo do EC2 Auto Scaling abrange uma Região da AWS e pode usar várias Zonas de Disponibilidade dentro dessa Região.
  capacity-reservations: O EC2 Auto Scaling pode iniciar instâncias do grupo em EC2 Capacity Reservations compatíveis.
  target-tracking-basic: O target tracking mantém uma métrica, como CPU média, próxima de um valor escolhido, assim como um termostato mantém uma temperatura.
  predictive-basic: O predictive scaling analisa a carga anterior para encontrar padrões diários ou semanais e adiciona capacidade antes que a carga esperada chegue.
  predictive-cpu: Uma política de predictive scaling tem uma métrica e uma utilização de destino, por exemplo, CPU média.
cards:
  ec2-auto-scaling-109:
    q: Qual recurso o EC2 Auto Scaling adiciona ou remove ao escalar um grupo?
    a: Instâncias EC2. Ele altera a capacidade do grupo iniciando ou encerrando instâncias.
  ec2-auto-scaling-084:
    q: O tráfego para uma aplicação web dobra todas as noites. Como o número de instâncias EC2 pode acompanhar a carga automaticamente?
    a: Amazon EC2 Auto Scaling, com um Grupo do Auto Scaling e uma política de escalonamento.
  ec2-auto-scaling-085:
    q: Quais três tamanhos um Grupo do EC2 Auto Scaling define?
    a: Número mínimo, desejado e máximo de instâncias.
  ec2-auto-scaling-029:
    q: Um Grupo do EC2 Auto Scaling deve manter um tamanho de frota fixo sem escalonamento baseado em demanda. Qual configuração define esse tamanho?
    a: Capacidade desejada. O grupo a mantém e substitui instâncias encerradas inesperadamente.
  ec2-auto-scaling-092:
    q: Um único Grupo do EC2 Auto Scaling pode abranger Zonas de Disponibilidade em diferentes Regiões da AWS?
    a: Não. Um grupo pode abranger várias Zonas de Disponibilidade dentro de uma única Região.
  ec2-auto-scaling-093:
    q: Como um Grupo do EC2 Auto Scaling pode usar capacidade de computação reservada?
    a: Iniciando instâncias compatíveis em EC2 Capacity Reservations.
  ec2-auto-scaling-134:
    q: Uma aplicação no EC2 tem alta carga todas as manhãs em dias úteis. Qual opção do EC2 Auto Scaling adiciona instâncias antes que a carga chegue?
    a: |-
      Predictive scaling. Ele aprende padrões diários e semanais a partir de dados passados.
      O target tracking reage somente depois que a métrica muda.
  ec2-auto-scaling-135:
    q: Um Grupo do EC2 Auto Scaling deve manter o uso médio de CPU em cerca de 50%. Qual tipo de política se encaixa?
    a: |-
      Target tracking.
      Ele adiciona instâncias acima do alvo e as remove abaixo dele, como um termostato.
---
O Amazon EC2 Auto Scaling adiciona e remove instâncias EC2 para que a capacidade corresponda à demanda, o que oferece suporte à elasticidade e à disponibilidade.

### Como funciona

1. Crie um Grupo do Auto Scaling com tamanhos mínimo, desejado e máximo.
2. Altere a capacidade desejada manualmente ou use políticas de escalonamento opcionais para ajustá-la conforme a carga muda. Ambos operam dentro dos tamanhos mínimo e máximo.
3. O grupo substitui instâncias para manter a contagem.

### Dicas para a prova

- Se a questão mencionar alterar a capacidade da frota de EC2, pense em EC2 Auto Scaling, pois ele inicia ou encerra instâncias em vez de anexar um volume a uma instância em execução.
- Se a questão mencionar que um Grupo do Auto Scaling deve usar capacidade reservada do EC2, pense em Capacity Reservations, pois instâncias compatíveis do grupo podem ser iniciadas nelas.
- Se a questão mencionar que um Grupo do EC2 Auto Scaling deve sobreviver a uma falha de Zona de Disponibilidade, pense em várias zonas em uma Região, pois um grupo pode abranger essas zonas.
- Se a questão mencionar corresponder o número de instâncias EC2 à demanda, pense em EC2 Auto Scaling.
- Se a questão mencionar manter uma métrica em um valor, pense em target tracking; se mencionar um padrão diário repetitivo, pense em predictive scaling, pois ele age antes da carga.

### Para lembrar

- Tamanhos do grupo: mínimo, desejado e máximo. A capacidade desejada permanece dentro desses limites.
- Políticas de escalonamento são opcionais; sem elas ou alterações agendadas, o grupo mantém sua capacidade desejada.
- Target tracking reage. Predictive scaling prepara.

> **Pegadinha:** O Auto Scaling altera quantas instâncias estão em execução (escalonamento horizontal); ele não redimensiona uma única instância.
