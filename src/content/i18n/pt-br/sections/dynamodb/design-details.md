---
source: c8164aa42664
title: Configurações de tabela e escolhas de custo
facts:
  deletion-protection: A proteção contra exclusão do DynamoDB, desativada por padrão, impede que uma tabela seja excluída até que um administrador autorizado a desative.
  classes: Standard é a classe de tabela padrão; Standard-IA é voltada para tabelas acessadas com pouca frequência nas quais o armazenamento domina os custos.
  three-az: O DynamoDB replica automaticamente os dados da tabela em três Zonas de Disponibilidade de uma Região.
  reserved-capacity: A capacidade reservada do DynamoDB oferece desconto na capacidade de leitura e gravação provisionada por um prazo de um ano (três anos em algumas Regiões); não está disponível no modo sob demanda.
  schemaless: "Além da chave primária, uma tabela do DynamoDB não tem esquema fixo: os itens podem ter atributos e tipos de dados diferentes, incluindo atributos aninhados para dados em formato de documento."
  billing-components: O DynamoDB cobra pelo armazenamento da tabela e pelos recursos extras habilitados, além da taxa de transferência de leitura e gravação.
  capacity-cost-choice: O modo sob demanda do DynamoDB cobra pelas solicitações consumidas; a capacidade provisionada cobra por hora pela capacidade alocada, mesmo quando parte dela não é utilizada.
  query-projection-cost: Retornar menos atributos de uma operação Query do DynamoDB não reduz a cobrança de capacidade de leitura, pois ela depende dos itens lidos e não do tamanho da resposta.
  lsi-read-capacity: Uma Query do DynamoDB em um índice secundário local consome a capacidade de leitura da tabela base; um índice secundário global usa sua própria capacidade de leitura.
  single-digit-latency: O DynamoDB é um banco de dados NoSQL totalmente gerenciado e serverless com desempenho de milissegundos de um dígito em qualquer escala.
  table-size: Uma tabela do DynamoDB não tem limite prático para a contagem total de itens ou bytes armazenados.
  simpledb-size: Um domínio do Amazon SimpleDB tem tamanho máximo de 10 GB.
  item-policy: Uma política do IAM pode permitir ações de item do DynamoDB no ARN de uma tabela especificada.
  size: O tamanho máximo de um item é de 400 KB, incluindo nomes e valores de atributos.
  class-tradeoff: Em comparação com o DynamoDB Standard, o Standard-IA reduz o custo de armazenamento e aumenta o custo da taxa de transferência de leitura e gravação.
  queue-buffer: Armazenar solicitações em buffer em uma fila como o Amazon SQS suaviza picos de demanda, permitindo provisionar os recursos por trás dela para uma taxa menor; a carga de trabalho deve tolerar atraso e solicitações duplicadas.
  relational-fit: A AWS lista consultas ad hoc e data warehousing como cargas de trabalho para bancos de dados relacionais, e aplicações em escala web como cargas de trabalho para o DynamoDB.
cards:
  dynamodb-045:
    q: Uma tabela do DynamoDB que armazena pedidos nunca deve ser removida por engano durante a administração rotineira. Qual configuração de tabela se aplica?
    a: Habilite a **proteção contra exclusão** na tabela (ela vem desativada por padrão).
  dynamodb-035:
    q: Uma tabela de histórico do DynamoDB raramente é lida e o armazenamento domina os custos. Qual classe se aplica?
    a: Standard-IA. Standard é o padrão, enquanto Standard-IA é voltada para acesso pouco frequente com alto volume de armazenamento.
  dynamodb-042:
    q: Uma tabela do DynamoDB precisa de configuração extra para manter seus dados em mais de uma Zona de Disponibilidade?
    a: Não. O DynamoDB replica automaticamente os dados da tabela em três Zonas de Disponibilidade da Região.
  dynamodb-043:
    q: Uma empresa executa tráfego constante no DynamoDB no modo de capacidade provisionada e quer um preço menor com compromisso de um ano. O que ela deve comprar?
    a: Capacidade reservada do DynamoDB. Ela oferece desconto na capacidade de leitura e gravação provisionada; não se aplica ao modo sob demanda.
  dynamodb-044:
    q: Uma tabela do Amazon DynamoDB pode armazenar registros de produtos com campos diferentes e dados de documento aninhados?
    a: Sim. Apenas a chave primária é fixa; cada item pode ter atributos diferentes, incluindo dados de documento aninhados.
  dynamodb-057:
    q: Uma equipe estima os custos do Amazon DynamoDB usando apenas o tráfego de leitura e gravação. O que mais deve entrar no orçamento?
    a: Armazenamento da tabela e quaisquer recursos extras habilitados. As cobranças por solicitação ou capacidade cobrem apenas parte da fatura.
  dynamodb-058:
    q: Uma carga de trabalho do Amazon DynamoDB tem tráfego previsível e a equipe consegue estimar a taxa de transferência. Qual opção de definição de preço de capacidade deve ser avaliada?
    a: Capacidade provisionada. Compare o custo de alocação por hora com as cobranças por solicitação sob demanda; a capacidade provisionada não utilizada continua gerando custo.
  dynamodb-059:
    q: Uma Query do Amazon DynamoDB retorna apenas dois atributos de cada item grande. A resposta menor reduz a cobrança de capacidade de leitura?
    a: Não. A Query cobra pelos itens lidos, portanto solicitar menos atributos não economiza capacidade de leitura.
  dynamodb-060:
    q: Uma tabela provisionada do Amazon DynamoDB usa um índice secundário local para um segundo padrão de consulta. Onde a equipe deve orçar a capacidade de leitura das consultas ao índice?
    a: Na capacidade da tabela base. Consultas a índices secundários locais compartilham essa capacidade; consultas a índices secundários globais usam a capacidade do próprio índice.
  dynamodb-070:
    q: Uma aplicação precisa de um banco de dados NoSQL serverless com latência consistente de milissegundos de um dígito conforme o tráfego cresce para milhões de solicitações. Qual serviço da AWS se aplica?
    a: Amazon DynamoDB.
  dynamodb-076:
    q: Como se comparam o tamanho de uma tabela do Amazon DynamoDB e o tamanho de um domínio do Amazon SimpleDB?
    a: Uma tabela do DynamoDB não tem limite prático de contagem de itens nem de total de bytes. Um domínio do SimpleDB é limitado a 10 GB.
  dynamodb-077:
    q: Como uma política do IAM pode restringir operações de item do Amazon DynamoDB a uma única tabela?
    a: Permita apenas as ações de item necessárias, como GetItem ou PutItem, no ARN dessa tabela.
  dynamodb-072:
    q: Qual é o tamanho máximo de um item do Amazon DynamoDB, incluindo os nomes e valores de seus atributos?
    a: 400 KB.
  dynamodb-178:
    q: Quais cargas de trabalho são mais adequadas a um banco de dados relacional do que ao Amazon DynamoDB?
    a: |-
      Consultas ad hoc e data warehousing.
      O DynamoDB é adequado para aplicações em escala web.
