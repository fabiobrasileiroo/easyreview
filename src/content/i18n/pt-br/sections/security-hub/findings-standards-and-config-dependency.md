---
source: 04c9ae9f08ec
title: Descobertas, padrões e dependência do Config
facts:
  cspm-purpose: O Security Hub CSPM coleta descobertas de segurança entre serviços e contas e avalia recursos em relação a padrões de segurança.
  finding: Uma descoberta registra uma verificação de segurança ou uma detecção relacionada à segurança.
  finding-origin: Descobertas de controle vêm de verificações de segurança do CSPM; integrações fornecem outras descobertas.
  asff: O Security Hub CSPM normaliza descobertas para o AWS Security Finding Format (ASFF), uma estrutura JSON derivada de JSON Schema.
  standards: O CSPM oferece suporte ao AWS Foundational Security Best Practices e a padrões baseados nos frameworks CIS, PCI DSS e NIST; um padrão agrupa controles de segurança.
  control-config: A maioria das verificações de controle da AWS usa regras do AWS Config vinculadas ao serviço que avaliam a configuração registrada do recurso.
  manual-config: Com o CSPM habilitado sem o Security Hub, habilite manualmente a gravação do AWS Config para os tipos de recurso exigidos pelos controles habilitados em cada conta e Região participante.
  service-recorder: Quando ambos o CSPM e o Security Hub estão habilitados, o CSPM cria automaticamente o AWSConfigurationRecorderForSecurityHubCSPM para os recursos de controle exigidos em cada conta e Região aplicável.
  recorder-date: A AWS adicionou orientações sobre o gravador de configuração vinculado ao serviço do CSPM em maio de 2026.
  daily-recording: A gravação diária do AWS Config pode atrasar descobertas de controle acionadas por alterações até o término do período de gravação de 24 horas.
  enable-default: EnableSecurityHub define EnableDefaultStandards como true por padrão; false habilita o CSPM sem seus padrões habilitados automaticamente.
  default-standards: EnableSecurityHub habilita automaticamente o AWS Foundational Security Best Practices e o CIS AWS Foundations Benchmark v1.2.0, salvo opção de desativação.
  config-integration: Ative a integração do AWS Config para ingerir avaliações de regras gerenciadas e personalizadas do Config como descobertas do CSPM via EventBridge.
  provider-services: GuardDuty, Inspector, Macie, Firewall Manager e IAM Access Analyzer podem enviar descobertas ao CSPM.
  third-party-findings: O Security Hub CSPM também recebe descobertas de produtos de segurança de terceiros compatíveis e pode enviar suas descobertas para outros serviços da AWS e produtos de terceiros compatíveis.
  patch-findings: O Systems Manager Patch Manager pode enviar descobertas de conformidade de patches para o Security Hub CSPM.
  control-scores: As verificações de segurança do Security Hub CSPM criam descobertas de controle, e os status dos controles determinam tanto uma pontuação de segurança geral quanto pontuações para padrões individuais.
  finding-retention: O Security Hub CSPM expira descobertas ativas após 90 dias sem atualização e descobertas arquivadas após 30 dias sem atualização; as descobertas podem ser exportadas para o S3 para retenção mais longa.
  post-enable: O Security Hub CSPM coleta apenas descobertas geradas após ser habilitado; ele não preenche retroativamente descobertas geradas antes.
  s3-public-access-controls: Os controles S3.1, S3.2, S3.3 e S3.8 do Security Hub CSPM verificam, respectivamente, as configurações de S3 Block Public Access no nível da conta, acesso público de leitura, acesso público de gravação e configurações de Block Public Access no nível do bucket para buckets de uso geral do S3.
  org-delegated-admin: A conta de gerenciamento do AWS Organizations pode designar um administrador delegado para o Security Hub CSPM.
  org-auto-enable: Com configuração local e habilitação automática de padrões padrão ativadas, o Security Hub CSPM habilita novas contas-membro da organização e os padrões padrão na Região atual.
  org-standards: Para padrões não padrão em toda a organização ou contas selecionadas, a AWS recomenda políticas declarativas.
  org-wide-policies: Para definir padrões do Security Hub CSPM para contas existentes e novas de uma organização, a AWS recomenda políticas declarativas no AWS Organizations. A antiga configuração central, gerenciada por um administrador delegado, é um recurso legado.
