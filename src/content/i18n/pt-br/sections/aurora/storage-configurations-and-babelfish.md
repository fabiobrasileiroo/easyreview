---
source: e506cd4b6229
title: Configurações de armazenamento e Babelfish
facts:
  io-optimized: O Aurora I/O-Optimized cobra apenas pelo uso da instância e pelo armazenamento, sem cobrança por I/O de leitura e gravação, sendo a melhor escolha quando o I/O representa 25% ou mais do gasto total com o Aurora.
  standard: O Aurora Standard adiciona uma cobrança por milhão de solicitações de I/O e é a melhor escolha quando o I/O representa menos de 25% do gasto total com o Aurora.
  switch: A mudança de Aurora Standard para I/O-Optimized é permitida uma vez a cada 30 dias. O retorno para Standard pode ocorrer a qualquer momento. Nenhuma das duas alterações causa tempo de inatividade em instâncias não NVMe.
  babelfish: O Babelfish for Aurora PostgreSQL aceita conexões de clientes SQL Server pelo protocolo TDS, permitindo que aplicações SQL Server funcionem com o Aurora PostgreSQL com poucas alterações de código e sem troca de drivers.
  babelfish-schema: Uma migração para o Babelfish cria os esquemas e as tabelas de destino a partir da linguagem de definição de dados exportada do SQL Server antes de carregar os dados.
cards:
  aurora-032:
    q: As cobranças de I/O de um cluster Aurora representam 40% da fatura e variam mês a mês. Qual alteração reduz e estabiliza o custo?
    a: "Alterar o cluster para **Aurora I/O-Optimized**: sem cobranças por I/O, ideal quando o I/O representa 25% ou mais do gasto."
  aurora-033:
    q: Qual recurso do Aurora PostgreSQL oferece suporte a conexões de clientes SQL Server com poucas alterações no código da aplicação?
    a: O Babelfish for Aurora PostgreSQL aceita conexões de clientes SQL Server sem necessidade de trocar os drivers de banco de dados.
  aurora-034:
    q: Uma empresa deseja migrar uma aplicação SQL Server para o Aurora PostgreSQL com alterações mínimas de código e sem trocar os drivers de banco de dados. Qual recurso atende a essa necessidade?
    a: "**Babelfish for Aurora PostgreSQL**, que compreende o protocolo TDS do SQL Server e T-SQL."
  aurora-035:
    q: Um cluster Aurora tem I/O leve e estável, abaixo de 10% do seu gasto. Ele deve usar o I/O-Optimized?
    a: Não. O Aurora Standard é mais barato quando o I/O fica abaixo de 25% do gasto total com o Aurora.
  aurora-058:
    q: O que deve ser criado antes de carregar dados do SQL Server em um destino Babelfish?
    a: Criar os esquemas e as tabelas de destino compatíveis usando a linguagem de definição de dados exportada.
---
Duas escolhas do Aurora que se resumem a custo e esforço de migração: a configuração de armazenamento define como o I/O é cobrado, e o Babelfish permite que aplicações SQL Server se comuniquem com o Aurora PostgreSQL.

### Como funciona

1. Escolha Aurora Standard (pagamento por I/O) ou Aurora I/O-Optimized (sem cobranças por I/O) por cluster.
2. Compare o custo de I/O com o custo total do Aurora: 25% é a regra prática de ponto de equilíbrio da AWS.
3. Para aplicações SQL Server, habilite o Babelfish em um cluster Aurora PostgreSQL; ele abre um endpoint TDS ao lado do endpoint PostgreSQL.

### Dicas para a prova

- Se a questão mencionar migrar dados do SQL Server para o Babelfish, pense em criar o esquema de destino primeiro, pois os dados precisam de tabelas compatíveis.
- Se a questão mencionar Aurora com uso intenso de I/O e faturas de I/O imprevisíveis, pense em Aurora I/O-Optimized.
- Se a questão mencionar migrar aplicações SQL Server para o PostgreSQL com alterações mínimas de código, pense em Babelfish (além do AWS DMS para os dados).

### Para lembrar

- I/O-Optimized quando o gasto com I/O for de 25% ou mais; Standard abaixo disso.
- Mudança de Standard para I/O-Optimized uma vez a cada 30 dias.
- Babelfish: clientes SQL Server via TDS para Aurora PostgreSQL.

> **Pegadinha:** O I/O-Optimized não é uma camada de desempenho que você sempre quer usar. Com I/O baixo, o Standard custa menos.
