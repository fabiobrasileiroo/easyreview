---
source: 3c38bedc7391
title: Fundamentos do Detective
facts:
  investigate: O Amazon Detective ajuda a investigar descobertas de segurança e atividades suspeitas coletando dados de log e criando visualizações para encontrar a causa raiz.
  history: O Detective mantém até um ano de dados históricos de eventos e vincula atividades a descobertas do GuardDuty.
  analysis-methods: O Amazon Detective cria suas visualizações de investigação usando machine learning, análise estatística e teoria dos grafos.
cards:
  detective-008:
    q: O GuardDuty gerou uma descoberta e a equipe de segurança precisa encontrar a causa raiz e o escopo. Qual serviço ajuda a investigar?
    a: Amazon Detective, que exibe visualizações de atividades relacionadas para encontrar a causa raiz.
  detective-009:
    q: O Amazon Detective detecta ameaças por conta própria da mesma forma que o GuardDuty?
    a: Não. O GuardDuty detecta ameaças; o Detective ajuda a investigar descobertas e encontrar sua causa raiz.
  detective-002:
    q: Para que o Amazon Detective é usado após a identificação de uma atividade suspeita?
    a: Para investigar a atividade e encontrar sua causa raiz usando visualizações de dados de log.
---
O Amazon Detective é uma ferramenta de investigação: após algo suspeito ser encontrado, ele mostra a atividade relacionada para explicar o que aconteceu.

### Como funciona

1. O Detective coleta dados de log dos recursos da AWS.
2. Ele cria grafos e visualizações da atividade ao longo do tempo.
3. Os analistas acompanham uma descoberta até a causa raiz.

Suas visualizações de investigação vêm de machine learning, análise estatística e teoria dos grafos aplicadas a esses dados.

### Dicas para a prova

- Se a questão mencionar investigar ou encontrar a causa raiz de uma descoberta de segurança, pense no Detective.

### Para lembrar

- Até um ano de histórico; funciona com descobertas do GuardDuty.

> **Pegadinha:** O GuardDuty detecta ameaças. O Detective as investiga.
