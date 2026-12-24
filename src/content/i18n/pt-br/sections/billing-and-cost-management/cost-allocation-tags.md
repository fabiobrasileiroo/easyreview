---
source: e81e1896f0c1
title: Tags de alocação de custos
facts:
  tag: Uma tag é um rótulo com uma chave e um valor que você ou a AWS atribui a um recurso; cada chave de tag em um recurso é única e tem um valor.
  types: "Existem dois tipos de tags de alocação de custos: tags geradas pela AWS, criadas pela AWS ou por um ISV do AWS Marketplace, e tags definidas pelo usuário, criadas por você."
  activate: Ambos os tipos de tags de alocação de custos devem ser ativados separadamente antes de aparecerem no Cost Explorer ou em um relatório de alocação de custos.
  report: Após a ativação, a AWS usa as tags de alocação de custos para organizar os custos de recursos no relatório de alocação de custos, permitindo categorizar e acompanhar os custos.
  cur-tags: O Cost and Usage Reports pode detalhar os custos pelas tags que você definir.
  tag-prefixes: "Tags de alocação de custos geradas pela AWS carregam o prefixo reservado aws:, como aws:createdBy, enquanto tags definidas pelo usuário aparecem com o prefixo user: no relatório de alocação de custos."
  backfill: A conta de gerenciamento pode solicitar um backfill que aplica o status de ativação atual das tags de alocação de custos a até doze meses anteriores.
  creator-identity: A tag de alocação de custos gerada pela AWS aws:createdBy identifica o criador dos recursos compatíveis.
  creator-activation: A conta de gerenciamento ativa aws:createdBy para contas membro; a AWS a aplica aos recursos compatíveis criados após a ativação.
  creator-limits: A AWS adiciona tags de alocação de custos geradas pela AWS com base no melhor esforço e preenche aws:createdBy apenas nas Regiões compatíveis.
  tag-editor-search: O Tag Editor pode localizar recursos marcáveis com tags, incluindo recursos sem tags, em Regiões selecionadas e adicionar tags.
cards:
  billing-and-cost-management-016:
    q: Uma empresa deseja ver os custos da AWS por departamento. O que ela deve fazer?
    a: Marque os recursos com uma chave como Department, ative-a como tag de alocação de custos e agrupe os custos por ela no Cost Explorer ou no Cost and Usage Report.
  billing-and-cost-management-017:
    q: Quais são os dois tipos de tags de alocação de custos da AWS?
    a: Tags geradas pela AWS, criadas pela AWS ou por um ISV do Marketplace, e tags definidas pelo usuário, criadas por você.
  billing-and-cost-management-018:
    q: Uma equipe marcou todos os seus recursos com a tag Project, mas a tag não aparece no Cost Explorer. Por quê?
    a: A tag não foi ativada como tag de alocação de custos. Ambos os tipos devem ser ativados antes de aparecerem nas ferramentas de faturamento.
  billing-and-cost-management-044:
    q: Depois que uma empresa ativa suas tags de alocação de custos, como a AWS as utiliza?
    a: Ela organiza os custos de recursos por essas tags no relatório de alocação de custos, permitindo que a empresa categorize e acompanhe seus custos.
  billing-and-cost-management-046:
    q: Como as tags de alocação de custos ajudam uma empresa a entender seus gastos na AWS?
    a: Elas organizam os custos de recursos em um relatório de alocação de custos para que a empresa possa categorizá-los e acompanhá-los.
---
As tags de alocação de custos dividem a fatura da AWS por dimensão de negócio, como equipe, projeto ou ambiente. Uma tag é uma chave e um valor em um recurso; ativá-la faz com que as ferramentas de faturamento a utilizem.

### Como funciona

1. Marque os recursos com tags, por exemplo `CostCenter = 1234`.
2. Ative a chave da tag como tag de alocação de custos no console do Billing and Cost Management. Tags geradas pela AWS também precisam ser ativadas.
3. Os custos passam a ser agrupados pela tag no Cost Explorer, no relatório de alocação de custos e no Cost and Usage Report.

| Tipo | Criada por | Exemplo |
|---|---|---|
| Gerada pela AWS | AWS ou ISV do AWS Marketplace | Quem criou o recurso |
| Definida pelo usuário | Você | Department, Project, Environment |

### Dicas para a prova

- Se a questão mencionar identificar quem criou um recurso compatível para alocação de custos, pense em aws:createdBy, porque a conta de gerenciamento ativa essa tag gerada pela AWS.
- Se a questão mencionar localizar recursos sem tags em Regiões selecionadas, pense no Tag Editor, porque ele pode localizar e marcar recursos compatíveis com tags.

- Se a questão mencionar acompanhar custos por departamento ou projeto, pense em tags de alocação de custos.
- Se a questão mencionar que uma tag está ausente dos relatórios de faturamento, pense que a tag não foi ativada.

### Para lembrar

- Dois tipos: geradas pela AWS e definidas pelo usuário.
- Ambas precisam de ativação antes de aparecerem nas ferramentas de faturamento.

> **Pegadinha:** Apenas marcar recursos com tags não altera o detalhamento da fatura. A tag deve ser ativada como uma tag de alocação de custos.
