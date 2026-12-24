---
source: 4304d7dec23a
title: Produtos, portfólios e versões
facts:
  product: Um produto empacota recursos da AWS para implantação a partir de um template de infraestrutura.
  template: Um template do CloudFormation descreve os recursos, seus relacionamentos e os parâmetros que os usuários fornecem no lançamento.
  portfolio: Um portfólio agrupa produtos e gerencia quem pode usá-los e como.
  access: Administradores concedem acesso ao portfólio para usuários, grupos ou perfis do IAM; permissões do IAM regem as ações no catálogo.
  version: Produtos podem ter múltiplas versões de template, e uma nova versão fica disponível para usuários com acesso ao portfólio.
  instance: Para um produto do CloudFormation, um produto provisionado é a pilha (stack) implantada, uma coleção de recursos gerenciados em conjunto.
  constraint-scope: Restrições regem um produto dentro de um portfólio específico e entram em vigor imediatamente para versões ainda não lançadas.
  constraint-types: Os tipos de restrição incluem lançamento (launch), template, notificação, atualização de tags e StackSet.
  product-types: O guia de criação de produtos lista os tipos CloudFormation, Terraform Cloud e External; External oferece suporte ao Terraform Community Edition.
  terraform-engine: Produtos Terraform Community Edition e Terraform Cloud exigem um mecanismo de provisionamento configurado.
  external-transition: A atualização da documentação de outubro de 2023 introduziu a transição de Terraform Open Source para External.
  legacy-terraform: Terraform Open Source não é mais válido para novos produtos ou produtos provisionados; recursos existentes aceitam apenas atualização ou encerramento antes da migração.
cards:
  service-catalog-019:
    q: Auditores precisam saber quem pode lançar um produto do AWS Service Catalog e quais restrições de perfil e parâmetros se aplicam. Onde devem verificar?
    a: Nas associações de acesso ao portfólio e nas restrições do produto nesse portfólio. Permissões do IAM também regem as ações no catálogo.
  service-catalog-023:
    q: Uma equipe de plataforma precisa oferecer um mesmo template do AWS Service Catalog a equipes diferentes com regras de lançamento diferentes. O que deve configurar?
    a: Colocar o produto em portfólios separados e configurar o acesso e as restrições do produto em cada portfólio.
  service-catalog-024:
    q: No AWS Service Catalog, qual é a diferença entre uma versão de produto e um produto provisionado?
    a: Uma versão é uma revisão de template disponível. Um produto provisionado do CloudFormation é uma pilha (stack) em execução criada a partir de uma versão selecionada.
  service-catalog-025:
    q: Uma equipe de plataforma precisa de templates de infraestrutura aprovados que os usuários possam implantar com suas próprias entradas de lançamento. O que deve usar no AWS Service Catalog?
    a: Um produto baseado em um template do CloudFormation. O template descreve os recursos e aceita parâmetros no lançamento.
  service-catalog-037:
    q: Como uma organização pode controlar quem pode implantar produtos aprovados do AWS Service Catalog?
    a: Agrupando produtos em um portfólio e concedendo acesso a usuários, grupos ou perfis do IAM. Permissões do IAM também regem as ações no catálogo.
---
O AWS Service Catalog fornece aos usuários templates de infraestrutura aprovados que eles mesmos podem implantar. Um produto é a oferta, um portfólio é sua coleção com controle de acesso e um produto provisionado é uma instância implantada.

### Como funciona

1. Um administrador importa um template do CloudFormation descrevendo os recursos e seus relacionamentos, ou configura um mecanismo de provisionamento Terraform para um produto Terraform. Parâmetros são entradas que o usuário fornece no lançamento.
2. O administrador adiciona o produto a um portfólio, concede acesso a usuários, grupos ou perfis do IAM e configura restrições. Uma restrição é uma regra que rege a implantação por meio desse portfólio.
3. Um usuário autorizado escolhe uma versão do produto e a lança. Para um produto do CloudFormation, o Service Catalog cria uma pilha (stack), uma coleção de recursos gerenciados em conjunto.
4. O administrador pode publicar versões adicionais. Usuários com acesso ao portfólio podem selecioná-las.

### Dicas para a prova

- Se a questão mencionar que equipes diferentes precisam de regras diferentes para o mesmo template, pense em portfólios separados, pois as restrições pertencem a um produto dentro de um portfólio.
- Se a questão mencionar identificar os recursos implantados por trás de um lançamento de catálogo do CloudFormation, pense em produto provisionado, pois essa instância é uma pilha (stack).

### Para lembrar

| Conceito | Finalidade |
|---|---|
| Produto | Oferta de infraestrutura definida por um template |
| Versão | Revisão de template disponível para seleção |
| Portfólio | Produtos, associações de acesso e regras de implantação |
| Produto provisionado | Instância implantada de um produto |

- Os tipos de produto atuais são CloudFormation, Terraform Cloud e External. External oferece suporte ao Terraform Community Edition.
- A atualização da documentação de outubro de 2023 introduziu a transição de Terraform Open Source para External. O tipo legado não pode criar novos produtos nem produtos provisionados; recursos existentes aceitam apenas atualização ou encerramento antes da migração.
- Permissões do IAM regem as ações no catálogo, além do acesso ao portfólio.
- Restrições entram em vigor imediatamente para versões que ainda não foram lançadas.

> **Pegadinha:** Um produto e um produto provisionado têm ciclos de vida diferentes. Publicar uma versão a torna disponível para seleção; isso não descreve uma pilha recém-implantada.
