---
source: 44f877454c5b
title: Avaliação de alarmes e dados ausentes
facts:
  alarm-states: Um alarme de métrica possui os estados OK, ALARM e INSUFFICIENT_DATA.
  m-of-n: Evaluation Periods especifica N períodos recentes e Datapoints to Alarm especifica M violações; os pontos de violação não precisam ser consecutivos. Exigir mais de um ponto de violação evita que uma única violação isolada seja suficiente quando todos os dados avaliados estão presentes.
  alarm-cadence: Alarmes com períodos de pelo menos 1 minuto são avaliados a cada minuto, a menos que seu intervalo total de avaliação exceda 1 dia.
  multiday-cadence: Um alarme cujo período multiplicado pelos períodos de avaliação excede 1 dia é avaliado a cada hora.
  missing-default: A opção padrão para dados ausentes é missing; um intervalo de avaliação totalmente ausente resulta em INSUFFICIENT_DATA.
  missing-good: notBreaching trata dados ausentes como dentro do limite.
  missing-bad: breaching trata dados ausentes como violação do limite.
  missing-ignore: ignore mantém o estado atual do alarme quando é necessário lidar com dados ausentes.
  missing-minimal: Com a janela deslizante padrão, o CloudWatch recupera dados extras e usa a configuração de dados ausentes apenas quando há poucos pontos reais disponíveis.
  sparse-errors: Para uma métrica que relata apenas erros, notBreaching evita que a ausência de dados de erro seja tratada como uma falha.
  heartbeat: Para uma métrica de integridade da aplicação com envio contínuo, breaching pode fazer com que a telemetria ausente indique um problema.
  ec2-missing: A AWS recomenda missing e ações apenas em ALARM para alarmes do EC2 que interrompem, encerram, reinicializam ou recuperam instâncias.
  alarm-period-window: O período de um alarme é o intervalo usado para formar cada ponto de dados da métrica; o intervalo de avaliação é a duração do período multiplicada por Evaluation Periods. Reduzir o período encurta essa janela para o mesmo número de períodos de avaliação; alarmes de 10, 20 e 30 segundos exigem métricas de alta resolução.
  static-comparison: Para um alarme de limite estático do CloudWatch, GreaterThanOrEqualToThreshold contabiliza uma estatística igual ou superior ao limite como violação, enquanto GreaterThanThreshold exclui a igualdade.
cards:
  cloudwatch-007:
    q: Um alarme de métrica do CloudWatch usa Datapoints to Alarm=3 e Evaluation Periods=5. Com todos os dados presentes, quando ele entra em ALARM?
    a: Quando pelo menos 3 dos 5 pontos de dados recentes violam o limite. Eles não precisam ser consecutivos. Para períodos de pelo menos 1 minuto, a avaliação normalmente ocorre a cada minuto; intervalos maiores que 1 dia são avaliados a cada hora.
  cloudwatch-008:
    q: Quais são as quatro configurações de dados ausentes de um alarme do CloudWatch e qual é o padrão?
    a: missing é o padrão e gera INSUFFICIENT_DATA quando todos os dados estão ausentes. notBreaching trata lacunas como normais; breaching as trata como violação; ignore mantém o estado. O CloudWatch preenche lacunas apenas quando não tem pontos reais suficientes.
  cloudwatch-009:
    q: Uma métrica de contagem de erros de aplicação no CloudWatch emite dados apenas quando ocorrem erros. Qual configuração de dados ausentes é a mais adequada?
    a: notBreaching, pois a ausência de dados de erro não deve indicar falha. Para um heartbeat com envio contínuo, breaching pode ser apropriado. Para alarmes de interrupção, encerramento, reinicialização ou recuperação do EC2, a AWS recomenda missing.
  cloudwatch-050:
    q: Um heartbeat de aplicação no CloudWatch deve ser enviado continuamente. Como um alarme pode detectar a perda do heartbeat?
    a: Trate os dados ausentes como breaching. Isso faz com que a ausência da telemetria de integridade esperada conte para a condição do alarme.
  cloudwatch-198:
    q: Para um alarme de métrica do Amazon CloudWatch com a mesma contagem de Evaluation Periods, o que a redução de Period altera e o que é necessário para um alarme abaixo de 1 minuto?
    a: Reduz cada intervalo de medição e a janela total de avaliação. Um alarme de 10, 20 ou 30 segundos exige uma métrica de alta resolução.
  cloudwatch-200:
    q: Um alarme de CPU do Amazon CloudWatch deve contabilizar uma medição exatamente igual ao limite configurado como uma violação. Qual operador de comparação é o adequado?
    a: GreaterThanOrEqualToThreshold. GreaterThanThreshold contabiliza apenas valores acima do limite.
  cloudwatch-201:
    q: Um alarme de aplicação do Amazon CloudWatch precisa de uma janela de avaliação menor, mas deve tolerar um período de violação isolado. Quais configurações o desenvolvedor deve considerar?
    a: Reduzir Period e exigir mais de um ponto de dados de violação com Datapoints to Alarm. Period multiplicado por Evaluation Periods define a janela; M de N controla quantas violações acionam ALARM.
