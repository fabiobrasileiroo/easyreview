---
source: 22789e4505d8
title: Fluxos de trabalho de dados legados
facts:
  what: O AWS Data Pipeline automatiza a movimentação e a transformação de dados com fluxos de trabalho orientados a dados, nos quais as tarefas podem depender do sucesso de tarefas anteriores.
  ec2: Um pipeline do Data Pipeline agenda e executa tarefas criando instâncias do Amazon EC2, nas quais o Task Runner consulta e executa o trabalho, como copiar logs para o S3 ou iniciar clusters do EMR.
  closed: O AWS Data Pipeline está em modo de manutenção e não está mais disponível para novos clientes (registrado no guia em 25 de julho de 2025); clientes existentes continuam utilizando normalmente.
  migrate: A AWS recomenda migrar cargas de trabalho do Data Pipeline para AWS Glue, AWS Step Functions ou Amazon MWAA, dependendo da carga de trabalho.
  glue-fit: O AWS Glue atende a cargas de trabalho migradas do Data Pipeline que exigem integração de dados sem servidor, trabalhos em Spark ou Python e crawlers, como exportar uma tabela do DynamoDB para o Amazon S3.
  sfn-fit: O AWS Step Functions atende a cargas de trabalho migradas do Data Pipeline que orquestram tarefas entre serviços como EMR, Lambda, Glue e DynamoDB; os fluxos de trabalho Standard são cobrados por transições de estado e os fluxos de trabalho Express, por solicitações e duração.
cards:
  data-pipeline-001:
    q: Um novo cliente da AWS solicita o AWS Data Pipeline para exportar uma tabela do DynamoDB para o S3 todas as noites. O que ele deve usar em vez disso?
    a: |-
      AWS Glue (ou Step Functions para orquestração).
      O Data Pipeline está fechado para novos clientes e em modo de manutenção.
  data-pipeline-002:
    q: Uma equipe está migrando um trabalho de integração de dados do AWS Data Pipeline que usa Spark e Python. Qual serviço é um substituto adequado?
    a: O AWS Glue oferece integração de dados sem servidor com trabalhos em Spark e Python.
  data-pipeline-003:
    q: Um fluxo de trabalho existente do AWS Data Pipeline move e transforma dados por meio de tarefas dependentes. O que o serviço automatiza?
    a: O AWS Data Pipeline automatiza a movimentação e a transformação de dados, com tarefas que podem depender do sucesso de tarefas anteriores.
  data-pipeline-004:
    q: Um fluxo de trabalho do Data Pipeline coordena etapas do EMR, funções do Lambda e gravações no DynamoDB. Qual serviço é o substituto sem servidor recomendado para a orquestração?
    a: AWS Step Functions.
---
O AWS Data Pipeline ainda aparece em questões mais antigas da prova sobre cópias agendadas e trabalhos do EMR. Hoje ele atende apenas a clientes existentes, portanto novos projetos usam AWS Glue, AWS Step Functions ou Amazon MWAA.

### Como funciona

1. Uma definição de pipeline descreve atividades, nós de dados, agendamentos e pré-condições.
2. O pipeline inicia instâncias EC2 (ou clusters EMR) conforme o agendamento.
3. O Task Runner nessas instâncias consulta tarefas e as executa na ordem de dependência.

| Carga de trabalho | Substituto |
|---|---|
| ETL em Spark ou Python, crawlers, modelos como DynamoDB para S3 | AWS Glue |
| Orquestração de etapas no EMR, Lambda, Glue e DynamoDB | AWS Step Functions |
| Habilidades ou DAGs existentes do Apache Airflow | Amazon MWAA |

### Dicas para a prova

- Se a questão citar o Data Pipeline para uma nova solução, pense em AWS Glue ou Step Functions, pois o Data Pipeline está fechado para novos clientes.
- Se a questão for mais antiga e pedir movimentação agendada de dados com EMR, o Data Pipeline pode ser a resposta esperada.

### Para lembrar

- Modo de manutenção; sem novos clientes (registro no guia em 25 de julho de 2025).
- Substitutos: Glue, Step Functions, MWAA.

> **Pegadinha:** "ETL agendado" não significa mais Data Pipeline. Para uma nova conta, trabalhos e acionadores do AWS Glue ou o Step Functions resolvem o problema.
