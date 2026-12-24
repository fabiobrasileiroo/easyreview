---
source: 03bc4903b612
title: Fundamentos do GuardDuty
facts:
  threat-detection: O Amazon GuardDuty é um serviço de detecção de ameaças que analisa continuamente fontes de dados e logs da AWS, usando inteligência contra ameaças e machine learning, para encontrar atividades maliciosas como credenciais comprometidas.
  detection: O GuardDuty analisa fontes de dados da AWS usando inteligência contra ameaças e machine learning para identificar atividades suspeitas e potencialmente maliciosas.
  threats: O GuardDuty pode detectar credenciais comprometidas e mineração de criptomoedas não autorizada em instâncias EC2 e cargas de trabalho de contêineres.
  foundational: O GuardDuty ingere automaticamente eventos de gerenciamento do CloudTrail, VPC flow logs do EC2 e logs de DNS como fontes de dados fundamentais.
cards:
  guardduty-032:
    q: Uma empresa quer detecção contínua de credenciais comprometidas e atividades maliciosas em suas contas da AWS sem instalar agentes por conta própria. Qual serviço se encaixa?
    a: Amazon GuardDuty.
  guardduty-033:
    q: O Amazon GuardDuty é um scanner de vulnerabilidades para softwares em instâncias EC2?
    a: Não. O GuardDuty detecta ameaças a partir de atividades e logs; o Amazon Inspector verifica vulnerabilidades de software.
  guardduty-001:
    q: Qual serviço da AWS detecta credenciais potencialmente comprometidas e mineração de criptomoedas não autorizada analisando atividades na AWS?
    a: GuardDuty. Ele analisa as fontes fundamentais de eventos de gerenciamento do CloudTrail, VPC flow logs do EC2 e logs de DNS.
---
O Amazon GuardDuty monitora a atividade e os logs da conta em busca de sinais de ataque e relata descobertas (findings).

### Como funciona

1. Ative o GuardDuty na conta.
2. Ele analisa continuamente os logs e as fontes de dados da AWS.
3. Ele relata descobertas como credenciais comprometidas ou acesso incomum.

### Dicas para a prova

- Se a questão mencionar detecção inteligente de ameaças ou credenciais comprometidas, pense em GuardDuty.

### Para lembrar

- Detecção contínua de ameaças com inteligência contra ameaças e machine learning.

> **Pegadinha:** O GuardDuty detecta ameaças; o Inspector encontra vulnerabilidades; o Macie encontra dados sensíveis no S3.
