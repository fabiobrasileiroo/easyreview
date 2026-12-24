---
source: 3d884c0ff498
title: Noções básicas da CLI
facts:
  command-line: A AWS Command Line Interface (AWS CLI) é uma ferramenta de código aberto para trabalhar com serviços da AWS por meio de comandos em um shell de linha de comando.
  region-option: A opção --region da AWS CLI substitui as configurações de Região configuradas e de ambiente para um único comando.
  describe-dry-run: Para o EC2 describe-instances, --dry-run verifica a permissão e informa DryRunOperation ou UnauthorizedOperation como uma resposta de erro.
  describe-filters: Os filtros do EC2 describe-instances restringem os resultados às instâncias que atendem aos critérios selecionados.
  skeleton-input: A opção --generate-cli-skeleton input da AWS CLI exibe um exemplo de entrada JSON sem enviar uma solicitação de API.
  local-config-files: "As configurações da AWS CLI inseridas com aws configure são armazenadas localmente: credenciais confidenciais no arquivo compartilhado de credenciais e configurações como a Região no arquivo config."
  short-term: Para a AWS CLI, a AWS recomenda credenciais de curto prazo, obtidas via login no console (aws login) ou IAM Identity Center. Chaves de usuário do IAM de longo prazo são listadas como não recomendadas.
cards:
  cli-009:
    q: Um administrador deseja criar scripts de tarefas da AWS a partir de um terminal. Qual ferramenta se encaixa?
    a: A AWS Command Line Interface (AWS CLI).
  cli-010:
    q: Como um comando da AWS CLI pode usar uma Região diferente para uma única invocação?
    a: Passe --region com a Região desejada.
  cli-011:
    q: O que EC2 describe-instances --dry-run informa quando a permissão é concedida?
    a: DryRunOperation em uma resposta de erro. A solicitação não é executada.
  cli-012:
    q: Como um usuário da AWS CLI pode obter um exemplo de entrada JSON para um comando EC2 describe-instances?
    a: Use --generate-cli-skeleton input.
  cli-013:
    q: Como o EC2 describe-instances pode retornar apenas instâncias que correspondem a critérios selecionados?
    a: Forneça --filters para selecionar as instâncias correspondentes.
  cli-019:
    q: Um desenvolvedor configura a AWS CLI em um notebook. Ele deve criar chaves de acesso de usuário do IAM para isso?
    a: |-
      Não. A AWS recomenda **credenciais de curto prazo**, obtidas via `aws login` ou IAM Identity Center.
      Ela lista chaves de usuário do IAM de longo prazo como não recomendadas.
---
A AWS CLI controla os serviços da AWS com comandos a partir de um terminal, o que facilita a criação de scripts para tarefas.

### Como funciona

1. Instale a CLI e configure o acesso. Prefira credenciais de curto prazo, obtidas via `aws login` ou IAM Identity Center, em vez de chaves de usuário do IAM de longo prazo.
2. Use perfis nomeados para agrupar credenciais, Regiões e formatos de saída para diferentes identidades ou projetos. A CLI usa `default` quando nenhum perfil é selecionado. Defina `AWS_PROFILE` para uma sessão de shell ou passe `--profile` para um comando; a opção do comando tem precedência.
3. As configurações inseridas com `aws configure` vão para arquivos locais: credenciais no arquivo compartilhado de credenciais e configurações como a Região no arquivo config. Esses arquivos são em texto simples, portanto proteja quaisquer credenciais que eles contenham.
4. Execute comandos que chamam APIs da AWS.
5. Combine comandos em scripts.

### Dicas para a prova

- Se a questão mencionar usar identidades separadas da CLI para projetos separados, pense em perfis nomeados, pois cada perfil pode armazenar credenciais e configurações diferentes.
- Se a questão mencionar substituir o perfil da CLI de um shell para um comando, pense em `--profile`, pois ele tem precedência sobre `AWS_PROFILE`.
- Se a questão mencionar usar outra Região para um comando da CLI, pense em `--region`, pois ele substitui a Região configurada para aquela invocação.
- Se a questão mencionar verificar permissões do EC2 describe-instances sem executar a solicitação, pense em `--dry-run`, pois sua resposta de erro indica se a permissão existe.
- Se a questão mencionar criar um exemplo de entrada da CLI, pense em `--generate-cli-skeleton input`, pois ele exibe um modelo JSON sem fazer uma solicitação.
- Se a questão mencionar comandos ou scripts a partir de um terminal, pense na AWS CLI.

### Para lembrar

- Ferramenta de linha de comando de código aberto.
- Os arquivos compartilhados de configuração e credenciais são em texto simples; mantenha os arquivos de credenciais privados.

> **Pegadinha:** A CLI e o console chamam as mesmas APIs da AWS; a CLI é ideal para automação.
