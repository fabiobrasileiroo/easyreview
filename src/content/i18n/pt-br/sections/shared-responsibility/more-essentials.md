---
source: 35724a3c2194
title: Testes de penetração
facts:
  pentest-unlisted: O Amazon S3, o IAM e o AWS STS não constam na lista de serviços permitidos da AWS para avaliações de segurança sem aprovação prévia.
  pentest: Os clientes podem executar avaliações de segurança e testes de penetração em seus próprios recursos para serviços permitidos sem aprovação prévia da AWS; testes de DoS e DDoS são proibidos fora da política de testes simulados de DDoS da AWS.
  pentest-c2: A AWS exige aprovação prévia para testes de segurança que incluam comando e controle.
  pentest-databases: A AWS lista o Amazon RDS e o Aurora como serviços permitidos para avaliações de recursos do cliente sem aprovação prévia, sujeitos à sua política de testes.
cards:
  shared-responsibility-017:
    q: O Amazon S3, o IAM e o AWS STS estão na lista de serviços da AWS permitidos para avaliações de segurança sem aprovação prévia?
    a: Não. Consulte o AWS Support ou o representante da sua conta sobre testes em serviços fora da lista permitida.
  shared-responsibility-015:
    q: Quando a AWS exige aprovação prévia para testes de segurança que incluam comando e controle?
    a: Antes de conduzir o teste. A política de testes de penetração da AWS exige aprovação prévia.
  shared-responsibility-016:
    q: Os clientes podem avaliar seus próprios recursos do Amazon RDS e do Aurora sem aprovação prévia da AWS?
    a: Sim, sujeitos à política de testes de penetração da AWS e às suas condições.
---
Os clientes podem executar avaliações de segurança e testes de penetração em seus próprios recursos para serviços permitidos da AWS sem aprovação prévia da AWS, sujeitos à política de testes de penetração da AWS. Nem todo serviço ou método de teste é permitido sem aprovação: alguns serviços não constam na lista permitida, testes de DoS e DDoS são proibidos fora da política de testes simulados de DDoS da AWS e testes que incluem comando e controle exigem aprovação prévia.

### Como funciona

1. **Verifique a lista de serviços permitidos:** Os clientes podem avaliar seus próprios recursos para serviços permitidos, como Amazon RDS e Aurora, sem aprovação prévia da AWS, sujeitos à política de testes.
2. **Verifique serviços não listados:** Serviços ausentes da lista permitida, incluindo Amazon S3, IAM e AWS STS, não são cobertos para avaliações de segurança sem aprovação prévia.
3. **Verifique atividades proibidas e sujeitas à aprovação:** A AWS exige aprovação prévia para testes de segurança que incluam comando e controle e proíbe testes de DoS e DDoS fora da política de testes simulados de DDoS da AWS.

### Dicas para a prova

- Se a questão mencionar avaliar Amazon S3, IAM ou AWS STS, pense na lista de serviços permitidos da AWS, porque esses serviços não constam nela para testes sem aprovação prévia.
- Se a questão mencionar avaliar recursos próprios do Amazon RDS ou do Aurora, pense em permitido sem aprovação prévia da AWS, porque a AWS lista ambos na lista de serviços permitidos, sujeitos à sua política de testes.
- Se a questão mencionar que um teste de segurança inclui comando e controle, pense em aprovação prévia da AWS, porque a política de testes de penetração da AWS exige isso.
- Se a questão mencionar testes de DoS ou DDoS, pense em proibido fora da política de testes simulados de DDoS da AWS, porque testes gerais de DoS e DDoS não são permitidos.

### Para lembrar

- Serviços permitidos (incluindo Amazon RDS e Aurora): teste recursos de propriedade do cliente sem aprovação prévia da AWS, sujeito à política de testes.
- Ausentes da lista permitida: Amazon S3, IAM e AWS STS.
- Aprovação prévia obrigatória: testes de segurança que incluam comando e controle.
- Proibido: testes de DoS e DDoS fora da política de testes simulados de DDoS da AWS.

> **Pegadinha:** A permissão para testar seus próprios recursos em serviços permitidos não cobre todos os serviços da AWS nem todos os métodos de teste. O Amazon S3, o IAM e o AWS STS não constam na lista permitida, e testes de segurança que incluam comando e controle exigem aprovação prévia da AWS.
