---
source: c1fd0327421d
title: Limites de conta e serviços compartilhados
facts:
  isolation: As contas da AWS fornecem limites de segurança, acesso e faturamento; o acesso entre contas não é permitido por padrão.
  separate-environments: Use contas separadas para cargas de trabalho de produção e não produção para aplicar controles distintos e isolar recursos e dados.
  ou-design: Agrupe as contas em unidades organizacionais por requisitos operacionais e de segurança, em vez de copiar a hierarquia de subordinação.
  management: Evite cargas de trabalho de aplicação na conta de gerenciamento e restrinja o acesso, pois as SCPs não restringem essa conta.
  account-roles: A AWS SRA separa ferramentas de segurança, arquivos de log, infraestrutura de rede e cargas de trabalho de aplicação em contas dedicadas.
  shared-services: Uma conta de serviços compartilhados hospeda serviços usados por várias aplicações e equipes.
  quotas: Múltiplas contas distribuem as cotas de serviço com escopo de conta e os limites de taxa de solicitação de API.
  ram-share: O AWS RAM compartilha recursos compatíveis com contas, unidades organizacionais ou com a organização.
  ram-invitations: Com o compartilhamento na organização do RAM habilitado, os compartilhamentos normais dentro da organização não exigem convites; compartilhamentos de conta mantidos na saída (retain-on-leave) são uma exceção.
  ram-enable: Habilite o compartilhamento na organização pelo RAM para que o perfil vinculado ao serviço necessário seja criado.
  ram-permissions: Em um compartilhamento entre contas do RAM, sua permissão gerenciada define as permissões máximas disponíveis; a conta consumidora também deve conceder acesso a seus usuários ou perfis por meio de políticas de identidade.
  subnet-sharing: Um proprietário de VPC pode compartilhar sub-redes com contas na mesma organização; os participantes gerenciam seus próprios recursos, mas não podem gerenciar recursos de outros participantes.
  cross-account-role: O acesso a perfis entre contas exige confiança e permissões no perfil de destino, além de permissão para a identidade de origem assumir o perfil.
  ram-org-requirements: Habilitar o compartilhamento na organização do RAM exige todos os recursos do Organizations, uma entidade principal da conta de gerenciamento, ram:EnableSharingWithAwsOrganization, iam:CreateServiceLinkedRole, organizations:EnableAWSServiceAccess e organizations:DescribeOrganization.
  ram-owner-quota: Compartilhar um recurso não altera as permissões nem as cotas aplicadas a ele na conta proprietária.
  quota-request-template: Com o acesso confiável do Service Quotas no AWS Organizations, um modelo de solicitação de cota solicita automaticamente aumentos de cota quando novas contas são criadas na organização.
cards:
  multi-account-strategy-009:
    q: Por que usar contas da AWS separadas para produção e desenvolvimento em vez de apenas VPCs separadas?
    a: As contas fornecem limites de segurança, acesso e faturamento e permitem controles diferentes para produção e não produção.
  multi-account-strategy-010:
    q: Uma empresa deseja que as unidades organizacionais da AWS espelhem cada gerente e linha de subordinação. Qual princípio de agrupamento ela deve usar?
    a: Agrupar contas por requisitos operacionais e de segurança compartilhados para que os controles correspondam às contas que governam.
  multi-account-strategy-011:
    q: Quais contas dedicadas da AWS separam as operações de segurança do armazenamento de logs de auditoria?
    a: Uma conta de ferramentas de segurança opera serviços de segurança; uma conta de arquivo de logs ingere e arquiva logs.
  multi-account-strategy-012:
    q: Uma equipe de plataforma deseja compartilhar recursos de rede compatíveis com toda uma OU sem precisar gerenciar convites. O que ela deve configurar?
    a: Habilitar o compartilhamento do AWS RAM com o Organizations pelo RAM e criar um compartilhamento de recursos da organização para a OU.
  multi-account-strategy-013:
    q: Uma aplicação deve ser implantada na conta de gerenciamento do AWS Organizations para que uma SCP possa protegê-la?
    a: Não. As SCPs não restringem a conta de gerenciamento. Mantenha cargas de trabalho de aplicação em contas-membro e restrinja o acesso à conta de gerenciamento.
  multi-account-strategy-031:
    q: Uma conta de carga de trabalho não consegue usar uma sub-rede compartilhada pelo AWS RAM, mesmo que o compartilhamento permita a operação. Quais permissões o administrador deve verificar?
    a: Conceder acesso à identidade da carga de trabalho com uma política de identidade do IAM. A permissão gerenciada do RAM é um teto, não um substituto para as permissões de identidade da conta consumidora.
  multi-account-strategy-024:
    q: Uma conta de rede compartilha uma sub-rede da Amazon VPC com contas de carga de trabalho em sua organização. Uma conta de carga de trabalho pode gerenciar instâncias EC2 de outro participante?
    a: Não. Os participantes gerenciam seus próprios recursos, não os recursos pertencentes a outros participantes.
  multi-account-strategy-025:
    q: Um desenvolvedor em uma conta da AWS precisa assumir um perfil para acessar um bucket do Amazon S3 em outra conta. O que ambas as contas devem configurar?
    a: O perfil de destino precisa de política de confiança e permissões do bucket; a identidade de origem precisa de permissão para assumir esse perfil.
  multi-account-strategy-026:
    q: Um administrador habilitou o acesso confiável no AWS Organizations, mas não consegue compartilhar um recurso com uma OU pelo AWS RAM. Qual configuração é necessária?
    a: Habilitar o compartilhamento pelo RAM na conta de gerenciamento com todos os recursos do Organizations habilitados e as permissões necessárias de RAM, IAM e Organizations.
  multi-account-strategy-028:
    q: Em uma arquitetura multiconta da AWS, onde devem ficar a infraestrutura de rede compartilhada e os serviços usados por várias equipes de aplicação?
    a: |-
      Em contas dedicadas de infraestrutura de rede e de serviços compartilhados, separadas das contas de carga de trabalho de aplicação.
      Isso mantém os limites de segurança, acesso e raio de impacto isolados.
  multi-account-strategy-032:
    q: Por que a AWS Security Reference Architecture coloca ferramentas de segurança e arquivos de log em contas dedicadas separadas das cargas de trabalho de aplicação?
    a: |-
      As contas da AWS fornecem limites de segurança e acesso sem acesso entre contas por padrão.
      Separar ferramentas de segurança e arquivos de log limita o raio de impacto e protege os dados de auditoria caso uma conta de carga de trabalho seja comprometida.
