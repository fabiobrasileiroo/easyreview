---
source: 7fc4e46cdcc4
title: Cargas de trabalho de data warehouse
facts:
  warehouse-purpose: O Amazon Redshift é um data warehouse gerenciado na nuvem que oferece suporte a ferramentas baseadas em SQL e aplicações de business intelligence.
  warehouse-serverless: O Redshift Serverless provisiona recursos automaticamente e escala a capacidade do warehouse.
  warehouse-provisioned: Os clusters provisionados do Redshift são uma alternativa para o gerenciamento manual de recursos.
  warehouse-unload: O UNLOAD grava os resultados de consultas em arquivos no S3.
  warehouse-spectrum-region: Um cluster do Redshift Spectrum e seus arquivos de dados no S3 devem estar na mesma Região da AWS.
  warehouse-external-definitions: Um esquema externo do Redshift faz referência a um banco de dados externo em um catálogo de dados; uma tabela externa contém metadados que apontam para dados fora do cluster.
  warehouse-catalog: O AWS Glue Data Catalog armazena metadados técnicos, incluindo descrições de tabelas, para uso pelo Redshift Spectrum.
  warehouse-routing-support: O roteamento de VPC aprimorado do Redshift envia o tráfego de COPY e UNLOAD entre repositórios de dados e um cluster pela sua VPC. Clusters do Redshift e grupos de trabalho Serverless oferecem suporte ao recurso.
  warehouse-spectrum-routing: O Redshift Spectrum não pode usar o roteamento de VPC aprimorado.
  warehouse-endpoint: Um endpoint de VPC do S3 pode rotear o tráfego para um bucket do S3 na mesma Região do cluster ou grupo de trabalho do Redshift.
  warehouse-gateway-endpoint: Um endpoint de gateway do S3 permite acesso ao S3 a partir de uma VPC sem um gateway da internet ou dispositivo NAT.
  warehouse-vpc: Uma VPC é uma rede virtual logicamente isolada para recursos da AWS.
  warehouse-mpp: "O Redshift usa processamento massivamente paralelo: vários nós de computação executam os mesmos segmentos de consulta compilados em parte dos dados, o que torna rápidas as consultas complexas em grandes conjuntos de dados."
  warehouse-ml: O Redshift ML permite que analistas criem, treinem e executem modelos com SQL; o Redshift cria o modelo no SageMaker AI a partir dos dados fornecidos.
  cross-region-snapshot: O Amazon Redshift pode copiar automaticamente snapshots automatizados e manuais de um cluster para outra Região da AWS, permitindo restaurar o cluster lá se a Região primária falhar.
  leader-compute: Um cluster provisionado do Redshift tem um nó líder que recebe consultas e cria planos de execução, e nós de computação que os executam em paralelo.
  auto-snapshots: Os snapshots automatizados do Redshift são criados aproximadamente a cada oito horas ou a cada 5 GB por nó de dados alterados, o que ocorrer primeiro.
  multi-az: Clusters provisionados RA3 (e RG) oferecem suporte a implantações Multi-AZ que executam computação em duas Zonas de Disponibilidade para continuar operando em caso de falha de uma zona.
  olap-design: O Amazon Redshift foi projetado para processamento analítico online (OLAP) e business intelligence, com consultas complexas em grandes conjuntos de dados.
