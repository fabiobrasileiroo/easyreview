---
source: 096c34b2a693
title: Regras gerenciadas, personalizadas e proativas
facts:
  rule-purpose: As regras do AWS Config avaliam as definições de configuração dos recursos em relação às condições desejadas e sinalizam falhas como não conformes.
  managed-rule: Regras gerenciadas são regras predefinidas e personalizáveis criadas pelo AWS Config.
  custom-rule-types: Regras personalizadas usam funções Lambda para código personalizado ou políticas do Guard para verificações de política como código sem desenvolver uma função Lambda.
  lambda-results: O AWS Config invoca a função Lambda de uma regra personalizada em alterações de configuração ou periodicamente; a função envia os resultados usando PutEvaluations.
  guard-trigger: As avaliações detetives para regras personalizadas de política do Guard são iniciadas por alterações de configuração.
  initial-evaluation: Depois que uma regra é adicionada, o AWS Config compara os recursos existentes com suas condições antes das avaliações acionadas subsequentes.
  change-trigger: As avaliações por alteração de configuração seguem uma notificação de alteração de CI para um recurso que corresponda ao escopo da regra.
  rule-scope: O escopo da regra pode selecionar tipos de recurso, um tipo de recurso com um ID, uma chave e um valor de tag ou todas as alterações de recursos registradas.
  periodic-trigger: Regras periódicas são executadas em uma frequência selecionada.
  hybrid-trigger: Regras híbridas avaliam tanto em alterações de configuração quanto periodicamente.
  detective-mode: A avaliação detetive verifica as configurações de recursos já implantados.
  proactive-mode: A avaliação proativa verifica as propriedades propostas do recurso em relação às regras proativas na conta e Região antes da implantação.
  proactive-no-enforcement: As regras proativas não impedem a implantação nem corrigem recursos sinalizados como NON_COMPLIANT.
  proactive-api: Após habilitar a avaliação PROACTIVE em uma regra compatível, chame StartResourceEvaluation com as propriedades do recurso e use seu ResourceEvaluationId com GetResourceEvaluationSummary para obter o resultado.
  trail-check: A regra periódica cloudtrail-enabled relata NON_COMPLIANT se uma trilha do CloudTrail não estiver habilitada.
  tag-definition: Uma tag é um rótulo de recurso composto por uma chave e um valor opcional.
  ami-definition: Uma Amazon Machine Image fornece o software necessário para configurar e inicializar uma instância EC2.
  tenancy-choices: As opções de locação do EC2 distinguem instâncias compartilhadas, Dedicated Instances e Dedicated Hosts.
  dedicated-host-definition: Um Dedicated Host é um servidor físico com capacidade de instância EC2 dedicada ao seu uso.
  finding-definition: As descobertas do Security Hub CSPM contêm uma observação de segurança e identificam o recurso afetado e o status atual.
  password-policy-length: A regra iam-password-policy do AWS Config verifica a política de senhas da conta em relação aos requisitos configurados, incluindo o comprimento mínimo da senha.
  tags-recording: O AWS Config não registra as tags associadas para todos os tipos de recurso; portanto, verifique se o item de configuração do recurso as inclui.
  tags-resource-coverage: A regra required-tags do AWS Config se aplica aos tipos de recurso listados nela.
  custom-security-group: Uma regra personalizada do AWS Config pode avaliar o acesso de um grupo de segurança em relação a requisitos de rede específicos.
  custom-bucket-policy: Uma regra personalizada do AWS Config pode testar o conteúdo de uma política de bucket do S3.
  required-tags-limit: A regra required-tags do AWS Config verifica até seis tags em um recurso.
  s3-default-encryption-kms: A regra gerenciada s3-default-encryption-kms do AWS Config sinaliza buckets de uso geral do S3 que não utilizam uma chave do AWS KMS para criptografia padrão.
  required-tags-values: A regra required-tags do AWS Config verifica chaves de tag especificadas e pode verificar seus valores permitidos nos tipos de recurso compatíveis.
  s3-public-rules: A regra gerenciada s3-bucket-public-read-prohibited do AWS Config verifica as configurações do Block Public Access, a política do bucket e a ACL, e marca um bucket com acesso público de leitura como não conforme. A s3-bucket-public-write-prohibited faz o mesmo para gravações.
