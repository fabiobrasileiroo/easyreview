---
source: b447a0bbfb65
title: Implantações e estágios
facts:
  snapshot: Uma implantação de API REST é uma representação imutável de uma API.
  callable: Uma implantação deve ser associada a um estágio antes que os chamadores possam invocá-la.
  stage: Uma implantação de API REST pode ser associada a um estágio novo ou existente.
  redeploy: Atualizações em recursos, métodos, integrações, autorizadores e modelos de uma API REST exigem reimplantação.
  settings: Atualizações na configuração de estágio de uma API REST não exigem reimplantação.
  plan-settings: Atualizações na configuração do plano de uso de uma API REST não exigem reimplantação.
  variables: Variáveis de estágio são configurações de chave-valor por estágio usadas para selecionar URLs de backend ou passar configurações de integração.
  alias: Variáveis de estágio podem substituir o nome, a versão ou o alias de uma função do Lambda em um URI de integração.
  invoke: Quando o nome de uma função do Lambda é fornecido por meio de uma variável de estágio, sua permissão de invocação deve ser configurada manualmente.
  same-account: As funções do Lambda referenciadas por meio de variáveis de estágio devem estar na mesma conta da API.
  sensitive: Variáveis de estágio não se destinam a armazenar dados confidenciais, como credenciais.
  http-auto: Estágios de API HTTP podem habilitar implantações automáticas para que as alterações na API sejam lançadas automaticamente.
  alias-definition: Um alias do Lambda é um ponteiro atualizável para uma versão de função.
  stage-cache: Com um cache de estágio de API REST do API Gateway provisionado e o cache de método habilitado, respostas em cache podem ser retornadas em vez de chamar o endpoint, reduzindo as chamadas.
  stage-rollback: Um estágio de API REST pode ser apontado para uma implantação anterior para reverter o snapshot da API.
  stage-cache-keys: As chaves de cache de API REST podem incluir parâmetros de solicitação, como cabeçalhos, caminhos ou strings de consulta; solicitações que compartilham a chave selecionada podem reutilizar uma resposta em cache.
  stage-logging-role: O CloudWatch Logs para um estágio de API REST exige um perfil do IAM configurado na conta do API Gateway que permita ao API Gateway gravar logs.
  stage-cfn-dependency: Quando um template do CloudFormation cria uma API REST, seus métodos e sua implantação juntos, a implantação deve depender dos métodos.
  front-door: O Amazon API Gateway cria, publica e protege APIs REST, HTTP e WebSocket e atua como porta de entrada para backends como funções do Lambda, EC2 e aplicações web.
  stage-cache-ttl: O TTL padrão do cache de API REST é de 300 segundos, o máximo é de 3600 segundos e zero desabilita o cache.
  stage-cache-method: O cache padrão em nível de método se aplica a métodos GET; outros métodos exigem uma substituição de método.
  stage-cache-resize: Alterar a capacidade do cache de uma API REST substitui a instância de cache e exclui os dados em cache existentes.
  stage-cache-invalidate: Um cliente pode atualizar uma entrada de cache de API REST com Cache-Control max-age=0; se autorização for necessária, o cliente precisa de execute-api:InvalidateCache. A invalidação entre contas não é suportada.
  openapi-import: O API Gateway pode criar ou atualizar uma API REST importando um arquivo de definição OpenAPI 2.0 ou 3.0 e pode exportar uma API como uma definição OpenAPI.
  invoke-url: A URL de invocação padrão da API REST usa HTTPS e inclui o identificador da API, a Região e o nome do estágio.
  custom-domain-mapping: Um mapeamento de API REST associa um caminho de domínio personalizado a um estágio da API.
  stage-variable-template: Um modelo de mapeamento de API REST pode passar uma variável de estágio para uma integração do Lambda.
  cache-encryption: As configurações de cache de método da API REST do API Gateway podem habilitar a criptografia para respostas em cache que contenham dados confidenciais.
  stage-cache-sizes: "Um cache de estágio de API REST possui capacidades fixas: 0,5, 1,6, 6,1, 13,5, 28,4, 58,2, 118 ou 237 GB."
  stage-versions: "Estágios separados de uma mesma API podem apontar para implantações diferentes, o que oferece controle de versão: uma versão de teste e uma versão de produção executam lado a lado."
