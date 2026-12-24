---
source: 2d6322d207d3
title: Helpers e sinais de bootstrap
facts:
  helpers: Os scripts auxiliares do CloudFormation devem ser chamados explicitamente; instale aws-cfn-bootstrap se a imagem selecionada não incluir os helpers.
  init: O cfn-init lê os metadados AWS::CloudFormation::Init e aplica pacotes, arquivos, comandos e serviços.
  init-identities: AWS::CloudFormation::Init pode criar usuários e grupos do sistema operacional e baixar e descompactar arquivos usando sources.
  signal: CreationPolicy impede a conclusão da criação até que os sinais de sucesso obrigatórios cheguem; cfn-signal ou SignalResource envia esses sinais.
  signal-count: O padrão de CreationPolicy ResourceSignal.Count é 1.
  signal-timeout: O padrão de CreationPolicy ResourceSignal.Timeout é PT5M e permite até 12 horas; o temporizador inicia após a estabilização do recurso.
  signal-failure: Um sinal de falha ou poucos sinais de sucesso antes do timeout faz a criação do recurso falhar e aciona o rollback da pilha.
  hup: O cfn-hup verifica alterações nos metadados e executa as ações configuradas; alterar apenas os metadados não executa o cfn-init.
  wait-handle: Um WaitConditionHandle fornece uma URL pré-assinada do S3 para sinais de wait-condition, portanto o remetente do sinal precisa de acesso ao bucket do S3 específico do CloudFormation.
  wait-signalresource: Uma WaitCondition configurada com CreationPolicy pode receber sinais por meio de SignalResource em vez de um wait-condition handle.
  prefer-creation: A AWS recomenda CreationPolicy com cfn-signal em vez de uma wait condition separada para prontidão de bootstrap do EC2 e Auto Scaling.
  cfn-hup-interval: O cfn-hup verifica alterações nos metadados do recurso a cada 15 minutos por padrão; a configuração interval em cfn-hup.conf altera isso.
  init-declarative: Os metadados AWS::CloudFormation::Init descrevem os pacotes, arquivos, comandos e serviços desejados no modelo, e o cfn-init os aplica. Todos os tipos de metadados funcionam no Linux; o Windows oferece suporte com algumas condições.
cards:
  cloudformation-011:
    q: Uma pilha do CloudFormation deve aguardar a configuração do software no EC2 antes de concluir a criação. O que a equipe deve configurar?
    a: Anexar CreationPolicy com ResourceSignal e enviar cfn-signal após a configuração. Count tem padrão 1; Timeout tem padrão PT5M e permite até 12 horas. Uma falha ou timeout faz a criação do recurso falhar.
  cloudformation-013:
    q: Após alterações nos metadados do CloudFormation em uma instância EC2 em execução, o que pode reexecutar sua configuração?
    a: O cfn-hup detecta a alteração nos metadados e executa uma ação configurada, como o cfn-init. Alterações apenas nos metadados não invocam o cfn-init.
  cloudformation-014:
    q: Qual é a diferença entre os sinais de wait-condition handle do CloudFormation e os sinais de CreationPolicy?
    a: Um WaitConditionHandle recebe sinais por meio de uma URL pré-assinada do S3 e exige conectividade com o S3. CreationPolicy usa cfn-signal ou SignalResource; uma WaitCondition também pode ser configurada com CreationPolicy para usar SignalResource. Prefira CreationPolicy para prontidão de EC2 e Auto Scaling.
  cloudformation-032:
    q: Uma instância EC2 existe, mas seu software não está pronto. Como o CloudFormation pode impedir que a criação da pilha seja concluída antes da hora?
    a: Use CreationPolicy e envie cfn-signal somente após o sucesso da configuração do software. A política aguarda sinais de sucesso em vez de apenas o provisionamento da instância.
  cloudformation-110:
    q: Uma imagem EC2 não possui os scripts auxiliares do CloudFormation e o bootstrap não consegue executar o cfn-init. O que o bootstrap do modelo deve fazer?
    a: Instalar aws-cfn-bootstrap antes de chamar o helper. Os scripts auxiliares não são executados automaticamente e não estão incluídos em todas as imagens.
  cloudformation-262:
    q: Um template do CloudFormation configura instâncias EC2 com um script de user data longo. O que muda ao mover a configuração para AWS::CloudFormation::Init?
    a: |-
      O modelo **declara** pacotes, arquivos e serviços, e o `cfn-init` os aplica, em vez de um script que lista cada etapa.
      O user data passa a precisar apenas chamar o `cfn-init`.
diagrams:
  cfn-bootstrap-signals:
    title: Configurar o software antes de informar a prontidão
    nodes:
      metadata:
        label: Metadados de Init
        info: Defina as chaves de configuração e a ordem de seus configSets.
      instance:
        label: Instância EC2
        info: O user data chama o cfn-init para aplicar os metadados.
      signal:
        info: O cfn-signal informa o resultado. A criação aguarda os sinais de sucesso obrigatórios.
    steps:
      - Execute o cfn-init na instância para aplicar seus metadados.
      - Envie o resultado da configuração para que o CreationPolicy conclua ou falhe a criação do recurso.
---
Os helpers de bootstrap do CloudFormation configuram o software no EC2, enquanto os sinais informam se a configuração foi bem-sucedida. Uma CreationPolicy torna esse aviso parte da criação do recurso, de modo que uma instância provisionada não é aceita como pronta antes do término de sua configuração.

### Como funciona

1. Garanta que a imagem da instância contenha os helpers ou instale `aws-cfn-bootstrap`. Chame os helpers explicitamente.
2. Chame `cfn-init` para aplicar os metadados `AWS::CloudFormation::Init`.
3. Após o sucesso ou a falha da configuração, informe o resultado com `cfn-signal` ou `SignalResource`. Uma `CreationPolicy` aguarda os sinais de sucesso necessários e falha a criação em caso de sinal de falha ou timeout.
4. Para alterações posteriores nos metadados, configure o `cfn-hup` para executar uma ação, como chamar o `cfn-init` novamente.

| Helper | Finalidade |
|---|---|
| `cfn-init` | Aplica pacotes, usuários, grupos, arquivos compactados, arquivos, comandos e serviços a partir dos metadados |
| `cfn-signal` | Informa prontidão ou falha |
| `cfn-hup` | Detecta alterações nos metadados e executa ações configuradas |

`sources` baixa e descompacta um arquivo compactado.

### Dicas para a prova

- Se a questão mencionar aguardar a configuração de aplicação no EC2, pense em `CreationPolicy` com `cfn-signal`, porque o provisionamento da instância por si só não informa a prontidão do software.
- Se a questão mencionar aplicar metadados alterados a uma instância em execução, pense em `cfn-hup`, porque atualizações de metadados não invocam o `cfn-init` automaticamente.

### Para lembrar

- `ResourceSignal.Count` tem padrão 1; `Timeout` tem padrão `PT5M` e máximo de 12 horas, iniciando após a estabilização.
- Os metadados `AWS::CloudFormation::Init` funcionam no Linux e, com algumas condições, no Windows.

> **Pegadinha:** Um WaitConditionHandle usa uma URL pré-assinada do S3, que é uma URL autorizada para uma solicitação específica. O remetente precisa de conectividade com o S3. Uma WaitCondition que usa CreationPolicy pode, em vez disso, usar SignalResource. Mantenha os dois caminhos de sinalização separados.
