---
source: 675012eeeb02
title: O que o Audit Manager faz
facts:
  purpose: O AWS Audit Manager automatiza a coleta de evidências sobre o uso da AWS para que você verifique se seus controles funcionam e se prepare para uma auditoria.
  prebuilt-frameworks: Suas estruturas pré-criadas agrupam controles para padrões e regulamentações como PCI DSS, GDPR, HIPAA e SOC 2.
  evidence-flow: Uma avaliação coleta dados das contas no escopo, transforma-os em evidências e os anexa aos controles aos quais dão suporte.
  genai-framework: A estrutura de práticas recomendadas de IA generativa da AWS no Audit Manager coleta evidências de como você usa o Amazon Bedrock e o Amazon SageMaker AI.
  genai-principles: "Essa estrutura abrange oito princípios: responsabilidade, segurança, imparcialidade, sustentabilidade, resiliência, privacidade, precisão e proteção."
  closed-new: O Audit Manager está fechado para novos clientes desde 30 de abril de 2026. Clientes existentes podem continuar usando o serviço.
  artifact-reports: O AWS Artifact dá acesso aos relatórios de conformidade da própria AWS, como relatórios SOC e PCI.
cards:
  audit-manager-015:
    q: Uma empresa precisa coletar evidências repetidamente para uma auditoria de suas contas da AWS. Qual serviço da AWS automatiza isso?
    a: |-
      AWS Audit Manager.
      Ele coleta evidências e as vincula a controles. Está fechado para novos clientes, portanto apenas clientes existentes podem usá-lo.
  audit-manager-016:
    q: Qual serviço da AWS possui uma estrutura pronta para coletar evidências de que a IA generativa no Amazon Bedrock segue as práticas recomendadas?
    a: |-
      AWS Audit Manager, com sua estrutura de práticas recomendadas de IA generativa.
      Os controles abrangem princípios como imparcialidade, privacidade e segurança.
  audit-manager-017:
    q: O que é uma estrutura (framework) no AWS Audit Manager?
    a: |-
      Um conjunto de controles para um padrão, uma regulamentação ou um grupo de práticas recomendadas.
      Existem estruturas pré-criadas para padrões como PCI DSS, HIPAA e SOC 2.
  audit-manager-018:
    q: O AWS Audit Manager torna uma carga de trabalho compatível?
    a: |-
      Não. Ele coleta evidências que ajudam a demonstrar se seus controles funcionam.
      Você ainda precisa configurar os controles e corrigir os problemas.
---
O AWS Audit Manager reúne as provas que um auditor solicita. Em vez de fazer capturas de tela manualmente, você escolhe uma estrutura e o serviço coleta evidências das suas contas.

### Como funciona

1. Escolha uma estrutura, que é um conjunto de controles.
2. Crie uma avaliação e escolha as contas no escopo.
3. O Audit Manager coleta dados, transforma-os em evidências e os anexa aos controles.

### Dicas para a prova

- Se a questão mencionar automatizar a coleta de evidências para uma auditoria, pense no Audit Manager, pois ele vincula evidências a controles.
- Se a questão mencionar evidências de que uma aplicação de IA generativa segue as práticas recomendadas, pense na estrutura de IA generativa do Audit Manager, pois ela abrange o Amazon Bedrock e o Amazon SageMaker AI.

### Para lembrar

- O Audit Manager está fechado para novos clientes.
- A estrutura de IA generativa tem oito princípios, incluindo imparcialidade, segurança e privacidade.

> **Pegadinha:** O Audit Manager coleta evidências sobre o seu próprio uso da AWS. Os relatórios de conformidade da própria AWS vêm do AWS Artifact.
