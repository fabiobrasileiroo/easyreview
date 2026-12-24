---
source: 41b01981bb37
title: Integração de dados SaaS
facts:
  saas-transfer: O AppFlow é um serviço de integração gerenciado para troca de dados entre aplicações SaaS compatíveis, como o Salesforce, e serviços da AWS, como S3 e Redshift, sem código de fluxo personalizado.
  connector-support: As origens e destinos do AppFlow dependem do conector; uma aplicação não é necessariamente compatível nas duas direções.
  connection-profile: A criação de um fluxo seleciona conexões de origem e destino e requer permissão para usar o perfil de conector selecionado por meio de UseConnectorProfile.
  trigger-modes: O AppFlow oferece suporte a fluxos sob demanda, acionados por eventos e acionados por agendamento.
  event-source: Fluxos acionados por eventos exigem uma aplicação SaaS de origem que forneça eventos de alteração.
  scheduled-frequency: A frequência de um fluxo agendado depende das capacidades da aplicação de origem.
  full-transfer: Uma transferência completa agendada copia um snapshot de todos os registros de origem no momento da execução.
  incremental-transfer: A transferência incremental agendada copia registros novos ou alterados desde a última execução bem-sucedida; o campo de timestamp de origem selecionado determina quais alterações são identificadas.
  creation-timestamp: Escolher um timestamp de origem Created Date para transferência incremental seleciona registros recém-criados, mas não seleciona edições em registros existentes.
  initial-window: A primeira execução agendada extrai 30 dias de registros anteriores; uma execução inicial filtrada sob demanda pode carregar outro intervalo antes de alternar para um agendamento incremental.
  incremental-offset: Um agendamento incremental pode usar um deslocamento de tempo para acomodar timestamps de origem atrasados; o deslocamento padrão é zero e seu valor deve ser inferior a dez horas.
  field-map: O AppFlow oferece suporte ao mapeamento de campos pelo console ou por um arquivo CSV enviado que associa campos de origem e destino.
  field-transform: A configuração do fluxo pode concatenar campos, mascarar ou truncar valores e validar campos com uma ação configurada para dados inválidos.
  record-filter: Os filtros de registro do AppFlow selecionam quais registros transferir; vários filtros são combinados com lógica AND.
  encrypted-credentials: O AppFlow armazena credenciais de conexão de aplicações no Secrets Manager criptografadas com chaves do KMS.
  encrypted-transfer: O AppFlow protege os dados transferidos em trânsito com TLS 1.2 e oferece suporte a chaves do KMS gerenciadas pela AWS ou gerenciadas pelo cliente para criptografia de dados do fluxo.
  private-transfer: Fluxos privados usam o PrivateLink para a transferência de dados com aplicações SaaS compatíveis; a conta SaaS deve estar habilitada para o PrivateLink.
  public-metadata: Mesmo em um fluxo privado, chamadas do console que listam objetos e campos de origem usam endpoints públicos; a transferência de dados do fluxo usa endpoints do PrivateLink.
  dms-cdc: O AWS DMS oferece suporte à captura contínua de dados de alteração de banco de dados lendo logs de alteração do banco de dados, o que é um caso de uso diferente dos fluxos de conector SaaS.
cards:
  appflow-001:
    q: Uma equipe precisa ingerir dados do Salesforce no Amazon S3 em um agendamento recorrente, sem código de integração personalizado. O que ela pode usar?
    a: O Amazon AppFlow pode transferir dados de aplicações SaaS compatíveis para serviços da AWS de forma agendada.
  appflow-002:
    q: Uma equipe precisa de uma ingestão recorrente do Salesforce para o S3 com registros novos e alterados. Qual modo de transferência do AppFlow se encaixa?
    a: Uma transferência incremental agendada copia registros novos ou alterados desde a última execução bem-sucedida.
  appflow-003:
    q: Uma equipe quer que o Amazon AppFlow faça a ingestão de dados quando um registro SaaS for alterado. O que a origem deve suportar?
    a: A aplicação SaaS de origem deve fornecer eventos de alteração para um fluxo acionado por eventos.
  appflow-004:
    q: Uma equipe precisa de um snapshot completo dos registros SaaS no Amazon S3 todos os dias. Qual padrão de ingestão do AppFlow se encaixa?
    a: Use uma transferência completa agendada. Cada execução copia um snapshot de todos os registros de origem.
  appflow-005:
    q: Uma equipe precisa iniciar manualmente uma transferência de dados SaaS quando solicitado. Qual gatilho do Amazon AppFlow se encaixa?
    a: Use um fluxo sob demanda.
  appflow-006:
    q: Quais opções de gatilho do Amazon AppFlow suportam diferentes frequências de ingestão de dados?
    a: Os fluxos são executados sob demanda, em horários agendados ou em resposta a eventos de alteração de uma origem compatível.
  appflow-007:
    q: Uma equipe planeja uma ingestão SaaS agendada frequente com o Amazon AppFlow. O que determina a frequência de agendamento disponível?
    a: As capacidades da aplicação de origem determinam a frequência disponível.
  appflow-008:
    q: Uma ingestão agendada do Amazon AppFlow deve incluir edições em registros SaaS existentes. O Created Date sozinho é um timestamp incremental adequado?
    a: Não. O Created Date seleciona registros recém-criados e ignora edições em registros existentes. Escolha um timestamp que capture as alterações necessárias.
  appflow-009:
    q: Um fluxo do Amazon AppFlow deve transferir regularmente apenas registros SaaS novos ou alterados. Qual opção de transferência se encaixa?
    a: Use uma transferência incremental agendada. Ela copia registros adicionados ou alterados desde a última execução bem-sucedida, com base no campo de timestamp de origem selecionado.
