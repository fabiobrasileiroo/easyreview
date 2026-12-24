---
source: cf40f9050f66
title: Repositórios e tags de imagem
facts:
  registry-definition: "Uma conta da AWS tem um registro privado padrão do Amazon ECR cujo endpoint identifica a conta e a Região: https://<account-id>.dkr.ecr.<region>.amazonaws.com. O registro contém repositórios privados de imagens."
  repository-definition: Um repositório do ECR armazena imagens Docker, imagens OCI e artefatos compatíveis.
  image-identifiers: Uma imagem privada do ECR pode ser baixada (pull) usando uma tag ou um digest de imagem.
  digest-definition: O digest de uma imagem do ECR é o digest SHA-256 do manifesto da imagem.
  mutable-default: A API CreateRepository do ECR define imageTagMutability como MUTABLE por padrão quando omitido, permitindo sobrescrever tags.
  immutable-tags: IMMUTABLE impede a sobrescrita de tags de imagem; um push usando uma tag imutável existente retorna ImageTagAlreadyExistsException.
  exclusion-date: A AWS documentou padrões de exclusão de imutabilidade de tags em julho de 2025.
  private-auth: As operações privadas de push e pull no ECR exigem autenticação do cliente Docker e permissões do IAM.
  scan-on-push-filters: Com a verificação básica do Amazon ECR, apenas repositórios correspondentes aos filtros de verificação no push (scan-on-push) verificam automaticamente as imagens recém-enviadas; repositórios sem correspondência exigem verificação manual.
  repository-encryption-default: O Amazon ECR usa criptografia AES-256 com chaves gerenciadas pelo Amazon S3 para imagens armazenadas por padrão; a criptografia com AWS KMS é uma alternativa escolhida na criação do repositório.
  repository-kms-grants: Para um repositório criptografado com AWS KMS, o Amazon ECR cria concessões (grants) na chave do KMS para autorizar criptografia e descriptografia.
  repository-encryption-fixed: Um repositório do Amazon ECR mantém a configuração de criptografia escolhida na criação; ela não pode ser alterada diretamente.
  cli-login-version: A AWS CLI versão 2 substitui ecr get-login por get-login-password, cuja saída pode ser redirecionada para docker login; get-login continua disponível na versão 1.
  docker-pull-private: Após autenticar-se em um registro privado do Amazon ECR, o Docker pode fazer pull de uma imagem usando o URI do repositório e a tag ou o digest.
  push-repository-scope: Para push de imagens em repositórios privados do Amazon ECR, uma política do IAM pode restringir as permissões de push ao ARN completo do repositório desejado; a autenticação no registro também exige um token de autorização.
  tag-exclusions: No ECR, IMMUTABLE_WITH_EXCLUSION torna todas as tags imutáveis, exceto as que correspondem aos filtros, e MUTABLE_WITH_EXCLUSION torna todas as tags mutáveis, exceto as que correspondem aos filtros.
cards:
  ecr-002:
    q: Uma equipe deve impedir que tags de release em um repositório do ECR sejam sobrescritas. Qual configuração ela deve usar?
    a: Defina a mutabilidade de tag de imagem como IMMUTABLE. Envios (pushes) que reutilizarem tags existentes falharão com ImageTagAlreadyExistsException. Faça pull pelo digest quando um manifesto exato de imagem for necessário.
  ecr-027:
    q: Uma equipe envia imagens para um repositório do Amazon ECR usando verificação básica, mas o repositório não corresponde a nenhum filtro de verificação no push. As imagens são verificadas automaticamente?
    a: Não. O repositório usa verificação manual até corresponder a um filtro de scan-on-push.
  ecr-028:
    q: Uma equipe cria um repositório do Amazon ECR sem escolher criptografia do AWS KMS. Como suas imagens armazenadas são protegidas?
    a: O SSE-S3 (chaves gerenciadas pelo Amazon S3) protege as imagens por padrão.
  ecr-029:
    q: Uma equipe cria um novo repositório do Amazon ECR sem especificar a mutabilidade de tags. Um pipeline de CI/CD pode sobrescrever uma tag de imagem existente por padrão?
    a: |-
      Sim. O ECR usa tags MUTABLE por padrão, o que permite sobrescritas de tag.
      Defina a mutabilidade de tags como IMMUTABLE para impedir a sobrescrita de tags existentes.
  ecr-030:
    q: Um repositório do Amazon ECR usa chaves de criptografia gerenciadas pelo Amazon S3, mas um novo requisito exige AWS KMS. A configuração de criptografia pode ser atualizada diretamente?
    a: Não. Crie um repositório com a configuração de criptografia necessária e mova as imagens para ele.
  ecr-031:
    q: Qual comando da AWS CLI fornece uma senha ao docker login para o Amazon ECR na CLI versão 2?
    a: Redirecione (pipe) aws ecr get-login-password para docker login usando --password-stdin.
  ecr-032:
    q: Como o Docker obtém uma imagem de um repositório privado do Amazon ECR após a autenticação no registro?
    a: Execute docker pull com o URI da imagem e sua tag ou digest.
  ecr-033:
    q: Como uma tarefa de build de imagem deve limitar suas permissões de push no Amazon ECR ao repositório de implantação?
    a: Restrinja as permissões de push do IAM ao ARN desse repositório e autentique-se no registro com um token de autorização.
  ecr-034:
    q: Quais partes do endpoint de um registro privado do Amazon ECR identificam onde uma implantação deve enviar sua imagem?
    a: O ID da conta e a Região da AWS, em https://<account-id>.dkr.ecr.<region>.amazonaws.com.
  ecr-035:
    q: Qual algoritmo de criptografia protege imagens em um repositório do Amazon ECR que usa a configuração padrão de criptografia?
    a: AES-256 com chaves gerenciadas pelo Amazon S3. Escolha criptografia com AWS KMS ao criar o repositório, se necessário.
  ecr-055:
    q: Qual configuração do Amazon ECR protege apenas as tags de imagem que correspondem a um filtro?
    a: |-
      `MUTABLE_WITH_EXCLUSION`: as demais tags ainda podem ser alteradas.
      `IMMUTABLE_WITH_EXCLUSION` é o oposto: todas as tags são protegidas, exceto as correspondências, como `latest`.