cards:
  api-gateway-001:
    q: Quando uma alteração na integração de uma API REST do API Gateway entra em vigor para os chamadores de um estágio existente?
    a: Após criar uma implantação contendo a alteração e associá-la ao estágio. As configurações do estágio em si podem ser atualizadas sem reimplantar a API.
  api-gateway-004:
    q: Uma API REST do API Gateway precisa chamar aliases diferentes do Lambda para teste e produção. Como os estágios podem selecionar seus backends?
    a: Use uma variável de estágio no URI de integração para o alias do Lambda. Configure a permissão de invocação manualmente para cada destino selecionado; a função deve estar na conta da API.
  api-gateway-017:
    q: Uma API REST do API Gateway recebe solicitações repetidas e a equipe quer menos chamadas ao backend. Qual recurso de estágio pode ajudar?
    a: Provisione um cache de estágio e habilite o cache de método. O API Gateway pode retornar respostas em cache em vez de chamar o endpoint.
  api-gateway-018:
    q: Uma API REST recém-implantada no API Gateway quebra a produção. Como a equipe pode restaurar o snapshot anterior da API?
    a: Altere a implantação ativa do estágio para uma implantação anterior.
  api-gateway-022:
    q: Uma API REST do API Gateway retorna a resposta em cache errada para solicitações com valores de consulta diferentes. O que a equipe deve configurar?
    a: Inclua o parâmetro de consulta relevante na chave de cache para que valores diferentes sejam armazenados em cache separadamente.
  api-gateway-025:
    q: Um estágio de API REST do API Gateway tem o registro em log do CloudWatch habilitado, mas não consegue gravar logs. Qual configuração da conta a equipe deve verificar?
    a: Configure um perfil do IAM na conta do API Gateway que permita ao API Gateway gravar no CloudWatch Logs.
  api-gateway-027:
    q: Uma pilha do CloudFormation cria uma API REST do API Gateway, métodos e uma implantação juntos, mas implanta antes que os métodos existam. Como o modelo deve ser corrigido?
    a: Adicione uma dependência DependsOn da implantação para os métodos.
  api-gateway-029:
    q: Uma equipe quer uma porta de entrada gerenciada para uma API REST cujo backend é o AWS Lambda. Qual serviço atende?
    a: Amazon API Gateway.
  api-gateway-019:
    q: Quais são os valores de TTL padrão e máximo para o cache de uma API REST do API Gateway?
    a: O padrão é 300 segundos e o máximo é 3600 segundos. Zero desabilita o cache.
  api-gateway-020:
    q: Uma equipe habilita o cache padrão em nível de método para um estágio de API REST do API Gateway. As respostas POST são armazenadas em cache automaticamente?
    a: Não. O cache padrão em nível de método se aplica a métodos GET; use uma substituição de método para POST.
  api-gateway-021:
    q: O que acontece com as respostas em cache quando o cache de estágio de uma API REST do API Gateway é redimensionado?
    a: A instância de cache é substituída e os dados em cache existentes são excluídos.
  api-gateway-023:
    q: Como um cliente autorizado pode atualizar uma entrada do cache de uma API REST do API Gateway?
    a: Envie Cache-Control max-age=0. Quando autorização for necessária, o cliente precisa de execute-api:InvalidateCache. A invalidação entre contas não é suportada.
  api-gateway-046:
    q: Uma equipe mantém a definição de sua API REST em um arquivo OpenAPI no Git. Como ela cria a API no API Gateway a partir desse arquivo?
    a: Importe a definição OpenAPI 2.0 ou 3.0 para o API Gateway, que cria ou atualiza a API REST a partir dela.
  api-gateway-078:
    q: Como os estágios da API REST do API Gateway oferecem aos clientes URLs de invocação padrão distintas?
    a: A URL de invocação HTTPS padrão inclui o nome do estágio, juntamente com o identificador da API e a Região.
  api-gateway-079:
    q: Como um nome de host e caminho personalizados podem rotear solicitações para um estágio de API REST do API Gateway?
    a: Crie um domínio personalizado e um mapeamento de API do caminho para o estágio.
  api-gateway-080:
    q: Uma API REST do Amazon API Gateway armazena em cache respostas que contêm dados confidenciais da aplicação. Qual configuração de cache o desenvolvedor deve habilitar?
    a: Habilite a criptografia dos dados em cache nas configurações de cache do método.
diagrams:
  api-deployment-stage:
    title: Publicando uma configuração de API REST
    nodes:
      config:
        label: Configuração da API
      snapshot:
        label: Implantação
      stage:
        label: Estágio
    steps:
      - Crie uma implantação imutável a partir da configuração da API.
      - Associe a implantação a um estágio novo ou existente para os chamadores.
---
Uma implantação de API REST é um snapshot fixo da configuração da API. Um estágio é a referência nomeada que os clientes usam para acessar uma implantação, permitindo associar um lançamento a um estágio novo ou existente.

