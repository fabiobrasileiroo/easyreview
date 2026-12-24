---
source: 50a4cf6f4f9b
title: Run Command e scripts remotos
facts:
  command-doc: Documentos SSM definem ações e etapas parametrizadas em JSON ou YAML.
  command-version: Editar o conteúdo do documento incrementa sua versão; chamadores podem escolher uma versão específica e proprietários podem alterar a versão padrão.
  command-target: O Run Command executa documentos de comando em nós gerenciados selecionados por IDs, tags ou um grupo de recursos.
  command-tag-limits: A segmentação por tags do Run Command suporta até cinco chaves e cinco valores por chave.
  command-group: Um grupo de recursos baseado em tags seleciona recursos usando tipos de recursos e filtros de chave-valor de tags.
  command-remote: O AWS-RunRemoteScript baixa e executa scripts remotos do GitHub ou do S3.
  command-s3: Para scripts no S3, o perfil de instância do EC2 precisa de s3:ListBucket e s3:GetObject.
  command-download: aws:downloadContent baixa scripts ou documentos; o sourceInfo do GitHub identifica o proprietário, o repositório e o caminho, enquanto getOptions seleciona um branch ou commit.
  command-execute: aws:runDocument executa um documento SSM baixado para um caminho local; aws:runShellScript executa um shell script Linux.
  command-output: O Run Command retorna apenas os primeiros 24000 caracteres de saída por padrão; o S3 ou o CloudWatch Logs podem receber a saída completa.
  command-notify: As notificações SNS do Run Command podem reportar o status geral do comando ou invocações individuais de nós.
  command-notify-fifo: Tópicos SNS FIFO não são suportados para notificações de status do Run Command.
  command-event: O EventBridge pode ter o Run Command como destino para configurar nós recém-iniciados do Auto Scaling ou aplicar patches após eventos de não conformidade.
  command-regional: Grupos de recursos são mantidos separadamente em cada Região da AWS.
  term-resource-group: "Grupo de recursos: uma coleção salva de recursos selecionados por uma consulta, como tipos de recursos e tags."
  term-invocation: "Invocação: uma cópia de um comando do Run Command enviada a um nó gerenciado específico."
  send-command: A API SendCommand executa um documento SSM em nós gerenciados escolhidos por IDs de instância ou tags, permitindo que um código, como uma função Lambda, acione o Run Command.
cards:
  systems-manager-009:
    q: Uma equipe precisa que o Systems Manager execute scripts de bootstrap armazenados no GitHub ou no S3. Qual documento é adequado?
    a: AWS-RunRemoteScript. Ele baixa e executa scripts remotos em nós gerenciados. Para o S3, conceda s3:ListBucket e s3:GetObject ao perfil do nó.
  systems-manager-013:
    q: Uma equipe precisa que o Systems Manager execute um comando em nós com a tag Env=Prod. Como deve selecioná-los como destino?
    a: Use o Run Command com um documento de comando e um destino por tag. Os destinos também podem ser IDs de nós ou um grupo de recursos; a segmentação por tags permite até cinco chaves e cinco valores por chave.
  systems-manager-040:
    q: Uma equipe precisa de ações reutilizáveis de configuração do Systems Manager com uma revisão fixa e revisada. O que ela deve usar?
    a: Um documento SSM parametrizado em JSON ou YAML com uma versão explícita do documento. Atualizar o conteúdo cria outra versão; a versão padrão pode ser alterada separadamente.
  systems-manager-041:
    q: Uma equipe criou um grupo de recursos baseado em tags em us-east-1 para direcionar o AWS Systems Manager Run Command. Comandos em eu-west-1 podem usar o mesmo grupo?
    a: Não. Grupos de recursos são mantidos separadamente em cada Região da AWS, então a equipe precisa de um grupo em eu-west-1.
  systems-manager-042:
    q: Um comando do Systems Manager gera mais saída do que a resposta padrão exibe. Como a equipe pode reter toda a saída e receber alertas de falha?
    a: Envie a saída completa para o S3 ou para o CloudWatch Logs e configure notificações de status no SNS. As notificações podem descrever o comando ou cada invocação de nó.
  systems-manager-043:
    q: Uma equipe quer que um script do Systems Manager configure nós após eventos de execução do Auto Scaling. Qual integração de eventos é adequada?
    a: Use uma regra do EventBridge com o Run Command como destino para executar o documento de comando nos nós gerenciados.
  systems-manager-085:
    q: Uma equipe quer que os destinos do Systems Manager sejam selecionados por tipo de recurso e tags de ambiente em uma Região específica. O que ela deve usar?
    a: Use um grupo de recursos baseado em tags como destino do Run Command. Sua consulta filtra tipos de recursos e valores de tags; grupos de recursos são mantidos separadamente por Região.
  systems-manager-107:
    q: Um alarme do CloudWatch notifica um tópico SNS quando uma aplicação em uma instância EC2 fica sem memória, e a aplicação precisa ser reiniciada automaticamente. O que o tópico pode acionar para fazer isso?
    a: Uma função Lambda inscrita no tópico que chama SendCommand para executar um comando de reinicialização na instância com o Run Command.