cards:
  config-003:
    q: Quando uma regra do AWS Config é avaliada e como seu escopo de alteração de configuração pode ser restringido?
    a: O AWS Config avalia quando a regra é adicionada e, depois, em alterações de configuração, em uma programação periódica ou em ambos. O escopo de acionamento por alteração pode selecionar tipos de recurso, um tipo e ID, uma chave e valor de tag ou todas as alterações registradas.
  config-005:
    q: Quais são as opções de implementação para regras gerenciadas e personalizadas do AWS Config?
    a: Regras gerenciadas são verificações definidas pela AWS com parâmetros configuráveis. Regras personalizadas usam código Lambda que relata resultados com PutEvaluations ou uma política do Guard sem uma função Lambda personalizada.
  config-006:
    q: Uma equipe precisa de uma verificação do AWS Config expressa como comparações de propriedades registradas sem desenvolver uma função Lambda. Qual tipo de regra personalizada se encaixa?
    a: Uma regra de política personalizada escrita em Guard. As avaliações detetives do Guard são acionadas por alterações de configuração.
  config-007:
    q: Como diferem as avaliações detetive e proativa do AWS Config?
    a: A detetive verifica recursos implantados. A proativa verifica propriedades propostas antes da implantação, mas não bloqueia a implantação nem corrige falhas.
  config-022:
    q: Um pipeline de implantação usa a avaliação proativa do AWS Config e recebe NON_COMPLIANT. O que deve interromper a implantação?
    a: Uma decisão imposta pelo pipeline. O AWS Config retorna um resultado de avaliação; as regras proativas não impedem a implantação por si sós.
  config-034:
    q: Uma equipe quer que o AWS Config detecte quando nenhuma trilha do CloudTrail está habilitada. Qual regra gerenciada se encaixa e ela é executada a cada alteração?
    a: Use cloudtrail-enabled. Ela é periódica, portanto sua avaliação é agendada em vez de acionada a cada alteração de configuração.
  config-056:
    q: O que a regra iam-password-policy do AWS Config verifica quando um comprimento mínimo de senha é configurado?
    a: Ela avalia a política de senhas da conta do IAM em relação ao requisito configurado.
  config-059:
    q: Por que a regra required-tags do AWS Config pode falhar ao avaliar tags de um recurso?
    a: Verifique se a regra oferece suporte ao tipo de recurso e se o AWS Config registra suas tags.
  config-061:
    q: Como o AWS Config pode avaliar se um grupo de segurança permite SSH apenas de um endereço do escritório?
    a: Use uma regra personalizada que verifique o grupo de segurança em relação ao endereço exigido.
  config-062:
    q: Como o AWS Config pode avaliar uma política de bucket do S3 em relação a requisitos de acesso específicos da aplicação?
    a: Use uma regra personalizada para testar a política do bucket em relação a esses requisitos.
  config-065:
    q: Qual regra gerenciada do AWS Config sinaliza buckets do S3 que usam SSE-S3 ou não possuem criptografia KMS padrão?
    a: Use s3-default-encryption-kms. Ela marca buckets de uso geral do S3 como NON_COMPLIANT, a menos que a criptografia padrão use uma chave do AWS KMS.
  config-079:
    q: O que a regra required-tags do AWS Config pode verificar?
    a: Chaves de tag especificadas e valores permitidos opcionais em tipos de recurso compatíveis.
  config-093:
    q: Qual recurso do AWS Config relata buckets do S3 que se tornam publicamente legíveis ou graváveis?
    a: |-
      As regras gerenciadas `s3-bucket-public-read-prohibited` e `s3-bucket-public-write-prohibited`.
      Elas verificam a política, a ACL e as configurações do Block Public Access.
