---
source: f29b3d9afc35
title: Fluxos de trabalho Standard e Express
facts:
  workflow-types: Uma máquina de estado define um fluxo de trabalho; Standard é o tipo padrão e não pode ser alterado após a criação.
  standard-duration: Fluxos de trabalho Standard podem ser executados por até um ano.
  standard-guarantee: O Standard executa tarefas e estados exatamente uma vez, a menos que o fluxo de trabalho configure novas tentativas explicitamente.
  standard-history: O histórico de execução do Standard normalmente é retido por 90 dias após a conclusão.
  standard-price: A cobrança do fluxo de trabalho Standard conta as transições de estado.
  express-duration: Fluxos de trabalho Express podem ser executados por até cinco minutos.
  express-guarantees: O Express assíncrono oferece execução pelo menos uma vez; o Express síncrono oferece execução no máximo uma vez.
  express-start: StartExecution inicia o Express assíncrono e confirma o início sem aguardar a conclusão; StartSyncExecution aguarda a conclusão do Express síncrono e retorna o resultado.
  express-price: A cobrança do Express depende da quantidade de execuções, da duração e do consumo de memória.
  standard-features: O Standard oferece suporte a Activities, Distributed Map e integrações compatíveis com espera de trabalho e callback; o Express não oferece suporte a esses recursos.
  idempotent-work: Uma ação idempotente tolera repetições sem alterar o resultado; a AWS recomenda tarefas idempotentes para o Express.
  execution-debugging: Os detalhes de execução expõem entradas e saídas dos estados; o histórico de execução do Express exige que o registro no CloudWatch Logs esteja habilitado.
  parallel: Um estado Parallel executa várias ramificações ao mesmo tempo e continua quando todas terminam.
  state-types: Os tipos de estado do Step Functions são Task (uma unidade de trabalho), Choice (ramificação com base na entrada), Parallel (ramificações paralelas fixas), Map (as mesmas etapas para cada item de um array), Pass, Wait (pausa por um tempo ou até uma data) e os estados terminais Succeed e Fail.
  swf: O Amazon SWF coordena tarefas executadas por workers no EC2 ou on-premises; para a maioria dos novos fluxos de trabalho, a AWS recomenda o Step Functions.
  express-event-rate: Fluxos de trabalho Express são indicados para processamento de eventos em alto volume e podem ser executados por até cinco minutos.
  polling-transitions: Loops de polling em fluxos de trabalho Standard adicionam transições de estado, o que afeta as cobranças baseadas em transições.
  pass-state: Um estado Pass encaminha sua entrada sem executar trabalho e pode adicionar um resultado à sua saída.
  task-resource: Um estado Task do Step Functions exige um URI Resource que identifica o trabalho a ser executado.
cards:
  step-functions-040:
    q: Qual estado do Step Functions repassa dados sem executar trabalho externo?
    a: Um estado Pass encaminha a entrada e pode adicionar um resultado.
  step-functions-036:
    q: Como loops de polling podem afetar o custo de um fluxo de trabalho Standard do Step Functions?
    a: Transições repetidas aumentam as cobranças baseadas em transições. Um callback compatível pode evitar o loop.
  step-functions-031:
    q: Qual tipo de fluxo de trabalho do Step Functions é indicado para eventos em alto volume com tempo de processamento curto?
    a: Fluxos de trabalho Express são indicados para processamento de eventos em alto volume e são executados por até cinco minutos.
  step-functions-001:
    q: Como Standard e Express do Step Functions diferem em duração, histórico, cobrança e integrações?
    a: "Standard: até um ano, normalmente 90 dias de histórico, cobrado por transição de estado, com padrões compatíveis de espera de trabalho e callback. Express: até cinco minutos, histórico via CloudWatch Logs habilitado, cobrado por execuções, duração e memória; apenas solicitação-resposta."
  step-functions-002:
    q: Quais garantias de execução oferecem o Standard, o Express assíncrono e o Express síncrono do Step Functions?
    a: "Standard: exatamente uma vez, a menos que novas tentativas sejam configuradas. Express assíncrono: pelo menos uma vez. Express síncrono: no máximo uma vez. Use tarefas idempotentes para o Express."
  step-functions-009:
    q: Um fluxo de trabalho de pagamentos no Step Functions pode aguardar várias horas e deve evitar a execução duplicada implícita de tarefas. Qual tipo de fluxo de trabalho se aplica?
    a: Standard. Ele oferece suporte a execuções longas e não repete tarefas, a menos que novas tentativas sejam configuradas. Trate novas tentativas de pagamento de forma explícita.
  step-functions-010:
    q: Uma transformação curta no Step Functions deve retornar o resultado diretamente a quem chamou a API. Qual API de início do Express se aplica?
    a: StartSyncExecution. O Express síncrono aguarda a conclusão e retorna os resultados; o fluxo de trabalho deve terminar em até cinco minutos.
  step-functions-011:
    q: Um fluxo de trabalho Express do Step Functions falha, mas seu histórico de execução não está disponível. O que a equipe deve configurar?
    a: Habilite o CloudWatch Logs para a máquina de estado Express. Use os detalhes da execução para inspecionar entradas e saídas individuais dos estados.
  step-functions-023:
    q: Um fluxo de trabalho do Step Functions deve executar três verificações independentes ao mesmo tempo e continuar quando todas terminarem. Qual tipo de estado se aplica?
    a: Um estado Parallel.
  step-functions-024:
    q: Um fluxo de trabalho deve executar as mesmas etapas de processamento para cada arquivo listado na entrada e pausar até uma data definida antes de gerar o relatório. Quais estados do Step Functions se aplicam?
    a: Um estado Map para as etapas por arquivo e um estado Wait para a pausa. Parallel executa ramificações fixas e Choice escolhe uma ramificação com base na entrada.
  step-functions-025:
    q: Uma alternativa da prova oferece o Amazon SWF para um novo fluxo de trabalho. Quando o SWF ainda faz sentido e o que a AWS recomenda primeiro?
    a: O SWF coordena tarefas executadas por workers no EC2 ou on-premises. Para a maioria dos novos fluxos de trabalho, a AWS recomenda o Step Functions.
  step-functions-044:
    q: Uma API inicia um fluxo de trabalho Express do AWS Step Functions de forma assíncrona. A resposta de início contém o resultado do fluxo de trabalho concluído?
    a: Não. Ela confirma o início sem aguardar. Use o Express síncrono quando o chamador precisar aguardar o resultado.