diagrams:
  account-shared-resource:
    title: Compartilhar um recurso compatível entre contas
    nodes:
      owner:
        label: Proprietário do recurso
        info: A conta proprietária cria um compartilhamento de recursos do RAM.
      share:
        label: Compartilhamento do RAM
        info: O compartilhamento especifica um recurso compatível e uma conta, OU ou organização.
      consumer:
        label: Conta consumidora
        info: A consumidora acessa o recurso compartilhado conforme as permissões do compartilhamento.
    steps:
      - O proprietário do recurso cria o compartilhamento no RAM.
      - Um consumidor autorizado obtém acesso ao recurso compartilhado.
---
Uma conta da AWS é um limite de isolamento para recursos, acesso e faturamento. Contas separadas permitem que as equipes apliquem controles diferentes e limitem até onde uma falha operacional ou de segurança pode se propagar.

### Como funciona

1. Separe cargas de trabalho de produção e não produção em contas. As cotas com escopo de conta e os limites de solicitação de API também são distribuídos entre essas contas.
2. Agrupe as contas em unidades organizacionais (OUs), grupos que compartilham requisitos de governança. Baseie a estrutura nas necessidades operacionais e de segurança.
3. Separe responsabilidades compartilhadas.

   | Conta | Responsabilidade |
   |---|---|
   | Gerenciamento | Administração da organização; mantenha cargas de trabalho de aplicação em outro lugar |
   | Ferramentas de segurança | Operar serviços de segurança entre contas |
   | Arquivo de logs | Ingerir e arquivar logs separadamente das cargas de trabalho |
   | Rede | Operar infraestrutura de rede compartilhada |
   | Serviços compartilhados | Hospedar serviços usados por várias equipes |
   | Aplicação | Executar cargas de trabalho de aplicação |

4. Use compartilhamentos de recursos do AWS RAM para recursos compatíveis de que várias contas precisam. Habilite o compartilhamento na organização pelo RAM para criar o perfil vinculado ao serviço necessário, um perfil reservado para esse serviço.
5. Para compartilhamentos entre contas, a permissão gerenciada do RAM define as ações máximas. A conta consumidora também deve conceder acesso às suas identidades. Para acesso baseado em perfil, configure a confiança e as permissões do perfil de destino e permita que a identidade de origem o assuma.
6. Uma conta de rede pode compartilhar sub-redes de VPC com contas na mesma organização. Cada participante gerencia seus próprios recursos, não os recursos de outro participante.
7. Habilite o compartilhamento na organização a partir da conta de gerenciamento pelo RAM com todos os recursos do Organizations e as permissões necessárias de RAM, IAM e Organizations. O compartilhamento não aumenta a cota do proprietário do recurso.

### Dicas para a prova

- Se a questão mencionar que alterações de desenvolvimento não devem afetar o acesso ou as cotas de produção, pense em contas separadas, pois as contas criam limites de acesso e distribuem limites com escopo de conta.
- Se a questão mencionar que muitas contas precisam do mesmo recurso de infraestrutura compatível, pense no RAM, pois o compartilhamento concede acesso sem criar um recurso separado em cada conta.
- Se a questão mencionar proteger dados de carga de trabalho contra administradores da carga de trabalho, pense em uma conta separada de arquivo de logs ou de dados com acesso restrito, pois o acesso entre contas é separado por padrão.
- Se existir um compartilhamento do RAM, mas um perfil de carga de trabalho for negado, verifique sua política de identidade bem como a permissão gerenciada do compartilhamento.
- Se um desenvolvedor precisar acessar um bucket em outra conta, pense em um perfil do IAM com confiança e permissões no destino e uma permissão `sts:AssumeRole` na conta de origem.
- Se a questão mencionar que novas contas em uma organização precisam de cotas maiores automaticamente, pense em um modelo de solicitação de cota do Service Quotas, pois ele solicita aumentos na criação da conta.

### Para lembrar

- Agrupe OUs por requisitos de controle.
- As SCPs não restringem a conta de gerenciamento.
- Compartilhamentos comuns do RAM dentro de uma organização habilitada não exigem convites.
- Compartilhar um recurso não aumenta a cota do proprietário.

> **Pegadinha:** Uma OU agrupa contas para governança. Ela não substitui o limite da conta nem concede acesso automaticamente entre contas.