diagrams:
  config-proactive-flow:
    title: A avaliação proativa fornece um resultado para um gate de implantação
    nodes:
      proposal:
        label: Entrada do pipeline
        sub: propriedades propostas
        info: O pipeline envia as propriedades propostas do recurso para um tipo de recurso compatível.
      evaluation:
        label: Regras do Config
        sub: avaliação proativa
        info: StartResourceEvaluation inicia a verificação. O AWS Config avalia regras proativas nesta conta e Região.
      gate:
        label: Gate do pipeline
        sub: decisão pelo resultado
        info: O pipeline recupera o resumo e impõe sua decisão; o AWS Config não impede a implantação.
    edges:
      proposal>evaluation: enviar
      evaluation>gate: obter resultado
    steps:
      - Habilite a avaliação proativa em uma regra compatível e envie as propriedades com StartResourceEvaluation.
      - Use o ID de avaliação retornado com GetResourceEvaluationSummary. Para rejeitar uma verificação com falha, o pipeline deve impor essa decisão.
---
Uma **regra** do AWS Config compara as configurações de recursos com as condições desejadas e relata a conformidade, ou seja, se o recurso passa na verificação. Escolha a implementação da regra separadamente do seu acionador, que decide quando executar, e do seu modo de avaliação, que decide se serão avaliados recursos implantados ou propostos.

### Como funciona

1. Escolha uma regra gerenciada e seus parâmetros, ou escreva uma regra personalizada. **Guard** é uma linguagem para expressar verificações de configuração como políticas. Uma regra Lambda personalizada executa seu código e relata resultados com `PutEvaluations`.
2. Defina o **escopo** da regra, os recursos cujas alterações iniciam avaliações: tipos de recurso, um tipo e ID de recurso, uma chave e valor de tag ou todas as alterações registradas. Uma **tag** é uma chave com um valor opcional usada para rotular um recurso.
3. O AWS Config avalia os recursos existentes quando uma regra é adicionada. Avaliações posteriores seguem o acionador da regra. Regras personalizadas detetives do Guard usam alterações de configuração.

| Acionador | Quando a avaliação é executada |
|---|---|
| Alterações de configuração | Após uma notificação de alteração de CI de um recurso que corresponde ao escopo |
| Periódico | Na frequência selecionada |
| Híbrido | Em alterações e periodicamente |

4. Use **avaliação detetive** para recursos implantados e **avaliação proativa** para propriedades propostas antes da implantação. Um pipeline deve impor sua própria decisão de rejeição.

### Dicas para a prova

- Se a questão mencionar verificar tags obrigatórias e seus valores permitidos, pense em required-tags, pois seus parâmetros especificam chaves e valores.
- Se a questão mencionar verificar um grupo de segurança ou política de bucket em relação a requisitos personalizados, pense em uma regra personalizada do AWS Config, pois ela pode avaliar essas configurações de recurso.
- Se a questão mencionar que required-tags deixa de avaliar um recurso, pense no tipo de recurso e nas tags registradas, pois a regra tem um escopo definido e o AWS Config não registra tags para todos os tipos.
- Se a questão mencionar verificar o comprimento mínimo da política de senhas da conta, pense na regra iam-password-policy do AWS Config, pois ela avalia a política em relação aos requisitos configurados.
- Se a questão mencionar detectar que nenhuma trilha do CloudTrail está habilitada, pense em `cloudtrail-enabled`, pois ela verifica essa condição periodicamente. A avaliação por si só não configura uma correção.
- Se a questão mencionar verificar propriedades registradas sem escrever uma função Lambda, pense em uma regra de política personalizada do Guard, pois a política expressa a verificação.
- Se a questão mencionar rejeitar infraestrutura proposta não conforme antes da implantação, pense em avaliação proativa mais uma decisão de pipeline, pois o AWS Config fornece um resultado sem bloquear a implantação.
- Se a questão mencionar verificar buckets do S3 quanto à criptografia KMS padrão, pense em `s3-default-encryption-kms`, pois ela sinaliza buckets de uso geral sem uma chave do AWS KMS para criptografia padrão.

### Para lembrar

- O tipo de acionador e o modo de avaliação respondem a perguntas diferentes: quando executar e qual estado do recurso avaliar.
- A avaliação proativa não corrige nem impede a implantação.

> **Pegadinha:** Uma regra relata não conformidade; uma ação de remediação executa a correção. Um resultado proativo não é um bloqueio de implantação.
