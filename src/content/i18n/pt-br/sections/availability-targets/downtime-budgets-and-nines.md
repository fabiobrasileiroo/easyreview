---
source: afd2885c8f38
title: Orçamentos de inatividade e noves
facts:
  time-ratio: A disponibilidade baseada em tempo é o tempo utilizável dividido pelo tempo total em um período de medição especificado.
  downtime-budget: Reorganizar a fórmula de disponibilidade baseada em tempo resulta no tempo de inatividade permitido como o tempo total multiplicado por um menos a disponibilidade-alvo, usando a disponibilidade como fração.
  nines-meaning: Cinco noves significam 99,999% de disponibilidade.
  annual-99: A AWS lista aproximadamente 3 dias e 15 horas de indisponibilidade anual para uma meta de 99%.
  annual-999: A AWS lista aproximadamente 8 horas e 45 minutos de indisponibilidade anual para uma meta de 99,9%.
  annual-9995: A AWS lista aproximadamente 4 horas e 22 minutos de indisponibilidade anual para uma meta de 99,95%.
  annual-9999: A AWS lista aproximadamente 52 minutos de indisponibilidade anual para uma meta de 99,99%.
  annual-99999: A AWS lista aproximadamente 5 minutos de indisponibilidade anual para uma meta de 99,999%.
  planned-downtime: A interpretação estrita de disponibilidade inclui interrupções programadas e não programadas; a AWS desaconselha excluir o tempo de inatividade programado.
  request-ratio: A disponibilidade pode ser medida como respostas bem-sucedidas divididas por solicitações válidas.
  request-periods: A AWS descreve medir a disponibilidade baseada em solicitações em períodos de um minuto ou cinco minutos e calcular a média dos períodos para obter o tempo de atividade mensal; um intervalo sem solicitações conta como 100% disponível.
cards:
  availability-targets-001:
    q: Uma empresa permite cerca de 50 minutos de indisponibilidade anual para seu sistema de pedidos. Qual nível de disponibilidade é mais próximo?
    a: 99,99%. A AWS lista cerca de 52 minutos de indisponibilidade anual nessa meta.
  availability-targets-010:
    q: Como converter uma meta de disponibilidade de carga de trabalho em um orçamento de inatividade?
    a: Multiplique o período de medição por um menos a meta expressa como fração. Mantenha a meta e o orçamento na mesma base de tempo.
  availability-targets-011:
    q: Uma carga de trabalho deve atingir cinco noves anualmente. Quanto tempo de indisponibilidade anual a AWS lista para esse nível?
    a: Cerca de 5 minutos para 99,999% de disponibilidade.
  availability-targets-012:
    q: Uma equipe exclui manutenções planejadas do relatório de disponibilidade da carga de trabalho para atingir sua meta. A AWS recomenda essa abordagem?
    a: Não. A AWS desaconselha excluir o tempo de inatividade programado, porque os usuários ainda podem precisar da carga de trabalho durante a manutenção.
---
Um orçamento de inatividade é a quantidade de indisponibilidade compatível com uma meta de disponibilidade em um período definido. Noves são uma abreviação para percentuais de disponibilidade: cinco noves significam 99,999%.

### Como funciona

1. Escolha o período de medição e defina quando a carga de trabalho está utilizável. A disponibilidade baseada em tempo é o tempo utilizável dividido pelo tempo total.
2. Expresse a meta como fração. Reorganizar essa razão resulta em `tempo de inatividade permitido = período × (1 - disponibilidade-alvo)`.
3. Compare as interrupções com esse orçamento usando o mesmo período. Na interpretação estrita, interrupções programadas e não programadas reduzem a disponibilidade.
4. Para medição baseada em solicitações, divida as respostas bem-sucedidas pelas solicitações válidas. A AWS descreve intervalos de um minuto ou cinco minutos, calculados pela média para obter o tempo de atividade mensal; um intervalo sem solicitações conta como totalmente disponível.

### Dicas para a prova

- Se a questão mencionar cerca de 50 minutos de inatividade por ano, pense em 99,99%, porque a AWS lista cerca de 52 minutos nesse nível.
- Se a questão mencionar cerca de cinco minutos por ano, pense em cinco noves, porque esse é o orçamento anual listado para 99,999%.
- Se a questão mencionar em remover a manutenção do cálculo, pense na medição acordada da carga de trabalho e na recomendação da AWS de incluí-la, pois os usuários podem precisar do serviço durante trabalhos planejados.

### Para lembrar

| Meta de disponibilidade | Inatividade anual aprox. (tabela da AWS) |
|---|---|
| 99% | 3 dias e 15 horas |
| 99,9% | 8 horas e 45 minutos |
| 99,95% | 4 horas e 22 minutos |
| 99,99% | 52 minutos |
| 99,999% | 5 minutos |

Esses são valores anuais arredondados. Use o período real de medição ao calcular um orçamento.

> **Pegadinha:** Uma tabela de inatividade anual não fornece uma cota mensal. Calcule a partir do período especificado no requisito.
