---
source: df7c4b5d7f10
title: Noções básicas do Firewall Manager
facts:
  central-rules: O AWS Firewall Manager gerencia proteções como AWS WAF, Shield Advanced, grupos de segurança, ACLs de rede e Network Firewall em várias contas e recursos a partir de um único local.
  waf-web-acls: As políticas de AWS WAF do Firewall Manager gerenciam web ACLs e inserem grupos de regras de política para os recursos no escopo.
  waf-replace-acl: Com remediação automática, uma política de WAF do Firewall Manager também pode remover a associação de web ACL existente de um recurso, mas nunca uma que outra política ativa do Firewall Manager gerencie.
cards:
  firewall-manager-010:
    q: Uma empresa precisa aplicar as mesmas regras do AWS WAF a todas as contas de sua organização automaticamente. Qual serviço se aplica?
    a: AWS Firewall Manager.
  firewall-manager-011:
    q: Como o AWS Firewall Manager pode aplicar grupos de regras do AWS WAF a recursos protegidos em uma organização?
    a: Use uma política de AWS WAF para gerenciar web ACLs e seus grupos de regras para os recursos no escopo.
  firewall-manager-014:
    q: O AWS Firewall Manager inspeciona e filtra o tráfego de rede de entrada diretamente?
    a: Não. O AWS Firewall Manager gerencia centralmente proteções como AWS WAF, Shield Advanced, grupos de segurança, ACLs de rede e Network Firewall entre contas.
---
O AWS Firewall Manager aplica proteções de firewall entre as contas de uma organização a partir de um único local.

### Como funciona

1. Defina uma política, por exemplo, um conjunto de regras do AWS WAF.
2. O Firewall Manager gerencia web ACLs e grupos de regras para os recursos no escopo.
3. Com remediação automática, ele pode remover associações de web ACL existentes, a menos que outra política ativa do Firewall Manager as gerencie.

### Dicas para a prova

- Se a questão mencionar aplicar grupos de regras do WAF em recursos protegidos, pense em uma política de WAF do Firewall Manager, porque ela gerencia as web ACLs deles.
- Se a questão mencionar que a remediação manteve uma associação de web ACL existente, pense em outra política ativa do Firewall Manager, porque a política nunca remove associações gerenciadas por outra política.
- Se a questão mencionar as mesmas regras de firewall em várias contas, pense no Firewall Manager.

### Para lembrar

- Cobre WAF, Shield Advanced, grupos de segurança, ACLs de rede e Network Firewall.

> **Pegadinha:** O Firewall Manager não filtra o tráfego diretamente; ele gerencia serviços como o AWS WAF que fazem isso.
