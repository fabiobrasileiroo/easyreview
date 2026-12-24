---
source: 628cc6e0767a
title: Inventory e log de acesso
facts:
  inventory-purpose: O S3 Inventory gera listagens diárias ou semanais de objetos e metadados para um bucket inteiro ou para chaves com um prefixo selecionado.
  inventory-formats: Os formatos de saída do S3 Inventory são CSV, Apache ORC e Apache Parquet.
  inventory-versions: O S3 Inventory pode listar apenas as versões atuais ou todas as versões dos objetos.
  inventory-metadata: O S3 Inventory pode incluir metadados de status de criptografia e status de replicação.
  inventory-query: O Athena pode consultar arquivos do S3 Inventory usando SQL.
  access-log-purpose: O log de acesso ao servidor do S3 registra detalhes sobre as solicitações feitas a um bucket.
  access-log-delay: Os logs de acesso ao servidor são entregues com base no melhor esforço, geralmente em questão de horas; a integridade e a pontualidade não são garantidas e os registros podem ser duplicados.
  access-log-default: O log de acesso ao servidor não vem habilitado por padrão.
  access-log-loop: Use um bucket de destino separado para os logs de acesso sem log de acesso próprio para evitar logs recursivos.
  access-log-lock: Um bucket de destino para logs de acesso ao servidor não pode ter o Object Lock nem o Requester Pays habilitados.
  access-log-cloudwatch: Os logs de acesso ao servidor também podem ser entregues ao CloudWatch Logs em formato estruturado.
  audit-data: Os eventos de dados do S3 no CloudTrail registram atividades de API no nível de objeto, como leituras e gravações.
  audit-default: O CloudTrail não registra eventos de dados por padrão; eles precisam ser habilitados e geram custos adicionais.
  audit-history: O Event history do CloudTrail não inclui eventos de dados.
  audit-select: Uma trilha do CloudTrail pode ser configurada para registrar eventos de dados de buckets S3 selecionados ou de todos os buckets da conta.
  columnar-formats: ORC e Parquet são formatos orientados a colunas usados para consultar dados com eficiência.
  csv-format: CSV é um formato de texto com valores separados por vírgula.
  inventory-acl: Os relatórios do S3 Inventory podem incluir um campo Object ACL que lista os beneficiários e as permissões de cada objeto.
  logging-principal: A entrega de logs de acesso ao servidor exige que a política do bucket de destino conceda s3:PutObject à entidade principal do serviço de log logging.s3.amazonaws.com.
  access-log-fields: Os registros do log de acesso ao servidor do S3 incluem campos para identidade do solicitante, hora da solicitação, operação e status de resposta HTTP.
  public-access-paths: Objetos do Amazon S3 podem ficar publicamente acessíveis por meio de políticas de bucket (incluindo políticas baseadas em tags) ou ACLs; portanto, monitorar apenas eventos de ACL no upload deixa passar exposições causadas por políticas.
  inventory-encryption-copy: O S3 Batch Operations Copy pode regravar objetos existentes não criptografados como objetos criptografados no mesmo bucket, processando os objetos listados em um manifesto.
  access-log-ip: Os registros do log de acesso ao servidor do S3 incluem o endereço IP aparente do solicitante, que proxies e firewalls no caminho podem ocultar.
  audit-source-ip: Um registro de evento do CloudTrail contém sourceIPAddress, o endereço IP de origem da solicitação.
  auth-failures: O CloudTrail não registra solicitações ao S3 que falham na autenticação porque as credenciais não são válidas, enquanto os logs de acesso ao servidor do S3 registram; o CloudTrail registra solicitações negadas por autorização.