diagrams:
  ssm-remote-script:
    title: O Run Command envia instruções; o nó recupera o script
    nodes:
      n0:
        sub: documento de comando
      n1:
        label: Nó gerenciado
        sub: baixa e executa
      n2:
        label: Bucket S3
        sub: script remoto
    steps:
      - O Run Command entrega o documento ao SSM Agent no nó gerenciado de destino.
      - O nó recupera o script do S3 usando suas permissões de nó e executa o script solicitado.
---
O Run Command executa um documento em nós gerenciados para que o operador aplique a mesma ação em toda a frota. Um documento é uma receita reutilizável de etapas com entradas fornecidas no momento da execução.

### Como funciona

1. Escolha um documento de comando em JSON ou YAML e sua versão. Forneça os parâmetros para essa execução.
2. Selecione IDs de nós, tags ou um grupo de recursos. Um grupo de recursos baseado em tags é uma seleção salva por tipo de recurso e filtros de tags. Grupos de recursos são mantidos separadamente em cada Região.
3. Para scripts remotos, use `AWS-RunRemoteScript`. Para um documento SSM baixado, use `aws:downloadContent` seguido por `aws:runDocument` com `documentType: LocalPath`. Um shell script Linux baixado usa `aws:runShellScript`.
4. Retenha a saída completa no S3 ou no CloudWatch Logs. Configure notificações SNS para o comando geral ou para cada invocação, a cópia do comando enviada a um nó específico.

### Dicas para a prova

- Se a questão mencionar que os scripts já estão no GitHub ou no S3, pense em `AWS-RunRemoteScript`, pois ele os baixa e executa.
- Se a questão mencionar que uma revisão de documento analisada precisa ser repetível, pense em uma versão explícita do documento, pois editar o conteúdo cria uma nova revisão.
- Se a questão mencionar que eventos de execução do Auto Scaling devem configurar nós gerenciados, pense no EventBridge direcionando para o Run Command, pois o Run Command é um destino de eventos suportado.
- Se a questão mencionar reagir a um alarme executando um comando em uma instância, pense em SNS para Lambda para o SendCommand do Run Command, pois a instância em si não pode se inscrever no tópico.

### Para lembrar

- Destinos por tag suportam cinco chaves e cinco valores por chave.
- A resposta padrão do comando contém apenas os primeiros 24000 caracteres de saída. Use o S3 ou o CloudWatch Logs para obter a saída completa.
- Um nó EC2 que baixa scripts do S3 precisa de `s3:ListBucket` e `s3:GetObject`.
- Downloads do GitHub usam `sourceType: GitHub`, `sourceInfo` do repositório e `getOptions` para selecionar um branch ou commit.
- Tópicos SNS FIFO não são suportados para essas notificações de status.

> **Pegadinha:** `aws:downloadContent` apenas baixa o conteúdo. Uma etapa de execução posterior deve executar o script ou documento baixado.
