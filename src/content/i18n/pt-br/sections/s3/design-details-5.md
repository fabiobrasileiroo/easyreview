---
source: 89bb428e794d
title: Limites de replicação e MFA Delete
facts:
  replication-exclusions: A replicação em tempo real não copia réplicas criadas por outra regra.
  replication-requester-pays: Um destino de replicação entre contas não pode ser um bucket Requester Pays.
  replication-encryption-default: Réplicas de objetos de origem SSE-S3, SSE-KMS ou DSSE-KMS usam o tipo de criptografia da origem em vez do padrão do bucket de destino.
  mfa-root: Somente a conta raiz proprietária do bucket pode habilitar o MFA Delete.
  mfa-root-interface: O MFA Delete é configurado pela CLI ou API, não pelo console.
  mfa-actions: O MFA Delete exige um código de autenticação para exclusão permanente de versões e alterações no estado de versionamento do bucket.
  mfa-lifecycle: O MFA Delete não pode ser usado com configurações de ciclo de vida.
cards:
  s3-038:
    q: Uma arquitetura do S3 replica o bucket A para B e B para C, mas os objetos de A nunca chegam a C. O que deve mudar?
    a: Configure A para replicar diretamente para os destinos necessários. A replicação em tempo real não copia réplicas criadas por outra regra.
  s3-090:
    q: Um destino de replicação do S3 entre contas pode usar o Requester Pays?
    a: Não. Buckets de destino entre contas não podem ser buckets Requester Pays.
  s3-107:
    q: Um objeto do S3 criptografado com SSE-S3 é replicado para um bucket cuja criptografia padrão é SSE-KMS. Qual tipo de criptografia a réplica usa?
    a: SSE-S3. Réplicas de objetos criptografados usam o tipo de criptografia da origem, não o padrão do destino.
  s3-037:
    q: Uma equipe do S3 quer exigir um código MFA antes de excluir permanentemente versões de objetos. Quem habilita essa proteção e como?
    a: A conta raiz proprietária do bucket habilita o MFA Delete pela CLI ou API. Ele também protege alterações no estado de versionamento e não pode ser combinado com configurações de ciclo de vida.
---
A replicação do S3 e o MFA Delete trazem limites que determinam se uma cópia ou uma exclusão se comporta como esperado. Verifique qual bucket, conta ou objeto uma operação afeta antes de escolher uma configuração.

### Como funciona

1. Um destino de replicação entre contas não pode usar o Requester Pays.
2. As réplicas usam o tipo de criptografia do objeto de origem, não a criptografia padrão do bucket de destino.
3. A replicação em tempo real não copia réplicas que outra regra criou.
4. A conta raiz proprietária do bucket configura o MFA Delete pela CLI ou API. Ele exige um código de autenticação para exclusão permanente de versões e para alterações no estado de versionamento, e não pode ser usado com configurações de ciclo de vida.

### Dicas para a prova

- Se a criptografia de uma réplica diferir do padrão do bucket de destino, pense no tipo de criptografia da origem, pois a réplica usa esse tipo.
- Se a exclusão permanente de versões ou uma alteração no estado de versionamento precisar exigir MFA, pense no MFA Delete, pois essas são as ações protegidas.

### Para lembrar

- Um destino de replicação entre contas não pode usar o Requester Pays.
- O MFA Delete é configurado pela conta raiz proprietária do bucket por meio da CLI ou API e não funciona com configurações de ciclo de vida.

> **Pegadinha:** Não presuma que uma réplica usa a criptografia padrão do bucket de destino. Ela usa o tipo de criptografia do objeto de origem.
