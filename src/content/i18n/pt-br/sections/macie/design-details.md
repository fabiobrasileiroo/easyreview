---
source: e5c462dd8fe7
title: Controles de detecção e de jobs
facts:
  custom-identifiers: Identificadores de dados personalizados usam uma expressão regular e palavras-chave opcionais, palavras a ignorar e critérios de proximidade para detectar dados específicos da organização.
  job-schedule: Jobs de descoberta podem ser executados uma vez ou periodicamente, em base diária, semanal ou mensal.
  job-scope: Os jobs têm como alvo buckets selecionados ou buckets que correspondem a critérios de runtime e podem refinar o escopo de objetos e a profundidade de amostragem.
  managed-identifiers: Identificadores de dados gerenciados são critérios de detecção integrados para credenciais, informações financeiras e informações pessoais, incluindo informações de identificação pessoal (PII).
  automated-sampling: A descoberta automatizada avalia o inventário diariamente e analisa as versões mais recentes de objetos elegíveis representativos, oferecendo visibilidade ampla em vez de analisar todos os objetos.
  eventbridge: O Macie publica descobertas automaticamente no EventBridge (origem aws.macie), permitindo que regras enviem alertas via SNS ou iniciem o Lambda.
  supported-formats: O Macie trata um objeto do S3 como classificável apenas quando ele usa uma classe de armazenamento compatível e a extensão do nome do arquivo corresponde a um formato de arquivo ou armazenamento compatível, como texto, CSV, JSON, Parquet, Avro ou PDF.
  skipped-objects: O Macie ignora objetos do S3 em classes de armazenamento incompatíveis, como S3 Glacier Flexible Retrieval e S3 Glacier Deep Archive, ou com formatos de arquivo incompatíveis.
  job-identifier-selection: Um job de descoberta do Macie pode usar todos os identificadores de dados gerenciados, uma lista explícita de inclusão ou exclusão, ou nenhum identificador gerenciado ao usar critérios de detecção personalizados.
  bucket-public-block-disabled: A descoberta S3BlockPublicAccessDisabled do Macie indica que todas as configurações de Block Public Access no nível do bucket foram desativadas; configurações no nível da conta e outras políticas de acesso ainda afetam o acesso público real.
  finding-types: Descobertas de política relatam reduções de segurança ou privacidade do bucket causadas por alterações após a ativação do Macie, e não condições pré-existentes inalteradas; descobertas de dados confidenciais relatam dados confidenciais detectados em objetos.
  job-records: Uma descoberta de dados confidenciais registra uma detecção positiva; os resultados de descoberta também registram análises sem dados confidenciais ou com erros.
  results-repository: Os resultados de descoberta do Macie podem ser criptografados com uma chave do AWS KMS e salvos no S3 para retenção de longo prazo e análise com o Amazon Athena.
  encryption-reset-finding: A descoberta S3BucketEncryptionDisabled do Macie informa que a criptografia padrão do bucket foi redefinida para a criptografia básica SSE-S3 do S3, que ainda criptografa novos objetos com uma chave gerenciada pelo S3.
  bucket-sensitivity-score: A descoberta automatizada do Macie atribui aos buckets do S3 monitorados pontuações de sensibilidade de -1 ou de 1 a 99, com rótulos correspondentes.
cards:
  macie-003:
    q: Uma empresa armazena identificadores internos no S3 com um formato proprietário. Como o Amazon Macie pode detectá-los?
    a: Crie um identificador de dados personalizado com uma expressão regular e palavras-chave próximas ou palavras a ignorar opcionais.
  macie-004:
    q: Uma equipe de segurança precisa de uma verificação mensal direcionada do Macie em buckets do S3 selecionados, além da descoberta ampla. O que se adequa?
    a: Um job mensal de descoberta de dados confidenciais. Defina o escopo de buckets, os critérios de objetos, a profundidade de amostragem e os identificadores para esse job.
  macie-005:
    q: A descoberta automatizada do Amazon Macie não encontrou dados confidenciais na amostra de um bucket. Isso garante que todos os objetos estão livres de dados confidenciais?
    a: Não. A descoberta automatizada amostra objetos elegíveis representativos. Use um job direcionado com o escopo adequado para uma análise mais profunda.
  macie-007:
    q: Uma empresa precisa que o Amazon Macie inspecione buckets do S3 selecionados em busca de dados confidenciais de forma recorrente. O que ela deve configurar?
    a: Um job periódico de descoberta de dados confidenciais com o escopo dos buckets selecionados. Os jobs podem ser executados diariamente, semanalmente ou mensalmente.
  macie-012:
    q: Como uma equipe de segurança recebe um alerta assim que o Amazon Macie encontra dados confidenciais?
    a: Uma regra do EventBridge para descobertas do Macie (origem aws.macie) tendo o SNS como destino.
  macie-015:
    q: Um bucket do S3 armazena logs em texto simples sem extensão no nome do arquivo junto com objetos no S3 Glacier Deep Archive. O Amazon Macie vai inspecioná-los em busca de dados confidenciais?
    a: Não. O Macie ignora objetos em classes de armazenamento incompatíveis (como S3 Glacier Flexible Retrieval e S3 Glacier Deep Archive) e exige uma extensão de nome de arquivo compatível para classificar arquivos.
  macie-016:
    q: Um job de descoberta do Amazon Macie deve inspecionar identificadores proprietários sem usar nenhum identificador de dados gerenciado. Qual configuração se adequa?
    a: Selecione nenhum identificador de dados gerenciado e especifique os identificadores de dados personalizados para o job. Os outros modos de seleção usam todos os identificadores gerenciados ou incluem ou excluem os selecionados.
  macie-019:
    q: O Amazon Macie relata S3BlockPublicAccessDisabled após uma alteração de configuração em um bucket do S3. Isso por si só prova que o bucket está acessível publicamente?
    a: Não. Todas as configurações de Block Public Access no nível do bucket foram desativadas, mas as configurações no nível da conta e outras políticas de acesso ainda determinam o acesso público.
  macie-020:
    q: Uma equipe de segurança precisa de armazenamento de longo prazo e análise SQL dos registros de análise de objetos do Amazon Macie, incluindo análises malsucedidas. O que ela deve configurar?
    a: Um repositório de resultados de descoberta no S3 criptografado com uma chave do AWS KMS e, em seguida, consultar os resultados armazenados com o Amazon Athena.
  macie-023:
    q: O Amazon Macie relata S3BucketEncryptionDisabled para um bucket do S3. Novos uploads são armazenados sem criptografia do lado do servidor?
    a: Não. O bucket voltou para a criptografia básica SSE-S3, portanto novos objetos continuam criptografados com uma chave gerenciada pelo S3.
  macie-025:
    q: Uma equipe de segurança precisa de uma maneira rápida de priorizar buckets do S3 monitorados para revisão de dados confidenciais. O que a descoberta automatizada do Amazon Macie fornece?
    a: Ela atribui a cada bucket monitorado uma pontuação de sensibilidade e um rótulo correspondente.
