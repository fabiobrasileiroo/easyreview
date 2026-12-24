---
source: d99858d6df97
title: Filtros de métrica e padrões
facts:
  filter-purpose: Um filtro de métrica do CloudWatch Logs transforma eventos de log ingeridos correspondentes em dados numéricos de métrica do CloudWatch.
  filter-standard: Filtros de métrica são compatíveis apenas com grupos da classe de log Standard.
  filter-new: Filtros de métrica publicam dados apenas para eventos após a criação do filtro; eles não preenchem retroativamente eventos armazenados.
  filter-config: Um filtro de métrica especifica um padrão, um namespace de métrica, um nome de métrica e um valor de métrica.
  filter-count: Um valor de métrica igual a 1 conta ocorrências de eventos correspondentes.
  filter-zero: Um valor padrão igual a 0 reporta zero quando chegam logs em um minuto, mas nenhum corresponde.
  filter-no-logs: Um filtro de métrica não emite nenhum valor para um minuto em que nenhum log é ingerido, mesmo que seu valor padrão seja 0.
  filter-json: Um filtro JSON pode comparar um campo numérico com um valor, como { $.status = 500 }.
  filter-syntax: Padrões de filtro oferecem suporte à correspondência de termos em logs de texto, JSON e delimitados por espaço; o Logs Insights tem uma linguagem de consulta separada.
  filter-alarm: A métrica do CloudWatch produzida por um filtro de log pode ser exibida em gráfico ou usada por um alarme de métrica.
  filter-dimensions-limit: Filtros de métrica JSON e delimitados por espaço podem publicar até três dimensões; os valores de dimensão são cobrados como métricas personalizadas, portanto evite campos de alta cardinalidade, como endereços IP ou IDs de solicitação.
cards:
  cloudwatch-013:
    q: Uma aplicação envia eventos de log ERROR para o CloudWatch Logs. Como a equipe pode gerar um alarme sobre a contagem de erros?
    a: Crie um filtro de métrica no grupo de logs Standard com um padrão correspondente e valor de métrica 1, e depois configure um alarme nessa métrica. O padrão 0 cobre logs ingeridos sem correspondências, mas não minutos sem ingestão.
  cloudwatch-030:
    q: Uma equipe precisa de um alarme do CloudWatch quando logs JSON recém-ingeridos contiverem o status numérico 500. Qual padrão de filtro é adequado?
    a: Use { $.status = 500 } em um filtro de métrica e, em seguida, crie um alarme na métrica resultante. Ele começa a contar após a criação do filtro e não processa eventos armazenados retroativamente.
  cloudwatch-062:
    q: Um filtro de métrica do CloudWatch Logs tem valor padrão 0, mas a aplicação não envia logs durante um minuto. O filtro publica zero?
    a: Não. O valor padrão se aplica quando chegam logs, mas nenhum corresponde. Um minuto sem ingestão não produz nenhum valor.
  cloudwatch-119:
    q: Um filtro de métrica deve adicionar uma dimensão para cada ID de solicitação. Essa é uma boa ideia?
    a: Não. Filtros de métrica permitem até três dimensões, e cada valor distinto é cobrado como uma métrica personalizada; portanto, campos de alta cardinalidade, como IDs de solicitação, aumentam o custo.
diagrams:
  cloudwatch-log-metric-alarm:
    title: Dos logs da aplicação até um alarme
    nodes:
      logs:
        label: Grupo de logs
      filter:
        label: Filtro de métrica
      metric:
        label: Métrica personalizada
      alarm:
        label: Alarme de métrica
    steps:
      - Novos eventos chegam ao filtro de métrica.
      - Eventos correspondentes publicam valores de métrica.
      - O alarme de métrica avalia a métrica gerada.
---
Um filtro de métrica do CloudWatch Logs converte eventos de log recebidos correspondentes em dados numéricos de métrica do CloudWatch. Pense nele como um contador de eventos que chegam, em vez de uma busca no histórico armazenado.

### Como funciona

1. Colete os logs da aplicação em um grupo da classe de log Standard. Escolha um padrão de filtro, que é uma expressão que descreve quais eventos correspondem.
2. Defina o namespace, o nome e o valor da métrica. Um valor de 1 conta cada evento correspondente. Para JSON, dados estruturados com campos nomeados, `{ $.status = 500 }` corresponde a um campo numérico status.
3. O padrão 0 cobre um minuto com logs ingeridos, mas sem correspondências. Sem ingestão, ainda não há ponto de dados.
4. Crie um alarme de métrica na métrica gerada. Use o Logs Insights separadamente para investigar o histórico armazenado.

### Dicas para a prova

- Se a questão mencionar alertar sobre novas mensagens de erro da aplicação, pense em filtro de métrica seguido de alarme de métrica, porque o filtro converte correspondências de log em medições.
- Se a questão mencionar que logs JSON têm status numérico 500, pense em `{ $.status = 500 }`, porque isso corresponde ao valor desse campo.
- Se a questão mencionar contar erros já armazenados antes da criação do filtro, pense no Logs Insights, porque filtros de métrica não processam dados retroativamente.

### Para lembrar

- Apenas classe de log Standard. Apenas eventos novos.
- Valor 1 conta correspondências. Padrão 0 exige logs recebidos durante aquele minuto.
- Padrões de filtro e consultas do Logs Insights têm sintaxes diferentes.

> **Pegadinha:** O zero padrão não prova que o registro de logs está ativo. Um produtor silencioso não gera nenhum ponto de dados.
