---
source: 4defaecd9bf9
title: Carregamento, roteamento e disponibilidade
facts:
  warehouse-spectrum: O Redshift Spectrum consulta dados diretamente de arquivos no S3.
  warehouse-spectrum-setup: A configuração do Spectrum inclui um esquema externo e uma tabela externa antes de consultar dados no S3.
  warehouse-spectrum-role: Um cluster precisa de um perfil do IAM que autorize o acesso ao catálogo de dados externo e aos arquivos no S3 para o Spectrum.
  warehouse-routing: O roteamento de VPC aprimorado força o tráfego de COPY e UNLOAD entre um cluster e os repositórios de dados a passar pela sua VPC, permitindo controles de VPC e logs de fluxo.
  warehouse-routing-path: Com o roteamento de VPC aprimorado, COPY e UNLOAD podem falhar se a VPC não tiver um caminho de rede até o recurso de dados.
  warehouse-copy: O COPY lê e carrega dados em paralelo em tabelas do Redshift a partir de origens incluindo o S3, sujeito às permissões dos recursos.
  columnar-storage: O Amazon Redshift armazena os valores das tabelas por coluna, reduzindo leituras em disco para consultas analíticas que precisam apenas de algumas colunas.
  copy-dynamodb: O COPY pode carregar uma tabela do Redshift a partir de uma tabela do DynamoDB, lendo-a em paralelo e usando a taxa de transferência de leitura dessa tabela.
cards:
  redshift-002:
    q: Como o Amazon Redshift pode consultar arquivos externos no S3 diretamente?
    a: Use o Redshift Spectrum com um esquema externo, uma tabela externa e permissão para acessar o catálogo e o S3.
  redshift-003:
    q: Uma equipe precisa controlar o tráfego de rede de COPY e UNLOAD do Redshift pela sua VPC. O que ela deve habilitar?
    a: O roteamento de VPC aprimorado e, em seguida, configurar um caminho de rede até o recurso de dados.
  redshift-005:
    q: Um cluster do Redshift precisa carregar grandes conjuntos de dados do S3 em tabelas do warehouse. Qual comando carrega os dados em paralelo?
    a: COPY, com permissão para o Redshift acessar os dados no S3.
  redshift-011:
    q: O que pode acontecer com COPY e UNLOAD do Amazon Redshift quando o roteamento de VPC aprimorado não tem caminho de rede até o recurso de dados?
    a: COPY e UNLOAD podem falhar porque a VPC não tem um caminho de rede até o recurso de dados.
  redshift-013:
    q: Um relatório do Amazon Redshift analisa milhões de registros, mas lê apenas algumas colunas. Qual design de armazenamento reduz a E/S em disco?
    a: Armazenamento colunar. O Redshift lê as colunas necessárias sem carregar todos os campos de cada linha.
  redshift-139:
    q: Uma tabela do Redshift precisa de um carregamento único de toda uma tabela do DynamoDB, sem arquivos intermediários. Qual comando faz isso? -> Qual comando faz isso?
    a: "**COPY** a partir da tabela do DynamoDB. Ele lê a tabela em paralelo."
---
O carregamento e o roteamento do Redshift ampliam os conceitos básicos com controles de acesso a dados e de rede.

O Redshift armazena valores por coluna, então consultas que usam apenas algumas colunas precisam de menos leituras em disco.

### Como funciona

1. Use COPY para carregar dados de origens como o Amazon S3 em tabelas do Redshift em paralelo. O Redshift precisa de permissão para acessar a origem. O COPY também pode ler diretamente uma tabela do DynamoDB.
2. Para consultar arquivos no S3 diretamente, use o Redshift Spectrum. Conceda ao cluster um perfil do IAM para o catálogo de dados externo e os arquivos no S3 e, em seguida, crie um esquema externo e uma tabela externa antes de consultar.
3. Habilite o roteamento de VPC aprimorado para enviar o tráfego de COPY e UNLOAD entre o cluster e os repositórios de dados pela sua nuvem privada virtual (VPC). Configure um caminho de rede até o recurso de dados para que os comandos consigam alcançá-lo.

### Dicas para a prova

- Se a questão mencionar análises que leem muitos registros, mas precisam apenas de poucas colunas, pense em armazenamento colunar do Redshift, porque ele reduz os dados lidos do disco.
- Se a questão mencionar carregar dados do S3 em tabelas do warehouse em paralelo, pense em COPY, porque ele lê e carrega dados em paralelo.
- Se a questão mencionar consultar arquivos no S3 diretamente, pense em Spectrum, porque ele usa um esquema externo e uma tabela externa para consultar esses arquivos.
- Se a questão mencionar controlar o tráfego de COPY e UNLOAD pela VPC, pense em roteamento de VPC aprimorado, porque ele envia esse tráfego pela VPC.

### Para lembrar

- O COPY a partir do DynamoDB usa a taxa de transferência de leitura da tabela.
- O Spectrum precisa de um perfil do IAM com acesso ao catálogo externo e aos arquivos no S3.
- O roteamento de VPC aprimorado permite controles de VPC e logs de fluxo, mas COPY e UNLOAD podem falhar sem um caminho de rede até o recurso de dados.

> **Pegadinha:** O COPY carrega dados em tabelas do Redshift. O Spectrum consulta arquivos no S3 diretamente.