---
As tabelas do DynamoDB permitem itens com atributos diferentes e oferecem configurações para proteção contra exclusão e custos de armazenamento. O DynamoDB também replica automaticamente os dados da tabela entre Zonas de Disponibilidade.

### Como funciona

1. Defina a chave primária. Outros atributos e seus tipos de dados podem diferir entre itens, e atributos aninhados podem representar dados de documento na mesma tabela.
2. Escolha uma classe de tabela. Standard é o padrão; Standard-IA é voltada para dados acessados com pouca frequência nos quais o armazenamento domina os custos.
   Standard-IA reduz o custo de armazenamento, mas aumenta o custo da taxa de transferência, portanto uma tabela muito movimentada deve ficar em Standard.
3. Habilite a proteção contra exclusão para impedir a exclusão da tabela até que um administrador autorizado a desative.
4. O DynamoDB replica os dados em três Zonas de Disponibilidade na Região. Para capacidade provisionada, a capacidade reservada pode oferecer desconto na capacidade de leitura e gravação por um prazo de compromisso.
5. Compare as cobranças sob demanda pelas solicitações consumidas com as cobranças provisionadas pela capacidade alocada a cada hora. Inclua o armazenamento da tabela e os recursos extras habilitados no orçamento.
6. Orce as consultas de índice secundário local (LSI) na capacidade de leitura da tabela base. Índices secundários globais (GSIs) usam sua própria capacidade de leitura. Retornar menos atributos de uma `Query` não reduz seu custo de capacidade de leitura.

### Dicas para a prova

- Se a questão mencionar comparar o tamanho da tabela do DynamoDB e do domínio do SimpleDB, pense em nenhum limite prático de tamanho de tabela versus 10 GB por domínio, pois seus limites de armazenamento diferem.
- Se a questão mencionar permitir acesso a itens em uma tabela do DynamoDB, pense em uma política do IAM com ações específicas e o ARN da tabela, pois as permissões podem ser restritas a esse recurso.
- Se a questão mencionar itens com atributos diferentes, pense em DynamoDB, pois apenas a chave primária exige esquema fixo.
- Se a questão mencionar acesso pouco frequente e armazenamento dominando os custos, pense em Standard-IA, pois ela é voltada para esse uso.
- Se a questão mencionar evitar a exclusão acidental da tabela, pense em proteção contra exclusão, pois ela bloqueia a exclusão até que um administrador autorizado a desative.
- Se a questão mencionar picos curtos de gravação e que as gravações podem esperar, pense em uma fila do SQS na frente da tabela, pois os consumidores podem gravar a uma taxa constante menor.
- Se a questão mencionar tráfego provisionado constante e compromisso de um ano, pense em capacidade reservada, pois ela oferece desconto na capacidade de leitura e gravação provisionada.
- Se a questão mencionar que uma resposta pequena de Query continua custando o mesmo, pense no tamanho dos itens, pois selecionar menos atributos não reduz a capacidade de leitura.

### Para lembrar

- Standard é a classe de tabela padrão; a proteção contra exclusão vem desativada por padrão.
- Os dados são replicados automaticamente em três Zonas de Disponibilidade de uma Região.
- A capacidade reservada tem prazo de um ano, ou três anos em algumas Regiões, e não está disponível para capacidade sob demanda.
- O modo sob demanda cobra pelas solicitações consumidas; o provisionado cobra por hora pela capacidade alocada.
- Leituras de LSI compartilham a capacidade da tabela; leituras de GSI usam a capacidade do índice.
- Desempenho de milissegundos de um dígito em qualquer escala.

> **Pegadinha:** Uma tabela não precisa de configuração extra para replicação entre Zonas de Disponibilidade. A proteção contra exclusão, porém, precisa ser habilitada.
