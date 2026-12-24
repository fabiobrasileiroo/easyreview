---
source: bc46761b7b35
title: Entrega e criptografia de logs
facts:
  cw-account: Uma trilha do CloudTrail deve usar um grupo do CloudWatch Logs na conta atual; a configuração pelo console seleciona um grupo na Região de origem da trilha.
  cw-trust: A função de entrega confia em cloudtrail.amazonaws.com para assumi-la.
  cw-permissions: A função de entrega precisa de logs:CreateLogStream e logs:PutLogEvents nos fluxos de logs de destino.
  cw-org-policy: Uma trilha da organização exige permissões na função de entrega para os fluxos de logs da organização.
  console-encryption: O console de criação de trilhas habilita SSE-KMS por padrão; desabilitá-lo usa criptografia SSE-S3 para arquivos de log e digest.
  kms-region: A chave do KMS para criptografia de logs do CloudTrail no S3 deve estar na mesma Região do bucket de destino.
  kms-encrypt: A política da chave do KMS deve autorizar o CloudTrail a gerar chaves de dados e descrever a chave.
  kms-read: Ler arquivos de log e digest do CloudTrail criptografados com KMS exige acesso de leitura no S3 e permissão de descriptografia no KMS.
  kms-failure: Uma chave do KMS desabilitada ou uma política de chave que não autorize o CloudTrail impede a entrega de logs criptografados.
  s3-prefix-policy: Quando uma trilha do CloudTrail usa ou altera um prefixo de arquivo de log no S3, o ARN de Resource na política do bucket S3 deve incluir o mesmo prefixo para que o CloudTrail mantenha a permissão s3:PutObject.
  cw-event-types: Uma trilha configurada com o CloudWatch Logs pode entregar eventos de gerenciamento, de dados e do Insights que esteja configurada para registrar.
  stop-trail: StopLogging suspende o registro de chamadas de API e a entrega de logs da trilha do CloudTrail especificada.
  multi-account-bucket: Um bucket que recebe logs do CloudTrail de várias contas precisa de uma política que permita ao CloudTrail ler a ACL do bucket e gravar objetos no caminho AWSLogs de cada ID de conta.
  key-layout: As chaves de objeto do CloudTrail começam com o prefixo opcional da trilha, seguido por AWSLogs, ID da conta, CloudTrail, Região e data, de modo que os prefixos separam os logs de trilhas diferentes.
cards:
  cloudtrail-011:
    q: Uma trilha do CloudTrail deve entregar eventos ao CloudWatch Logs. Quais configurações de destino e de IAM são necessárias?
    a: Um grupo de logs na conta atual e na Região de origem da trilha, além de uma função com confiança para cloudtrail.amazonaws.com e permissões logs:CreateLogStream e logs:PutLogEvents. Fluxos da organização exigem permissões correspondentes na política.
  cloudtrail-018:
    q: Um auditor consegue ler o bucket S3 do CloudTrail, mas não consegue abrir seus arquivos de log com SSE-KMS. Qual permissão adicional é necessária?
    a: Permissão de descriptografia no KMS para a chave de criptografia. Apenas a permissão de leitura no S3 é insuficiente.
  cloudtrail-032:
    q: Uma trilha multi-Região do CloudTrail entrega logs para um bucket em uma única Região. Onde deve ficar sua chave do KMS para criptografia no S3?
    a: Na Região do bucket de destino. O fato de a trilha coletar eventos de outras Regiões não altera esse requisito.
  cloudtrail-034:
    q: Qual criptografia o console de criação do CloudTrail seleciona por padrão e o que acontece se essa opção for desabilitada?
    a: SSE-KMS fica habilitada por padrão. Desabilitá-la usa SSE-S3 para arquivos de log e digest.
  cloudtrail-063:
    q: Uma equipe altera o prefixo de chave S3 em uma trilha existente do CloudTrail e a entrega de logs para o S3 para. O que deve ser atualizado?
    a: Atualize o ARN de `Resource` na política do bucket S3 para que o prefixo corresponda ao novo prefixo S3 da trilha, preservando o acesso `s3:PutObject`.
  cloudtrail-067:
    q: Um administrador do AWS CloudTrail chama StopLogging em uma trilha durante um incidente. O que acontece com essa trilha?
    a: O registro de chamadas de API e a entrega de arquivos de log são interrompidos para essa trilha.
  cloudtrail-087:
    q: Uma segunda conta da AWS envia seus logs do CloudTrail para um bucket S3 central existente e a entrega falha. O que está faltando na política do bucket?
    a: Permissão de gravação para o CloudTrail no caminho `AWSLogs/<ID da conta>/` da segunda conta.
  cloudtrail-088:
    q: Duas trilhas do AWS CloudTrail gravam no mesmo bucket S3. Como manter seus arquivos separados?
    a: |-
      Dê a cada trilha seu próprio prefixo.
      O prefixo vem antes de `AWSLogs` na chave do objeto.
---
O CloudTrail envia logs de auditoria para o S3 e também pode enviar eventos selecionados para o CloudWatch Logs para monitoramento. A criptografia do lado do servidor significa que o destino criptografa os arquivos armazenados: o SSE-KMS usa uma chave do AWS KMS, enquanto o SSE-S3 usa chaves gerenciadas pelo S3.

### Como funciona

1. Configure o destino e a criptografia da trilha. O console de criação de trilhas habilita SSE-KMS por padrão; desabilitá-lo seleciona SSE-S3.
2. Para SSE-KMS, escolha uma chave na Região do bucket e autorize o CloudTrail a gerar chaves de dados e descrever a chave. Leitores precisam de acesso de leitura no S3 e permissão de descriptografia no KMS. Uma chave desabilitada ou uma política de chave incorreta bloqueia a entrega.
3. Para o CloudWatch Logs, selecione um grupo de logs na conta atual e na Região de origem da trilha. Um grupo de logs reúne fluxos de eventos relacionados. Conceda ao CloudTrail uma função que ele possa assumir com `logs:CreateLogStream` e `logs:PutLogEvents` nesses fluxos, e inclua permissões para fluxos da organização em uma trilha da organização. A trilha entrega os eventos de gerenciamento, de dados e do Insights que está configurada para registrar.

### Dicas para a prova

- Se a questão mencionar que o acesso ao S3 funciona, mas os arquivos de auditoria criptografados não podem ser lidos, pense em permissão de descriptografia no KMS, pois ler o bucket e descriptografar seus arquivos são permissões separadas.
- Se a questão mencionar que a entrega parou após uma chave ser desabilitada, pense em restaurar a configuração do KMS, pois a entrega de logs criptografados depende de uma chave disponível e autorizada.
- Se a questão mencionar que a entrega ao S3 falhou após alterar o prefixo de uma trilha, pense em atualizar o prefixo do ARN de `Resource` na política do bucket S3, pois `s3:PutObject` está restrito ao prefixo antigo.

### Para lembrar

- `StopLogging` interrompe o registro e a entrega da trilha especificada.
- A Região da chave do KMS segue a Região do bucket S3.

> **Pegadinha:** Uma trilha multi-Região não permite que sua chave de criptografia do S3 fique em qualquer Região. A chave deve corresponder à Região do bucket de destino.