---
O Step Functions executa um fluxo de trabalho, uma sequência de etapas com regras para avançar entre elas. Sua máquina de estado é a definição do fluxo de trabalho; uma execução é uma rodada. Escolha Standard para processos longos e Express para processamento curto de eventos.

### Como funciona

1. Selecione um tipo de fluxo de trabalho ao criar a máquina de estado. Standard é o padrão, e o tipo fica fixo após a criação.
2. Escolha o comportamento de execução usando a tabela abaixo. Uma ação idempotente produz o mesmo resultado quando repetida, portanto o processamento duplicado não altera o resultado.
3. Inicie o Express assíncrono com `StartExecution` para receber confirmação sem aguardar a conclusão. Use o Express síncrono com `StartSyncExecution` quando o chamador precisar aguardar o resultado.
4. Inspecione entradas e saídas dos estados nos detalhes da execução. Habilite o CloudWatch Logs para registrar o histórico de execução do Express.

| Fluxo | Garantia de execução | Duração máxima | Base de cobrança |
|---|---|---|---|
| Standard | Exatamente uma vez, salvo novas tentativas | Um ano | Transições de estado |
| Express assíncrono | Pelo menos uma vez | Cinco minutos | Execuções, duração, memória |
| Express síncrono | No máximo uma vez | Cinco minutos | Execuções, duração, memória |

### Dicas para a prova

- Se a questão mencionar que um estado Task precisa identificar seu trabalho, pense no campo obrigatório Resource, pois ele identifica a tarefa a ser executada.
- Se a questão mencionar repassar dados por um estado do Step Functions sem trabalho externo, pense em Pass, pois ele encaminha a entrada e pode adicionar um resultado.
- Se a questão mencionar que um fluxo de trabalho Standard faz polling repetidamente para verificar a conclusão, pense em transições extras, pois a cobrança do Standard conta as transições de estado.
- Se a questão mencionar que eventos em alto volume precisam de fluxos de trabalho curtos, pense em Express, pois ele é indicado para processamento de eventos em alto volume.
- Se a questão mencionar que um processo de pagamento aguarda por horas, pense em Standard, pois ele oferece suporte a execuções longas sem repetição implícita de tarefas.
- Se a questão mencionar que uma transformação curta deve retornar resultados ao chamador, pense em Express síncrono, pois sua chamada de início aguarda a conclusão.
- Se a questão mencionar que falhas no Express precisam de investigação, pense no CloudWatch Logs habilitado, pois o Express não retém o histórico de execução dentro do Step Functions.

### Para lembrar

- Standard: até um ano e normalmente 90 dias de histórico de execuções concluídas.
- Express: até cinco minutos; projete seu trabalho para ser idempotente.
- Activities, Distributed Map, espera de trabalho e callbacks com token de tarefa exigem o Standard.

> **Pegadinha:** Iniciar uma execução do Express síncrono é diferente de um estado Task usando `.sync`. O Express não oferece suporte ao padrão de integração com espera de trabalho.

> **Pegadinha:** A garantia de execução do Standard não impede as novas tentativas que você configurar explicitamente.
