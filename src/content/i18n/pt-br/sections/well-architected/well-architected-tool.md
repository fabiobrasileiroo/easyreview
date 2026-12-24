---
source: f6545e53af98
title: Well-Architected Tool
facts:
  tool: O AWS Well-Architected Tool fornece um processo consistente para avaliar uma arquitetura em relação às práticas recomendadas da AWS no Well-Architected Framework.
  helps: A ferramenta ajuda a documentar decisões, recomenda melhorias com base nas práticas recomendadas e orienta cargas de trabalho para serem mais confiáveis, seguras, eficientes e econômicas.
  custom-lenses: Lentes personalizadas permitem avaliar uma carga de trabalho com base nas suas próprias práticas recomendadas, com perguntas específicas para uma tecnologia ou para suas necessidades de governança.
  output: Uma revisão no Well-Architected Tool é uma autoavaliação guiada que gera riscos identificados (problemas de alto e médio risco) e um plano de melhoria; marcos acompanham o progresso ao longo do tempo.
  agent: A otimização do Well-Architected, integrada ao AWS Ops Agent a partir de dezembro de 2026, analisa recursos implantados e templates de IaC com IA e retorna recomendações priorizadas, scripts de automação e templates atualizados.
  audience: Os clientes usam a ferramenta para documentar arquiteturas, fornecer governança para lançamentos de produtos e compreender e gerenciar os riscos em seu portfólio de tecnologia.
  sustainability-console: O console do AWS Sustainability mostra as emissões estimadas de carbono e a alocação de água do uso da AWS de uma conta, detalhadas por Região da AWS, serviço e, no caso das emissões, escopo; os dados de cada mês são publicados no mês seguinte.
  sustainability-organizations: Com login na conta gerenciadora do AWS Organizations, o AWS Sustainability informa o impacto consolidado das contas-membro; uma conta-membro visualiza apenas seus próprios dados.
cards:
  well-architected-011:
    q: Qual serviço da AWS revisa uma carga de trabalho em relação ao AWS Well-Architected Framework e gera um plano de melhoria?
    a: O AWS Well-Architected Tool. Ele guia uma autoavaliação, lista problemas de alto e médio risco e elabora um plano de melhoria.
  well-architected-012:
    q: Uma empresa deseja documentar as decisões de arquitetura de uma carga de trabalho e obter recomendações de melhoria com base nas práticas recomendadas da AWS. Qual serviço da AWS é o mais adequado?
    a: O AWS Well-Architected Tool. Ele documenta decisões e recomenda melhorias com base no Well-Architected Framework.
  well-architected-013:
    q: Além de revisar uma única carga de trabalho, para que uma organização pode usar o AWS Well-Architected Tool?
    a: Para documentar suas arquiteturas, governar lançamentos de produtos e compreender e gerenciar os riscos em todo o seu portfólio de tecnologia.
  well-architected-014:
    q: O AWS Well-Architected Tool altera os recursos de uma carga de trabalho para corrigir os riscos encontrados?
    a: Não. É uma autoavaliação guiada que documenta riscos e um plano de melhoria; você realiza as alterações.
  well-architected-026:
    q: Quem executa uma revisão no AWS Well-Architected Tool?
    a: A própria equipe do cliente. A ferramenta guia uma autoavaliação e gera os riscos e um plano de melhoria.
---
O AWS Well-Architected Tool executa revisões do Well-Architected Framework no console da AWS. Você responde às perguntas para uma carga de trabalho, e a ferramenta lista os riscos e um plano de melhoria.

### Como funciona

1. Defina uma carga de trabalho na ferramenta.
2. Responda às perguntas de revisão de cada pilar. As lentes fornecem as perguntas; lentes personalizadas adicionam as suas próprias.
3. Analise o resultado: problemas de alto risco (HRIs), problemas de médio risco (MRIs) e um plano de melhoria.
4. Salve um marco, implemente as melhorias e revise novamente para acompanhar o progresso.

A otimização do Well-Architected, integrada ao AWS Ops Agent, adota outra abordagem: analisa recursos implantados e templates de IaC com IA e propõe correções. Ambas podem ser usadas em conjunto.

### Dicas para a prova

- Se a questão pedir para revisar uma carga de trabalho em relação às práticas recomendadas da AWS, pense no AWS Well-Architected Tool.
- Se a questão pedir para adicionar práticas recomendadas específicas da empresa às revisões, pense em lentes personalizadas.
- Se a questão pedir para acompanhar melhorias ao longo do tempo, pense em marcos.
- Se a questão pedir para medir as emissões de carbono do uso da AWS, pense no console do AWS Sustainability, pois ele estima as emissões por Região e serviço.

### Para lembrar

- A ferramenta documenta decisões e riscos; ela não altera recursos.
- Resultados: problemas de alto e médio risco, além de um plano de melhoria.

> **Pegadinha:** O Well-Architected Tool não é o AWS Trusted Advisor. O Trusted Advisor executa verificações automatizadas na sua conta; o WA Tool guia uma revisão do design de uma carga de trabalho.
