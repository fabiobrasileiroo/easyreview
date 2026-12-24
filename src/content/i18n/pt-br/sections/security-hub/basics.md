---
source: 860c85f98f68
title: Noções básicas do Security Hub
facts:
  posture: O AWS Security Hub CSPM oferece uma visão abrangente do estado de segurança entre contas, coletando descobertas de serviços da AWS e de parceiros e verificando o ambiente em relação a padrões como AWS Foundational Security Best Practices e CIS.
  patch-findings: O Systems Manager Patch Manager pode enviar descobertas sobre não conformidade de patches para o Security Hub CSPM.
cards:
  security-hub-034:
    q: Uma equipe de segurança deseja um único painel com descobertas do GuardDuty, Inspector e Macie entre contas, além de verificações em relação a padrões de segurança. Qual serviço se encaixa?
    a: AWS Security Hub.
  security-hub-035:
    q: Para onde o AWS Systems Manager Patch Manager pode enviar descobertas sobre não conformidade de patches para análise de segurança centralizada?
    a: AWS Security Hub CSPM.
---
O AWS Security Hub reúne descobertas de segurança em um só lugar e verifica as contas em relação a padrões de segurança.

### Como funciona

1. Ative o Security Hub.
2. Ele coleta descobertas de serviços da AWS e produtos de parceiros.
3. Ele executa verificações em relação a padrões e destaca os principais problemas.

### Dicas para a prova

- Se a questão mencionar revisar não conformidade de patches junto com outras descobertas de segurança, pense no Security Hub CSPM, pois o Patch Manager pode enviar descobertas para ele.
- Se a questão mencionar visão única de descobertas de segurança ou padrões de conformidade entre contas, pense no Security Hub.

### Para lembrar

- Agrega descobertas e verifica padrões.

> **Pegadinha:** O Security Hub agrega descobertas; ele depende de serviços como GuardDuty e Inspector para detectar problemas.