---
O Amazon Macie usa critérios de detecção integrados e personalizados para encontrar dados confidenciais no S3. A descoberta automatizada oferece visibilidade ampla por meio de amostragem, enquanto os jobs de descoberta permitem definir escopo, identificadores e agendamento.

### Como funciona

1. A descoberta automatizada avalia o inventário do S3 diariamente e analisa as versões mais recentes de objetos elegíveis representativos. Ela não analisa todos os objetos.
2. Para análise direcionada, crie um job de descoberta para buckets selecionados ou buckets que correspondam a critérios de runtime. Refine os objetos e a profundidade de amostragem e execute o job uma vez ou em uma programação diária, semanal ou mensal.
3. Escolha identificadores de dados gerenciados para detecção integrada de credenciais, informações financeiras e informações pessoais, ou use identificadores de dados personalizados. Um identificador personalizado usa uma expressão regular e pode usar palavras-chave opcionais, palavras a ignorar e critérios de proximidade. Um job pode usar todos os identificadores gerenciados, uma lista de inclusão ou exclusão, ou nenhum ao usar critérios personalizados.
4. O Macie só pode classificar um objeto quando sua classe de armazenamento é compatível e a extensão do nome do arquivo corresponde a um formato compatível, como texto, CSV, JSON, Parquet, Avro ou PDF. Classes de armazenamento ou formatos incompatíveis são ignorados.
5. O Macie publica descobertas no EventBridge com origem `aws.macie`; uma regra do EventBridge pode enviar um alerta via SNS ou iniciar o Lambda. Descobertas de dados confidenciais relatam conteúdo detectado, e descobertas de política relatam reduções de segurança ou privacidade causadas por alterações após a ativação do Macie. Os resultados de descoberta também registram análises sem dados confidenciais ou com erros. Salve os resultados em um repositório do S3 criptografado com uma chave do AWS KMS para retenção de longo prazo e análise com o Amazon Athena.

### Dicas para a prova

- Se a questão mencionar detectar um formato específico da organização, pense em um identificador de dados personalizado, pois ele pode combinar uma expressão regular com palavras-chave opcionais e critérios de proximidade.
- Se a questão mencionar executar uma verificação direcionada mensalmente, pense em um job de descoberta agendado, pois os jobs podem ter buckets como alvo e refinar o escopo de objetos e a profundidade de amostragem.
- Se a questão mencionar que a descoberta automatizada não encontrou dados confidenciais em sua amostra, não conclua que todos os objetos estão limpos, pois ela analisa objetos elegíveis representativos em vez de todos os objetos.
- Se a questão mencionar alertar assim que o Macie publicar uma descoberta, pense em uma regra do EventBridge, pois o Macie envia descobertas para lá automaticamente.
- Se a questão mencionar que um objeto não tem extensão de nome de arquivo compatível ou usa uma classe de armazenamento incompatível, pense que o Macie vai ignorá-lo, pois tanto a classe de armazenamento quanto o formato do arquivo afetam a classificação.
- Se a questão mencionar investigar análises de objetos malsucedidas além de detecções, pense em um repositório de resultados de descoberta no S3, pois os resultados incluem análises sem detecção ou com erros e podem ser consultados com o Athena.
- Se a questão mencionar que um bucket tem S3BlockPublicAccessDisabled, não presuma que ele está acessível publicamente, pois configurações no nível da conta e outras políticas de acesso ainda afetam o acesso.
- Se a questão mencionar S3BucketEncryptionDisabled, pense que a criptografia padrão do bucket foi redefinida para SSE-S3 básica, pois novos objetos continuam criptografados com uma chave gerenciada pelo S3.

### Para lembrar

- Jobs são executados uma vez ou periodicamente: diariamente, semanalmente ou mensalmente.
- A descoberta automatizada avalia o inventário diariamente e amostra objetos elegíveis representativos.
- A descoberta automatizada pontua buckets monitorados de -1 ou de 1 a 99, com rótulos correspondentes.
- Armazene os resultados de descoberta no S3 com criptografia do AWS KMS para retenção de longo prazo e análise no Athena.

> **Pegadinha:** Uma amostra do Macie sem detecção não prova que todos os objetos estão livres de dados confidenciais. A descoberta automatizada analisa objetos elegíveis representativos, não todos os objetos.
