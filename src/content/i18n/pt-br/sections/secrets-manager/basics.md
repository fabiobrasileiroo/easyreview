---
source: 8b0e2008c97b
title: Fundamentos do Secrets Manager
facts:
  store-rotate: O AWS Secrets Manager armazena, recupera e rotaciona segredos como credenciais de banco de dados e chaves de API, para que as aplicações não os mantenham mais fixos no código (hard-coded).
  appconfig-source: Um perfil de configuração do AWS AppConfig pode usar um segredo do AWS Secrets Manager como sua origem.
cards:
  secrets-manager-035:
    q: Uma aplicação tem uma senha de banco de dados fixa no código-fonte (hard-coded). Qual serviço a armazena e a rotaciona automaticamente?
    a: AWS Secrets Manager.
---
O AWS Secrets Manager mantém segredos fora do código: as aplicações os buscam em tempo de execução e o Secrets Manager pode rotacioná-los de acordo com uma programação.

### Como funciona

1. Armazene o segredo no Secrets Manager.
2. A aplicação o recupera quando necessário.
3. A rotação automática o substitui conforme uma programação.

### Dicas para a prova

- Se a questão mencionar que um perfil de configuração do AppConfig deve ler um segredo, pense no Secrets Manager como origem, pois o AppConfig pode recuperar um segredo por meio do perfil do IAM de seu perfil de configuração.
- Se a questão mencionar rotacionar credenciais de banco de dados ou remover segredos fixos no código, pense em Secrets Manager.

### Para lembrar

- Armazena e rotaciona segredos.

> **Pegadinha:** O Secrets Manager armazena segredos; o AWS KMS gerencia as chaves de criptografia.