---
Um alarme de métrica do CloudWatch compara uma medição ou expressão com um limite. Seu período define cada intervalo de medição; suas configurações de avaliação decidem quantas violações indicam um problema.

### Como funciona

1. Escolha a métrica ou expressão, a estatística, o limite e o período. Para um limite estático, `GreaterThanOrEqualToThreshold` inclui a igualdade; `GreaterThanThreshold` a exclui. O período forma cada intervalo de medição. Multiplicá-lo por Evaluation Periods fornece a janela de avaliação, portanto um período menor encurta essa janela para a mesma contagem. Períodos abaixo de 1 minuto de 10, 20 ou 30 segundos exigem métricas de alta resolução.
2. Defina Evaluation Periods como N e Datapoints to Alarm como M. O alarme conta M violações dentro de N períodos; as violações não precisam ser consecutivas. Exigir múltiplos períodos de violação permite tolerar um pico isolado quando os dados avaliados estão completos.
3. Com a janela deslizante padrão, o CloudWatch busca mais atrás por pontos reais antes de preencher dados ausentes. A configuração de dados ausentes só importa quando ele não consegue obter pontos reais suficientes.
4. Avalia como OK, ALARM ou INSUFFICIENT_DATA, significando íntegro, em violação ou impossível decidir a partir dos dados disponíveis.

| Configuração de dados ausentes | Significado quando é preciso preencher lacunas |
| --- | --- |
| `missing` | Padrão; um intervalo de avaliação totalmente ausente gera INSUFFICIENT_DATA |
| `notBreaching` | Trata lacunas como íntegras |
| `breaching` | Trata lacunas como problema |
| `ignore` | Mantém o estado atual |

### Dicas para a prova

- Se a questão mencionar que uma métrica emite dados apenas em erros da aplicação, pense em `notBreaching`, pois o silêncio não indica erros.
- Se a questão mencionar que um heartbeat deve sempre ser enviado, pense em `breaching`, pois o silêncio pode indicar falha.
- Se a questão mencionar parar ou recuperar o EC2 automaticamente, pense em `missing` com ações apenas em ALARM, pois interrupções de métricas podem ocorrer enquanto a instância está íntegra.

### Para lembrar

- Três de cinco significa quaisquer 3 violações entre 5 períodos disponíveis, não necessariamente consecutivas.
- Períodos de pelo menos 1 minuto normalmente são avaliados a cada minuto.
- Janela de avaliação: Period multiplicado por Evaluation Periods. Alarmes abaixo de 1 minuto precisam de métricas de alta resolução.
- Intervalos de avaliação maiores que 1 dia são avaliados a cada hora.

> **Pegadinha:** Selecionar `breaching` não força todo ponto recente ausente a contar como ruim. A janela deslizante padrão primeiro usa pontos reais de seu intervalo de avaliação mais amplo.