---
O Amazon ECR armazena imagens de contêiner em repositórios. Um registro privado agrupa os repositórios de uma conta por trás de um endpoint que contém o ID da conta e a Região: `https://<account-id>.dkr.ecr.<region>.amazonaws.com`. Uma tag de imagem é um nome usado para selecionar uma imagem; um digest de imagem é o identificador de conteúdo SHA-256 do seu manifesto, a descrição da imagem usada para obtê-la.

### Como funciona

1. Use um repositório privado para controlar o acesso às imagens. Autentique o cliente Docker antes de fazer push ou pull privado. As imagens usam criptografia AES-256 com chaves gerenciadas pelo Amazon S3 por padrão. Escolha AWS KMS na criação do repositório quando necessário; o ECR cria concessões (grants) para usar a chave do KMS selecionada.
2. Limite as permissões de push do IAM ao ARN do repositório. Obtenha um token de autorização para autenticação no registro. Faça push de uma imagem com uma tag e escolha a configuração de mutabilidade de tag do repositório. A mutabilidade determina se um push posterior pode reutilizar essa tag para outro conteúdo.
3. Faça pull por tag para uma referência nomeada ou por digest para um manifesto específico.

| Configuração | Tags que podem ser sobrescritas |
|---|---|
| `MUTABLE` | Todas; padrão ao omitir em CreateRepository |
| `IMMUTABLE` | Nenhuma tag |

### Dicas para a prova

- Se a questão mencionar obter uma imagem privada do Amazon ECR com Docker, pense em `docker pull` após a autenticação no registro, pois o URI da imagem identifica o repositório e a tag ou o digest.
- Se a questão mencionar autenticar o Docker no Amazon ECR com a AWS CLI versão 2, pense em `get-login-password` redirecionado para `docker login`, pois o comando antigo `get-login` está disponível na versão 1.
- Se a questão mencionar que tags de release nunca devem mudar, pense em `IMMUTABLE`, pois essa opção rejeita a sobrescrita de uma tag existente.
- Se a questão mencionar fazer pull de um manifesto específico de imagem, pense em digest de imagem, pois ele identifica o manifesto pelo seu digest SHA-256.

### Para lembrar

- A criptografia do repositório é fixa na criação. Uma configuração de criptografia diferente exige um novo repositório.
- A criptografia padrão de imagens usa AES-256 com chaves gerenciadas pelo Amazon S3; o AWS KMS é uma alternativa.
- O endpoint do registro privado identifica tanto a conta da AWS quanto a Região.
- Com a verificação básica, configure filtros de verificação no push (scan-on-push) para verificações automáticas. Repositórios sem correspondência exigem verificações manuais.
- CreateRepository usa `MUTABLE` por padrão.
- Reutilizar uma tag imutável retorna `ImageTagAlreadyExistsException`.
- `IMMUTABLE_WITH_EXCLUSION`: tags correspondentes permanecem mutáveis.

> **Pegadinha:** Uma tag mutável pode ser sobrescrita. Use uma tag imutável para impedir a reutilização ou faça pull por digest para selecionar um manifesto específico.
