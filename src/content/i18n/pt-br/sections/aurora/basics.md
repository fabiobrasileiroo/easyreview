---
source: d897e7649b73
title: Conceitos básicos do Aurora
facts:
  relational: O Amazon Aurora é um mecanismo de banco de dados relacional totalmente gerenciado, compatível com MySQL e PostgreSQL.
  engine-compat: O Amazon Aurora é um mecanismo de banco de dados relacional totalmente gerenciado, compatível com MySQL e PostgreSQL.
  managed-patching: O Amazon RDS gerencia a aplicação de patches do sistema operacional e do mecanismo do Aurora. As atualizações podem ser aplicadas imediatamente ou agendadas para a manutenção; atualizações de SO no nível da instância usam a janela da instância, e atualizações opcionais de SO não são aplicadas automaticamente.
  self-healing: O armazenamento do Aurora verifica continuamente blocos de dados e discos em busca de erros e substitui componentes danificados automaticamente.
  aurora-performance-scope: A AWS descreve a taxa de transferência (throughput) do Aurora em comparação com PostgreSQL e MySQL na página do produto Aurora.
  mysql-transactions: "O Aurora MySQL oferece suporte a transações: várias alterações são salvas juntas com um commit ou todas desfeitas com um rollback."
cards:
  aurora-046:
    q: Que tipo de banco de dados é o Amazon Aurora?
    a: O Amazon Aurora é um mecanismo de banco de dados relacional totalmente gerenciado, compatível com MySQL e PostgreSQL.
  aurora-031:
    q: Uma empresa executa aplicações MySQL e PostgreSQL e deseja um banco de dados relacional gerenciado cuja aplicação de patches seja feita pela AWS. Qual banco de dados da AWS se encaixa?
    a: |-
      Amazon Aurora.
      Ele é compatível com MySQL e PostgreSQL, e o RDS gerencia a aplicação de patches do SO e do mecanismo. Os clientes escolhem quando aplicar atualizações opcionais de SO.
  aurora-052:
    q: O cliente precisa substituir manualmente discos com falha no armazenamento do Amazon Aurora?
    a: Não. O armazenamento do Aurora verifica continuamente em busca de erros e substitui automaticamente os componentes danificados.
  aurora-090:
    q: Uma aplicação precisa salvar um pedido e seu pagamento juntos, ou não salvar nenhum dos dois. Qual recurso de banco de dados o Aurora MySQL oferece para isso?
    a: Transações. Um commit salva todas as alterações e um rollback desfaz todas elas.
---
O Amazon Aurora é o banco de dados relacional da AWS compatível com MySQL e PostgreSQL, gerenciado por meio do Amazon RDS.

### Como funciona

1. Crie um cluster Aurora com a edição MySQL ou PostgreSQL.
2. As aplicações se conectam da mesma forma que fariam ao MySQL ou PostgreSQL.
3. O RDS gerencia a aplicação de patches. Agende atualizações para a manutenção ou aplique-as imediatamente; atualizações opcionais de SO exigem ação do cliente. Atualizações de SO no nível da instância usam a janela de manutenção da instância.

### Dicas para a prova

- Se a questão tentar aplicar uma comparação de desempenho do Aurora a todos os mecanismos do RDS, pense em comparação específica do mecanismo, pois a declaração publicada descreve o Aurora.
- Se a questão mencionar que o armazenamento do Aurora detecta um bloco danificado, pense em armazenamento com autocorreção (self-healing), pois o Aurora verifica e substitui componentes danificados automaticamente.
- Se a questão mencionar um banco de dados gerenciado compatível com MySQL ou PostgreSQL criado pela AWS, pense no Aurora.

### Para lembrar

- Compatível com MySQL e PostgreSQL.
- Transações: commit salva tudo, rollback desfaz tudo.

> **Pegadinha:** O Aurora é relacional; o DynamoDB é a escolha NoSQL.