cards:
  redshift-004:
    q: Uma equipe precisa de um data warehouse para análises em SQL sem provisionar capacidade manualmente. Qual opção do Amazon Redshift se encaixa?
    a: O Amazon Redshift Serverless provisiona recursos automaticamente e escala a capacidade do warehouse.
  redshift-006:
    q: Uma equipe quer que o tráfego de COPY e UNLOAD do Amazon Redshift para o S3 use sua VPC e um endpoint de VPC do S3. Qual recurso habilita isso e qual é sua limitação com o Redshift Spectrum?
    a: |-
      Habilite o roteamento de VPC aprimorado no cluster do Redshift ou grupo de trabalho Serverless com um endpoint de VPC do S3 na mesma Região.
      O Redshift Spectrum não pode usar o roteamento de VPC aprimorado.
  redshift-007:
    q: Como o Amazon Redshift usa processamento massivamente paralelo para executar uma consulta?
    a: Os nós de computação executam os mesmos segmentos de consulta compilados em diferentes partes dos dados.
  redshift-008:
    q: Analistas carregam dados do S3 em um warehouse todas as manhãs, precisam de consultas MPP rápidas sem gerenciar clusters e querem executar previsões de ML em SQL. O que se encaixa?
    a: Um job diário do Glue que carrega dados no Amazon Redshift Serverless, com o Redshift ML para modelos baseados em SQL. O Serverless mantém o mecanismo de consulta MPP do Redshift com capacidade automática.
  redshift-009:
    q: Um data warehouse do Redshift precisa sobreviver a uma interrupção completa de Região. O que deve ser ativado?
    a: A cópia de snapshots entre Regiões, para que os snapshots sejam copiados automaticamente para outra Região e o cluster possa ser restaurado lá.
  redshift-010:
    q: Uma equipe quer manter seu data warehouse do Amazon Redshift operando durante uma falha de Zona de Disponibilidade. Qual opção de implantação pode ajudar?
    a: Um cluster provisionado Multi-AZ compatível executa computação em duas Zonas de Disponibilidade.
  redshift-205:
    q: O Amazon Redshift é um bom banco de dados para uma aplicação com muitas transações pequenas?
    a: Não. O Redshift foi projetado para consultas analíticas complexas em grandes conjuntos de dados (OLAP).
diagrams:
  redshift-enhanced-routing:
    title: Roteamento de VPC aprimorado para o S3
    nodes:
      endpoint:
        label: Roteamento de VPC
      bucket:
        label: Bucket do S3
    groups:
      - VPC
    steps:
      - O roteamento de VPC aprimorado envia o tráfego de COPY ou UNLOAD pela VPC.
      - Um endpoint do S3 fornece um caminho para um bucket na mesma Região.
---
As cargas de trabalho de warehouse do Redshift ampliam os conceitos básicos com escolhas de capacidade, processamento e recuperação.

### Como funciona

1. Escolha um cluster provisionado para gerenciamento manual de recursos ou o Redshift Serverless para capacidade de warehouse provisionada e escalada automaticamente.
2. O Redshift usa processamento massivamente paralelo (MPP): os nós de computação executam segmentos de consulta em partes dos dados. O Redshift ML permite que analistas criem, treinem e executem modelos com SQL, usando o SageMaker AI para criar o modelo.
3. O Redshift cria snapshots automatizados. Habilite a cópia de snapshots entre Regiões para copiar snapshots do cluster para outra Região, permitindo a restauração se a Região primária falhar.

### Dicas para a prova

- Se a questão mencionar capacidade de warehouse sem gerenciar um cluster, pense em Redshift Serverless, porque ele provisiona recursos e escala a capacidade automaticamente.
- Se a questão mencionar executar modelos de machine learning com SQL, pense em Redshift ML, porque ele permite que analistas criem, treinem e executem modelos.
- Se a questão mencionar recuperar um cluster após falha de Região, pense em cópia de snapshots entre Regiões, porque os snapshots copiados podem restaurar o cluster em outra Região.

### Para lembrar

- Um cluster do Spectrum e seus arquivos no S3 devem estar na mesma Região.
- O roteamento de VPC aprimorado oferece suporte a clusters e grupos de trabalho Serverless, mas não ao Spectrum.
- Os snapshots automatizados são criados aproximadamente a cada oito horas ou após 5 GB por nó de dados alterados, o que ocorrer primeiro.

> **Pegadinha:** O roteamento de VPC aprimorado oferece suporte a clusters e grupos de trabalho Serverless, mas não pode ser usado com o Spectrum.
