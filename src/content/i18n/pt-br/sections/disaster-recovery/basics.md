---
source: "2760390e2352"
title: Noções básicas de recuperação de desastres
facts:
  four-strategies: A AWS agrupa as estratégias de recuperação de desastres em quatro abordagens, desde backup e restauração de baixo custo, passando por pilot light e warm standby, até multi-site ativo/ativo.
  rto-rpo-basic: O Objetivo de Tempo de Recuperação (RTO) é quanto tempo a recuperação pode levar; o Objetivo de Ponto de Recuperação (RPO) é quanto de dados, medido em tempo, pode ser perdido.
  warm-running-copy: O warm standby mantém uma cópia funcional da carga de trabalho em execução com menor capacidade em uma Região de recuperação, pronta para receber tráfego antes de ser escalada.
cards:
  disaster-recovery-036:
    q: Qual estratégia de recuperação de desastres é a mais barata e a mais lenta para recuperar?
    a: Backup e restauração.
  disaster-recovery-037:
    q: Qual estratégia de recuperação de desastres executa produção completa em mais de uma Região ao mesmo tempo?
    a: Multi-site ativo/ativo, a mais cara e com a recuperação mais rápida.
  disaster-recovery-038:
    q: Uma empresa pode perder no máximo 15 minutos de dados. Qual é esse objetivo?
    a: Objetivo de Ponto de Recuperação (RPO).
  disaster-recovery-039:
    q: Qual estratégia de recuperação de desastres da AWS mantém um ambiente funcional menor em execução que consegue lidar imediatamente com uma carga de tráfego reduzida?
    a: Warm standby. O ambiente de recuperação já está em execução; escale-o quando precisar de mais capacidade.
---
A recuperação de desastres (DR) é a forma como uma carga de trabalho se recupera após uma falha grave. As quatro estratégias da AWS equilibram custo e velocidade de recuperação.

### Como funciona

1. Backup e restauração: copie os dados para outro lugar e reconstrua após um desastre.
2. Pilot light: mantenha o núcleo, como os dados, pronto e inicie o restante quando necessário.
3. Warm standby: execute uma cópia completa menor e escale-a quando necessário.
4. Multi-site ativo/ativo: execute produção completa em várias Regiões.

### Dicas para a prova

- Se a questão mencionar um ambiente de recuperação menor em execução que já consegue atender tráfego, pense em warm standby, pois a carga de trabalho completa está ativa com capacidade reduzida.
- Se a questão mencionar DR com menor custo, pense em backup e restauração.
- Se a questão mencionar tempo de inatividade quase zero entre Regiões, pense em multi-site ativo/ativo.

### Para lembrar

- O custo e a velocidade aumentam do backup e restauração até o multi-site.
- RTO é o tempo para recuperar; RPO é a perda de dados permitida.

> **Pegadinha:** RTO refere-se ao tempo para restaurar o serviço; RPO refere-se a quanto de dados você pode perder. As questões costumam trocá-los.
