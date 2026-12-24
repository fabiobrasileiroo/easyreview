---
source: 01cecee9363c
title: Detalhes de disponibilidade personalizada e autenticação
facts:
  custom-multiaz: O RDS Custom for Oracle e o RDS Custom for SQL Server oferecem suporte a implantações Multi-AZ com uma instância em espera síncrona em outra AZ; diferentemente do RDS Multi-AZ comum, eles exigem a configuração prévia de pré-requisitos porque o RDS Custom é executado dentro da sua conta.
  custom-oracle-eos: A AWS encerrará o suporte ao RDS Custom for Oracle em 31 de março de 2027, data após a qual seu console e recursos não poderão mais ser acessados (observado em novembro de 2026).
  transactional-row-layout: Layouts de dados baseados em linha são adequados para acessos transacionais que leem ou alteram registros completos; layouts colunares são adequados para consultas analíticas que examinam colunas selecionadas.
  iam-mysql-plugin: O RDS for MySQL usa o AWSAuthenticationPlugin para usuários de banco de dados configurados para autenticação do IAM.
  iam-password: O RDS pode manter a autenticação padrão de banco de dados quando a autenticação de banco de dados do IAM está habilitada; para um usuário do PostgreSQL que recebeu rds_iam, a autenticação do IAM tem precedência sobre a autenticação por senha.
cards:
  rds-056:
    q: Um banco de dados Amazon RDS Custom for SQL Server elegível precisa de uma instância em espera síncrona gerenciada pela AWS em outra Zona de Disponibilidade. Qual opção de disponibilidade o design deve usar?
    a: Uma implantação Multi-AZ, após a configuração de seus pré-requisitos. O RDS Custom for SQL Server oferece suporte a uma instância em espera síncrona em outra AZ.
  rds-089:
    q: Uma equipe está escolhendo entre designs de banco de dados transacional e analítico para uma aplicação do Amazon RDS que lê e atualiza registros completos. Qual carga de trabalho o design deve priorizar?
    a: Processamento transacional de registros completos. Designs analíticos focam em varreduras de colunas selecionadas.
  rds-114:
    q: Uma aplicação precisa de autenticação de banco de dados do IAM para seus usuários do Amazon RDS for MySQL. Esse mecanismo oferece suporte ao design?
    a: Sim. O RDS for MySQL oferece suporte a usuários de banco de dados configurados para autenticação do IAM.
  rds-122:
    q: Um design do Amazon RDS exige autenticação padrão de banco de dados para alguns usuários. Habilitar a autenticação de banco de dados do IAM deve remover essa opção para todos os usuários?
    a: Não. A autenticação padrão de banco de dados pode permanecer disponível junto com a autenticação de banco de dados do IAM.
---
As escolhas de design do Amazon RDS incluem disponibilidade para bancos de dados personalizados, layout de dados para padrões de acesso e autenticação para usuários de banco de dados. Cada escolha depende da carga de trabalho ou do mecanismo.

### Como funciona

1. O RDS Custom for Oracle e o RDS Custom for SQL Server podem usar uma instância em espera síncrona em outra Zona de Disponibilidade (AZ) para implantações Multi-AZ. Configure os pré-requisitos primeiro, porque o RDS Custom é executado dentro da sua conta.
2. Para acesso transacional a registros completos, use um layout baseado em linha. Layouts colunares são adequados para consultas analíticas que examinam colunas selecionadas.
3. Para um usuário do RDS for MySQL habilitado para IAM, a autenticação usa o `AWSAuthenticationPlugin`. A autenticação padrão de banco de dados pode permanecer disponível quando a autenticação de banco de dados do IAM está habilitada.
4. Para um usuário do PostgreSQL que recebeu `rds_iam`, a autenticação do IAM tem precedência sobre a autenticação por senha.

### Dicas para a prova

- Se a questão mencionar que uma implantação do RDS Custom precisa de uma instância em espera, pense em Multi-AZ, porque ele oferece suporte a uma instância em espera síncrona em outra AZ após a configuração dos pré-requisitos.
- Se a questão mencionar que uma carga de trabalho transacional acessa registros completos, pense em layout baseado em linha, porque ele se adapta a esse padrão de acesso.
- Se a questão mencionar que um usuário do RDS for MySQL habilitado para IAM precisa de autenticação, pense em `AWSAuthenticationPlugin`, porque esse é o plugin usado para o usuário.
- Se a questão mencionar que um usuário do PostgreSQL possui `rds_iam`, pense em autenticação do IAM, porque ela tem precedência sobre a senha desse usuário.

### Para lembrar

- O suporte ao RDS Custom for Oracle termina em 31 de março de 2027. Após essa data, seu console e recursos não poderão ser acessados.
- A autenticação de banco de dados do IAM pode coexistir com a autenticação padrão de banco de dados.

> **Pegadinha:** Habilitar a autenticação de banco de dados do IAM não remove a autenticação padrão para todos os usuários. No entanto, um usuário do PostgreSQL que recebeu `rds_iam` deve usar a autenticação do IAM em vez de senha.
