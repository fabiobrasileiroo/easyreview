---
source: 84ded711296c
title: Noções básicas do Organizations
facts:
  central-management: "O AWS Organizations gerencia centralmente várias contas da AWS: crie contas, agrupe-as, aplique políticas de governança e pague com uma única forma de pagamento."
  consolidated-bill: O Organizations fornece uma fatura consolidada por vendedor oficial para as contas-membro, e o uso entre as contas pode ser visualizado no Cost Explorer.
  organizations-accounts-management: A conta de gerenciamento administra a organização e paga as cobranças das contas-membro.
  organizations-scp-ceiling: Uma SCP limita as permissões disponíveis para entidades principais nas contas-membro e nunca concede acesso.
  organizations-scp-all-features: As SCPs exigem o modo de todos os recursos da organização e o tipo de política SCP habilitado.
  combined-volume: O uso combinado qualificado entre contas-membro pode receber descontos de preços por volume.
  billing-no-fee: O faturamento consolidado não tem custo adicional.
  s3-volume-pricing: O faturamento consolidado combina o uso qualificado do Amazon S3 entre contas para determinar as faixas de preços por volume.
cards:
  organizations-035:
    q: Uma empresa com 30 contas da AWS sob um mesmo vendedor oficial quer uma única fatura e políticas centralizadas. Qual serviço atende a isso?
    a: AWS Organizations, que oferece faturamento consolidado e políticas de governança entre contas.
  organizations-036:
    q: O AWS Organizations cobra alguma taxa adicional pelo faturamento consolidado?
    a: Não. O faturamento consolidado não tem custo adicional.
  organizations-037:
    q: O AWS Organizations mescla várias contas em uma única conta?
    a: Não. Cada conta permanece separada; o Organizations as agrupa, as governa e combina suas faturas.
  organizations-016:
    q: Uma empresa quer combinar cobranças de várias contas da AWS. Como o AWS Organizations lida com o faturamento?
    a: A conta de gerenciamento paga as cobranças das contas-membro por meio do faturamento consolidado.
  organizations-001:
    q: O que uma política de controle de serviços (SCP) do AWS Organizations concede?
    a: Nada. Uma SCP define o teto de permissões para entidades principais das contas-membro. Políticas do IAM ou políticas de recursos devem fornecer acesso dentro desse teto, e as SCPs exigem o modo de todos os recursos.
  organizations-038:
    q: Como o faturamento consolidado do AWS Organizations pode afetar os preços por volume das contas-membro?
    a: O uso qualificado pode ser combinado entre as contas para receber descontos de preços por volume.
---
O AWS Organizations gerencia um grupo de contas da AWS como uma organização, com faturamento compartilhado e políticas centralizadas.

### Como funciona

1. Uma conta de gerenciamento cria a organização e cria ou convida contas-membro.
2. As contas são agrupadas em unidades organizacionais.
3. Políticas são aplicadas a grupos de contas, e o uso é consolidado em uma fatura para cada vendedor oficial.

### Dicas para a prova

- Se a questão mencionar que o uso do S3 está espalhado entre contas-membro, pense em faturamento consolidado, pois o uso qualificado pode contar para faixas de preços por volume.
- Se a questão mencionar que várias contas precisam de preços por volume, pense em faturamento consolidado, pois o uso qualificado pode ser combinado.
- Se a questão mencionar várias contas com uma única fatura ou regras centralizadas, pense no AWS Organizations.

### Para lembrar

- O faturamento consolidado não tem custo adicional.
- Uma fatura consolidada por vendedor oficial.
- As contas permanecem separadas, agrupadas em unidades organizacionais.

> **Pegadinha:** O Organizations não mescla contas. Cada uma mantém seus próprios recursos e isolamento; apenas o faturamento e a governança são centralizados.