cards:
  security-hub-041:
    q: Uma equipe de segurança deseja avaliar o acesso público ao S3 e as configurações de Block Public Access em relação a controles de segurança. Qual serviço da AWS pode executar essas verificações?
    a: Use os controles de segurança do AWS Security Hub CSPM para verificar acesso público de leitura e gravação e as configurações de Block Public Access da conta e do bucket.
  security-hub-001:
    q: Qual pré-requisito dá suporte à maioria das verificações de controle do AWS Security Hub CSPM quando o CSPM é habilitado sem o Security Hub?
    a: Habilite o AWS Config e grave os tipos de recurso exigidos pelos controles em cada conta e Região participante. Quando ambos o CSPM e o Security Hub estão habilitados, o CSPM cria automaticamente um gravador vinculado ao serviço.
  security-hub-002:
    q: O que o AWS Security Hub CSPM agrega às descobertas do GuardDuty, Inspector e Macie?
    a: Uma visão consolidada usando ASFF e verificações de controles de segurança agrupadas em padrões como FSBP, CIS, PCI DSS e NIST.
  security-hub-007:
    q: De onde se originam as descobertas de controle e as outras descobertas do AWS Security Hub CSPM?
    a: Descobertas de controle vêm de verificações de segurança do CSPM; integrações fornecem outras descobertas.
  security-hub-010:
    q: O AWS Security Hub CSPM preenche retroativamente descobertas geradas antes de ser habilitado?
    a: Não. Ele coleta apenas descobertas geradas após a habilitação.
  security-hub-011:
    q: Uma equipe quer que avaliações de regras do AWS Config sejam incluídas nas descobertas do AWS Security Hub CSPM. Qual integração deve ativar?
    a: A integração do AWS Config envia avaliações de regras gerenciadas e personalizadas como descobertas do CSPM via EventBridge.
  security-hub-033:
    q: O AWS Security Hub CSPM pode receber descobertas de produtos de segurança de terceiros?
    a: Sim. Ele recebe descobertas de produtos de terceiros compatíveis e pode enviar descobertas para outros serviços da AWS e produtos de terceiros compatíveis.
  security-hub-036:
    q: Uma equipe do AWS Security Hub CSPM precisa avaliar a conformidade em todos os controles habilitados e dentro de cada padrão. Quais resultados o CSPM fornece?
    a: Descobertas de controle e pontuações de segurança. Os resultados das verificações determinam o status do controle, que alimenta a pontuação geral e as pontuações por padrão.
  security-hub-037:
    q: Uma equipe de incidentes precisa reter descobertas do AWS Security Hub CSPM além dos períodos de expiração integrados. O que ela deve projetar?
    a: Exporte as descobertas para o Amazon S3. O CSPM exclui descobertas ativas após 90 dias sem atualizações e descobertas arquivadas após 30 dias sem atualizações.
  security-hub-038:
    q: Qual recurso do AWS Systems Manager pode enviar descobertas de conformidade de patches para o AWS Security Hub CSPM?
    a: O Patch Manager pode enviar descobertas de conformidade de patches para o Security Hub CSPM.
  security-hub-043:
    q: Com configuração local, como uma organização pode habilitar o Security Hub CSPM e os padrões padrão automaticamente para novas contas-membro?
    a: Ative a habilitação automática de padrões padrão. O Security Hub CSPM habilita novas contas-membro da organização e os padrões padrão na Região atual.
  security-hub-046:
    q: Todas as contas atuais e futuras de uma organização devem ter os mesmos padrões do Security Hub CSPM. O que se encaixa melhor e por que não configurar conta por conta?
    a: |-
      Uma política declarativa do Security Hub CSPM anexada à raiz da organização.
      Ela cobre contas existentes e novas. Uma configuração por conta deixa de fora cada conta que entrar depois.
diagrams:
  security-hub-config-integration:
    title: Resultados de regras do Config importados como descobertas do CSPM
    nodes:
      config:
        sub: regras gerenciadas e personalizadas
      bus:
        sub: avaliações de regras
      hub:
        sub: descobertas ASFF
    steps:
      - O AWS Config publica avaliações de regras após a habilitação do CSPM.
      - A integração ativa do Config converte avaliações em descobertas ASFF; as verificações de controle do CSPM usam um caminho separado de regras vinculadas ao serviço.
