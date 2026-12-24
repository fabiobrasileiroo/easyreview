---
source: 8702410d9309
title: Padrões de inicialização e snapshots de AMI
facts:
  ami-volume-snapshots: A criação de uma AMI do EC2 com suporte a EBS gera snapshots do volume raiz e dos volumes EBS anexados; a nova AMI inicia pendente e fica disponível quando a criação é concluída.
  default-subnet: Se uma Região tiver uma VPC padrão e nenhuma sub-rede for especificada na inicialização do EC2, a AWS selecionará uma sub-rede padrão.
cards:
  ec2-141:
    q: O que acontece com os volumes EBS anexados quando o EC2 cria uma AMI com suporte a EBS a partir de uma instância?
    a: O EC2 cria snapshots do volume raiz e dos volumes EBS anexados.
  ec2-144:
    q: Qual sub-rede o EC2 pode selecionar quando uma inicialização não especifica uma e existe uma VPC padrão?
    a: Uma sub-rede padrão na VPC padrão da Região.
---
O EC2 aplica comportamentos padrão ao iniciar uma instância ou criar uma Amazon Machine Image (AMI) com suporte a EBS. Saber qual sub-rede a AWS escolhe, como os scripts de user data do Linux são executados e quais volumes são capturados em uma AMI evita surpresas de configuração e backup.

### Como funciona

1. Ao iniciar uma instância EC2 sem especificar uma sub-rede em uma Região que possui uma VPC padrão, a AWS seleciona uma sub-rede padrão.
2. No Linux, os scripts de user data do EC2 são executados como root na primeira inicialização por padrão. Se um script precisar ser executado em reinicializações posteriores, configure a instância para executar o user data novamente.
3. Ao criar uma AMI com suporte a EBS a partir de uma instância EC2, o EC2 cria snapshots do volume raiz e de quaisquer volumes EBS anexados.

### Dicas para a prova

- Se a questão mencionar que uma inicialização do EC2 omite uma sub-rede em uma Região com uma VPC padrão, pense em uma sub-rede padrão, porque a AWS seleciona uma automaticamente.
- Se a questão mencionar que um script de user data do Linux precisa ser executado a cada reinicialização, pense em configurar a execução repetida, porque o user data é executado apenas na primeira inicialização por padrão.
- Se a questão mencionar a criação de uma AMI com suporte a EBS a partir de uma instância com volumes de dados anexados, pense em snapshots de todos os volumes EBS anexados, porque o EC2 cria snapshots do volume raiz e dos volumes EBS anexados.

### Para lembrar

- No Linux, os scripts de user data são executados como root e apenas na primeira inicialização por padrão.
- A criação de uma AMI com suporte a EBS gera snapshots do volume raiz e dos volumes EBS anexados.
- Omitir uma sub-rede na inicialização em uma Região com uma VPC padrão faz com que a AWS selecione uma sub-rede padrão.

> **Pegadinha:** No Linux, os scripts de user data não precisam de sudo porque já são executados como root e não são executados em reinicializações subsequentes, a menos que você configure a instância para executá-los novamente.