diagrams:
  appflow-saas-to-s3:
    title: Mover registros configurados da aplicação para o S3
    nodes:
      source:
        label: Aplicação SaaS
      s3:
        label: Destino S3
    edges:
      source>flow: registros de origem
      flow>s3: registros mapeados
    steps:
      - O gatilho selecionado inicia um fluxo usando a conexão de aplicação configurada.
      - O AppFlow aplica mapeamentos e filtros configurados e transfere os registros selecionados para o S3.
---
O Amazon AppFlow transfere dados entre aplicações compatíveis e serviços da AWS usando conexões e mapeamentos configurados. Software como serviço (SaaS) significa uma aplicação hospedada e operada por seu provedor. Um fluxo é a definição da transferência; seu conector determina como o AppFlow se comunica com a origem ou o destino.

### Como funciona

1. Escolha uma origem e um destino compatíveis, como Salesforce e S3. Verifique o suporte à direção para o conector. Uma conexão armazena configurações de acesso à aplicação; seu perfil de conector deve poder ser usado pela identidade que cria o fluxo por meio de `UseConnectorProfile`.
2. Selecione um gatilho, a condição que inicia uma execução, usando a tabela abaixo. Fluxos agendados podem copiar todos os registros ou apenas registros adicionados ou alterados desde a última execução bem-sucedida.
3. Mapeie campos de origem para campos de destino no console ou com um arquivo CSV, um arquivo de texto contendo pares separados por vírgula. Adicione alterações de valor, como mascaramento, regras de validação para dados inválidos e filtros que selecionam os registros a transferir.
4. Para agendamentos incrementais, selecione um campo de timestamp que capture as alterações necessárias. Use um deslocamento se a origem registrar alterações com atraso, para que a janela de transferência acomode esse atraso.
5. O AppFlow criptografa as credenciais de conexão com o KMS e as armazena no Secrets Manager. A transferência de dados usa TLS 1.2, que criptografa os dados em trânsito na rede. O PrivateLink pode manter a transferência real fora da internet pública para conexões SaaS compatíveis.

| Gatilho | Inicia quando | Restrição |
|---|---|---|
| Sob demanda | Um usuário executa o fluxo manualmente | Execute para cada transferência |
| Evento | A origem gera o evento de alteração escolhido | A origem deve suportar eventos de alteração |
| Agendamento | O agendamento recorrente é executado | A frequência depende da origem; escolha completa ou incremental |

### Dicas para a prova

- Se a questão mencionar mover registros do Salesforce para o S3 sem código de integração personalizado, pense no AppFlow, pois ele fornece conexões gerenciadas de aplicações e fluxos de dados.
- Se a questão mencionar copiar registros novos e editados periodicamente, pense em agendamento incremental com um campo de timestamp apropriado, pois o Created Date sozinho ignora edições.
- Se a questão mencionar mascarar campos e selecionar registros durante a transferência, pense em modificações de valor e filtros do AppFlow, pois essas operações fazem parte da configuração do fluxo.
- Se a questão mencionar replicar alterações contínuas de logs de transação de banco de dados, pense na captura de dados de alteração do DMS, pois esse mecanismo lê logs de banco de dados em vez de usar um conector de fluxo SaaS.

### Para lembrar

- A primeira execução agendada extrai 30 dias de registros anteriores. Para outro intervalo inicial, use uma execução filtrada sob demanda antes de alternar para o agendamento incremental.
- O deslocamento incremental tem padrão zero e deve ser inferior a dez horas.
- Vários filtros de registro são combinados com AND: os registros devem atender a todos esses filtros.
- A transferência privada exige um conector compatível e uma conta SaaS habilitada para PrivateLink.

> **Pegadinha:** Uma transferência de dados privada do AppFlow não torna privadas todas as chamadas de API do console. Chamadas que listam objetos e campos de origem ainda usam endpoints públicos.

> **Pegadinha:** Um conector listado não garante suporte tanto como origem quanto como destino nem a todos os tipos de gatilho. Verifique a direção e os eventos compatíveis.
