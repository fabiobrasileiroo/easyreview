---
source: db4ce8044b16
title: Conceitos básicos de StackSets
facts:
  stackset-definition: Um CloudFormation StackSet cria, atualiza ou exclui stacks em várias contas da AWS e Regiões a partir de um único template.
  stack-instance: Cada instância de stack aponta para a stack que um StackSet gerencia em uma conta de destino e Região.
  self-managed-permissions: Permissões autogerenciadas exigem criar manualmente perfis de administração e execução do IAM com relações de confiança entre contas nas contas administradora e de destino.
  service-managed-permissions: Permissões gerenciadas por serviço integram-se ao AWS Organizations para gerenciar automaticamente os perfis do IAM necessários e direcionar a organização ou OUs e Regiões específicas.
  automatic-deployment: Com permissões gerenciadas por serviço, a implantação automática cria instâncias de stack para novas contas adicionadas às OUs de destino e pode reter ou excluir stacks quando contas saem.
  rollout-options: Operações de StackSet configuram o máximo de contas simultâneas, a tolerância a falhas por Região e a ordem de simultaneidade de Regiões, que usa Sequential por padrão e pode ser definida como Parallel.
  instance-status-troubleshooting: Após uma falha de StackSet, operadores inspecionam os status das instâncias de stack (CURRENT, OUTDATED, INOPERABLE) e usam list-stack-set-operation-results ou list-stack-instances para identificar os motivos de falha por conta.
  stackset-drift: A detecção de drift em um StackSet verifica se os recursos de suas instâncias de stack foram alterados fora do CloudFormation.
cards:
  cloudformation-170:
    q: Uma organização quer que CloudFormation StackSets implantem recursos de linha de base em contas-membro atuais e futuras em OUs específicas sem gerenciar manualmente perfis do IAM entre contas. Qual modelo de permissão ela deve escolher?
    a: Permissões gerenciadas por serviço com implantação automática habilitada. O AWS Organizations gerencia os perfis do IAM necessários e implanta instâncias de stack automaticamente quando novas contas ingressam nas OUs de destino.
  cloudformation-171:
    q: Uma equipe precisa implantar um CloudFormation StackSet em duas contas da AWS independentes que não fazem parte do AWS Organizations. Qual modelo de permissão é necessário?
    a: Permissões autogerenciadas. O administrador deve criar manualmente o perfil de administração do StackSet e os perfis de execução de destino com relações de confiança entre contas.
  cloudformation-172:
    q: Como os CloudFormation StackSets controlam o raio de impacto e a velocidade de implantação em várias Regiões e contas?
    a: Use **ordem de Regiões** (Sequential por padrão, ou Parallel), **máximo de contas simultâneas** por Região e **tolerância a falhas** para interromper a implantação se muitas instâncias falharem em uma Região.
  cloudformation-173:
    q: Uma empresa precisa implantar o mesmo template do CloudFormation em várias contas e Regiões. O que ela deve usar?
    a: Use um CloudFormation StackSet. Ele gerencia stacks em contas e Regiões a partir de um único template, e cada instância de stack referencia a stack em uma conta de destino e Região.
  cloudformation-174:
    q: Uma empresa provisiona recursos em muitas contas com CloudFormation StackSets e quer encontrar alterações manuais nesses recursos com o menor esforço. O que um engenheiro de CloudOps deve executar?
    a: Detecção de drift no StackSet. Ela relata as instâncias de stack cujos recursos diferem do template.
---
Os CloudFormation StackSets estendem templates de conta única para implantações em várias contas e Regiões. Um administrador gerencia um único template, enquanto o CloudFormation provisiona e acompanha instâncias de stack em cada conta de destino e Região.

### Como funciona

1. Escolha um modelo de permissão: **autogerenciado** ao implantar em contas independentes com perfis de administração e execução do IAM manuais, ou **gerenciado por serviço** ao implantar em OUs do AWS Organizations com gerenciamento automático de perfis.
2. Selecione os destinos: IDs de conta individuais para StackSets autogerenciados, ou a organização ou OUs específicas para StackSets gerenciados por serviço, além das Regiões de destino.
3. Configure as opções de implantação: defina o máximo de contas simultâneas, a tolerância a falhas por Região e a simultaneidade de Regiões (`Sequential` por padrão, ou `Parallel`), além da implantação automática para novas contas na OU.
4. Monitore e solucione problemas: após uma falha, inspecione os status das instâncias de stack (`CURRENT`, `OUTDATED` ou `INOPERABLE`) e verifique `list-stack-set-operation-results` para diagnosticar erros por conta.

| Opção | Autogerenciado | Gerenciado por serviço |
|---|---|---|
| Perfis do IAM | Perfis de administração e execução manuais | Gerenciados automaticamente via AWS Organizations |
| Destinos | IDs específicos de contas AWS | Organização ou OUs |
| Implantação automática em OU | Não disponível | Suportada para contas novas e removidas |


### Dicas para a prova

- Se a questão pedir para encontrar alterações manuais em recursos implantados por um StackSet, pense em detecção de drift de StackSet, pois ela compara cada instância de stack com seu template.
- Se a questão pedir para implantar o mesmo template do CloudFormation automaticamente sempre que uma nova conta entrar em uma OU, pense em StackSets gerenciados por serviço com implantação automática, pois o AWS Organizations cuida da criação de perfis e da inclusão de novas contas.
- Se a questão pedir para limitar quantas contas ou Regiões são atualizadas ao mesmo tempo ou interromper a implantação após N falhas, pense em máximo de contas simultâneas, ordem de Regiões e tolerância a falhas, pois essas opções do StackSet controlam o raio de impacto da implantação.
- Se a questão pedir para descobrir por que contas específicas falharam durante uma operação de StackSet, pense no status da instância de stack e em `list-stack-set-operation-results`, pois eles informam os motivos de status por conta e por Região.

### Para lembrar

- A simultaneidade de Regiões usa `Sequential` por padrão; exceder a tolerância a falhas em uma Região interrompe o avanço para as Regiões restantes.
- Os status de instância de stack são `CURRENT` (atualizada), `OUTDATED` (falhou ou ainda não foi atualizada) e `INOPERABLE` (falha na exclusão, excluída de atualizações futuras).

> **Pegadinha:** StackSets autogerenciados não suportam direcionar OUs nem implantação automática para novas contas do AWS Organizations; esses recursos exigem permissões gerenciadas por serviço.