---
As descobertas e os padrões do Security Hub CSPM se baseiam na visão geral básica de segurança. Uma descoberta é um registro de uma verificação ou detecção de segurança. Um controle é um requisito individual de verificação de segurança; um padrão agrupa controles relacionados. O CSPM usa o AWS Security Finding Format (ASFF), uma estrutura compartilhada para descobertas de diferentes fontes.

### Como funciona

1. Habilite o CSPM nas contas e Regiões que precisam de cobertura. A API `EnableSecurityHub` habilita o AWS Foundational Security Best Practices (FSBP) e o CIS AWS Foundations Benchmark v1.2.0 por padrão. Defina `EnableDefaultStandards: false` para desativar esses padrões mantendo o CSPM habilitado.
2. Habilite os padrões e controles necessários. Os frameworks compatíveis incluem CIS, PCI DSS e NIST, que definem conjuntos de requisitos de segurança. A maioria das verificações de controle da AWS usa regras do Config vinculadas ao serviço, criadas para o serviço avaliar as configurações dos recursos.
3. Forneça a gravação de recursos necessária. Apenas com o CSPM, configure manualmente o AWS Config em cada conta e Região participante. Com o CSPM e o Security Hub habilitados, o CSPM cria o `AWSConfigurationRecorderForSecurityHubCSPM` automaticamente.
4. Receba descobertas de integrações como GuardDuty, Inspector, Macie, Firewall Manager e IAM Access Analyzer.

A AWS adicionou orientações sobre o gravador vinculado ao serviço em maio de 2026. Para cenários mais antigos ou configurações somente com o CSPM, mantenha em mente o pré-requisito manual do Config. Um gravador de configuração é o componente que captura as configurações dos recursos.

| Requisito | Mecanismo | O que fornece |
|---|---|---|
| Verificar configurações de recursos da AWS | Controles do CSPM com regras do Config vinculadas ao serviço | Descobertas de controle |
| Coletar descobertas de outras ferramentas de segurança | Integrações de produtos | Descobertas em um formato comum |

As descobertas de controle direcionam as pontuações de segurança entre os controles habilitados e dentro de cada padrão. O CSPM usa o AWS Security Finding Format (ASFF) baseado em JSON para descobertas. Ele não preenche retroativamente descobertas anteriores à habilitação. Exporte descobertas para o S3 para retenção além dos períodos de expiração de descobertas ativas e arquivadas.

A conta de gerenciamento do Organizations pode designar um administrador delegado do CSPM. Para novas contas, a habilitação automática ativa os padrões padrão na Região atual. Use políticas declarativas para outros padrões ou contas selecionadas.

### Dicas para a prova

- Se a questão mencionar habilitar o CSPM para novas contas da organização, pense em habilitação automática da organização, pois ela habilita o CSPM e os padrões padrão na Região atual.
- Se a questão mencionar verificar o acesso público a buckets de uso geral do S3, pense nos controles S3.1, S3.2, S3.3 e S3.8 do CSPM, pois eles avaliam as configurações de Block Public Access e o acesso público de leitura ou gravação.
- Se a questão mencionar o CSPM sem o Security Hub com avaliações de controle ausentes, pense na gravação necessária do Config, pois a maioria dos controles da AWS precisa de configurações de recursos gravadas.
- Se a questão mencionar coletar descobertas de integração sem padrões padrão, pense em `EnableDefaultStandards: false`, pois o CSPM pode ser habilitado sem ativar automaticamente esses padrões.

### Para lembrar

- Padrão da API: `EnableDefaultStandards` é `true`.
- Padrões padrão da API: FSBP e CIS AWS Foundations Benchmark v1.2.0.
- Gravação manual: cubra os tipos de recurso exigidos em cada conta e Região aplicável.
- Ambos os serviços habilitados: o CSPM cria automaticamente o gravador vinculado ao serviço.
- Descobertas também chegam de produtos de terceiros compatíveis.
- Padrões em toda a organização: políticas declarativas, não conta por conta.

> **Pegadinha:** O CSPM sozinho precisa de gravação manual do Config para os tipos de recurso exigidos. O gravador automático vinculado ao serviço se aplica quando ambos o CSPM e o Security Hub estão habilitados.
