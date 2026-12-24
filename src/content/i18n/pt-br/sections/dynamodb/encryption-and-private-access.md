---
source: 5e811b565acd
title: Criptografia e acesso privado
facts:
  managed-key: Uma chave do DynamoDB gerenciada pela AWS e sua política podem ser visualizadas, mas a política não pode ser alterada; suas chamadas KMS podem ser auditadas no CloudTrail.
  transaction-copy: Uma tabela do DynamoDB que usa uma chave gerenciada pelo cliente oferece suporte a transações, mas o serviço armazena temporariamente uma cópia da solicitação de transação criptografada com uma chave de propriedade da AWS para durabilidade.
  endpoint-types: Endpoints de gateway do DynamoDB roteiam o tráfego para endereços IP públicos do DynamoDB por meio de tabelas de rotas da VPC; endpoints de interface usam endereços IP privados e permitem acesso on-premises. Ambos mantêm o tráfego na rede da AWS.
  endpoint-cost: Endpoints de gateway do DynamoDB não têm cobrança por endpoint; endpoints de interface são cobrados.
  encrypted-resources: A criptografia em repouso do DynamoDB cobre dados da tabela, índices secundários locais e globais, streams, tabelas globais e backups em armazenamento durável.
  customer-key: Com uma chave gerenciada pelo cliente para o DynamoDB, o cliente gerencia a política da chave e pode auditar chamadas KMS no CloudTrail.
  endpoint-url: Clientes de endpoint de interface do DynamoDB devem usar a URL específica do endpoint; a AWS alerta contra zonas hospedadas privadas que substituam os nomes DNS de endpoint do DynamoDB.
  index-key: Índices secundários locais e globais do DynamoDB usam a chave de criptografia da tabela base.
  dax-key-restriction: Chaves KMS gerenciadas pelo cliente não podem criptografar clusters DynamoDB Accelerator (DAX) em repouso.
  cross-account-policy: O acesso entre contas a uma tabela do DynamoDB exige permissão na política de recurso da tabela e na política de identidade do chamador.
cards:
  dynamodb-084:
    q: Uma equipe precisa visualizar uma chave gerenciada pela AWS de uma tabela do DynamoDB e auditar seu uso. A equipe também pode alterar a política dessa chave?
    a: Não. A equipe pode visualizar a chave e a política e auditar chamadas KMS no CloudTrail, mas não pode alterar essa política.
  dynamodb-085:
    q: Uma equipe precisa controlar a política da chave de criptografia de uma tabela do DynamoDB e auditar o uso da chave. Qual tipo de chave atende?
    a: Uma chave gerenciada pelo cliente. O cliente gerencia sua política e pode auditar chamadas KMS no CloudTrail.
  dynamodb-086:
    q: A criptografia em repouso do DynamoDB cobre apenas os dados da tabela base?
    a: Não. Ela também cobre índices secundários, streams, tabelas globais e backups em armazenamento durável.
  dynamodb-087:
    q: Quais dados do DynamoDB são protegidos pela criptografia em repouso e qual chave protege seus índices secundários?
    a: Dados da tabela, índices secundários, streams, tabelas globais e backups são cobertos em armazenamento durável. Os dois tipos de índice secundário usam a chave da tabela base.
  dynamodb-088:
    q: Uma aplicação on-premises precisa de acesso privado de rede ao DynamoDB. Qual tipo de endpoint da VPC atende?
    a: Um endpoint de interface. Ele fornece acesso usando endereços IP privados e oferece suporte a acesso on-premises; um endpoint de gateway não oferece.
  dynamodb-089:
    q: Uma carga de trabalho em uma VPC precisa de acesso privado ao DynamoDB sem cobrança por endpoint. Qual tipo de endpoint atende?
    a: Um endpoint de gateway. Ele usa tabelas de rotas, mantém o tráfego na rede da AWS e não tem cobrança por endpoint.
  dynamodb-090:
    q: Uma equipe compara endpoints da VPC do DynamoDB para acesso a partir de uma VPC. Como diferem suas cobranças por endpoint?
    a: Endpoints de gateway não têm cobrança por endpoint; endpoints de interface são cobrados.
  dynamodb-091:
    q: Um padrão de segurança exige chaves KMS gerenciadas pelo cliente para toda cópia armazenada de dados do DynamoDB. Um cluster DynamoDB Accelerator (DAX) atende a esse requisito de criptografia?
    a: Não. A criptografia de cluster DAX em repouso não oferece suporte a chaves KMS gerenciadas pelo cliente.
  dynamodb-102:
    q: Quais permissões permitem que um chamador em outra conta leia uma tabela do DynamoDB?
    a: Conceder a ação de leitura tanto na política de recurso da tabela quanto na política de identidade do chamador.
  dynamodb-124:
    q: Usar endereços IP públicos do DynamoDB por meio de um endpoint de gateway da VPC significa que o tráfego da aplicação sai da rede da AWS?
    a: Não. Um endpoint de gateway roteia o tráfego para IPs públicos do DynamoDB pela rede da AWS. Endpoints de interface usam endereços IP privados.
