---
source: 088e71452ca7
title: Inventário e regras de licenças
facts:
  purpose: O AWS License Manager rastreia o uso de licenças de software em Regiões e contas da AWS e pode usar o Systems Manager para gerenciar licenças em servidores fora da AWS.
  byol: Bring Your Own License (BYOL) significa reaproveitar o inventário de licenças existente para recursos na nuvem.
  self-managed: Licenças autogerenciadas contêm regras baseadas em contratos corporativos que determinam como a AWS processa comandos que consomem licenças.
  counting: Licenças autogerenciadas realizam a contagem por vCPUs, núcleos (cores), soquetes ou instâncias.
  tenancy: A contagem por núcleos (cores) e soquetes exige Dedicated Hosts; a contagem por instâncias e vCPUs oferece suporte a locação compartilhada, Dedicated Host e Dedicated Instance.
  affinity: A afinidade de host se aplica à contagem por núcleos (cores) ou soquetes por 1 a 180 dias; após o período, as licenças ficam disponíveis para reutilização em até 24 horas.
  inventory-sync: Consultar o Systems Manager Inventory exige uma Resource Data Sync que armazene o inventário em um bucket do S3.
  limits: Quando um limite de licença é excedido, um limite flexível (soft limit) notifica o administrador, enquanto um limite rígido (hard limit) impede a implantação de um recurso.
  discovery: A descoberta automática usa o Systems Manager Inventory e informações do produto em uma licença autogerenciada para rastrear instâncias com o software correspondente.
  sharing: O AWS Resource Access Manager pode compartilhar licenças autogerenciadas com contas da AWS ou com uma organização.
  rds-limitations: A descoberta automática do RDS for Oracle ou RDS for Db2 usa contagem por vCPU e não oferece suporte a regras nem a limites rígidos de licença.
  sns-notifications: O AWS License Manager pode enviar notificações e alertas para um tópico do Amazon SNS.
cards:
  license-manager-001:
    q: Qual serviço da AWS rastreia licenças de software na AWS e em servidores on-premises?
    a: AWS License Manager, usando o Systems Manager para servidores fora da AWS.
  license-manager-002:
    q: Uma empresa deseja aplicar as regras do seu contrato de software às licenças usadas por recursos da AWS. Qual recurso do AWS License Manager ela deve usar?
    a: Uma licença autogerenciada. Suas regras refletem o contrato corporativo e regem comandos que consomem licenças.
  license-manager-003:
    q: Quais tipos de contagem de licença o AWS License Manager suporta para licenças autogerenciadas?
    a: vCPUs, núcleos (cores), soquetes e instâncias.
  license-manager-004:
    q: Uma empresa conta licenças do AWS License Manager por soquetes físicos. Qual locação do EC2 é necessária?
    a: Dedicated Hosts. A contagem por núcleos (cores) e soquetes exige esse tipo de locação.
  license-manager-008:
    q: Uma empresa precisa impedir uma nova implantação quando sua contagem de licenças no AWS License Manager for excedida. Qual limite ela deve escolher?
    a: Um limite rígido (hard limit). Um limite flexível (soft limit) notifica quando excedido, mas não impede a implantação.
  license-manager-011:
    q: Como o AWS License Manager pode entregar notificações de licença aos assinantes?
    a: Configure um tópico do Amazon SNS nas configurações do License Manager.
---
O AWS License Manager rastreia o uso de licenças de software entre contas e Regiões da AWS e pode gerenciar licenças em servidores fora da AWS. Bring Your Own License (BYOL) significa usar licenças existentes com recursos na nuvem.

### Como funciona

1. Revise o contrato de software e crie uma licença autogerenciada com regras que reflitam seus termos.
2. Selecione um tipo de contagem: CPUs virtuais (vCPUs), núcleos (cores), soquetes ou instâncias. As regras podem incluir restrições de locação e limites de licença. Um limite rígido (hard limit) impede a implantação quando excedido; um limite flexível (soft limit) apenas notifica.
3. Use o Systems Manager para gerenciar licenças em servidores fora da AWS.

| Tipo de contagem | Locação suportada |
| --- | --- |
| Núcleos ou soquetes | Dedicated Hosts |
| Instâncias ou vCPUs | Compartilhada, Dedicated Instances ou Dedicated Hosts |

### Dicas para a prova

- Se a questão mencionar enviar alertas do License Manager para assinantes, pense em um tópico do SNS, pois o License Manager pode publicar notificações nele.
- Se a questão mencionar reutilizar licenças de software existentes na AWS, pense em BYOL e licenças autogerenciadas, pois suas regras refletem o contrato.
- Se a questão mencionar rastrear licenças em servidores fora da AWS, pense no License Manager com Systems Manager, pois ele pode gerenciar as licenças desses servidores.
- Se a questão mencionar contar núcleos físicos ou soquetes, pense em Dedicated Hosts, pois esses tipos de contagem exigem essa locação.
- Se a questão mencionar impedir a implantação acima de um limite de licença, pense em um limite rígido (hard limit), pois um limite flexível (soft limit) apenas notifica.

### Para lembrar

- Os tipos de contagem são vCPUs, núcleos (cores), soquetes e instâncias.
- A contagem por núcleos (cores) e soquetes exige Dedicated Hosts.
- Um limite rígido (hard limit) impede a implantação quando o limite de licença é excedido; um limite flexível (soft limit) notifica o administrador.

> **Pegadinha:** Um limite flexível (soft limit) não impede a implantação quando o limite de licença é excedido. Escolha um limite rígido (hard limit) para isso.