cards:
  s3-077:
    q: Uma equipe de S3 precisa de uma lista semanal de todas as versões com metadados de criptografia e replicação para análise com SQL. O que ela deve configurar?
    a: O S3 Inventory com todas as versões e os metadados necessários, nos formatos CSV, ORC ou Parquet. O Athena pode consultar os relatórios.
  s3-078:
    q: Uma investigação de incidente no S3 encontrou um registro ausente no log de acesso ao servidor. O log de acesso ao servidor garante que toda solicitação seja registrada prontamente?
    a: Não. A entrega é feita com base no melhor esforço; registros podem atrasar, faltar ou duplicar. Habilite os eventos de dados do CloudTrail quando a atividade de API de objetos precisar de auditoria.
  s3-080:
    q: Um auditor de S3 não vê chamadas GetObject no Event history do CloudTrail. Onde a atividade de objetos deve ser configurada?
    a: Habilite eventos de dados do S3 em uma trilha para os buckets necessários. Eventos de dados ficam desabilitados por padrão e não aparecem no Event history.
  s3-130:
    q: Uma empresa precisa auditar as ACLs de milhões de objetos periodicamente sem chamar uma API por objeto. Qual recurso do S3 atende a isso?
    a: O S3 Inventory com o campo Object ACL em seus relatórios.
  s3-165:
    q: O log de acesso ao servidor está ativado, mas nenhum log chega ao bucket de destino. Qual permissão costuma estar faltando?
    a: Uma política do bucket de destino que permita s3:PutObject para a entidade principal do serviço logging.s3.amazonaws.com.
  s3-191:
    q: Um auditor do Amazon S3 precisa de uma listagem semanal de objetos limitada às chaves que começam com finance/. Como o S3 Inventory pode selecioná-las?
    a: Defina o prefixo de origem do S3 Inventory como finance/; o relatório pode abranger apenas um prefixo em vez do bucket inteiro.
  s3-193:
    q: Uma investigação do Amazon S3 precisa da identidade do solicitante, hora, operação e status de resposta das solicitações ao bucket. Quais registros contêm esses campos?
    a: Os logs de acesso ao servidor do S3 contêm esses campos de solicitação.
  s3-242:
    q: Uma equipe de segurança monitora apenas cabeçalhos de ACL em PutObject para detectar objetos públicos no Amazon S3. Por que isso é incompleto?
    a: |-
      O acesso público também pode ser concedido por políticas de bucket ou alterações posteriores de ACL.
      Monitorar apenas um padrão de evento de upload deixa passar exposições baseadas em políticas.
  s3-266:
    q: Uma equipe precisa identificar objetos não criptografados do Amazon S3 em um relatório semanal e analisar os resultados com SQL. Quais recursos ela deve usar?
    a: Configure o S3 Inventory para incluir o status de criptografia e consulte o relatório com o Amazon Athena.
  s3-390:
    q: Uma equipe de segurança precisa descobrir o endereço IP por trás de cada upload para um bucket do S3. Quais duas fontes de log podem mostrá-lo?
    a: |-
      Os logs de acesso ao servidor do S3, no campo de IP remoto, e os eventos de dados do S3 no CloudTrail, em sourceIPAddress.
      O S3 Inventory não ajuda, pois lista objetos e não solicitações.
  s3-415:
    q: "Um bucket do S3 recebe solicitações assinadas com credenciais inválidas. Qual log as exibe: eventos de dados do AWS CloudTrail ou logs de acesso ao servidor do S3?"
    a: |-
      Logs de acesso ao servidor do S3.
      O CloudTrail registra solicitações AccessDenied, mas não solicitações que falham na autenticação.
---
Os relatórios do S3 Inventory podem incluir versões de objetos e metadados como status de criptografia e de replicação. O log de acesso e os eventos de dados do CloudTrail respondem quais solicitações foram feitas; eles atendem a diferentes necessidades de auditoria.

### Como funciona

1. Configure o S3 Inventory para incluir apenas as versões atuais ou todas as versões e metadados como status de criptografia e de replicação.
2. Escolha um formato de saída: CSV, ORC ou Parquet. Consulte os relatórios com o Athena quando necessário. Para criptografar objetos antigos não criptografados, selecione-os pelos metadados de criptografia do S3 Inventory e forneça um manifesto a um trabalho do Batch Operations Copy que grava cópias criptografadas.
3. Habilite o log de acesso ao servidor para registros de solicitação com campos de solicitante, endereço IP remoto, hora, operação e status de resposta. Um destino separado sem log de acesso evita um fluxo recursivo de logs.
4. Habilite eventos de dados do S3 no CloudTrail em uma trilha para auditoria de API no nível de objeto. Selecione os buckets necessários; esses eventos não são incluídos no Event history.

| Requisito | Recurso |
|---|---|
| Relatório de versões e metadados | S3 Inventory |
| Registros de tráfego (melhor esforço) | Log de acesso ao servidor |
| Auditoria de API de objetos | Eventos de dados do CloudTrail |

### Dicas para a prova

- Se a questão mencionar que uma auditoria no S3 precisa de versões de objetos com metadados de criptografia ou replicação, pense em Inventory, pois os relatórios podem incluir esses detalhes.
- Se a questão mencionar que uma auditoria no S3 precisa de chamadas de leitura e gravação de objetos, pense em eventos de dados do CloudTrail, pois o Inventory não é um log de solicitações.
- Se a questão mencionar encontrar o endereço IP por trás de uploads no S3, pense em logs de acesso ao servidor ou eventos de dados do CloudTrail, pois ambos registram a origem da solicitação.
- Se a questão mencionar que observar apenas ACLs de upload deixa passar objetos públicos no S3, pense em políticas de bucket e atualizações separadas de ACL, pois o acesso público tem múltiplos caminhos.
- Se a questão mencionar que um log de acesso ao servidor do S3 está atrasado ou ausente, pense em entrega com base no melhor esforço, pois a integridade e a pontualidade não são garantidas.

### Para lembrar

- O log de acesso ao servidor vem desativado por padrão e também pode entregar registros estruturados ao CloudWatch Logs.
- Um destino direto de log de acesso no S3 não pode usar Object Lock nem Requester Pays.
- Eventos de dados do CloudTrail vêm desativados por padrão, geram custos e não aparecem no Event history.
- Solicitações com credenciais inválidas: apenas nos logs de acesso ao servidor.

> **Pegadinha:** O S3 Inventory lista objetos e metadados; ele não registra solicitações de API de objetos.
