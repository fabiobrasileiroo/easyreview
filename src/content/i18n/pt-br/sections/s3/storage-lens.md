---
source: 9101bc51d46f
title: Storage Lens
facts:
  what: O S3 Storage Lens é um recurso de análise de armazenamento que oferece visibilidade em toda a organização sobre o uso e a atividade do armazenamento de objetos, com recomendações para reduzir custos e aplicar práticas recomendadas de proteção de dados.
  dashboard: O S3 Storage Lens tem um painel padrão atualizado diariamente, e você pode criar painéis com escopo por Região, bucket ou conta do AWS Organizations.
  tiers: O S3 Storage Lens oferece métricas gratuitas e métricas avançadas pagas; a camada avançada adiciona recursos como agregação por prefixo e recomendações contextuais.
  best-practices: O S3 Storage Lens mostra, por exemplo, a proporção de buckets com criptografia, Object Lock ou Versionamento ativados, além de buckets sem regras de ciclo de vida.
  bucket-cost-tags: Tags de buckets do S3 podem identificar custos de armazenamento no AWS Billing and Cost Management.
  cost-tag-activation: Tags de alocação de custos devem ser ativadas antes de serem usadas para agrupar custos no Cost Explorer.
  waste-metrics: O S3 Storage Lens inclui, em suas métricas gratuitas, os bytes retidos por uploads multipart incompletos e por versões não atuais.
cards:
  s3-295:
    q: Como uma equipe pode agrupar custos de armazenamento do Amazon S3 de diferentes buckets no Cost Explorer?
    a: Aplique tags aos buckets com uma chave compartilhada e valores distintos, ative a tag de alocação de custos e agrupe os custos por ela.
  s3-145:
    q: Uma empresa com 40 contas no AWS Organizations precisa encontrar todos os buckets do S3 entre Regiões que não têm o versionamento ativado, a partir de um único painel. Qual recurso se encaixa?
    a: "**S3 Storage Lens** com um painel no nível da organização."
  s3-146:
    q: Qual camada do S3 Storage Lens oferece agregação no nível de prefixo e recomendações contextuais?
    a: A camada de métricas avançadas (paga).
  s3-147:
    q: Uma empresa quer visibilidade em toda a organização sobre o uso do Amazon S3 e recomendações para reduzir custos de armazenamento. Qual recurso se encaixa?
    a: O S3 Storage Lens fornece análises de uso e atividade de armazenamento com recomendações de custo.
  s3-398:
    q: Qual recurso do Amazon S3 mostra, em todos os buckets e sem custo adicional, quantos bytes estão em uploads multipart inacabados e versões antigas?
    a: As métricas gratuitas do S3 Storage Lens. Ele apenas reporta; uma regra do S3 Lifecycle em cada bucket faz a limpeza.
---
O S3 Storage Lens responde a "o que armazenamos, onde e se estamos seguindo as práticas recomendadas" entre contas e Regiões, sem scripts sobre o S3 Inventory.

### Como funciona

1. Um painel padrão cobre a conta e é atualizado diariamente.
2. Configurações de painel personalizadas limitam as métricas a Regiões, buckets ou contas do Organizations.
3. As métricas cobrem uso, otimização de custos, proteção de dados, gerenciamento de acesso e desempenho; as métricas avançadas adicionam detalhes por prefixo e recomendações.

### Dicas para a prova

- Se a questão mencionar comparar custos de armazenamento por bucket do S3, pense em tags de alocação de custos ativadas, pois tags de bucket podem identificar custos de armazenamento.
- Se a questão mencionar visão em toda a organização do uso do S3 ou lacunas de práticas recomendadas (versionamento, criptografia, ciclo de vida), pense em S3 Storage Lens.
- Se a questão mencionar uma lista por objeto de chaves e metadados, pense em S3 Inventory.
- Se a questão mencionar encontrar espaço desperdiçado com uploads multipart incompletos ou versões antigas em muitos buckets, pense em S3 Storage Lens, pois ambos são métricas gratuitas no seu painel.

### Para lembrar

- Painel padrão, atualizações diárias.
- Métricas gratuitas e avançadas; as avançadas adicionam prefixos e recomendações.

> **Pegadinha:** O S3 Storage Lens reporta agregações e tendências. Ele não altera configurações de buckets nem move objetos entre classes de armazenamento; você ainda precisa ativar o versionamento ou as regras de ciclo de vida manualmente.
