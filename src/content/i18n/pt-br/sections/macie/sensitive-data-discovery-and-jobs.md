---
source: cb0b0b55aa2d
title: Descoberta de dados confidenciais e trabalhos
facts:
  s3-scope: O Amazon Macie inventaria buckets de uso geral do S3, avalia configurações de segurança e acesso e descobre dados confidenciais em objetos do S3.
  finding-types: Descobertas de política relatam reduções de segurança ou privacidade em buckets causadas por alterações após a habilitação do Macie, e não condições pré-existentes inalteradas; descobertas de dados confidenciais relatam dados confidenciais detectados em objetos.
  managed-identifiers: Identificadores de dados gerenciados são critérios de detecção integrados para credenciais, informações financeiras e informações pessoais, incluindo informações de identificação pessoal (PII).
  allow-lists: Listas de permissões especificam textos ou padrões a serem ignorados, mesmo quando correspondem a um identificador de dados gerenciado ou personalizado.
  job-incremental: Após a execução inicial, trabalhos periódicos analisam apenas objetos criados ou alterados desde a execução anterior; Include existing objects controla o escopo inicial.
  sensitive-finding-categories: Os tipos de descoberta de dados confidenciais do Macie distinguem credenciais, informações financeiras, informações pessoais, correspondências de identificadores personalizados e combinações dessas categorias.
  bucket-classification-error: Uma pontuação de sensibilidade do Macie de -1 significa que erros de classificação de objetos impediram a análise bem-sucedida de qualquer objeto no bucket.
  bucket-manual-score: Um administrador do Macie ou uma conta independente pode definir manualmente a pontuação de sensibilidade de um bucket como 100; o Macie nunca calcula essa pontuação automaticamente.
  admin-automated: Em uma organização, apenas o administrador do Macie configura a descoberta automatizada de dados confidenciais para contas-membro. Identificadores de dados personalizados não são usados até que o administrador os adicione às configurações.
  encrypted-objects: O Macie consegue ler objetos criptografados com SSE-S3 ou com uma chave do KMS gerenciada pela AWS, além de uma chave do KMS gerenciada pelo cliente assim que tiver permissão para usá-la. Ele não consegue descriptografar objetos que usam chaves fornecidas pelo cliente (SSE-C) ou criptografia do lado do cliente, relatando apenas seus metadados.
  user-notifications: O AWS User Notifications pode enviar uma notificação para as descobertas do Macie que atendem aos critérios escolhidos por você, por exemplo, para um canal de chat.
  report-only: A saída da descoberta de dados confidenciais do Macie é uma descoberta que descreve o que foi detectado em um objeto do S3, para que você analise e tome medidas.
  object-criteria: Um trabalho de descoberta pode incluir ou excluir objetos por data da última modificação, prefixo, tamanho, extensão do nome do arquivo e tag. Condições de exclusão prevalecem sobre condições de inclusão.
  redact-before: A orientação da AWS para documentos confidenciais remove os dados pessoais primeiro, por exemplo, com um trabalho de mascaramento do Amazon Comprehend, e depois deixa o Macie verificar o resultado antes de os dados serem usados.