---
O Amazon DynamoDB protege os dados armazenados com criptografia e fornece endpoints da VPC para acesso privado à rede. A escolha da chave define quem gerencia o acesso a ela; a escolha do endpoint define o caminho de rede.

### Como funciona

1. O DynamoDB criptografa dados de tabela e recursos relacionados em repouso, incluindo índices secundários, streams, tabelas globais e backups. Os dois tipos de índice secundário usam a chave de criptografia da tabela base.
2. Escolha uma chave gerenciada pela AWS para visualizar a chave e auditar seu uso no AWS CloudTrail. Escolha uma chave gerenciada pelo cliente quando também precisar gerenciar a política da chave. O DynamoDB Accelerator (DAX), o cache em memória para o DynamoDB, não pode usar chaves gerenciadas pelo cliente para criptografia de cluster em repouso.
3. Uma tabela que usa uma chave gerenciada pelo cliente pode usar transações. O DynamoDB armazena temporariamente uma cópia da solicitação de transação com uma chave de propriedade da AWS para durabilidade.
4. Use um endpoint de gateway para acesso à VPC por meio de uma tabela de rotas ou um endpoint de interface para acesso usando endereços IP privados, inclusive a partir de um ambiente on-premises. Ambos mantêm o tráfego na rede da AWS.
5. Para um endpoint de interface do DynamoDB, configure o cliente com a URL específica do endpoint. Evite substituições de DNS privado para nomes de endpoint do DynamoDB.

### Dicas para a prova

- Se a questão mencionar que outra conta precisa acessar a tabela, pense em política de recurso e política de identidade, porque ambos os lados devem permitir a ação.

- Se a questão mencionar auditar o uso da chave enquanto a AWS gerencia a política da chave, pense em chave gerenciada pela AWS, porque a chave e a política ficam visíveis e suas chamadas KMS aparecem no CloudTrail.
- Se a questão mencionar controlar a política da chave, pense em chave gerenciada pelo cliente, porque o cliente gerencia suas políticas de acesso.
- Se a questão mencionar acessar o DynamoDB de forma privada a partir de um ambiente on-premises, pense em endpoint de interface, porque um endpoint de gateway não fornece acesso on-premises.
- Se a questão mencionar configurar um cliente de endpoint de interface do DynamoDB, pense na URL específica do endpoint, porque substituições de DNS privado podem rotear solicitações de forma inesperada.

### Para lembrar

- Um endpoint de gateway usa endereços IP públicos do DynamoDB mantendo o tráfego na rede da AWS; um endpoint de interface usa endereços IP privados.

- Índices secundários locais e globais usam a chave de criptografia da tabela base.
- Clusters DAX não oferecem suporte a chaves KMS gerenciadas pelo cliente para criptografia em repouso.
- Endpoints de gateway não têm cobrança por endpoint; endpoints de interface são cobrados.

> **Pegadinha:** Uma chave de tabela gerenciada pelo cliente não criptografa a cópia temporária da solicitação de transação. O DynamoDB usa uma chave de propriedade da AWS para essa cópia.
