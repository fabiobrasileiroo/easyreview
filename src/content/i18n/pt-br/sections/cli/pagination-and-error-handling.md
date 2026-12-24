---
source: 2ad60d797c0d
title: Paginação e tratamento de erros
facts:
  no-paginate: A opção --no-paginate interrompe o acompanhamento automático de tokens e retorna apenas a primeira página do serviço.
  order: Se um serviço alterar a ordem dos itens, valores diferentes de --page-size e --max-items podem causar resultados ausentes ou duplicados; alinhe-os ou recupere a lista completa.
  retry-default: A AWS CLI v2 usa o modo de repetição standard por padrão, com duas novas tentativas após a chamada inicial, totalizando três tentativas.
  attempt-config: AWS_RETRY_MODE e AWS_MAX_ATTEMPTS configuram o comportamento de novas tentativas; max_attempts inclui a chamada inicial.
  authorization: Erros de acesso negado exigem verificar a identidade e as permissões; parâmetros de comando inválidos exigem corrigir a sintaxe ou os valores.
  syntax-code: O código de retorno 252 da CLI indica sintaxe de comando inválida, um parâmetro desconhecido ou um valor de parâmetro incorreto que impede a execução.
  config-code: O código de retorno 253 da CLI indica ambiente ou configuração inválidos, incluindo credenciais ausentes.
  service-code: O código de retorno 254 da CLI indica que a solicitação chegou ao serviço e o serviço retornou um erro.
  s3-codes: Para comandos de transferência do S3, o código 1 indica falha na transferência e o código 2 pode indicar arquivos ignorados; o código 2 também representa falhas de análise do comando.
  debug: A opção --debug mostra detalhes do processamento, incluindo análise de parâmetros, solicitações, respostas brutas e saída formatada.
  pager: A AWS CLI v2 usa um paginador de exibição do lado do cliente por padrão; --no-cli-pager desativa esse paginador de exibição sem desativar a paginação da API.
  s3api-list-options: O comando s3api list-objects da AWS CLI oferece suporte a --page-size, --max-items e --starting-token para paginação.
  s3-transfer-filters: Os comandos s3 cp, mv, sync e rm da AWS CLI oferecem suporte aos filtros --include e --exclude para seleção de arquivos e objetos.
  s3-list-summary: A opção s3 ls --summarize da AWS CLI exibe a contagem de objetos e o tamanho total de uma listagem.
cards:
  cli-006:
    q: Um comando da AWS CLI retorna um erro de acesso negado durante uma implantação de infraestrutura. O que a equipe deve verificar?
    a: Verificar a identidade do chamador e as permissões.
  cli-004:
    q: Uma equipe desativa o paginador de exibição da AWS CLI em um script de inventário. Isso interrompe a recuperação automática de páginas do serviço?
    a: Não. O paginador de exibição e a paginação da API são separados. Desativar o paginador de exibição não desativa a paginação.
  cli-014:
    q: Quais opções da AWS CLI controlam a paginação dos resultados de s3api list-objects?
    a: Use --page-size para solicitações ao serviço e --max-items com --starting-token para páginas de saída da CLI. Em vez disso, a opção s3 ls --summarize informa os totais.
diagrams:
  cli-pagination:
    title: A CLI segue as páginas do serviço
    nodes:
      request:
        label: Solicitação da CLI
      page:
        label: Página do serviço
      next:
        label: Próxima solicitação da CLI
    steps:
      - Buscar página
      - Seguir continuação
---
A AWS Command Line Interface (CLI) informa erros que ajudam a identificar por que um comando falhou. Para um erro de acesso negado, verifique a identidade e as permissões do chamador.

### Como funciona

1. Verifique o código de retorno do comando, o status do processo informado ao script e inspecione os detalhes do erro.
2. Para acesso negado, verifique a identidade e as permissões do chamador. Para parâmetros inválidos, corrija a sintaxe ou os valores.
3. Use `--debug` para inspecionar os detalhes do processamento, incluindo análise de parâmetros, solicitações e respostas.

### Dicas para a prova

- Se a questão mencionar paginar uma listagem da API do S3, pense em `--page-size` ou `--max-items`, pois os filtros de transferência do S3 selecionam arquivos em vez de controlar a paginação.
- Se um comando de implantação retornar acesso negado, pense em verificar a identidade e as permissões do chamador, pois o erro indica um problema de acesso.
- Se um comando tiver parâmetros inválidos, pense em corrigir a sintaxe ou os valores, pois a solicitação precisa de correção.

### Para lembrar

- O código de retorno `252` indica sintaxe ou parâmetros inválidos; `253` indica ambiente ou configuração inválidos; `254` significa que o serviço retornou um erro.
- Para transferências do S3, o código `1` indica falha na transferência, enquanto o código `2` pode indicar arquivos ignorados.
- A AWS CLI v2 exibe a saída por meio de um paginador do lado do cliente por padrão; `--no-cli-pager` desativa esse paginador de exibição, mas não a paginação da API.

> **Pegadinha:** O código de retorno `2` também pode significar falha na análise do comando; seu significado depende do comando.