cards:
  macie-001:
    q: Qual serviço da AWS descobre informações de identificação pessoal em objetos do S3 e relata problemas de segurança em buckets?
    a: Amazon Macie. Descobertas de dados confidenciais descrevem o conteúdo detectado; descobertas de política descrevem alterações no bucket que reduzem a segurança feitas após a habilitação do Macie.
  macie-006:
    q: Uma equipe de segurança precisa distinguir dados confidenciais descobertos em objetos do S3 de riscos de acesso ao bucket. Como o Amazon Macie os relata?
    a: Descobertas de dados confidenciais relatam conteúdo detectado. Descobertas de política relatam alterações no bucket que reduzem a segurança após a habilitação do Macie, e não condições pré-existentes inalteradas.
  macie-021:
    q: Uma equipe de segurança usa o Amazon Macie para classificar dados confidenciais no S3. Que tipos de dados os identificadores de dados gerenciados conseguem detectar?
    a: Eles detectam categorias que incluem credenciais, informações financeiras e informações pessoais.
  macie-026:
    q: Uma organização usa a descoberta automatizada do Macie e existe um identificador de dados personalizado, mas os buckets das contas-membro nunca relatam correspondências para ele. O que está faltando?
    a: |-
      O administrador do Macie deve adicionar o identificador de dados personalizado às configurações da descoberta automatizada.
      Contas-membro não podem alterar essas configurações.
  macie-027:
    q: O Macie relata apenas metadados para alguns objetos em um bucket. Os objetos estão criptografados. Quais tipos de criptografia causam isso?
    a: |-
      - Chave do KMS gerenciada pelo cliente: apenas até o Macie receber permissão para usá-la.
      - Chaves fornecidas pelo cliente (SSE-C) e criptografia do lado do cliente: sempre, pois o Macie não consegue descriptografar esses objetos.
  macie-028:
    q: Arquivos com dados pessoais precisam sair de um ambiente restrito sem nenhum registro identificável. Um trabalho do Macie no bucket é suficiente?
    a: |-
      Não. O Macie detecta dados confidenciais e os relata em descobertas.
      Remova ou mascare os dados em uma etapa de processamento, use o Macie para verificar o resultado e transfira os arquivos depois disso.
  macie-029:
    q: Um trabalho único do Macie deve verificar apenas objetos adicionados desde a última verificação. Como configurá-lo?
    a: |-
      Adicione um critério de objeto na data da última modificação.
      Um trabalho periódico faz isso por conta própria após a primeira execução.
---
O Amazon Macie descobre conteúdo confidencial em buckets de uso geral do S3 e monitora as configurações de segurança dos buckets. Informações de identificação pessoal (PII) referem-se a dados que podem identificar uma pessoa. O Macie separa riscos nas configurações de acesso de conteúdos confidenciais encontrados dentro dos objetos.

### Como funciona

1. Inventaria buckets e avalia suas configurações de segurança e acesso. Descobertas de política relatam alterações que reduzem a segurança feitas após a habilitação do Macie; uma condição pré-existente inalterada não gera essa descoberta de alteração.
2. Usa identificadores de dados gerenciados, os critérios de detecção integrados para credenciais, informações financeiras e informações pessoais.
3. Adiciona listas de permissões para textos ou padrões que devem ser ignorados, mesmo quando correspondem a um identificador de dados gerenciado ou personalizado.
4. Para um trabalho de descoberta periódico, o escopo inicial depende da configuração `Include existing objects`. Execuções posteriores analisam objetos criados ou alterados desde a execução anterior.

Descobertas de dados confidenciais distinguem credenciais, informações financeiras, informações pessoais, correspondências de identificadores personalizados e combinações dessas categorias.

### Dicas para a prova

- Se a questão mencionar distinguir alterações de segurança de buckets de conteúdo confidencial, pense em descobertas de política versus descobertas de dados confidenciais, pois relatam tipos diferentes de eventos.
- Se a questão mencionar ignorar texto conhecido mesmo quando um identificador corresponde a ele, pense em uma lista de permissões, pois ela especifica textos ou padrões a ignorar.
- Se a questão mencionar que a descoberta periódica deve focar em alterações após a primeira execução, pense em objetos recém-criados ou alterados, pois execuções posteriores analisam esses objetos.
- Se a questão mencionar remover dados pessoais antes de uma transferência, pense em uma etapa de mascaramento e depois no Macie como verificação, pois a saída do Macie é uma descoberta e não um arquivo limpo.

### Para lembrar

- Após a execução inicial, trabalhos periódicos examinam objetos recém-criados ou alterados.
- Listas de permissões suprimem textos correspondentes mesmo quando um identificador de dados corresponde a eles.
- Uma pontuação de sensibilidade de -1 significa que erros de classificação impediram a análise bem-sucedida de qualquer objeto no bucket. Um administrador pode definir manualmente uma pontuação de 100; o Macie não calcula essa pontuação automaticamente.
- O Macie não consegue ler objetos criptografados com chaves fornecidas pelo cliente (SSE-C) ou no lado do cliente.
- O Macie relata dados confidenciais. Mascarar ou excluí-los é uma etapa sua.

> **Pegadinha:** Uma descoberta de política relata uma alteração que reduz a segurança após a habilitação do Macie, e não uma condição inalterada que já existia.