### Como funciona

1. Defina os recursos, métodos e integrações da API, que são as conexões com os serviços de backend.
2. Crie uma implantação contendo essa configuração e associe-a a um estágio.
3. Após alterações em recursos ou integrações, implante a API atualizada no estágio. Atualizações nas configurações de estágio ou nos planos de uso não exigem reimplantação.
4. Use variáveis de estágio, configurações de chave-valor por estágio, para selecionar uma URL de backend ou uma versão ou alias do Lambda. Um alias do Lambda é um ponteiro atualizável para uma versão de função.
5. Configure manualmente as permissões de invocação do Lambda para destinos definidos por variáveis de estágio. A função selecionada deve pertencer à mesma conta da API.
6. Provisione um cache de estágio e habilite o cache de método para retornar respostas em cache e reduzir as chamadas ao endpoint. Habilite a criptografia dos dados em cache nas configurações de cache do método quando as respostas contiverem dados confidenciais.
7. Reverta um snapshot da API alterando a implantação ativa do estágio para uma implantação anterior. Configure um perfil do IAM na conta do API Gateway para o CloudWatch Logs ao habilitar o registro em log do estágio.
8. Selecione parâmetros de solicitação como chaves de cache quando as respostas variarem conforme esses parâmetros.
9. Escolha o tempo de vida (TTL) do cache. Um cliente pode atualizar uma entrada com `Cache-Control: max-age=0`; quando autorização for necessária, ele precisa de `execute-api:InvalidateCache`. Redimensionar o cache substitui a instância e exclui os dados em cache.
10. Mantenha a definição da API em um arquivo OpenAPI 2.0 ou 3.0 e importe-o para criar ou atualizar a API REST; uma API existente também pode ser exportada como uma definição OpenAPI.

### Dicas para a prova

- Se a questão mencionar rotear um caminho de domínio personalizado para um estágio de API REST, pense em um mapeamento de API, pois ele associa o caminho ao estágio.
- Se a questão mencionar passar configuração específica de estágio para uma integração do Lambda, pense em um modelo de mapeamento usando uma variável de estágio, pois seu valor é definido por estágio.
- Se a questão mencionar que uma edição na integração de uma API REST não aparece para os chamadores, pense em criar e associar uma nova implantação, pois o estágio ainda referencia um snapshot anterior.
- Se a questão mencionar que teste e produção devem chamar aliases diferentes do Lambda, pense em variáveis de estágio mais permissões explícitas de invocação, pois selecionar uma função não concede permissão para chamá-la.
- Se a questão mencionar que alterações na API HTTP são publicadas automaticamente, pense em implantações automáticas nesse estágio de API HTTP, pois essa opção publica alterações sem implantação manual.
- Se a questão mencionar reduzir chamadas repetidas ao backend, pense em cache de estágio de API REST, pois respostas em cache podem ser retornadas sem chamar o endpoint.
- Se uma implantação do API Gateway quebrar a produção, pense em alterar a implantação ativa de volta para um snapshot anterior.
- Se solicitações com valores de consulta diferentes receberem a mesma resposta em cache, inclua o parâmetro diferenciador na chave de cache.
- Se o CloudFormation implantar uma API REST antes que seus métodos existam, adicione dependências da implantação para os métodos.
- Se a questão mencionar que um cliente precisa ignorar uma resposta desatualizada em cache, pense em `Cache-Control: max-age=0` mais `execute-api:InvalidateCache` quando autorização for necessária, pois isso atualiza a entrada.
- Se a questão mencionar criar uma API REST a partir de uma definição mantida no controle de versão, pense em importação OpenAPI, pois o API Gateway cria ou atualiza a API a partir desse arquivo.
- Se a questão mencionar executar duas versões de uma API REST lado a lado, pense em estágios separados, pois cada estágio aponta para sua própria implantação.

### Para lembrar

- Alterações em recursos exigem implantação; alterações na configuração do estágio não exigem.
- Mantenha credenciais fora das variáveis de estágio.
- TTL do cache: 300 segundos por padrão, máximo de 3600 segundos, 0 desabilita o cache.
- Capacidade do cache: tamanhos fixos de 0,5 GB a 237 GB.
- Criptografe respostas em cache que contenham dados confidenciais.
- O cache padrão de método cobre apenas GET; outros métodos exigem substituição. A invalidação entre contas não é suportada.

> **Pegadinha:** Uma variável de estágio contendo um destino do Lambda não cria sua permissão de invocação. Configure essa permissão no destino selecionado.
